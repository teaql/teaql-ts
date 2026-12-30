import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { StockItem } from '../models/StockItem';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class StockItemRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("StockItem");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "StockItem" {
        return "StockItem";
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

    purpose(p: string): ExecutableStockItemRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableStockItemRequest(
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
        this.query.select([StockItem.__teaqlFields.ID_PROPERTY.member, StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member, StockItem.__teaqlFields.SKU_CODE_PROPERTY.member, StockItem.__teaqlFields.NAME_PROPERTY.member, StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member, StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member, StockItem.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([StockItem.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }


    selectSkuCode(): this {
        this.query.select([StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]);
        return this;
    }

    selectName(): this {
        this.query.select([StockItem.__teaqlFields.NAME_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([StockItem.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectProductCategoryWith(request: { readonly entityName: "ProductCategory"; toQuery(): SelectQuery }): this {
        this.query.select([StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member]);
        this.query.relationQuery(
            StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member, request.toQuery(), StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectProductCategoryWith", relation: StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member });
        return this;
    }

    withProductCategoryMatching(request: { readonly entityName: "ProductCategory"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutProductCategoryMatching(request: { readonly entityName: "ProductCategory"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectSalesLineListWith(request: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "salesLineList", request.toQuery(), "id", "stockItem", true,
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
                    query: request.toQuery(), field: "stockItem",
                },
            },
        });
        return this;
    }

    withoutSalesLineListMatching(request: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "stockItem",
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
        if (alias.startsWith("_") || alias in StockItem.prototype) {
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
            this.filters.push({ [StockItem.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [StockItem.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [StockItem.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [StockItem.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [StockItem.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [StockItem.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByProductCategory(val: any): this {
            this.filters.push({ [StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByProductCategoryIn(...vals: any[]): this {
            this.filters.push({ [StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withProductCategoryIsKnown(): this {
            this.filters.push({ [StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withProductCategoryIsUnknown(): this {
            this.filters.push({ [StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withSkuCodeContaining(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withSkuCodeIs(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withSkuCodeIsNot(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withSkuCodeIn(...vals: string[]): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withSkuCodeNotIn(...vals: string[]): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withSkuCodeGreaterThan(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withSkuCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withSkuCodeLessThan(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withSkuCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withSkuCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withSkuCodeIsKnown(): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withSkuCodeIsUnknown(): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withSkuCodeNotContaining(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withSkuCodeStartingWith(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withSkuCodeNotStartingWith(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withSkuCodeEndingWith(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withSkuCodeNotEndingWith(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withSkuCodeSoundingLike(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.SKU_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withNameContaining(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withNameIs(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withNameIsNot(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withNameIn(...vals: string[]): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withNameNotIn(...vals: string[]): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withNameGreaterThan(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withNameGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withNameLessThan(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withNameLessThanOrEqualTo(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withNameBetween(lower: string, upper: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withNameIsKnown(): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withNameIsUnknown(): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withNameNotContaining(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withNameStartingWith(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withNameNotStartingWith(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withNameEndingWith(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withNameNotEndingWith(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withNameSoundingLike(val: string): this {
            this.filters.push({ [StockItem.__teaqlFields.NAME_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [StockItem.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [StockItem.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [StockItem.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [StockItem.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [StockItem.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(StockItem.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(StockItem.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }


    orderBySkuCodeAscending(): this {
        this.query.orderBy(StockItem.__teaqlFields.SKU_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderBySkuCodeDescending(): this {
        this.query.orderBy(StockItem.__teaqlFields.SKU_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByNameAscending(): this {
        this.query.orderBy(StockItem.__teaqlFields.NAME_PROPERTY.member, "asc");
        return this;
    }

    orderByNameDescending(): this {
        this.query.orderBy(StockItem.__teaqlFields.NAME_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(StockItem.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(StockItem.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(StockItem.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(StockItem.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByProductCategory(): this {
        this.query.groupBy(StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member);
        return this;
    }

    groupByProductCategoryAs(retName: string): this {
        this.query.groupBy(StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member, retName);
        return this;
    }
    groupBySkuCode(): this {
        this.query.groupBy(StockItem.__teaqlFields.SKU_CODE_PROPERTY.member);
        return this;
    }

    groupBySkuCodeAs(retName: string): this {
        this.query.groupBy(StockItem.__teaqlFields.SKU_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByName(): this {
        this.query.groupBy(StockItem.__teaqlFields.NAME_PROPERTY.member);
        return this;
    }

    groupByNameAs(retName: string): this {
        this.query.groupBy(StockItem.__teaqlFields.NAME_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(StockItem.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(StockItem.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(StockItem.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(StockItem.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByProductCategoryAs(
        facetName: string,
        request: { readonly entityName: "ProductCategory"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByProductCategoryAs", relation: StockItem.__teaqlFields.PRODUCT_CATEGORY_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<StockItem>> {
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
            row instanceof StockItem
                ? row
                : StockItem.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<StockItem>(data,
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
    ): Promise<SmartList<StockItem>> {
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
        const data = new SmartList<StockItem>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof StockItem
                ? row
                : StockItem.fromRecord(row as Record<string, unknown>, new EntityRoot())),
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

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<StockItem> {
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
                    yield entity instanceof StockItem
                        ? entity
                        : StockItem.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableStockItemRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<StockItem>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<StockItem>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<StockItem> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return StockItem.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<StockItem>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<StockItem> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<StockItem | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}