import { Value } from './value';
import { SmartList } from './smart-list';
import { retainQueryDiagnosticOrigin, snapshotQuery } from './query-snapshot';
import type { QueryOperation } from './request-intent';

export enum SortDirection {
  Asc = 'Asc',
  Desc = 'Desc'
}

export class OrderBy {
  constructor(
    public field: string,
    public expr: any | null,
    public direction: SortDirection
  ) {}

  static new(field: string, direction: SortDirection): OrderBy {
    return new OrderBy(field, null, direction);
  }

  static expr(expr: any, direction: SortDirection): OrderBy {
    return new OrderBy('', expr, direction);
  }

  static asc(field: string): OrderBy { return OrderBy.new(field, SortDirection.Asc); }
  static desc(field: string): OrderBy { return OrderBy.new(field, SortDirection.Desc); }
}

export class AggregationCacheOptions {
  constructor(
    public enabledValue: boolean,
    public cacheExpiredMillis: number,
    public propagateValue: boolean,
    public propagateCacheExpiredMillis: number
  ) {}

  static enabled(cacheExpiredMillis: number): AggregationCacheOptions {
    return new AggregationCacheOptions(true, cacheExpiredMillis, false, 0);
  }

  propagate(cacheExpiredMillis: number): AggregationCacheOptions {
    this.propagateValue = true;
    this.propagateCacheExpiredMillis = cacheExpiredMillis;
    return this;
  }
}

export interface TeaQLPage<T> {
  data: SmartList<T>;
  totalCount: number;
  offset: number;
  limit: number;
}

export interface QuerySelection {
  toQuery(): SelectQuery;
}

export interface FacetRequest {
  facetName: string;
  relationName: string;
  query: SelectQuery;
  includeAllFacets: boolean;
  operation?: QueryOperation;
}

export interface RelationAggregate {
  relationName: string;
  alias: string;
  query: SelectQuery;
  singleResult: boolean;
  operation?: QueryOperation;
  /** Keep the historical relationAggregate object/scalar contract separate. */
  statsFrom?: true;
}

/** @internal Check again on execution because the AST remains mutable. */
export function validateStatsFrom({ alias, query, singleResult }: RelationAggregate): void {
  function checkName(name: string): void {
    if (typeof name !== 'string' || !name.trim() || name in Object.prototype ||
      name === 'prototype' || name === 'then' || name.startsWith('__teaql_')) {
      throw new Error('Invalid statsFrom alias');
    }
  }
  checkName(alias);
  if (!query.aggregateItems.length) throw new Error('statsFrom requires at least one measure');
  if (typeof singleResult !== 'boolean' ||
    (singleResult && (query.groupByItems.length || query.aggregateItems.length !== 1))) {
    throw new Error('Scalar statsFrom requires one measure without grouping');
  }
  if (query.relations.length || query.relationAggregates.length || query.facets.length) {
    throw new Error('statsFrom cannot load entities, related aggregates or facets in a group');
  }
  for (const name of Object.values(query.groupByAliases ?? {})) checkName(name);
  for (const measure of query.aggregateItems) checkName(measure.alias);
  if (query.orderItems.some(order => !query.groupByItems.includes(order.field))) {
    throw new Error('statsFrom can only order by grouping fields');
  }
}

export class SelectQuery {
  private hardLimitValue: number = 10_000;
  private continuousPageFetchOptions?: { namespace: string; ttlSeconds: number };
  private continuousPageRuntimeContext?: any;
  private idSetPaginationOptions?: { namespace: string; ttlSeconds: number; maxIds: number };
  private idSetPaginationRuntimeContext?: any;
  private topNProbeThreshold?: number;
  public entity: string;
  public filterCondition: any | null = null;
  public limitValue: number = 0;
  public offsetValue: number = 0;
  public orderItems: OrderBy[] = [];
  public selectItems: string[] = [];
  public properties: string[] = [];
  public joins: any[] = [];
  public groupByItems: string[] = [];
  public groupByAliases?: Record<string, string>;
  public aggregateItems: any[] = [];
  public aggregationCache?: AggregationCacheOptions;
  public facets: FacetRequest[] = [];
  public relations: Array<{
    name: string;
    query?: SelectQuery;
    localKey?: string;
    foreignKey?: string;
    many?: boolean;
    operation?: QueryOperation;
  }> = [];
  public relationAggregates: RelationAggregate[] = [];
  public commentText?: string;
  public purposeText?: string;
  /** Query semantics, not authorization: Context policies still apply to every row. */
  public deletionVisibility: 'live' | 'all' | 'deleted' = 'live';
  
  constructor(entity: string) {
    this.entity = entity;
    // Local runtime policy must never cross the federation JSON boundary.
    Object.defineProperty(this, 'hardLimitValue', { enumerable: false, writable: true, value: 10_000 });
    Object.defineProperty(this, 'continuousPageFetchOptions', { enumerable: false, writable: true, value: undefined });
    Object.defineProperty(this, 'continuousPageRuntimeContext', { enumerable: false, writable: true, value: undefined });
    Object.defineProperty(this, 'idSetPaginationOptions', { enumerable: false, writable: true, value: undefined });
    Object.defineProperty(this, 'idSetPaginationRuntimeContext', { enumerable: false, writable: true, value: undefined });
    Object.defineProperty(this, 'topNProbeThreshold', { enumerable: false, writable: true, value: undefined });
  }

  comment(text: string): this {
    this.commentText = text;
    return this;
  }

  purpose(text: string): this {
    this.purposeText = text;
    return this;
  }

  facetBy(
    facetName: string,
    relationName: string,
    request: QuerySelection,
    includeAllFacets = true,
    operation?: QueryOperation,
  ): this {
    this.facets.push({
      facetName,
      relationName,
      query: request.toQuery(),
      includeAllFacets,
      operation,
    });
    return this;
  }

  clone(): SelectQuery {
    const copy = snapshotQuery(this);
    // Cloning an execution snapshot produces a mutable builder. The request
    // envelope still owns immutable intent and reapplies it on derivation.
    for (const field of ['commentText', 'purposeText', '_comment', '_purpose']) {
      const descriptor = Object.getOwnPropertyDescriptor(copy, field);
      if (descriptor && 'value' in descriptor && descriptor.configurable) {
        Object.defineProperty(copy, field, { ...descriptor, writable: true });
      }
    }
    return copy;
  }

  filter(condition: any): this {
    this.filterCondition = condition;
    return this;
  }

  withDeletedRows(): this { this.deletionVisibility = 'all'; return this; }
  deletedRowsOnly(): this { this.deletionVisibility = 'deleted'; return this; }

  limit(limit: number): this {
    if (!Number.isSafeInteger(limit) || limit < 1) {
      throw new Error('QUERY_INVALID_LIMIT: limit must be a positive safe integer');
    }
    this.limitValue = limit;
    return this;
  }

  optimizeForContinuousPageFetch(): this {
    return this.optimizeForContinuousPageFetchWith('default', 600);
  }

  optimizeForContinuousPageFetchWith(namespace: string, ttlSeconds: number): this {
    if (!namespace?.trim()) throw new Error('continuous page namespace must not be empty');
    if (!Number.isSafeInteger(ttlSeconds) || ttlSeconds <= 0) throw new Error('continuous page ttlSeconds must be a positive integer');
    this.continuousPageFetchOptions = { namespace, ttlSeconds };
    return this;
  }

  bindContinuousPageRuntime(runtime: any): this { this.continuousPageRuntimeContext = runtime; return this; }
  localContinuousPageOptions(): { namespace: string; ttlSeconds: number } | undefined { return this.continuousPageFetchOptions; }
  localContinuousPageRuntime(): any { return this.continuousPageRuntimeContext; }
  clearContinuousPageRuntime(): this { this.continuousPageRuntimeContext = undefined; return this; }

  optimizePaginationWithIdSet(): this {
    return this.optimizePaginationWithIdSetConfig('default', 600, 3_000_000);
  }

  optimizePaginationWithIdSetConfig(namespace: string, ttlSeconds: number, maxIds: number): this {
    if (!namespace?.trim()) throw new Error('ID set namespace must not be empty');
    if (!Number.isSafeInteger(ttlSeconds) || ttlSeconds <= 0) throw new Error('ID set ttlSeconds must be a positive integer');
    if (!Number.isSafeInteger(maxIds) || maxIds <= 0) throw new Error('ID set maxIds must be a positive integer');
    this.idSetPaginationOptions = { namespace, ttlSeconds, maxIds };
    return this;
  }

  bindIdSetPaginationRuntime(runtime: any): this { this.idSetPaginationRuntimeContext = runtime; return this; }
  localIdSetPaginationOptions(): { namespace: string; ttlSeconds: number; maxIds: number } | undefined { return this.idSetPaginationOptions; }
  localIdSetPaginationRuntime(): any { return this.idSetPaginationRuntimeContext; }
  clearIdSetPaginationRuntime(): this { this.idSetPaginationRuntimeContext = undefined; return this; }

  topNProbeParentThreshold(threshold: number): this {
    if (!Number.isSafeInteger(threshold) || threshold < 0) {
      throw new Error('topNProbeParentThreshold must be a non-negative safe integer');
    }
    this.topNProbeThreshold = threshold;
    return this;
  }

  localTopNProbeParentThreshold(): number | undefined {
    return this.topNProbeThreshold;
  }

  prepareForList(): this {
    if (!Number.isSafeInteger(this.offsetValue) || this.offsetValue < 0) {
      throw new Error('QUERY_INVALID_OFFSET: offset must be a non-negative safe integer');
    }
    if (this.limitValue && (!Number.isSafeInteger(this.limitValue) || this.limitValue < 1)) {
      throw new Error('QUERY_INVALID_LIMIT: limit must be a positive safe integer');
    }
    this.applyListLimit(this.hardLimitValue);
    return this;
  }

  forExactCount(alias = '__teaql_total'): SelectQuery {
    const count = new SelectQuery(this.entity);
    count.filterCondition = snapshotQuery(this.filterCondition);
    count.commentText = this.commentText;
    count.purposeText = this.purposeText;
    count.deletionVisibility = this.deletionVisibility;
    count.aggregate('Count', 'id', alias);
    retainQueryDiagnosticOrigin(this, count);
    return count;
  }

  private applyListLimit(ceiling: number): void {
    if (!this.limitValue) this.limitValue = ceiling;
    if (this.limitValue > ceiling) {
      throw new Error(`QUERY_HARD_LIMIT_EXCEEDED: requested limit ${this.limitValue} exceeds hard limit ${ceiling}`);
    }
    // This is the outer result ceiling, not a limit on nested contributors.
    // Keep explicit child Top-N/offset unchanged.
  }

  offset(offset: number): this {
    if (!Number.isSafeInteger(offset) || offset < 0) {
      throw new Error('QUERY_INVALID_OFFSET: offset must be a non-negative safe integer');
    }
    this.offsetValue = offset;
    return this;
  }

  relation(name: string): this {
    this.relations.push({ name });
    return this;
  }

  relationQuery(
    name: string,
    query: SelectQuery,
    localKey = 'id',
    foreignKey = 'id',
    many = true,
    operation?: QueryOperation,
  ): this {
    this.relations.push({ name, query, localKey, foreignKey, many, operation });
    return this;
  }

  relationAggregate(
    relationName: string,
    alias: string,
    query: SelectQuery,
    singleResult = true,
    operation?: QueryOperation,
  ): this {
    if (this.relationAggregates.some(item => item.statsFrom && item.alias === alias)) {
      throw new Error('Duplicate statsFrom alias');
    }
    this.relationAggregates.push({ relationName, alias, query, singleResult, operation });
    return this;
  }

  /** Request the same measures across the returned parent page, independently of each parent's buckets. */
  statsFromPageSummary?: true;
  withStatsFromPageSummary(): this {
    if (!this.relationAggregates.some(item => item.statsFrom)) {
      throw new Error('Declare statsFrom projections before requesting a page summary');
    }
    this.statsFromPageSummary = true;
    return this;
  }

  /** Each reverse aggregate owns its filters, grouping, measures and per-parent page. */
  statsFrom(
    relationName: string,
    alias: string,
    query: SelectQuery,
    singleResult = false,
    operation?: QueryOperation,
  ): this {
    if (this.relationAggregates.some(item => item.alias === alias)) {
      throw new Error('Duplicate statsFrom alias');
    }
    const projection: RelationAggregate = {
      relationName, alias, query: query.clone(), singleResult, operation, statsFrom: true,
    };
    if (!projection.query.aggregateItems.length) projection.query.aggregate('Count', 'id', alias);
    validateStatsFrom(projection);
    this.relationAggregates.push(projection);
    return this;
  }

  order(orderBy: OrderBy): this {
    this.orderItems.push(orderBy);
    return this;
  }

  select(items: string[]): this {
    this.selectItems.push(...items);
    return this;
  }

  enableAggregationCacheFor(cacheExpiredMillis: number): this {
    this.aggregationCache = AggregationCacheOptions.enabled(cacheExpiredMillis);
    return this;
  }

  propagateAggregationCache(cacheExpiredMillis: number): this {
    if (!this.aggregationCache) {
      this.aggregationCache = AggregationCacheOptions.enabled(0);
    }
    this.aggregationCache.propagate(cacheExpiredMillis);
    return this;
  }

  aggregate(functionName: string, field: string, alias: string): this {
    this.aggregateItems.push({ function: functionName, field, alias });
    return this;
  }

  groupBy(item: string, alias?: string): this {
    if (alias !== undefined) {
      if (typeof alias !== 'string' || !alias.trim()) throw new TypeError('Group alias must be a non-empty string');
      const existing = this.groupByAliases?.[item];
      if (existing !== undefined && existing !== alias) throw new Error('Grouping field already has a different alias');
      this.groupByAliases ??= Object.create(null) as Record<string, string>;
      this.groupByAliases[item] = alias;
    }
    this.groupByItems.push(item);
    return this;
  }
}

import type {EntityVersion} from './mutation-version';

export class MutationQuery {
  constructor(
    public entity: string,
    public action: "Create" | "Update" | "Delete" | "Recover",
    public payload: any,
    public id?: any,
    public comment?: string,
    public expectedVersion?: EntityVersion,
  ) {}
}
