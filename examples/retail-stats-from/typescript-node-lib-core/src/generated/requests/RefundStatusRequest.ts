import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { RefundStatus } from '../models/RefundStatus';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class RefundStatusRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("RefundStatus");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "RefundStatus" {
        return "RefundStatus";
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

    purpose(p: string): ExecutableRefundStatusRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableRefundStatusRequest(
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
        this.query.select([RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member, RefundStatus.__teaqlFields.ID_PROPERTY.member, RefundStatus.__teaqlFields.NAME_PROPERTY.member, RefundStatus.__teaqlFields.CODE_PROPERTY.member, RefundStatus.__teaqlFields.COLOR_PROPERTY.member, RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, RefundStatus.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([RefundStatus.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }

    selectName(): this {
        this.query.select([RefundStatus.__teaqlFields.NAME_PROPERTY.member]);
        return this;
    }

    selectCode(): this {
        this.query.select([RefundStatus.__teaqlFields.CODE_PROPERTY.member]);
        return this;
    }

    selectColor(): this {
        this.query.select([RefundStatus.__teaqlFields.COLOR_PROPERTY.member]);
        return this;
    }

    selectDisplayOrder(): this {
        this.query.select([RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member]);
        return this;
    }

    selectProgress(): this {
        this.query.select([RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([RefundStatus.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectRetailGroupWith(request: { readonly entityName: "RetailGroup"; toQuery(): SelectQuery }): this {
        this.query.select([RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member]);
        this.query.relationQuery(
            RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member, request.toQuery(), RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectRetailGroupWith", relation: RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member });
        return this;
    }

    withRetailGroupMatching(request: { readonly entityName: "RetailGroup"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutRetailGroupMatching(request: { readonly entityName: "RetailGroup"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectReturnCreditListWith(request: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "returnCreditList", request.toQuery(), "id", "refundStatus", true,
            { kind: "relation-select", method: "selectReturnCreditListWith", relation: "returnCreditList" });
        return this;
    }

    haveReturnCredits(): this {
        return this.withReturnCreditListMatching({
            entityName: "ReturnCredit",
            toQuery: () => new SelectQuery("ReturnCredit"),
        });
    }

    haveNoReturnCredits(): this {
        return this.withoutReturnCreditListMatching({
            entityName: "ReturnCredit",
            toQuery: () => new SelectQuery("ReturnCredit"),
        });
    }

    withReturnCreditListMatching(request: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "refundStatus",
                },
            },
        });
        return this;
    }

    withoutReturnCreditListMatching(request: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "refundStatus",
                },
            },
        });
        return this;
    }

    countReturnCredits(): this {
        return this.countReturnCreditsAs("countReturnCredits");
    }

    countReturnCreditsAs(alias: string): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        this.countReturnCreditsWith(alias, { entityName: "ReturnCredit", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countReturnCreditsAs", relation: "returnCreditList", alias };
        return this;
    }

    countReturnCreditsWith(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "relation-count", method: "countReturnCreditsWith", relation: "returnCreditList", alias });
        return this;
    }

    minReturnedUnitsOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.minReturnedUnitsOfReturnCreditsAs(
            "minOfReturnedUnitsOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    minReturnedUnitsOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "returnedUnits", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "minReturnedUnitsOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    maxReturnedUnitsOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.maxReturnedUnitsOfReturnCreditsAs(
            "maxOfReturnedUnitsOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    maxReturnedUnitsOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "returnedUnits", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "maxReturnedUnitsOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    sumReturnedUnitsOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.sumReturnedUnitsOfReturnCreditsAs(
            "sumOfReturnedUnitsOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    sumReturnedUnitsOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "returnedUnits", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "sumReturnedUnitsOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    avgReturnedUnitsOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.avgReturnedUnitsOfReturnCreditsAs(
            "avgOfReturnedUnitsOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    avgReturnedUnitsOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "returnedUnits", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "avgReturnedUnitsOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    standardDeviationReturnedUnitsOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.standardDeviationReturnedUnitsOfReturnCreditsAs(
            "standardDeviationOfReturnedUnitsOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    standardDeviationReturnedUnitsOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "returnedUnits", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationReturnedUnitsOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationReturnedUnitsOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationReturnedUnitsOfReturnCreditsAs(
            "squareRootOfPopulationStandardDeviationOfReturnedUnitsOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationReturnedUnitsOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "returnedUnits", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationReturnedUnitsOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    sampleVarianceReturnedUnitsOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceReturnedUnitsOfReturnCreditsAs(
            "sampleVarianceOfReturnedUnitsOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    sampleVarianceReturnedUnitsOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "returnedUnits", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceReturnedUnitsOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    samplePopulationVarianceReturnedUnitsOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceReturnedUnitsOfReturnCreditsAs(
            "samplePopulationVarianceOfReturnedUnitsOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    samplePopulationVarianceReturnedUnitsOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "returnedUnits", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceReturnedUnitsOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    minRefundMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.minRefundMinorOfReturnCreditsAs(
            "minOfRefundMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    minRefundMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "refundMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "minRefundMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    maxRefundMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.maxRefundMinorOfReturnCreditsAs(
            "maxOfRefundMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    maxRefundMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "refundMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "maxRefundMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    sumRefundMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.sumRefundMinorOfReturnCreditsAs(
            "sumOfRefundMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    sumRefundMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "refundMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "sumRefundMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    avgRefundMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.avgRefundMinorOfReturnCreditsAs(
            "avgOfRefundMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    avgRefundMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "refundMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "avgRefundMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    standardDeviationRefundMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.standardDeviationRefundMinorOfReturnCreditsAs(
            "standardDeviationOfRefundMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    standardDeviationRefundMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "refundMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationRefundMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationRefundMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationRefundMinorOfReturnCreditsAs(
            "squareRootOfPopulationStandardDeviationOfRefundMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationRefundMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "refundMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationRefundMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    sampleVarianceRefundMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceRefundMinorOfReturnCreditsAs(
            "sampleVarianceOfRefundMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    sampleVarianceRefundMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "refundMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceRefundMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    samplePopulationVarianceRefundMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceRefundMinorOfReturnCreditsAs(
            "samplePopulationVarianceOfRefundMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    samplePopulationVarianceRefundMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "refundMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceRefundMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    minRecoveredCostMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.minRecoveredCostMinorOfReturnCreditsAs(
            "minOfRecoveredCostMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    minRecoveredCostMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "recoveredCostMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "minRecoveredCostMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    maxRecoveredCostMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.maxRecoveredCostMinorOfReturnCreditsAs(
            "maxOfRecoveredCostMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    maxRecoveredCostMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "recoveredCostMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "maxRecoveredCostMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    sumRecoveredCostMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.sumRecoveredCostMinorOfReturnCreditsAs(
            "sumOfRecoveredCostMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    sumRecoveredCostMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "recoveredCostMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "sumRecoveredCostMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    avgRecoveredCostMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.avgRecoveredCostMinorOfReturnCreditsAs(
            "avgOfRecoveredCostMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    avgRecoveredCostMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "recoveredCostMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "avgRecoveredCostMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    standardDeviationRecoveredCostMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.standardDeviationRecoveredCostMinorOfReturnCreditsAs(
            "standardDeviationOfRecoveredCostMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    standardDeviationRecoveredCostMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "recoveredCostMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationRecoveredCostMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationRecoveredCostMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationRecoveredCostMinorOfReturnCreditsAs(
            "squareRootOfPopulationStandardDeviationOfRecoveredCostMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationRecoveredCostMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "recoveredCostMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationRecoveredCostMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    sampleVarianceRecoveredCostMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceRecoveredCostMinorOfReturnCreditsAs(
            "sampleVarianceOfRecoveredCostMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    sampleVarianceRecoveredCostMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "recoveredCostMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceRecoveredCostMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }
    samplePopulationVarianceRecoveredCostMinorOfReturnCredits(): this {
        const query = new SelectQuery("ReturnCredit").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceRecoveredCostMinorOfReturnCreditsAs(
            "samplePopulationVarianceOfRecoveredCostMinorOfReturnCredits", { entityName: "ReturnCredit", toQuery: () => query });
    }

    samplePopulationVarianceRecoveredCostMinorOfReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "recoveredCostMinor", alias);
        this.query.relationAggregate("returnCreditList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceRecoveredCostMinorOfReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }

    withStatsFromPageSummary(): this {
        if (!("withStatsFromPageSummary" in this.query) || typeof this.query.withStatsFromPageSummary !== "function") {
            throw new Error("Page summaries require a TeaQL runtime with SelectQuery.withStatsFromPageSummary");
        }
        this.query.withStatsFromPageSummary();
        return this;
    }

    statsFromReturnCredits(child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        return this.statsFromReturnCreditsAs("refinements", child);
    }

    statsFromReturnCreditsAs(alias: string, child: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }, singleResult = false): this {
        if (alias.startsWith("_") || alias in RefundStatus.prototype) {
            throw new Error("statsFrom alias conflicts with a reserved entity member: " + alias);
        }
        // Older runtimes can still consume ordinary generated requests.
        if (!("statsFrom" in this.query) || typeof this.query.statsFrom !== "function") {
            throw new Error("Grouped relation statistics require a TeaQL runtime with SelectQuery.statsFrom");
        }
        this.query.statsFrom("returnCreditList", alias, child.toQuery(), singleResult,
            { kind: "aggregate", method: "statsFromReturnCreditsAs", relation: "returnCreditList", alias });
        return this;
    }

        filterByRetailGroup(val: any): this {
            this.filters.push({ [RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByRetailGroupIn(...vals: any[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRetailGroupIsKnown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRetailGroupIsUnknown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withIdIs(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withNameContaining(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withNameIs(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withNameIsNot(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withNameIn(...vals: string[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withNameNotIn(...vals: string[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withNameGreaterThan(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withNameGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withNameLessThan(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withNameLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withNameBetween(lower: string, upper: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withNameIsKnown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withNameIsUnknown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withNameNotContaining(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withNameStartingWith(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withNameNotStartingWith(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withNameEndingWith(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withNameNotEndingWith(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withNameSoundingLike(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.NAME_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCodeContaining(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withCodeIs(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCodeIsNot(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCodeIn(...vals: string[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCodeNotIn(...vals: string[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCodeGreaterThan(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCodeLessThan(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCodeIsKnown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCodeIsUnknown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withCodeNotContaining(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withCodeStartingWith(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withCodeNotStartingWith(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withCodeEndingWith(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withCodeNotEndingWith(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withCodeSoundingLike(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withColorContaining(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withColorIs(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withColorIsNot(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withColorIn(...vals: string[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withColorNotIn(...vals: string[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withColorGreaterThan(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withColorGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withColorLessThan(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withColorLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withColorBetween(lower: string, upper: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withColorIsKnown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withColorIsUnknown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withColorNotContaining(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withColorStartingWith(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withColorNotStartingWith(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withColorEndingWith(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withColorNotEndingWith(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withColorSoundingLike(val: string): this {
            this.filters.push({ [RefundStatus.__teaqlFields.COLOR_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withDisplayOrderIs(val: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withDisplayOrderIsNot(val: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withDisplayOrderIn(...vals: Decimal[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withDisplayOrderNotIn(...vals: Decimal[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withDisplayOrderGreaterThan(val: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withDisplayOrderGreaterThanOrEqualTo(val: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withDisplayOrderLessThan(val: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withDisplayOrderLessThanOrEqualTo(val: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withDisplayOrderBetween(lower: Decimal, upper: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withDisplayOrderIsKnown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withDisplayOrderIsUnknown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withProgressIs(val: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withProgressIsNot(val: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withProgressIn(...vals: Decimal[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withProgressNotIn(...vals: Decimal[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withProgressGreaterThan(val: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withProgressGreaterThanOrEqualTo(val: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withProgressLessThan(val: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withProgressLessThanOrEqualTo(val: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withProgressBetween(lower: Decimal, upper: Decimal): this {
            this.filters.push({ [RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withProgressIsKnown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withProgressIsUnknown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [RefundStatus.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [RefundStatus.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [RefundStatus.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [RefundStatus.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RefundStatus.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [RefundStatus.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RefundStatus.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [RefundStatus.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [RefundStatus.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }

    orderByNameAscending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.NAME_PROPERTY.member, "asc");
        return this;
    }

    orderByNameDescending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.NAME_PROPERTY.member, "desc");
        return this;
    }

    orderByCodeAscending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByCodeDescending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByColorAscending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.COLOR_PROPERTY.member, "asc");
        return this;
    }

    orderByColorDescending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.COLOR_PROPERTY.member, "desc");
        return this;
    }

    orderByDisplayOrderAscending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, "asc");
        return this;
    }

    orderByDisplayOrderDescending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, "desc");
        return this;
    }

    orderByProgressAscending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, "asc");
        return this;
    }

    orderByProgressDescending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(RefundStatus.__teaqlFields.VERSION_PROPERTY.member, "desc");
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

    minDisplayOrder(): this {
        return this.minDisplayOrderAs("minOfDisplayOrder");
    }

    minDisplayOrderAs(retName: string): this {
        this.query.aggregate("min", RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, retName);
        return this;
    }
    maxDisplayOrder(): this {
        return this.maxDisplayOrderAs("maxOfDisplayOrder");
    }

    maxDisplayOrderAs(retName: string): this {
        this.query.aggregate("max", RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, retName);
        return this;
    }
    sumDisplayOrder(): this {
        return this.sumDisplayOrderAs("sumOfDisplayOrder");
    }

    sumDisplayOrderAs(retName: string): this {
        this.query.aggregate("sum", RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, retName);
        return this;
    }
    avgDisplayOrder(): this {
        return this.avgDisplayOrderAs("avgOfDisplayOrder");
    }

    avgDisplayOrderAs(retName: string): this {
        this.query.aggregate("avg", RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, retName);
        return this;
    }
    standardDeviationDisplayOrder(): this {
        return this.standardDeviationDisplayOrderAs("standardDeviationOfDisplayOrder");
    }

    standardDeviationDisplayOrderAs(retName: string): this {
        this.query.aggregate("stddev", RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrder(): this {
        return this.squareRootOfPopulationStandardDeviationDisplayOrderAs("squareRootOfPopulationStandardDeviationOfDisplayOrder");
    }

    squareRootOfPopulationStandardDeviationDisplayOrderAs(retName: string): this {
        this.query.aggregate("stddev_pop", RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceDisplayOrder(): this {
        return this.sampleVarianceDisplayOrderAs("sampleVarianceOfDisplayOrder");
    }

    sampleVarianceDisplayOrderAs(retName: string): this {
        this.query.aggregate("var_samp", RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceDisplayOrder(): this {
        return this.samplePopulationVarianceDisplayOrderAs("samplePopulationVarianceOfDisplayOrder");
    }

    samplePopulationVarianceDisplayOrderAs(retName: string): this {
        this.query.aggregate("var_pop", RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, retName);
        return this;
    }
    minProgress(): this {
        return this.minProgressAs("minOfProgress");
    }

    minProgressAs(retName: string): this {
        this.query.aggregate("min", RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, retName);
        return this;
    }
    maxProgress(): this {
        return this.maxProgressAs("maxOfProgress");
    }

    maxProgressAs(retName: string): this {
        this.query.aggregate("max", RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, retName);
        return this;
    }
    sumProgress(): this {
        return this.sumProgressAs("sumOfProgress");
    }

    sumProgressAs(retName: string): this {
        this.query.aggregate("sum", RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, retName);
        return this;
    }
    avgProgress(): this {
        return this.avgProgressAs("avgOfProgress");
    }

    avgProgressAs(retName: string): this {
        this.query.aggregate("avg", RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, retName);
        return this;
    }
    standardDeviationProgress(): this {
        return this.standardDeviationProgressAs("standardDeviationOfProgress");
    }

    standardDeviationProgressAs(retName: string): this {
        this.query.aggregate("stddev", RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationProgress(): this {
        return this.squareRootOfPopulationStandardDeviationProgressAs("squareRootOfPopulationStandardDeviationOfProgress");
    }

    squareRootOfPopulationStandardDeviationProgressAs(retName: string): this {
        this.query.aggregate("stddev_pop", RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceProgress(): this {
        return this.sampleVarianceProgressAs("sampleVarianceOfProgress");
    }

    sampleVarianceProgressAs(retName: string): this {
        this.query.aggregate("var_samp", RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceProgress(): this {
        return this.samplePopulationVarianceProgressAs("samplePopulationVarianceOfProgress");
    }

    samplePopulationVarianceProgressAs(retName: string): this {
        this.query.aggregate("var_pop", RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, retName);
        return this;
    }

    // --- Group By ---
    groupByRetailGroup(): this {
        this.query.groupBy(RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member);
        return this;
    }

    groupByRetailGroupAs(retName: string): this {
        this.query.groupBy(RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member, retName);
        return this;
    }
    groupById(): this {
        this.query.groupBy(RefundStatus.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(RefundStatus.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByName(): this {
        this.query.groupBy(RefundStatus.__teaqlFields.NAME_PROPERTY.member);
        return this;
    }

    groupByNameAs(retName: string): this {
        this.query.groupBy(RefundStatus.__teaqlFields.NAME_PROPERTY.member, retName);
        return this;
    }
    groupByCode(): this {
        this.query.groupBy(RefundStatus.__teaqlFields.CODE_PROPERTY.member);
        return this;
    }

    groupByCodeAs(retName: string): this {
        this.query.groupBy(RefundStatus.__teaqlFields.CODE_PROPERTY.member, retName);
        return this;
    }
    groupByColor(): this {
        this.query.groupBy(RefundStatus.__teaqlFields.COLOR_PROPERTY.member);
        return this;
    }

    groupByColorAs(retName: string): this {
        this.query.groupBy(RefundStatus.__teaqlFields.COLOR_PROPERTY.member, retName);
        return this;
    }
    groupByDisplayOrder(): this {
        this.query.groupBy(RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member);
        return this;
    }

    groupByDisplayOrderAs(retName: string): this {
        this.query.groupBy(RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, retName);
        return this;
    }
    groupByProgress(): this {
        this.query.groupBy(RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member);
        return this;
    }

    groupByProgressAs(retName: string): this {
        this.query.groupBy(RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(RefundStatus.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(RefundStatus.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByRetailGroupAs(
        facetName: string,
        request: { readonly entityName: "RetailGroup"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByRetailGroupAs", relation: RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<RefundStatus>> {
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
            row instanceof RefundStatus
                ? row
                : RefundStatus.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<RefundStatus>(data,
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
    ): Promise<SmartList<RefundStatus>> {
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
        const data = new SmartList<RefundStatus>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof RefundStatus
                ? row
                : RefundStatus.fromRecord(row as Record<string, unknown>, new EntityRoot())),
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

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<RefundStatus> {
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
                    yield entity instanceof RefundStatus
                        ? entity
                        : RefundStatus.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableRefundStatusRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<RefundStatus>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<RefundStatus>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<RefundStatus> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return RefundStatus.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<RefundStatus>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<RefundStatus> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<RefundStatus | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}