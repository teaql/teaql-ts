import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { MemberAccount } from '../models/MemberAccount';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class MemberAccountRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("MemberAccount");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "MemberAccount" {
        return "MemberAccount";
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

    purpose(p: string): ExecutableMemberAccountRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableMemberAccountRequest(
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
        this.query.select([MemberAccount.__teaqlFields.ID_PROPERTY.member, MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member, MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member, MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, MemberAccount.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([MemberAccount.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }


    selectMemberCode(): this {
        this.query.select([MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([MemberAccount.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectRetailGroupWith(request: { readonly entityName: "RetailGroup"; toQuery(): SelectQuery }): this {
        this.query.select([MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member]);
        this.query.relationQuery(
            MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member, request.toQuery(), MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectRetailGroupWith", relation: MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member });
        return this;
    }

    withRetailGroupMatching(request: { readonly entityName: "RetailGroup"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutRetailGroupMatching(request: { readonly entityName: "RetailGroup"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectSalesOrderListWith(request: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "salesOrderList", request.toQuery(), "id", "memberAccount", true,
            { kind: "relation-select", method: "selectSalesOrderListWith", relation: "salesOrderList" });
        return this;
    }

    haveSalesOrders(): this {
        return this.withSalesOrderListMatching({
            entityName: "SalesOrder",
            toQuery: () => new SelectQuery("SalesOrder"),
        });
    }

    haveNoSalesOrders(): this {
        return this.withoutSalesOrderListMatching({
            entityName: "SalesOrder",
            toQuery: () => new SelectQuery("SalesOrder"),
        });
    }

    withSalesOrderListMatching(request: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "memberAccount",
                },
            },
        });
        return this;
    }

    withoutSalesOrderListMatching(request: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "memberAccount",
                },
            },
        });
        return this;
    }

    countSalesOrders(): this {
        return this.countSalesOrdersAs("countSalesOrders");
    }

    countSalesOrdersAs(alias: string): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        this.countSalesOrdersWith(alias, { entityName: "SalesOrder", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countSalesOrdersAs", relation: "salesOrderList", alias };
        return this;
    }

    countSalesOrdersWith(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "relation-count", method: "countSalesOrdersWith", relation: "salesOrderList", alias });
        return this;
    }

    minTotalMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.minTotalMinorOfSalesOrdersAs(
            "minOfTotalMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    minTotalMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "totalMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "minTotalMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    maxTotalMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.maxTotalMinorOfSalesOrdersAs(
            "maxOfTotalMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    maxTotalMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "totalMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "maxTotalMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    sumTotalMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.sumTotalMinorOfSalesOrdersAs(
            "sumOfTotalMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    sumTotalMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "totalMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "sumTotalMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    avgTotalMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.avgTotalMinorOfSalesOrdersAs(
            "avgOfTotalMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    avgTotalMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "totalMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "avgTotalMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    standardDeviationTotalMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.standardDeviationTotalMinorOfSalesOrdersAs(
            "standardDeviationOfTotalMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    standardDeviationTotalMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "totalMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationTotalMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationTotalMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationTotalMinorOfSalesOrdersAs(
            "squareRootOfPopulationStandardDeviationOfTotalMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationTotalMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "totalMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationTotalMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    sampleVarianceTotalMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceTotalMinorOfSalesOrdersAs(
            "sampleVarianceOfTotalMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    sampleVarianceTotalMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "totalMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceTotalMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    samplePopulationVarianceTotalMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceTotalMinorOfSalesOrdersAs(
            "samplePopulationVarianceOfTotalMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    samplePopulationVarianceTotalMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "totalMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceTotalMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    minCostMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.minCostMinorOfSalesOrdersAs(
            "minOfCostMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    minCostMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "costMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "minCostMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    maxCostMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.maxCostMinorOfSalesOrdersAs(
            "maxOfCostMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    maxCostMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "costMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "maxCostMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    sumCostMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.sumCostMinorOfSalesOrdersAs(
            "sumOfCostMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    sumCostMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "costMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "sumCostMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    avgCostMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.avgCostMinorOfSalesOrdersAs(
            "avgOfCostMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    avgCostMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "costMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "avgCostMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    standardDeviationCostMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.standardDeviationCostMinorOfSalesOrdersAs(
            "standardDeviationOfCostMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    standardDeviationCostMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "costMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationCostMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationCostMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationCostMinorOfSalesOrdersAs(
            "squareRootOfPopulationStandardDeviationOfCostMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationCostMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "costMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationCostMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    sampleVarianceCostMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceCostMinorOfSalesOrdersAs(
            "sampleVarianceOfCostMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    sampleVarianceCostMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "costMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceCostMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }
    samplePopulationVarianceCostMinorOfSalesOrders(): this {
        const query = new SelectQuery("SalesOrder").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceCostMinorOfSalesOrdersAs(
            "samplePopulationVarianceOfCostMinorOfSalesOrders", { entityName: "SalesOrder", toQuery: () => query });
    }

    samplePopulationVarianceCostMinorOfSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "costMinor", alias);
        this.query.relationAggregate("salesOrderList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceCostMinorOfSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }

    withStatsFromPageSummary(): this {
        if (!("withStatsFromPageSummary" in this.query) || typeof this.query.withStatsFromPageSummary !== "function") {
            throw new Error("Page summaries require a TeaQL runtime with SelectQuery.withStatsFromPageSummary");
        }
        this.query.withStatsFromPageSummary();
        return this;
    }

    statsFromSalesOrders(child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        return this.statsFromSalesOrdersAs("refinements", child);
    }

    statsFromSalesOrdersAs(alias: string, child: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }, singleResult = false): this {
        if (alias.startsWith("_") || alias in MemberAccount.prototype) {
            throw new Error("statsFrom alias conflicts with a reserved entity member: " + alias);
        }
        // Older runtimes can still consume ordinary generated requests.
        if (!("statsFrom" in this.query) || typeof this.query.statsFrom !== "function") {
            throw new Error("Grouped relation statistics require a TeaQL runtime with SelectQuery.statsFrom");
        }
        this.query.statsFrom("salesOrderList", alias, child.toQuery(), singleResult,
            { kind: "aggregate", method: "statsFromSalesOrdersAs", relation: "salesOrderList", alias });
        return this;
    }

        withIdIs(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [MemberAccount.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [MemberAccount.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [MemberAccount.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [MemberAccount.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByRetailGroup(val: any): this {
            this.filters.push({ [MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByRetailGroupIn(...vals: any[]): this {
            this.filters.push({ [MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRetailGroupIsKnown(): this {
            this.filters.push({ [MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRetailGroupIsUnknown(): this {
            this.filters.push({ [MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withMemberCodeContaining(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withMemberCodeIs(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withMemberCodeIsNot(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withMemberCodeIn(...vals: string[]): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withMemberCodeNotIn(...vals: string[]): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withMemberCodeGreaterThan(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withMemberCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withMemberCodeLessThan(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withMemberCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withMemberCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withMemberCodeIsKnown(): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withMemberCodeIsUnknown(): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withMemberCodeNotContaining(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withMemberCodeStartingWith(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withMemberCodeNotStartingWith(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withMemberCodeEndingWith(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withMemberCodeNotEndingWith(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withMemberCodeSoundingLike(val: string): this {
            this.filters.push({ [MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [MemberAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [MemberAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [MemberAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [MemberAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [MemberAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(MemberAccount.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(MemberAccount.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }


    orderByMemberCodeAscending(): this {
        this.query.orderBy(MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByMemberCodeDescending(): this {
        this.query.orderBy(MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(MemberAccount.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(MemberAccount.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(MemberAccount.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(MemberAccount.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByRetailGroup(): this {
        this.query.groupBy(MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member);
        return this;
    }

    groupByRetailGroupAs(retName: string): this {
        this.query.groupBy(MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member, retName);
        return this;
    }
    groupByMemberCode(): this {
        this.query.groupBy(MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member);
        return this;
    }

    groupByMemberCodeAs(retName: string): this {
        this.query.groupBy(MemberAccount.__teaqlFields.MEMBER_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(MemberAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(MemberAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(MemberAccount.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(MemberAccount.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByRetailGroupAs(
        facetName: string,
        request: { readonly entityName: "RetailGroup"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByRetailGroupAs", relation: MemberAccount.__teaqlFields.RETAIL_GROUP_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<MemberAccount>> {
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
            row instanceof MemberAccount
                ? row
                : MemberAccount.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<MemberAccount>(data,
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
    ): Promise<SmartList<MemberAccount>> {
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
        const data = new SmartList<MemberAccount>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof MemberAccount
                ? row
                : MemberAccount.fromRecord(row as Record<string, unknown>, new EntityRoot())),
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

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<MemberAccount> {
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
                    yield entity instanceof MemberAccount
                        ? entity
                        : MemberAccount.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableMemberAccountRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<MemberAccount>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<MemberAccount>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<MemberAccount> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return MemberAccount.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<MemberAccount>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<MemberAccount> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<MemberAccount | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}