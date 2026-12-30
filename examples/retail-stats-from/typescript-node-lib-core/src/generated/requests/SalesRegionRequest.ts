import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { SalesRegion } from '../models/SalesRegion';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class SalesRegionRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("SalesRegion");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "SalesRegion" {
        return "SalesRegion";
    }

    comment(c: string): this {
        this.query.comment(c);
        this._comment = c;
        return this;
    }

    filterByJson(source: unknown, warn?: (warning: DynamicSearchWarning) => void): this {
        const base = this.query.clone();
        if (this.filters.length > 0) base.filter({ "$and": this.filters });
        const merged = mergeGeneratedScalarSearch(base, source, GENERATED_SEARCH_MODELS, warn);
        this.query = merged.query as SelectQuery;
        this.filters = this.query.filterCondition ? [this.query.filterCondition] : [];
        this._dynamicSearchWarnings.push(...merged.warnings);
        return this;
    }

    get dynamicSearchWarnings(): readonly DynamicSearchWarning[] {
        return this._dynamicSearchWarnings.map(warning => ({ ...warning }));
    }

    purpose(p: string): ExecutableSalesRegionRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableSalesRegionRequest(
            (context) => context.withQueryRequest(this.query, () => this.executeForListInternal(context)),
            (context) => context.withQueryRequest(this.query, () => this.executeForRowsInternal(context)),
            (context, chunkSize) => this.executeForStreamInternal(context, chunkSize),
            () => this.limit(1),
            (c) => this.comment(c),
            () => this.ensureIntent());
    }

    optimizeForContinuousPageFetch(): this {
        this.query.optimizeForContinuousPageFetch();
        return this;
    }

    optimizeForContinuousPageFetchWith(namespace: string, ttlSeconds: number): this {
        this.query.optimizeForContinuousPageFetchWith(namespace, ttlSeconds);
        return this;
    }

    optimizePaginationWithIdSet(): this {
        this.query.optimizePaginationWithIdSet();
        return this;
    }

    optimizePaginationWithIdSetConfig(namespace: string, ttlSeconds: number, maxIds: number): this {
        this.query.optimizePaginationWithIdSetConfig(namespace, ttlSeconds, maxIds);
        return this;
    }

    topNProbeParentThreshold(threshold: number): this {
        this.query.topNProbeParentThreshold(threshold);
        return this;
    }

    limit(n: number): this {
        this.query.limit(n);
        return this;
    }

    offset(n: number): this {
        this.query.offset(n);
        return this;
    }

    toQuery(): SelectQuery {
        if (this.filters.length > 0) {
            this.query.filter({ "$and": this.filters });
        }
        return this.query;
    }

    withDeletedRows(): this {
        this.query.withDeletedRows();
        this.filters = this.filters.filter(filter => !("version" in filter));
        return this;
    }

    deletedRowsOnly(): this {
        this.withDeletedRows();
        this.query.deletedRowsOnly();
        this.filters.push({ version: { "$lte": -1 } });
        return this;
    }

    selectSelfFields(): this {
        this.query.select([SalesRegion.__teaqlFields.ID_PROPERTY.member, SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member, SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member, SalesRegion.__teaqlFields.NAME_PROPERTY.member, SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member, SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member, SalesRegion.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([SalesRegion.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }


    selectRegionCode(): this {
        this.query.select([SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]);
        return this;
    }

    selectName(): this {
        this.query.select([SalesRegion.__teaqlFields.NAME_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([SalesRegion.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectRetailGroupWith(request: { readonly entityName: "RetailGroup"; toQuery(): SelectQuery }): this {
        this.query.select([SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member]);
        this.query.relationQuery(
            SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member, request.toQuery(), SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectRetailGroupWith", relation: SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member });
        return this;
    }

    withRetailGroupMatching(request: { readonly entityName: "RetailGroup"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutRetailGroupMatching(request: { readonly entityName: "RetailGroup"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectRetailStoreListWith(request: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "retailStoreList", request.toQuery(), "id", "salesRegion", true,
            { kind: "relation-select", method: "selectRetailStoreListWith", relation: "retailStoreList" });
        return this;
    }

    haveRetailStores(): this {
        return this.withRetailStoreListMatching({
            entityName: "RetailStore",
            toQuery: () => new SelectQuery("RetailStore"),
        });
    }

    haveNoRetailStores(): this {
        return this.withoutRetailStoreListMatching({
            entityName: "RetailStore",
            toQuery: () => new SelectQuery("RetailStore"),
        });
    }

    withRetailStoreListMatching(request: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "salesRegion",
                },
            },
        });
        return this;
    }

    withoutRetailStoreListMatching(request: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "salesRegion",
                },
            },
        });
        return this;
    }

    countRetailStores(): this {
        return this.countRetailStoresAs("countRetailStores");
    }

    countRetailStoresAs(alias: string): this {
        const query = new SelectQuery("RetailStore").filter({ version: { "$gte": 1 } });
        this.countRetailStoresWith(alias, { entityName: "RetailStore", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countRetailStoresAs", relation: "retailStoreList", alias };
        return this;
    }

    countRetailStoresWith(alias: string, child: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("retailStoreList", alias, query, true,
            { kind: "relation-count", method: "countRetailStoresWith", relation: "retailStoreList", alias });
        return this;
    }

    minFloorSqmOfRetailStores(): this {
        const query = new SelectQuery("RetailStore").filter({ version: { "$gte": 1 } });
        return this.minFloorSqmOfRetailStoresAs(
            "minOfFloorSqmOfRetailStores", { entityName: "RetailStore", toQuery: () => query });
    }

    minFloorSqmOfRetailStoresAs(alias: string, child: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "floorSqm", alias);
        this.query.relationAggregate("retailStoreList", alias, query, true,
            { kind: "aggregate", method: "minFloorSqmOfRetailStoresAs", relation: "retailStoreList", alias });
        return this;
    }
    maxFloorSqmOfRetailStores(): this {
        const query = new SelectQuery("RetailStore").filter({ version: { "$gte": 1 } });
        return this.maxFloorSqmOfRetailStoresAs(
            "maxOfFloorSqmOfRetailStores", { entityName: "RetailStore", toQuery: () => query });
    }

    maxFloorSqmOfRetailStoresAs(alias: string, child: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "floorSqm", alias);
        this.query.relationAggregate("retailStoreList", alias, query, true,
            { kind: "aggregate", method: "maxFloorSqmOfRetailStoresAs", relation: "retailStoreList", alias });
        return this;
    }
    sumFloorSqmOfRetailStores(): this {
        const query = new SelectQuery("RetailStore").filter({ version: { "$gte": 1 } });
        return this.sumFloorSqmOfRetailStoresAs(
            "sumOfFloorSqmOfRetailStores", { entityName: "RetailStore", toQuery: () => query });
    }

    sumFloorSqmOfRetailStoresAs(alias: string, child: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "floorSqm", alias);
        this.query.relationAggregate("retailStoreList", alias, query, true,
            { kind: "aggregate", method: "sumFloorSqmOfRetailStoresAs", relation: "retailStoreList", alias });
        return this;
    }
    avgFloorSqmOfRetailStores(): this {
        const query = new SelectQuery("RetailStore").filter({ version: { "$gte": 1 } });
        return this.avgFloorSqmOfRetailStoresAs(
            "avgOfFloorSqmOfRetailStores", { entityName: "RetailStore", toQuery: () => query });
    }

    avgFloorSqmOfRetailStoresAs(alias: string, child: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "floorSqm", alias);
        this.query.relationAggregate("retailStoreList", alias, query, true,
            { kind: "aggregate", method: "avgFloorSqmOfRetailStoresAs", relation: "retailStoreList", alias });
        return this;
    }
    standardDeviationFloorSqmOfRetailStores(): this {
        const query = new SelectQuery("RetailStore").filter({ version: { "$gte": 1 } });
        return this.standardDeviationFloorSqmOfRetailStoresAs(
            "standardDeviationOfFloorSqmOfRetailStores", { entityName: "RetailStore", toQuery: () => query });
    }

    standardDeviationFloorSqmOfRetailStoresAs(alias: string, child: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "floorSqm", alias);
        this.query.relationAggregate("retailStoreList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationFloorSqmOfRetailStoresAs", relation: "retailStoreList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationFloorSqmOfRetailStores(): this {
        const query = new SelectQuery("RetailStore").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationFloorSqmOfRetailStoresAs(
            "squareRootOfPopulationStandardDeviationOfFloorSqmOfRetailStores", { entityName: "RetailStore", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationFloorSqmOfRetailStoresAs(alias: string, child: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "floorSqm", alias);
        this.query.relationAggregate("retailStoreList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationFloorSqmOfRetailStoresAs", relation: "retailStoreList", alias });
        return this;
    }
    sampleVarianceFloorSqmOfRetailStores(): this {
        const query = new SelectQuery("RetailStore").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceFloorSqmOfRetailStoresAs(
            "sampleVarianceOfFloorSqmOfRetailStores", { entityName: "RetailStore", toQuery: () => query });
    }

    sampleVarianceFloorSqmOfRetailStoresAs(alias: string, child: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "floorSqm", alias);
        this.query.relationAggregate("retailStoreList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceFloorSqmOfRetailStoresAs", relation: "retailStoreList", alias });
        return this;
    }
    samplePopulationVarianceFloorSqmOfRetailStores(): this {
        const query = new SelectQuery("RetailStore").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceFloorSqmOfRetailStoresAs(
            "samplePopulationVarianceOfFloorSqmOfRetailStores", { entityName: "RetailStore", toQuery: () => query });
    }

    samplePopulationVarianceFloorSqmOfRetailStoresAs(alias: string, child: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "floorSqm", alias);
        this.query.relationAggregate("retailStoreList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceFloorSqmOfRetailStoresAs", relation: "retailStoreList", alias });
        return this;
    }

    withStatsFromPageSummary(): this {
        if (!("withStatsFromPageSummary" in this.query) || typeof this.query.withStatsFromPageSummary !== "function") {
            throw new Error("Page summaries require a TeaQL runtime with SelectQuery.withStatsFromPageSummary");
        }
        this.query.withStatsFromPageSummary();
        return this;
    }

    statsFromRetailStores(child: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        return this.statsFromRetailStoresAs("refinements", child);
    }

    statsFromRetailStoresAs(alias: string, child: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }, singleResult = false): this {
        if (alias.startsWith("_") || alias in SalesRegion.prototype) {
            throw new Error("statsFrom alias conflicts with a reserved entity member: " + alias);
        }
        // Older runtimes can still consume ordinary generated requests.
        if (!("statsFrom" in this.query) || typeof this.query.statsFrom !== "function") {
            throw new Error("Grouped relation statistics require a TeaQL runtime with SelectQuery.statsFrom");
        }
        this.query.statsFrom("retailStoreList", alias, child.toQuery(), singleResult,
            { kind: "aggregate", method: "statsFromRetailStoresAs", relation: "retailStoreList", alias });
        return this;
    }

        withIdIs(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByRetailGroup(val: any): this {
            this.filters.push({ [SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByRetailGroupIn(...vals: any[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRetailGroupIsKnown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRetailGroupIsUnknown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withRegionCodeContaining(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withRegionCodeIs(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withRegionCodeIsNot(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withRegionCodeIn(...vals: string[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRegionCodeNotIn(...vals: string[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withRegionCodeGreaterThan(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withRegionCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withRegionCodeLessThan(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withRegionCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withRegionCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withRegionCodeIsKnown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRegionCodeIsUnknown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withRegionCodeNotContaining(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withRegionCodeStartingWith(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withRegionCodeNotStartingWith(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withRegionCodeEndingWith(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withRegionCodeNotEndingWith(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withRegionCodeSoundingLike(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withNameContaining(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withNameIs(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withNameIsNot(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withNameIn(...vals: string[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withNameNotIn(...vals: string[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withNameGreaterThan(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withNameGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withNameLessThan(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withNameLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withNameBetween(lower: string, upper: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withNameIsKnown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withNameIsUnknown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withNameNotContaining(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withNameStartingWith(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withNameNotStartingWith(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withNameEndingWith(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withNameNotEndingWith(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withNameSoundingLike(val: string): this {
            this.filters.push({ [SalesRegion.__teaqlFields.NAME_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [SalesRegion.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [SalesRegion.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [SalesRegion.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(SalesRegion.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(SalesRegion.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }


    orderByRegionCodeAscending(): this {
        this.query.orderBy(SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByRegionCodeDescending(): this {
        this.query.orderBy(SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByNameAscending(): this {
        this.query.orderBy(SalesRegion.__teaqlFields.NAME_PROPERTY.member, "asc");
        return this;
    }

    orderByNameDescending(): this {
        this.query.orderBy(SalesRegion.__teaqlFields.NAME_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(SalesRegion.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(SalesRegion.__teaqlFields.VERSION_PROPERTY.member, "desc");
        return this;
    }


    // --- Aggregations ---
    count(): this {
        this.query.aggregate("Count", "id", "count");
        this._pageCountAlias = "count";
        this._pageCountMethod = "count";
        return this;
    }

    countAs(retName: string): this {
        this.query.aggregate("Count", "id", retName);
        this._pageCountAlias = retName;
        this._pageCountMethod = "countAs";
        return this;
    }


    // --- Group By ---
    groupById(): this {
        this.query.groupBy(SalesRegion.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(SalesRegion.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByRetailGroup(): this {
        this.query.groupBy(SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member);
        return this;
    }

    groupByRetailGroupAs(retName: string): this {
        this.query.groupBy(SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member, retName);
        return this;
    }
    groupByRegionCode(): this {
        this.query.groupBy(SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member);
        return this;
    }

    groupByRegionCodeAs(retName: string): this {
        this.query.groupBy(SalesRegion.__teaqlFields.REGION_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByName(): this {
        this.query.groupBy(SalesRegion.__teaqlFields.NAME_PROPERTY.member);
        return this;
    }

    groupByNameAs(retName: string): this {
        this.query.groupBy(SalesRegion.__teaqlFields.NAME_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(SalesRegion.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(SalesRegion.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(SalesRegion.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(SalesRegion.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByRetailGroupAs(
        facetName: string,
        request: { readonly entityName: "RetailGroup"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByRetailGroupAs", relation: SalesRegion.__teaqlFields.RETAIL_GROUP_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<SalesRegion>> {
        this.ensureIntent();
        if (this.query.groupByItems.length > 0) throw new Error("Grouped projections require executeForRows");
        if (this._pageCountAlias !== undefined) return this.executeCountedListInternal(context);
        if (this.filters.length > 0) {
            this.query.filter({ "$and": this.filters });
        }

        const service = context.requireResource<TeaQLDataService>("dataService");
        const rows = await service.executeQuery(context.prepareQuery(this.query));
        const aggregateOnly = this.query.aggregateItems.length > 0 && this.query.groupByItems.length === 0;
        const data = aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof SalesRegion
                ? row
                : SalesRegion.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<SalesRegion>(data,
            rows instanceof SmartList ? { summary: rows.summary } : {});
        if (aggregateOnly && rows[0]) Object.assign(result.aggregations, rows[0]);

        if (this.query.facets.length > 0) {
            result.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), this.query, this.query.facets);
        }

        return result;
    }

    private async executeForRowsInternal(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        if (this.filters.length > 0) this.query.filter({ "$and": this.filters });
        const service = context.requireResource<TeaQLDataService>("dataService");
        const rows = await service.executeQuery(context.prepareQuery(this.query)) as Record<string, unknown>[];
        return new SmartList<Record<string, unknown>>(rows,
            rows instanceof SmartList ? { summary: rows.summary } : {});
    }

    private async executeCountedListInternal(
        context: UserContext,
    ): Promise<SmartList<SalesRegion>> {
        this.ensureIntent();
        if (this.filters.length > 0) this.query.filter({ "$and": this.filters });
        const service = context.requireResource<TeaQLDataService>("dataService");
        const preparedQuery = context.prepareQuery(this.query);
        const useIdSet = preparedQuery.localIdSetPaginationOptions() !== undefined;
        const countOperation = { kind: "named-count" as const,
            method: this._pageCountMethod ?? "count",
            ...(this._pageCountMethod === "countAs" ? { alias: this._pageCountAlias } : {}) };
        const totalCountBeforeRows = useIdSet ? undefined : await service.executeCount(
            preparedQuery, this._pageCountAlias, countOperation);
        const pageQuery = preparedQuery.clone();
        // A page count describes the full filtered set, not an aggregate-only page row.
        pageQuery.aggregateItems = pageQuery.aggregateItems.filter(item =>
            !(String(item.function).toLowerCase() === "count" && item.alias === this._pageCountAlias));
        const rows = await service.executeQuery(pageQuery);
        const totalCount = useIdSet && context.idSetPaginationCountAccuracy === "EXACT"
            ? context.idSetPaginationCount!
            : (totalCountBeforeRows ?? await service.executeCount(preparedQuery, this._pageCountAlias, countOperation));
        const aggregateOnly = pageQuery.aggregateItems.length > 0;
        const data = new SmartList<SalesRegion>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof SalesRegion
                ? row
                : SalesRegion.fromRecord(row as Record<string, unknown>, new EntityRoot())),
            rows instanceof SmartList ? { summary: rows.summary } : {});
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<SalesRegion> {
        this.ensureIntent();
        if (this.filters.length > 0) this.query.filter({ "$and": this.filters });
        const service = context.requireResource<TeaQLDataService>("dataService");
        const preparedQuery = context.prepareQuery(this.query);
        if (preparedQuery.aggregateItems.length > 0 || preparedQuery.groupByItems.length > 0) {
            throw new Error("Entity streams require entity rows; use a record or aggregation query");
        }
        // Prepare Context and capture the runtime request before returning a lazy iterator.
        const chunks = service.executeForStream(preparedQuery, chunkSize);
        return (async function* () {
            for await (const chunk of chunks) {
                for (const entity of chunk) {
                    yield entity instanceof SalesRegion
                        ? entity
                        : SalesRegion.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableSalesRegionRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<SalesRegion>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<SalesRegion>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<SalesRegion> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return SalesRegion.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<SalesRegion>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<SalesRegion> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<SalesRegion | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}