import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { SalesOrder } from '../models/SalesOrder';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class SalesOrderRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("SalesOrder");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "SalesOrder" {
        return "SalesOrder";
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

    purpose(p: string): ExecutableSalesOrderRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableSalesOrderRequest(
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
        this.query.select([SalesOrder.__teaqlFields.ID_PROPERTY.member, SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member, SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member, SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member, SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member, SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member, SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member, SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member, SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member, SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member, SalesOrder.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([SalesOrder.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }





    selectOrderNumber(): this {
        this.query.select([SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]);
        return this;
    }

    selectBusinessDate(): this {
        this.query.select([SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member]);
        return this;
    }

    selectCurrencyCode(): this {
        this.query.select([SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]);
        return this;
    }

    selectTotalMinor(): this {
        this.query.select([SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member]);
        return this;
    }

    selectCostMinor(): this {
        this.query.select([SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([SalesOrder.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectRetailStoreWith(request: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        this.query.select([SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member]);
        this.query.relationQuery(
            SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member, request.toQuery(), SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectRetailStoreWith", relation: SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member });
        return this;
    }
    selectMemberAccountWith(request: { readonly entityName: "MemberAccount"; toQuery(): SelectQuery }): this {
        this.query.select([SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member]);
        this.query.relationQuery(
            SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member, request.toQuery(), SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectMemberAccountWith", relation: SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member });
        return this;
    }
    selectSalesChannelWith(request: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        this.query.select([SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member]);
        this.query.relationQuery(
            SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member, request.toQuery(), SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectSalesChannelWith", relation: SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member });
        return this;
    }
    selectOrderStatusWith(request: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        this.query.select([SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member]);
        this.query.relationQuery(
            SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member, request.toQuery(), SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectOrderStatusWith", relation: SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member });
        return this;
    }

    withRetailStoreMatching(request: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutRetailStoreMatching(request: { readonly entityName: "RetailStore"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withMemberAccountMatching(request: { readonly entityName: "MemberAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutMemberAccountMatching(request: { readonly entityName: "MemberAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withSalesChannelMatching(request: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutSalesChannelMatching(request: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withOrderStatusMatching(request: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutOrderStatusMatching(request: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectSalesLineListWith(request: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "salesLineList", request.toQuery(), "id", "salesOrder", true,
            { kind: "relation-select", method: "selectSalesLineListWith", relation: "salesLineList" });
        return this;
    }

    haveSalesLines(): this {
        return this.withSalesLineListMatching({
            entityName: "SalesLine",
            toQuery: () => new SelectQuery("SalesLine"),
        });
    }

    haveNoSalesLines(): this {
        return this.withoutSalesLineListMatching({
            entityName: "SalesLine",
            toQuery: () => new SelectQuery("SalesLine"),
        });
    }

    withSalesLineListMatching(request: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "salesOrder",
                },
            },
        });
        return this;
    }

    withoutSalesLineListMatching(request: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "salesOrder",
                },
            },
        });
        return this;
    }

    countSalesLines(): this {
        return this.countSalesLinesAs("countSalesLines");
    }

    countSalesLinesAs(alias: string): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        this.countSalesLinesWith(alias, { entityName: "SalesLine", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countSalesLinesAs", relation: "salesLineList", alias };
        return this;
    }

    countSalesLinesWith(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "relation-count", method: "countSalesLinesWith", relation: "salesLineList", alias });
        return this;
    }

    minQuantityOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.minQuantityOfSalesLinesAs(
            "minOfQuantityOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    minQuantityOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "quantity", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "minQuantityOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    maxQuantityOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.maxQuantityOfSalesLinesAs(
            "maxOfQuantityOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    maxQuantityOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "quantity", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "maxQuantityOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    sumQuantityOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.sumQuantityOfSalesLinesAs(
            "sumOfQuantityOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    sumQuantityOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "quantity", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "sumQuantityOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    avgQuantityOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.avgQuantityOfSalesLinesAs(
            "avgOfQuantityOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    avgQuantityOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "quantity", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "avgQuantityOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    standardDeviationQuantityOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.standardDeviationQuantityOfSalesLinesAs(
            "standardDeviationOfQuantityOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    standardDeviationQuantityOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "quantity", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationQuantityOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationQuantityOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationQuantityOfSalesLinesAs(
            "squareRootOfPopulationStandardDeviationOfQuantityOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationQuantityOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "quantity", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationQuantityOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    sampleVarianceQuantityOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceQuantityOfSalesLinesAs(
            "sampleVarianceOfQuantityOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    sampleVarianceQuantityOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "quantity", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceQuantityOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    samplePopulationVarianceQuantityOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceQuantityOfSalesLinesAs(
            "samplePopulationVarianceOfQuantityOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    samplePopulationVarianceQuantityOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "quantity", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceQuantityOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    minUnitPriceMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.minUnitPriceMinorOfSalesLinesAs(
            "minOfUnitPriceMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    minUnitPriceMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "unitPriceMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "minUnitPriceMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    maxUnitPriceMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.maxUnitPriceMinorOfSalesLinesAs(
            "maxOfUnitPriceMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    maxUnitPriceMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "unitPriceMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "maxUnitPriceMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    sumUnitPriceMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.sumUnitPriceMinorOfSalesLinesAs(
            "sumOfUnitPriceMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    sumUnitPriceMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "unitPriceMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "sumUnitPriceMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    avgUnitPriceMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.avgUnitPriceMinorOfSalesLinesAs(
            "avgOfUnitPriceMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    avgUnitPriceMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "unitPriceMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "avgUnitPriceMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    standardDeviationUnitPriceMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.standardDeviationUnitPriceMinorOfSalesLinesAs(
            "standardDeviationOfUnitPriceMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    standardDeviationUnitPriceMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "unitPriceMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationUnitPriceMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationUnitPriceMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationUnitPriceMinorOfSalesLinesAs(
            "squareRootOfPopulationStandardDeviationOfUnitPriceMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationUnitPriceMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "unitPriceMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationUnitPriceMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    sampleVarianceUnitPriceMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceUnitPriceMinorOfSalesLinesAs(
            "sampleVarianceOfUnitPriceMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    sampleVarianceUnitPriceMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "unitPriceMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceUnitPriceMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    samplePopulationVarianceUnitPriceMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceUnitPriceMinorOfSalesLinesAs(
            "samplePopulationVarianceOfUnitPriceMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    samplePopulationVarianceUnitPriceMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "unitPriceMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceUnitPriceMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    minDiscountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.minDiscountMinorOfSalesLinesAs(
            "minOfDiscountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    minDiscountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "discountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "minDiscountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    maxDiscountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.maxDiscountMinorOfSalesLinesAs(
            "maxOfDiscountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    maxDiscountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "discountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "maxDiscountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    sumDiscountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.sumDiscountMinorOfSalesLinesAs(
            "sumOfDiscountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    sumDiscountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "discountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "sumDiscountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    avgDiscountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.avgDiscountMinorOfSalesLinesAs(
            "avgOfDiscountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    avgDiscountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "discountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "avgDiscountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    standardDeviationDiscountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDiscountMinorOfSalesLinesAs(
            "standardDeviationOfDiscountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    standardDeviationDiscountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "discountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDiscountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDiscountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDiscountMinorOfSalesLinesAs(
            "squareRootOfPopulationStandardDeviationOfDiscountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDiscountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "discountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDiscountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    sampleVarianceDiscountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDiscountMinorOfSalesLinesAs(
            "sampleVarianceOfDiscountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    sampleVarianceDiscountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "discountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDiscountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    samplePopulationVarianceDiscountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDiscountMinorOfSalesLinesAs(
            "samplePopulationVarianceOfDiscountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    samplePopulationVarianceDiscountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "discountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDiscountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    minLineAmountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.minLineAmountMinorOfSalesLinesAs(
            "minOfLineAmountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    minLineAmountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "lineAmountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "minLineAmountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    maxLineAmountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.maxLineAmountMinorOfSalesLinesAs(
            "maxOfLineAmountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    maxLineAmountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "lineAmountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "maxLineAmountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    sumLineAmountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.sumLineAmountMinorOfSalesLinesAs(
            "sumOfLineAmountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    sumLineAmountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "lineAmountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "sumLineAmountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    avgLineAmountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.avgLineAmountMinorOfSalesLinesAs(
            "avgOfLineAmountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    avgLineAmountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "lineAmountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "avgLineAmountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    standardDeviationLineAmountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.standardDeviationLineAmountMinorOfSalesLinesAs(
            "standardDeviationOfLineAmountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    standardDeviationLineAmountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "lineAmountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationLineAmountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationLineAmountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationLineAmountMinorOfSalesLinesAs(
            "squareRootOfPopulationStandardDeviationOfLineAmountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationLineAmountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "lineAmountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationLineAmountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    sampleVarianceLineAmountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceLineAmountMinorOfSalesLinesAs(
            "sampleVarianceOfLineAmountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    sampleVarianceLineAmountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "lineAmountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceLineAmountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    samplePopulationVarianceLineAmountMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceLineAmountMinorOfSalesLinesAs(
            "samplePopulationVarianceOfLineAmountMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    samplePopulationVarianceLineAmountMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "lineAmountMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceLineAmountMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    minUnitCostMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.minUnitCostMinorOfSalesLinesAs(
            "minOfUnitCostMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    minUnitCostMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "unitCostMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "minUnitCostMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    maxUnitCostMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.maxUnitCostMinorOfSalesLinesAs(
            "maxOfUnitCostMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    maxUnitCostMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "unitCostMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "maxUnitCostMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    sumUnitCostMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.sumUnitCostMinorOfSalesLinesAs(
            "sumOfUnitCostMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    sumUnitCostMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "unitCostMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "sumUnitCostMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    avgUnitCostMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.avgUnitCostMinorOfSalesLinesAs(
            "avgOfUnitCostMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    avgUnitCostMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "unitCostMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "avgUnitCostMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    standardDeviationUnitCostMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.standardDeviationUnitCostMinorOfSalesLinesAs(
            "standardDeviationOfUnitCostMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    standardDeviationUnitCostMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "unitCostMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationUnitCostMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationUnitCostMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationUnitCostMinorOfSalesLinesAs(
            "squareRootOfPopulationStandardDeviationOfUnitCostMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationUnitCostMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "unitCostMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationUnitCostMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    sampleVarianceUnitCostMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceUnitCostMinorOfSalesLinesAs(
            "sampleVarianceOfUnitCostMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    sampleVarianceUnitCostMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "unitCostMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceUnitCostMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }
    samplePopulationVarianceUnitCostMinorOfSalesLines(): this {
        const query = new SelectQuery("SalesLine").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceUnitCostMinorOfSalesLinesAs(
            "samplePopulationVarianceOfUnitCostMinorOfSalesLines", { entityName: "SalesLine", toQuery: () => query });
    }

    samplePopulationVarianceUnitCostMinorOfSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "unitCostMinor", alias);
        this.query.relationAggregate("salesLineList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceUnitCostMinorOfSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }

    withStatsFromPageSummary(): this {
        if (!("withStatsFromPageSummary" in this.query) || typeof this.query.withStatsFromPageSummary !== "function") {
            throw new Error("Page summaries require a TeaQL runtime with SelectQuery.withStatsFromPageSummary");
        }
        this.query.withStatsFromPageSummary();
        return this;
    }

    statsFromSalesLines(child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        return this.statsFromSalesLinesAs("refinements", child);
    }

    statsFromSalesLinesAs(alias: string, child: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }, singleResult = false): this {
        if (alias.startsWith("_") || alias in SalesOrder.prototype) {
            throw new Error("statsFrom alias conflicts with a reserved entity member: " + alias);
        }
        // Older runtimes can still consume ordinary generated requests.
        if (!("statsFrom" in this.query) || typeof this.query.statsFrom !== "function") {
            throw new Error("Grouped relation statistics require a TeaQL runtime with SelectQuery.statsFrom");
        }
        this.query.statsFrom("salesLineList", alias, child.toQuery(), singleResult,
            { kind: "aggregate", method: "statsFromSalesLinesAs", relation: "salesLineList", alias });
        return this;
    }

        withIdIs(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByRetailStore(val: any): this {
            this.filters.push({ [SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByRetailStoreIn(...vals: any[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRetailStoreIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRetailStoreIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByMemberAccount(val: any): this {
            this.filters.push({ [SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByMemberAccountIn(...vals: any[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withMemberAccountIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withMemberAccountIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterBySalesChannel(val: any): this {
            this.filters.push({ [SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterBySalesChannelIn(...vals: any[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withSalesChannelIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withSalesChannelIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withSalesChannelIsOnline(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member]: { "$eq": "1001" } });
            return this;
        }
        withSalesChannelIsCounter(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member]: { "$eq": "1002" } });
            return this;
        }

        filterByOrderStatus(val: any): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByOrderStatusIn(...vals: any[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOrderStatusIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOrderStatusIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withOrderStatusIsDraft(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member]: { "$eq": "1001" } });
            return this;
        }
        withOrderStatusIsConfirmed(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member]: { "$eq": "1002" } });
            return this;
        }
        withOrderStatusIsPaid(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member]: { "$eq": "1003" } });
            return this;
        }
        withOrderStatusIsCancelled(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member]: { "$eq": "1004" } });
            return this;
        }

        withOrderNumberContaining(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withOrderNumberIs(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withOrderNumberIsNot(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withOrderNumberIn(...vals: string[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOrderNumberNotIn(...vals: string[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withOrderNumberGreaterThan(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withOrderNumberGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withOrderNumberLessThan(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withOrderNumberLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withOrderNumberBetween(lower: string, upper: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withOrderNumberIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOrderNumberIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withOrderNumberNotContaining(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withOrderNumberStartingWith(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withOrderNumberNotStartingWith(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withOrderNumberEndingWith(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withOrderNumberNotEndingWith(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withOrderNumberSoundingLike(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withBusinessDateIs(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withBusinessDateIsNot(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withBusinessDateIn(...vals: string[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withBusinessDateNotIn(...vals: string[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withBusinessDateGreaterThan(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withBusinessDateGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withBusinessDateLessThan(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withBusinessDateLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withBusinessDateBetween(lower: string, upper: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withBusinessDateIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withBusinessDateIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withCurrencyCodeContaining(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withCurrencyCodeIs(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCurrencyCodeIsNot(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCurrencyCodeIn(...vals: string[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCurrencyCodeNotIn(...vals: string[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCurrencyCodeGreaterThan(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCurrencyCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCurrencyCodeLessThan(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCurrencyCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCurrencyCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCurrencyCodeIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCurrencyCodeIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withCurrencyCodeNotContaining(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withCurrencyCodeStartingWith(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withCurrencyCodeNotStartingWith(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withCurrencyCodeEndingWith(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withCurrencyCodeNotEndingWith(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withCurrencyCodeSoundingLike(val: string): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withTotalMinorIs(val: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withTotalMinorIsNot(val: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withTotalMinorIn(...vals: number[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withTotalMinorNotIn(...vals: number[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withTotalMinorGreaterThan(val: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withTotalMinorGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withTotalMinorLessThan(val: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withTotalMinorLessThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withTotalMinorBetween(lower: number, upper: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withTotalMinorIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withTotalMinorIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withCostMinorIs(val: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCostMinorIsNot(val: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCostMinorIn(...vals: number[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCostMinorNotIn(...vals: number[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCostMinorGreaterThan(val: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCostMinorGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCostMinorLessThan(val: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCostMinorLessThanOrEqualTo(val: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCostMinorBetween(lower: number, upper: number): this {
            this.filters.push({ [SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCostMinorIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCostMinorIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [SalesOrder.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [SalesOrder.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [SalesOrder.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }





    orderByOrderNumberAscending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member, "asc");
        return this;
    }

    orderByOrderNumberDescending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member, "desc");
        return this;
    }

    orderByBusinessDateAscending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member, "asc");
        return this;
    }

    orderByBusinessDateDescending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member, "desc");
        return this;
    }

    orderByCurrencyCodeAscending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByCurrencyCodeDescending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByTotalMinorAscending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, "asc");
        return this;
    }

    orderByTotalMinorDescending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, "desc");
        return this;
    }

    orderByCostMinorAscending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, "asc");
        return this;
    }

    orderByCostMinorDescending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(SalesOrder.__teaqlFields.VERSION_PROPERTY.member, "desc");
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

    minTotalMinor(): this {
        return this.minTotalMinorAs("minOfTotalMinor");
    }

    minTotalMinorAs(retName: string): this {
        this.query.aggregate("min", SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, retName);
        return this;
    }
    maxTotalMinor(): this {
        return this.maxTotalMinorAs("maxOfTotalMinor");
    }

    maxTotalMinorAs(retName: string): this {
        this.query.aggregate("max", SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, retName);
        return this;
    }
    sumTotalMinor(): this {
        return this.sumTotalMinorAs("sumOfTotalMinor");
    }

    sumTotalMinorAs(retName: string): this {
        this.query.aggregate("sum", SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, retName);
        return this;
    }
    avgTotalMinor(): this {
        return this.avgTotalMinorAs("avgOfTotalMinor");
    }

    avgTotalMinorAs(retName: string): this {
        this.query.aggregate("avg", SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, retName);
        return this;
    }
    standardDeviationTotalMinor(): this {
        return this.standardDeviationTotalMinorAs("standardDeviationOfTotalMinor");
    }

    standardDeviationTotalMinorAs(retName: string): this {
        this.query.aggregate("stddev", SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationTotalMinor(): this {
        return this.squareRootOfPopulationStandardDeviationTotalMinorAs("squareRootOfPopulationStandardDeviationOfTotalMinor");
    }

    squareRootOfPopulationStandardDeviationTotalMinorAs(retName: string): this {
        this.query.aggregate("stddev_pop", SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceTotalMinor(): this {
        return this.sampleVarianceTotalMinorAs("sampleVarianceOfTotalMinor");
    }

    sampleVarianceTotalMinorAs(retName: string): this {
        this.query.aggregate("var_samp", SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceTotalMinor(): this {
        return this.samplePopulationVarianceTotalMinorAs("samplePopulationVarianceOfTotalMinor");
    }

    samplePopulationVarianceTotalMinorAs(retName: string): this {
        this.query.aggregate("var_pop", SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, retName);
        return this;
    }
    minCostMinor(): this {
        return this.minCostMinorAs("minOfCostMinor");
    }

    minCostMinorAs(retName: string): this {
        this.query.aggregate("min", SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    maxCostMinor(): this {
        return this.maxCostMinorAs("maxOfCostMinor");
    }

    maxCostMinorAs(retName: string): this {
        this.query.aggregate("max", SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    sumCostMinor(): this {
        return this.sumCostMinorAs("sumOfCostMinor");
    }

    sumCostMinorAs(retName: string): this {
        this.query.aggregate("sum", SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    avgCostMinor(): this {
        return this.avgCostMinorAs("avgOfCostMinor");
    }

    avgCostMinorAs(retName: string): this {
        this.query.aggregate("avg", SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    standardDeviationCostMinor(): this {
        return this.standardDeviationCostMinorAs("standardDeviationOfCostMinor");
    }

    standardDeviationCostMinorAs(retName: string): this {
        this.query.aggregate("stddev", SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationCostMinor(): this {
        return this.squareRootOfPopulationStandardDeviationCostMinorAs("squareRootOfPopulationStandardDeviationOfCostMinor");
    }

    squareRootOfPopulationStandardDeviationCostMinorAs(retName: string): this {
        this.query.aggregate("stddev_pop", SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceCostMinor(): this {
        return this.sampleVarianceCostMinorAs("sampleVarianceOfCostMinor");
    }

    sampleVarianceCostMinorAs(retName: string): this {
        this.query.aggregate("var_samp", SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceCostMinor(): this {
        return this.samplePopulationVarianceCostMinorAs("samplePopulationVarianceOfCostMinor");
    }

    samplePopulationVarianceCostMinorAs(retName: string): this {
        this.query.aggregate("var_pop", SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, retName);
        return this;
    }

    // --- Group By ---
    groupById(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByRetailStore(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member);
        return this;
    }

    groupByRetailStoreAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member, retName);
        return this;
    }
    groupByMemberAccount(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member);
        return this;
    }

    groupByMemberAccountAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member, retName);
        return this;
    }
    groupBySalesChannel(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member);
        return this;
    }

    groupBySalesChannelAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member, retName);
        return this;
    }
    groupByOrderStatus(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member);
        return this;
    }

    groupByOrderStatusAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member, retName);
        return this;
    }
    groupByOrderNumber(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member);
        return this;
    }

    groupByOrderNumberAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member, retName);
        return this;
    }
    groupByBusinessDate(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member);
        return this;
    }

    groupByBusinessDateAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member, retName);
        return this;
    }
    groupByCurrencyCode(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member);
        return this;
    }

    groupByCurrencyCodeAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByTotalMinor(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member);
        return this;
    }

    groupByTotalMinorAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, retName);
        return this;
    }
    groupByCostMinor(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member);
        return this;
    }

    groupByCostMinorAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(SalesOrder.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(SalesOrder.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByRetailStoreAs(
        facetName: string,
        request: { readonly entityName: "RetailStore"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByRetailStoreAs", relation: SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByMemberAccountAs(
        facetName: string,
        request: { readonly entityName: "MemberAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByMemberAccountAs", relation: SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member, alias: facetName });
        return this;
    }

    facetBySalesChannelAs(
        facetName: string,
        request: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetBySalesChannelAs", relation: SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByOrderStatusAs(
        facetName: string,
        request: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByOrderStatusAs", relation: SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<SalesOrder>> {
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
            row instanceof SalesOrder
                ? row
                : SalesOrder.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<SalesOrder>(data,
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
    ): Promise<SmartList<SalesOrder>> {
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
        const data = new SmartList<SalesOrder>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof SalesOrder
                ? row
                : SalesOrder.fromRecord(row as Record<string, unknown>, new EntityRoot())),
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

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<SalesOrder> {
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
                    yield entity instanceof SalesOrder
                        ? entity
                        : SalesOrder.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableSalesOrderRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<SalesOrder>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<SalesOrder>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<SalesOrder> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return SalesOrder.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<SalesOrder>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<SalesOrder> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<SalesOrder | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}