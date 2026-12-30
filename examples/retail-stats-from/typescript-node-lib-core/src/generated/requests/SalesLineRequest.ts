import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { SalesLine } from '../models/SalesLine';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class SalesLineRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("SalesLine");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "SalesLine" {
        return "SalesLine";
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

    purpose(p: string): ExecutableSalesLineRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableSalesLineRequest(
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
        this.query.select([SalesLine.__teaqlFields.ID_PROPERTY.member, SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member, SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member, SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member, SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member, SalesLine.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([SalesLine.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }



    selectQuantity(): this {
        this.query.select([SalesLine.__teaqlFields.QUANTITY_PROPERTY.member]);
        return this;
    }

    selectUnitPriceMinor(): this {
        this.query.select([SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member]);
        return this;
    }

    selectDiscountMinor(): this {
        this.query.select([SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member]);
        return this;
    }

    selectLineAmountMinor(): this {
        this.query.select([SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member]);
        return this;
    }

    selectUnitCostMinor(): this {
        this.query.select([SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([SalesLine.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectSalesOrderWith(request: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        this.query.select([SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member]);
        this.query.relationQuery(
            SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member, request.toQuery(), SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectSalesOrderWith", relation: SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member });
        return this;
    }
    selectStockItemWith(request: { readonly entityName: "StockItem"; toQuery(): SelectQuery }): this {
        this.query.select([SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member]);
        this.query.relationQuery(
            SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member, request.toQuery(), SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectStockItemWith", relation: SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member });
        return this;
    }

    withSalesOrderMatching(request: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutSalesOrderMatching(request: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withStockItemMatching(request: { readonly entityName: "StockItem"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutStockItemMatching(request: { readonly entityName: "StockItem"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectReturnCreditListWith(request: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "returnCreditList", request.toQuery(), "id", "salesLine", true,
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
                    query: request.toQuery(), field: "salesLine",
                },
            },
        });
        return this;
    }

    withoutReturnCreditListMatching(request: { readonly entityName: "ReturnCredit"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "salesLine",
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
        if (alias.startsWith("_") || alias in SalesLine.prototype) {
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

        withIdIs(val: string): this {
            this.filters.push({ [SalesLine.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [SalesLine.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [SalesLine.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesLine.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [SalesLine.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesLine.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [SalesLine.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterBySalesOrder(val: any): this {
            this.filters.push({ [SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterBySalesOrderIn(...vals: any[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withSalesOrderIsKnown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withSalesOrderIsUnknown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByStockItem(val: any): this {
            this.filters.push({ [SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByStockItemIn(...vals: any[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withStockItemIsKnown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withStockItemIsUnknown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withQuantityIs(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.QUANTITY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withQuantityIsNot(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.QUANTITY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withQuantityIn(...vals: number[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.QUANTITY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withQuantityNotIn(...vals: number[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.QUANTITY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withQuantityGreaterThan(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.QUANTITY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withQuantityGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.QUANTITY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withQuantityLessThan(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.QUANTITY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withQuantityLessThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.QUANTITY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withQuantityBetween(lower: number, upper: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.QUANTITY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withQuantityIsKnown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.QUANTITY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withQuantityIsUnknown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.QUANTITY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUnitPriceMinorIs(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUnitPriceMinorIsNot(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUnitPriceMinorIn(...vals: number[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUnitPriceMinorNotIn(...vals: number[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUnitPriceMinorGreaterThan(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUnitPriceMinorGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUnitPriceMinorLessThan(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUnitPriceMinorLessThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUnitPriceMinorBetween(lower: number, upper: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUnitPriceMinorIsKnown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUnitPriceMinorIsUnknown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withDiscountMinorIs(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withDiscountMinorIsNot(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withDiscountMinorIn(...vals: number[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withDiscountMinorNotIn(...vals: number[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withDiscountMinorGreaterThan(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withDiscountMinorGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withDiscountMinorLessThan(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withDiscountMinorLessThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withDiscountMinorBetween(lower: number, upper: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withDiscountMinorIsKnown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withDiscountMinorIsUnknown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withLineAmountMinorIs(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withLineAmountMinorIsNot(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withLineAmountMinorIn(...vals: number[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withLineAmountMinorNotIn(...vals: number[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withLineAmountMinorGreaterThan(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withLineAmountMinorGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withLineAmountMinorLessThan(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withLineAmountMinorLessThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withLineAmountMinorBetween(lower: number, upper: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withLineAmountMinorIsKnown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withLineAmountMinorIsUnknown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUnitCostMinorIs(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUnitCostMinorIsNot(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUnitCostMinorIn(...vals: number[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUnitCostMinorNotIn(...vals: number[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUnitCostMinorGreaterThan(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUnitCostMinorGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUnitCostMinorLessThan(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUnitCostMinorLessThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUnitCostMinorBetween(lower: number, upper: number): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUnitCostMinorIsKnown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUnitCostMinorIsUnknown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [SalesLine.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [SalesLine.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [SalesLine.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }



    orderByQuantityAscending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, "asc");
        return this;
    }

    orderByQuantityDescending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, "desc");
        return this;
    }

    orderByUnitPriceMinorAscending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, "asc");
        return this;
    }

    orderByUnitPriceMinorDescending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, "desc");
        return this;
    }

    orderByDiscountMinorAscending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, "asc");
        return this;
    }

    orderByDiscountMinorDescending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, "desc");
        return this;
    }

    orderByLineAmountMinorAscending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, "asc");
        return this;
    }

    orderByLineAmountMinorDescending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, "desc");
        return this;
    }

    orderByUnitCostMinorAscending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, "asc");
        return this;
    }

    orderByUnitCostMinorDescending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(SalesLine.__teaqlFields.VERSION_PROPERTY.member, "desc");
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

    minQuantity(): this {
        return this.minQuantityAs("minOfQuantity");
    }

    minQuantityAs(retName: string): this {
        this.query.aggregate("min", SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, retName);
        return this;
    }
    maxQuantity(): this {
        return this.maxQuantityAs("maxOfQuantity");
    }

    maxQuantityAs(retName: string): this {
        this.query.aggregate("max", SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, retName);
        return this;
    }
    sumQuantity(): this {
        return this.sumQuantityAs("sumOfQuantity");
    }

    sumQuantityAs(retName: string): this {
        this.query.aggregate("sum", SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, retName);
        return this;
    }
    avgQuantity(): this {
        return this.avgQuantityAs("avgOfQuantity");
    }

    avgQuantityAs(retName: string): this {
        this.query.aggregate("avg", SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, retName);
        return this;
    }
    standardDeviationQuantity(): this {
        return this.standardDeviationQuantityAs("standardDeviationOfQuantity");
    }

    standardDeviationQuantityAs(retName: string): this {
        this.query.aggregate("stddev", SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationQuantity(): this {
        return this.squareRootOfPopulationStandardDeviationQuantityAs("squareRootOfPopulationStandardDeviationOfQuantity");
    }

    squareRootOfPopulationStandardDeviationQuantityAs(retName: string): this {
        this.query.aggregate("stddev_pop", SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceQuantity(): this {
        return this.sampleVarianceQuantityAs("sampleVarianceOfQuantity");
    }

    sampleVarianceQuantityAs(retName: string): this {
        this.query.aggregate("var_samp", SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceQuantity(): this {
        return this.samplePopulationVarianceQuantityAs("samplePopulationVarianceOfQuantity");
    }

    samplePopulationVarianceQuantityAs(retName: string): this {
        this.query.aggregate("var_pop", SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, retName);
        return this;
    }
    minUnitPriceMinor(): this {
        return this.minUnitPriceMinorAs("minOfUnitPriceMinor");
    }

    minUnitPriceMinorAs(retName: string): this {
        this.query.aggregate("min", SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, retName);
        return this;
    }
    maxUnitPriceMinor(): this {
        return this.maxUnitPriceMinorAs("maxOfUnitPriceMinor");
    }

    maxUnitPriceMinorAs(retName: string): this {
        this.query.aggregate("max", SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, retName);
        return this;
    }
    sumUnitPriceMinor(): this {
        return this.sumUnitPriceMinorAs("sumOfUnitPriceMinor");
    }

    sumUnitPriceMinorAs(retName: string): this {
        this.query.aggregate("sum", SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, retName);
        return this;
    }
    avgUnitPriceMinor(): this {
        return this.avgUnitPriceMinorAs("avgOfUnitPriceMinor");
    }

    avgUnitPriceMinorAs(retName: string): this {
        this.query.aggregate("avg", SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, retName);
        return this;
    }
    standardDeviationUnitPriceMinor(): this {
        return this.standardDeviationUnitPriceMinorAs("standardDeviationOfUnitPriceMinor");
    }

    standardDeviationUnitPriceMinorAs(retName: string): this {
        this.query.aggregate("stddev", SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationUnitPriceMinor(): this {
        return this.squareRootOfPopulationStandardDeviationUnitPriceMinorAs("squareRootOfPopulationStandardDeviationOfUnitPriceMinor");
    }

    squareRootOfPopulationStandardDeviationUnitPriceMinorAs(retName: string): this {
        this.query.aggregate("stddev_pop", SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceUnitPriceMinor(): this {
        return this.sampleVarianceUnitPriceMinorAs("sampleVarianceOfUnitPriceMinor");
    }

    sampleVarianceUnitPriceMinorAs(retName: string): this {
        this.query.aggregate("var_samp", SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceUnitPriceMinor(): this {
        return this.samplePopulationVarianceUnitPriceMinorAs("samplePopulationVarianceOfUnitPriceMinor");
    }

    samplePopulationVarianceUnitPriceMinorAs(retName: string): this {
        this.query.aggregate("var_pop", SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, retName);
        return this;
    }
    minDiscountMinor(): this {
        return this.minDiscountMinorAs("minOfDiscountMinor");
    }

    minDiscountMinorAs(retName: string): this {
        this.query.aggregate("min", SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    maxDiscountMinor(): this {
        return this.maxDiscountMinorAs("maxOfDiscountMinor");
    }

    maxDiscountMinorAs(retName: string): this {
        this.query.aggregate("max", SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    sumDiscountMinor(): this {
        return this.sumDiscountMinorAs("sumOfDiscountMinor");
    }

    sumDiscountMinorAs(retName: string): this {
        this.query.aggregate("sum", SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    avgDiscountMinor(): this {
        return this.avgDiscountMinorAs("avgOfDiscountMinor");
    }

    avgDiscountMinorAs(retName: string): this {
        this.query.aggregate("avg", SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    standardDeviationDiscountMinor(): this {
        return this.standardDeviationDiscountMinorAs("standardDeviationOfDiscountMinor");
    }

    standardDeviationDiscountMinorAs(retName: string): this {
        this.query.aggregate("stddev", SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationDiscountMinor(): this {
        return this.squareRootOfPopulationStandardDeviationDiscountMinorAs("squareRootOfPopulationStandardDeviationOfDiscountMinor");
    }

    squareRootOfPopulationStandardDeviationDiscountMinorAs(retName: string): this {
        this.query.aggregate("stddev_pop", SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceDiscountMinor(): this {
        return this.sampleVarianceDiscountMinorAs("sampleVarianceOfDiscountMinor");
    }

    sampleVarianceDiscountMinorAs(retName: string): this {
        this.query.aggregate("var_samp", SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceDiscountMinor(): this {
        return this.samplePopulationVarianceDiscountMinorAs("samplePopulationVarianceOfDiscountMinor");
    }

    samplePopulationVarianceDiscountMinorAs(retName: string): this {
        this.query.aggregate("var_pop", SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    minLineAmountMinor(): this {
        return this.minLineAmountMinorAs("minOfLineAmountMinor");
    }

    minLineAmountMinorAs(retName: string): this {
        this.query.aggregate("min", SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    maxLineAmountMinor(): this {
        return this.maxLineAmountMinorAs("maxOfLineAmountMinor");
    }

    maxLineAmountMinorAs(retName: string): this {
        this.query.aggregate("max", SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    sumLineAmountMinor(): this {
        return this.sumLineAmountMinorAs("sumOfLineAmountMinor");
    }

    sumLineAmountMinorAs(retName: string): this {
        this.query.aggregate("sum", SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    avgLineAmountMinor(): this {
        return this.avgLineAmountMinorAs("avgOfLineAmountMinor");
    }

    avgLineAmountMinorAs(retName: string): this {
        this.query.aggregate("avg", SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    standardDeviationLineAmountMinor(): this {
        return this.standardDeviationLineAmountMinorAs("standardDeviationOfLineAmountMinor");
    }

    standardDeviationLineAmountMinorAs(retName: string): this {
        this.query.aggregate("stddev", SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationLineAmountMinor(): this {
        return this.squareRootOfPopulationStandardDeviationLineAmountMinorAs("squareRootOfPopulationStandardDeviationOfLineAmountMinor");
    }

    squareRootOfPopulationStandardDeviationLineAmountMinorAs(retName: string): this {
        this.query.aggregate("stddev_pop", SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceLineAmountMinor(): this {
        return this.sampleVarianceLineAmountMinorAs("sampleVarianceOfLineAmountMinor");
    }

    sampleVarianceLineAmountMinorAs(retName: string): this {
        this.query.aggregate("var_samp", SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceLineAmountMinor(): this {
        return this.samplePopulationVarianceLineAmountMinorAs("samplePopulationVarianceOfLineAmountMinor");
    }

    samplePopulationVarianceLineAmountMinorAs(retName: string): this {
        this.query.aggregate("var_pop", SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    minUnitCostMinor(): this {
        return this.minUnitCostMinorAs("minOfUnitCostMinor");
    }

    minUnitCostMinorAs(retName: string): this {
        this.query.aggregate("min", SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    maxUnitCostMinor(): this {
        return this.maxUnitCostMinorAs("maxOfUnitCostMinor");
    }

    maxUnitCostMinorAs(retName: string): this {
        this.query.aggregate("max", SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    sumUnitCostMinor(): this {
        return this.sumUnitCostMinorAs("sumOfUnitCostMinor");
    }

    sumUnitCostMinorAs(retName: string): this {
        this.query.aggregate("sum", SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    avgUnitCostMinor(): this {
        return this.avgUnitCostMinorAs("avgOfUnitCostMinor");
    }

    avgUnitCostMinorAs(retName: string): this {
        this.query.aggregate("avg", SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    standardDeviationUnitCostMinor(): this {
        return this.standardDeviationUnitCostMinorAs("standardDeviationOfUnitCostMinor");
    }

    standardDeviationUnitCostMinorAs(retName: string): this {
        this.query.aggregate("stddev", SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationUnitCostMinor(): this {
        return this.squareRootOfPopulationStandardDeviationUnitCostMinorAs("squareRootOfPopulationStandardDeviationOfUnitCostMinor");
    }

    squareRootOfPopulationStandardDeviationUnitCostMinorAs(retName: string): this {
        this.query.aggregate("stddev_pop", SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceUnitCostMinor(): this {
        return this.sampleVarianceUnitCostMinorAs("sampleVarianceOfUnitCostMinor");
    }

    sampleVarianceUnitCostMinorAs(retName: string): this {
        this.query.aggregate("var_samp", SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceUnitCostMinor(): this {
        return this.samplePopulationVarianceUnitCostMinorAs("samplePopulationVarianceOfUnitCostMinor");
    }

    samplePopulationVarianceUnitCostMinorAs(retName: string): this {
        this.query.aggregate("var_pop", SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, retName);
        return this;
    }

    // --- Group By ---
    groupById(): this {
        this.query.groupBy(SalesLine.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(SalesLine.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupBySalesOrder(): this {
        this.query.groupBy(SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member);
        return this;
    }

    groupBySalesOrderAs(retName: string): this {
        this.query.groupBy(SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member, retName);
        return this;
    }
    groupByStockItem(): this {
        this.query.groupBy(SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member);
        return this;
    }

    groupByStockItemAs(retName: string): this {
        this.query.groupBy(SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member, retName);
        return this;
    }
    groupByQuantity(): this {
        this.query.groupBy(SalesLine.__teaqlFields.QUANTITY_PROPERTY.member);
        return this;
    }

    groupByQuantityAs(retName: string): this {
        this.query.groupBy(SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, retName);
        return this;
    }
    groupByUnitPriceMinor(): this {
        this.query.groupBy(SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member);
        return this;
    }

    groupByUnitPriceMinorAs(retName: string): this {
        this.query.groupBy(SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, retName);
        return this;
    }
    groupByDiscountMinor(): this {
        this.query.groupBy(SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member);
        return this;
    }

    groupByDiscountMinorAs(retName: string): this {
        this.query.groupBy(SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    groupByLineAmountMinor(): this {
        this.query.groupBy(SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member);
        return this;
    }

    groupByLineAmountMinorAs(retName: string): this {
        this.query.groupBy(SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    groupByUnitCostMinor(): this {
        this.query.groupBy(SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member);
        return this;
    }

    groupByUnitCostMinorAs(retName: string): this {
        this.query.groupBy(SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(SalesLine.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(SalesLine.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetBySalesOrderAs(
        facetName: string,
        request: { readonly entityName: "SalesOrder"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetBySalesOrderAs", relation: SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByStockItemAs(
        facetName: string,
        request: { readonly entityName: "StockItem"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByStockItemAs", relation: SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<SalesLine>> {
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
            row instanceof SalesLine
                ? row
                : SalesLine.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<SalesLine>(data,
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
    ): Promise<SmartList<SalesLine>> {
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
        const data = new SmartList<SalesLine>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof SalesLine
                ? row
                : SalesLine.fromRecord(row as Record<string, unknown>, new EntityRoot())),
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

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<SalesLine> {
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
                    yield entity instanceof SalesLine
                        ? entity
                        : SalesLine.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableSalesLineRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<SalesLine>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<SalesLine>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<SalesLine> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return SalesLine.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<SalesLine>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<SalesLine> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<SalesLine | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}