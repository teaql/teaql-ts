import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { RetailGroup } from '../models/RetailGroup';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class RetailGroupRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("RetailGroup");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "RetailGroup" {
        return "RetailGroup";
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

    purpose(p: string): ExecutableRetailGroupRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableRetailGroupRequest(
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
        this.query.select([RetailGroup.__teaqlFields.ID_PROPERTY.member, RetailGroup.__teaqlFields.NAME_PROPERTY.member, RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member, RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member, RetailGroup.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([RetailGroup.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }

    selectName(): this {
        this.query.select([RetailGroup.__teaqlFields.NAME_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([RetailGroup.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }




    selectSalesRegionListWith(request: { readonly entityName: "SalesRegion"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "salesRegionList", request.toQuery(), "id", "retailGroup", true,
            { kind: "relation-select", method: "selectSalesRegionListWith", relation: "salesRegionList" });
        return this;
    }
    selectMemberAccountListWith(request: { readonly entityName: "MemberAccount"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "memberAccountList", request.toQuery(), "id", "retailGroup", true,
            { kind: "relation-select", method: "selectMemberAccountListWith", relation: "memberAccountList" });
        return this;
    }
    selectProductCategoryListWith(request: { readonly entityName: "ProductCategory"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "productCategoryList", request.toQuery(), "id", "retailGroup", true,
            { kind: "relation-select", method: "selectProductCategoryListWith", relation: "productCategoryList" });
        return this;
    }
    selectSalesChannelListWith(request: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "salesChannelList", request.toQuery(), "id", "retailGroup", true,
            { kind: "relation-select", method: "selectSalesChannelListWith", relation: "salesChannelList" });
        return this;
    }
    selectOrderStatusListWith(request: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "orderStatusList", request.toQuery(), "id", "retailGroup", true,
            { kind: "relation-select", method: "selectOrderStatusListWith", relation: "orderStatusList" });
        return this;
    }
    selectRefundStatusListWith(request: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "refundStatusList", request.toQuery(), "id", "retailGroup", true,
            { kind: "relation-select", method: "selectRefundStatusListWith", relation: "refundStatusList" });
        return this;
    }

    haveSalesRegions(): this {
        return this.withSalesRegionListMatching({
            entityName: "SalesRegion",
            toQuery: () => new SelectQuery("SalesRegion"),
        });
    }

    haveNoSalesRegions(): this {
        return this.withoutSalesRegionListMatching({
            entityName: "SalesRegion",
            toQuery: () => new SelectQuery("SalesRegion"),
        });
    }

    withSalesRegionListMatching(request: { readonly entityName: "SalesRegion"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "retailGroup",
                },
            },
        });
        return this;
    }

    withoutSalesRegionListMatching(request: { readonly entityName: "SalesRegion"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "retailGroup",
                },
            },
        });
        return this;
    }
    haveMemberAccounts(): this {
        return this.withMemberAccountListMatching({
            entityName: "MemberAccount",
            toQuery: () => new SelectQuery("MemberAccount"),
        });
    }

    haveNoMemberAccounts(): this {
        return this.withoutMemberAccountListMatching({
            entityName: "MemberAccount",
            toQuery: () => new SelectQuery("MemberAccount"),
        });
    }

    withMemberAccountListMatching(request: { readonly entityName: "MemberAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "retailGroup",
                },
            },
        });
        return this;
    }

    withoutMemberAccountListMatching(request: { readonly entityName: "MemberAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "retailGroup",
                },
            },
        });
        return this;
    }
    haveProductCategories(): this {
        return this.withProductCategoryListMatching({
            entityName: "ProductCategory",
            toQuery: () => new SelectQuery("ProductCategory"),
        });
    }

    haveNoProductCategories(): this {
        return this.withoutProductCategoryListMatching({
            entityName: "ProductCategory",
            toQuery: () => new SelectQuery("ProductCategory"),
        });
    }

    withProductCategoryListMatching(request: { readonly entityName: "ProductCategory"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "retailGroup",
                },
            },
        });
        return this;
    }

    withoutProductCategoryListMatching(request: { readonly entityName: "ProductCategory"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "retailGroup",
                },
            },
        });
        return this;
    }
    haveSalesChannels(): this {
        return this.withSalesChannelListMatching({
            entityName: "SalesChannel",
            toQuery: () => new SelectQuery("SalesChannel"),
        });
    }

    haveNoSalesChannels(): this {
        return this.withoutSalesChannelListMatching({
            entityName: "SalesChannel",
            toQuery: () => new SelectQuery("SalesChannel"),
        });
    }

    withSalesChannelListMatching(request: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "retailGroup",
                },
            },
        });
        return this;
    }

    withoutSalesChannelListMatching(request: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "retailGroup",
                },
            },
        });
        return this;
    }
    haveOrderStatuses(): this {
        return this.withOrderStatusListMatching({
            entityName: "OrderStatus",
            toQuery: () => new SelectQuery("OrderStatus"),
        });
    }

    haveNoOrderStatuses(): this {
        return this.withoutOrderStatusListMatching({
            entityName: "OrderStatus",
            toQuery: () => new SelectQuery("OrderStatus"),
        });
    }

    withOrderStatusListMatching(request: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "retailGroup",
                },
            },
        });
        return this;
    }

    withoutOrderStatusListMatching(request: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "retailGroup",
                },
            },
        });
        return this;
    }
    haveRefundStatuses(): this {
        return this.withRefundStatusListMatching({
            entityName: "RefundStatus",
            toQuery: () => new SelectQuery("RefundStatus"),
        });
    }

    haveNoRefundStatuses(): this {
        return this.withoutRefundStatusListMatching({
            entityName: "RefundStatus",
            toQuery: () => new SelectQuery("RefundStatus"),
        });
    }

    withRefundStatusListMatching(request: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "retailGroup",
                },
            },
        });
        return this;
    }

    withoutRefundStatusListMatching(request: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "retailGroup",
                },
            },
        });
        return this;
    }

    countSalesRegions(): this {
        return this.countSalesRegionsAs("countSalesRegions");
    }

    countSalesRegionsAs(alias: string): this {
        const query = new SelectQuery("SalesRegion").filter({ version: { "$gte": 1 } });
        this.countSalesRegionsWith(alias, { entityName: "SalesRegion", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countSalesRegionsAs", relation: "salesRegionList", alias };
        return this;
    }

    countSalesRegionsWith(alias: string, child: { readonly entityName: "SalesRegion"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("salesRegionList", alias, query, true,
            { kind: "relation-count", method: "countSalesRegionsWith", relation: "salesRegionList", alias });
        return this;
    }


    countMemberAccounts(): this {
        return this.countMemberAccountsAs("countMemberAccounts");
    }

    countMemberAccountsAs(alias: string): this {
        const query = new SelectQuery("MemberAccount").filter({ version: { "$gte": 1 } });
        this.countMemberAccountsWith(alias, { entityName: "MemberAccount", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countMemberAccountsAs", relation: "memberAccountList", alias };
        return this;
    }

    countMemberAccountsWith(alias: string, child: { readonly entityName: "MemberAccount"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("memberAccountList", alias, query, true,
            { kind: "relation-count", method: "countMemberAccountsWith", relation: "memberAccountList", alias });
        return this;
    }


    countProductCategories(): this {
        return this.countProductCategoriesAs("countProductCategories");
    }

    countProductCategoriesAs(alias: string): this {
        const query = new SelectQuery("ProductCategory").filter({ version: { "$gte": 1 } });
        this.countProductCategoriesWith(alias, { entityName: "ProductCategory", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countProductCategoriesAs", relation: "productCategoryList", alias };
        return this;
    }

    countProductCategoriesWith(alias: string, child: { readonly entityName: "ProductCategory"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("productCategoryList", alias, query, true,
            { kind: "relation-count", method: "countProductCategoriesWith", relation: "productCategoryList", alias });
        return this;
    }


    countSalesChannels(): this {
        return this.countSalesChannelsAs("countSalesChannels");
    }

    countSalesChannelsAs(alias: string): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        this.countSalesChannelsWith(alias, { entityName: "SalesChannel", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countSalesChannelsAs", relation: "salesChannelList", alias };
        return this;
    }

    countSalesChannelsWith(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "relation-count", method: "countSalesChannelsWith", relation: "salesChannelList", alias });
        return this;
    }

    minDisplayOrderOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.minDisplayOrderOfSalesChannelsAs(
            "minOfDisplayOrderOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    minDisplayOrderOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "displayOrder", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "minDisplayOrderOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    maxDisplayOrderOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.maxDisplayOrderOfSalesChannelsAs(
            "maxOfDisplayOrderOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    maxDisplayOrderOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "displayOrder", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "maxDisplayOrderOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    sumDisplayOrderOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.sumDisplayOrderOfSalesChannelsAs(
            "sumOfDisplayOrderOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    sumDisplayOrderOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "displayOrder", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "sumDisplayOrderOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    avgDisplayOrderOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.avgDisplayOrderOfSalesChannelsAs(
            "avgOfDisplayOrderOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    avgDisplayOrderOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "displayOrder", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "avgDisplayOrderOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    standardDeviationDisplayOrderOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDisplayOrderOfSalesChannelsAs(
            "standardDeviationOfDisplayOrderOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    standardDeviationDisplayOrderOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "displayOrder", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDisplayOrderOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrderOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDisplayOrderOfSalesChannelsAs(
            "squareRootOfPopulationStandardDeviationOfDisplayOrderOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDisplayOrderOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "displayOrder", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDisplayOrderOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    sampleVarianceDisplayOrderOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDisplayOrderOfSalesChannelsAs(
            "sampleVarianceOfDisplayOrderOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    sampleVarianceDisplayOrderOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "displayOrder", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDisplayOrderOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    samplePopulationVarianceDisplayOrderOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDisplayOrderOfSalesChannelsAs(
            "samplePopulationVarianceOfDisplayOrderOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    samplePopulationVarianceDisplayOrderOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "displayOrder", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDisplayOrderOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    minProgressOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.minProgressOfSalesChannelsAs(
            "minOfProgressOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    minProgressOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "progress", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "minProgressOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    maxProgressOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.maxProgressOfSalesChannelsAs(
            "maxOfProgressOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    maxProgressOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "progress", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "maxProgressOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    sumProgressOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.sumProgressOfSalesChannelsAs(
            "sumOfProgressOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    sumProgressOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "progress", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "sumProgressOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    avgProgressOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.avgProgressOfSalesChannelsAs(
            "avgOfProgressOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    avgProgressOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "progress", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "avgProgressOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    standardDeviationProgressOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.standardDeviationProgressOfSalesChannelsAs(
            "standardDeviationOfProgressOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    standardDeviationProgressOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "progress", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationProgressOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationProgressOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationProgressOfSalesChannelsAs(
            "squareRootOfPopulationStandardDeviationOfProgressOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationProgressOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "progress", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationProgressOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    sampleVarianceProgressOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceProgressOfSalesChannelsAs(
            "sampleVarianceOfProgressOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    sampleVarianceProgressOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "progress", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceProgressOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    samplePopulationVarianceProgressOfSalesChannels(): this {
        const query = new SelectQuery("SalesChannel").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceProgressOfSalesChannelsAs(
            "samplePopulationVarianceOfProgressOfSalesChannels", { entityName: "SalesChannel", toQuery: () => query });
    }

    samplePopulationVarianceProgressOfSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "progress", alias);
        this.query.relationAggregate("salesChannelList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceProgressOfSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    countOrderStatuses(): this {
        return this.countOrderStatusesAs("countOrderStatuses");
    }

    countOrderStatusesAs(alias: string): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        this.countOrderStatusesWith(alias, { entityName: "OrderStatus", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countOrderStatusesAs", relation: "orderStatusList", alias };
        return this;
    }

    countOrderStatusesWith(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "relation-count", method: "countOrderStatusesWith", relation: "orderStatusList", alias });
        return this;
    }

    minDisplayOrderOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.minDisplayOrderOfOrderStatusesAs(
            "minOfDisplayOrderOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    minDisplayOrderOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "displayOrder", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "minDisplayOrderOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    maxDisplayOrderOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.maxDisplayOrderOfOrderStatusesAs(
            "maxOfDisplayOrderOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    maxDisplayOrderOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "displayOrder", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "maxDisplayOrderOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    sumDisplayOrderOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.sumDisplayOrderOfOrderStatusesAs(
            "sumOfDisplayOrderOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    sumDisplayOrderOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "displayOrder", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "sumDisplayOrderOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    avgDisplayOrderOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.avgDisplayOrderOfOrderStatusesAs(
            "avgOfDisplayOrderOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    avgDisplayOrderOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "displayOrder", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "avgDisplayOrderOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    standardDeviationDisplayOrderOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDisplayOrderOfOrderStatusesAs(
            "standardDeviationOfDisplayOrderOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    standardDeviationDisplayOrderOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "displayOrder", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDisplayOrderOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrderOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDisplayOrderOfOrderStatusesAs(
            "squareRootOfPopulationStandardDeviationOfDisplayOrderOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDisplayOrderOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "displayOrder", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDisplayOrderOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    sampleVarianceDisplayOrderOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDisplayOrderOfOrderStatusesAs(
            "sampleVarianceOfDisplayOrderOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    sampleVarianceDisplayOrderOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "displayOrder", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDisplayOrderOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    samplePopulationVarianceDisplayOrderOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDisplayOrderOfOrderStatusesAs(
            "samplePopulationVarianceOfDisplayOrderOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    samplePopulationVarianceDisplayOrderOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "displayOrder", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDisplayOrderOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    minProgressOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.minProgressOfOrderStatusesAs(
            "minOfProgressOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    minProgressOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "progress", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "minProgressOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    maxProgressOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.maxProgressOfOrderStatusesAs(
            "maxOfProgressOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    maxProgressOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "progress", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "maxProgressOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    sumProgressOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.sumProgressOfOrderStatusesAs(
            "sumOfProgressOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    sumProgressOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "progress", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "sumProgressOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    avgProgressOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.avgProgressOfOrderStatusesAs(
            "avgOfProgressOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    avgProgressOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "progress", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "avgProgressOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    standardDeviationProgressOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.standardDeviationProgressOfOrderStatusesAs(
            "standardDeviationOfProgressOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    standardDeviationProgressOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "progress", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationProgressOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationProgressOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationProgressOfOrderStatusesAs(
            "squareRootOfPopulationStandardDeviationOfProgressOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationProgressOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "progress", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationProgressOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    sampleVarianceProgressOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceProgressOfOrderStatusesAs(
            "sampleVarianceOfProgressOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    sampleVarianceProgressOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "progress", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceProgressOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    samplePopulationVarianceProgressOfOrderStatuses(): this {
        const query = new SelectQuery("OrderStatus").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceProgressOfOrderStatusesAs(
            "samplePopulationVarianceOfProgressOfOrderStatuses", { entityName: "OrderStatus", toQuery: () => query });
    }

    samplePopulationVarianceProgressOfOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "progress", alias);
        this.query.relationAggregate("orderStatusList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceProgressOfOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    countRefundStatuses(): this {
        return this.countRefundStatusesAs("countRefundStatuses");
    }

    countRefundStatusesAs(alias: string): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        this.countRefundStatusesWith(alias, { entityName: "RefundStatus", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countRefundStatusesAs", relation: "refundStatusList", alias };
        return this;
    }

    countRefundStatusesWith(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "relation-count", method: "countRefundStatusesWith", relation: "refundStatusList", alias });
        return this;
    }

    minDisplayOrderOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.minDisplayOrderOfRefundStatusesAs(
            "minOfDisplayOrderOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    minDisplayOrderOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "displayOrder", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "minDisplayOrderOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    maxDisplayOrderOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.maxDisplayOrderOfRefundStatusesAs(
            "maxOfDisplayOrderOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    maxDisplayOrderOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "displayOrder", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "maxDisplayOrderOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    sumDisplayOrderOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.sumDisplayOrderOfRefundStatusesAs(
            "sumOfDisplayOrderOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    sumDisplayOrderOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "displayOrder", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "sumDisplayOrderOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    avgDisplayOrderOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.avgDisplayOrderOfRefundStatusesAs(
            "avgOfDisplayOrderOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    avgDisplayOrderOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "displayOrder", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "avgDisplayOrderOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    standardDeviationDisplayOrderOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDisplayOrderOfRefundStatusesAs(
            "standardDeviationOfDisplayOrderOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    standardDeviationDisplayOrderOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "displayOrder", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDisplayOrderOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrderOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDisplayOrderOfRefundStatusesAs(
            "squareRootOfPopulationStandardDeviationOfDisplayOrderOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDisplayOrderOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "displayOrder", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDisplayOrderOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    sampleVarianceDisplayOrderOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDisplayOrderOfRefundStatusesAs(
            "sampleVarianceOfDisplayOrderOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    sampleVarianceDisplayOrderOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "displayOrder", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDisplayOrderOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    samplePopulationVarianceDisplayOrderOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDisplayOrderOfRefundStatusesAs(
            "samplePopulationVarianceOfDisplayOrderOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    samplePopulationVarianceDisplayOrderOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "displayOrder", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDisplayOrderOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    minProgressOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.minProgressOfRefundStatusesAs(
            "minOfProgressOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    minProgressOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "progress", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "minProgressOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    maxProgressOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.maxProgressOfRefundStatusesAs(
            "maxOfProgressOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    maxProgressOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "progress", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "maxProgressOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    sumProgressOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.sumProgressOfRefundStatusesAs(
            "sumOfProgressOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    sumProgressOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "progress", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "sumProgressOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    avgProgressOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.avgProgressOfRefundStatusesAs(
            "avgOfProgressOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    avgProgressOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "progress", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "avgProgressOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    standardDeviationProgressOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.standardDeviationProgressOfRefundStatusesAs(
            "standardDeviationOfProgressOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    standardDeviationProgressOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "progress", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationProgressOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationProgressOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationProgressOfRefundStatusesAs(
            "squareRootOfPopulationStandardDeviationOfProgressOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationProgressOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "progress", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationProgressOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    sampleVarianceProgressOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceProgressOfRefundStatusesAs(
            "sampleVarianceOfProgressOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    sampleVarianceProgressOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "progress", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceProgressOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }
    samplePopulationVarianceProgressOfRefundStatuses(): this {
        const query = new SelectQuery("RefundStatus").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceProgressOfRefundStatusesAs(
            "samplePopulationVarianceOfProgressOfRefundStatuses", { entityName: "RefundStatus", toQuery: () => query });
    }

    samplePopulationVarianceProgressOfRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "progress", alias);
        this.query.relationAggregate("refundStatusList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceProgressOfRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }

    withStatsFromPageSummary(): this {
        if (!("withStatsFromPageSummary" in this.query) || typeof this.query.withStatsFromPageSummary !== "function") {
            throw new Error("Page summaries require a TeaQL runtime with SelectQuery.withStatsFromPageSummary");
        }
        this.query.withStatsFromPageSummary();
        return this;
    }

    statsFromSalesRegions(child: { readonly entityName: "SalesRegion"; toQuery(): SelectQuery }): this {
        return this.statsFromSalesRegionsAs("refinements", child);
    }

    statsFromSalesRegionsAs(alias: string, child: { readonly entityName: "SalesRegion"; toQuery(): SelectQuery }, singleResult = false): this {
        if (alias.startsWith("_") || alias in RetailGroup.prototype) {
            throw new Error("statsFrom alias conflicts with a reserved entity member: " + alias);
        }
        // Older runtimes can still consume ordinary generated requests.
        if (!("statsFrom" in this.query) || typeof this.query.statsFrom !== "function") {
            throw new Error("Grouped relation statistics require a TeaQL runtime with SelectQuery.statsFrom");
        }
        this.query.statsFrom("salesRegionList", alias, child.toQuery(), singleResult,
            { kind: "aggregate", method: "statsFromSalesRegionsAs", relation: "salesRegionList", alias });
        return this;
    }
    statsFromMemberAccounts(child: { readonly entityName: "MemberAccount"; toQuery(): SelectQuery }): this {
        return this.statsFromMemberAccountsAs("refinements", child);
    }

    statsFromMemberAccountsAs(alias: string, child: { readonly entityName: "MemberAccount"; toQuery(): SelectQuery }, singleResult = false): this {
        if (alias.startsWith("_") || alias in RetailGroup.prototype) {
            throw new Error("statsFrom alias conflicts with a reserved entity member: " + alias);
        }
        // Older runtimes can still consume ordinary generated requests.
        if (!("statsFrom" in this.query) || typeof this.query.statsFrom !== "function") {
            throw new Error("Grouped relation statistics require a TeaQL runtime with SelectQuery.statsFrom");
        }
        this.query.statsFrom("memberAccountList", alias, child.toQuery(), singleResult,
            { kind: "aggregate", method: "statsFromMemberAccountsAs", relation: "memberAccountList", alias });
        return this;
    }
    statsFromProductCategories(child: { readonly entityName: "ProductCategory"; toQuery(): SelectQuery }): this {
        return this.statsFromProductCategoriesAs("refinements", child);
    }

    statsFromProductCategoriesAs(alias: string, child: { readonly entityName: "ProductCategory"; toQuery(): SelectQuery }, singleResult = false): this {
        if (alias.startsWith("_") || alias in RetailGroup.prototype) {
            throw new Error("statsFrom alias conflicts with a reserved entity member: " + alias);
        }
        // Older runtimes can still consume ordinary generated requests.
        if (!("statsFrom" in this.query) || typeof this.query.statsFrom !== "function") {
            throw new Error("Grouped relation statistics require a TeaQL runtime with SelectQuery.statsFrom");
        }
        this.query.statsFrom("productCategoryList", alias, child.toQuery(), singleResult,
            { kind: "aggregate", method: "statsFromProductCategoriesAs", relation: "productCategoryList", alias });
        return this;
    }
    statsFromSalesChannels(child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }): this {
        return this.statsFromSalesChannelsAs("refinements", child);
    }

    statsFromSalesChannelsAs(alias: string, child: { readonly entityName: "SalesChannel"; toQuery(): SelectQuery }, singleResult = false): this {
        if (alias.startsWith("_") || alias in RetailGroup.prototype) {
            throw new Error("statsFrom alias conflicts with a reserved entity member: " + alias);
        }
        // Older runtimes can still consume ordinary generated requests.
        if (!("statsFrom" in this.query) || typeof this.query.statsFrom !== "function") {
            throw new Error("Grouped relation statistics require a TeaQL runtime with SelectQuery.statsFrom");
        }
        this.query.statsFrom("salesChannelList", alias, child.toQuery(), singleResult,
            { kind: "aggregate", method: "statsFromSalesChannelsAs", relation: "salesChannelList", alias });
        return this;
    }
    statsFromOrderStatuses(child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }): this {
        return this.statsFromOrderStatusesAs("refinements", child);
    }

    statsFromOrderStatusesAs(alias: string, child: { readonly entityName: "OrderStatus"; toQuery(): SelectQuery }, singleResult = false): this {
        if (alias.startsWith("_") || alias in RetailGroup.prototype) {
            throw new Error("statsFrom alias conflicts with a reserved entity member: " + alias);
        }
        // Older runtimes can still consume ordinary generated requests.
        if (!("statsFrom" in this.query) || typeof this.query.statsFrom !== "function") {
            throw new Error("Grouped relation statistics require a TeaQL runtime with SelectQuery.statsFrom");
        }
        this.query.statsFrom("orderStatusList", alias, child.toQuery(), singleResult,
            { kind: "aggregate", method: "statsFromOrderStatusesAs", relation: "orderStatusList", alias });
        return this;
    }
    statsFromRefundStatuses(child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        return this.statsFromRefundStatusesAs("refinements", child);
    }

    statsFromRefundStatusesAs(alias: string, child: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }, singleResult = false): this {
        if (alias.startsWith("_") || alias in RetailGroup.prototype) {
            throw new Error("statsFrom alias conflicts with a reserved entity member: " + alias);
        }
        // Older runtimes can still consume ordinary generated requests.
        if (!("statsFrom" in this.query) || typeof this.query.statsFrom !== "function") {
            throw new Error("Grouped relation statistics require a TeaQL runtime with SelectQuery.statsFrom");
        }
        this.query.statsFrom("refundStatusList", alias, child.toQuery(), singleResult,
            { kind: "aggregate", method: "statsFromRefundStatusesAs", relation: "refundStatusList", alias });
        return this;
    }

        withIdIs(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [RetailGroup.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [RetailGroup.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [RetailGroup.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [RetailGroup.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withNameContaining(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withNameIs(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withNameIsNot(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withNameIn(...vals: string[]): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withNameNotIn(...vals: string[]): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withNameGreaterThan(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withNameGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withNameLessThan(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withNameLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withNameBetween(lower: string, upper: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withNameIsKnown(): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withNameIsUnknown(): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withNameNotContaining(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withNameStartingWith(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withNameNotStartingWith(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withNameEndingWith(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withNameNotEndingWith(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withNameSoundingLike(val: string): this {
            this.filters.push({ [RetailGroup.__teaqlFields.NAME_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [RetailGroup.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [RetailGroup.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [RetailGroup.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [RetailGroup.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [RetailGroup.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(RetailGroup.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(RetailGroup.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }

    orderByNameAscending(): this {
        this.query.orderBy(RetailGroup.__teaqlFields.NAME_PROPERTY.member, "asc");
        return this;
    }

    orderByNameDescending(): this {
        this.query.orderBy(RetailGroup.__teaqlFields.NAME_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(RetailGroup.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(RetailGroup.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(RetailGroup.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(RetailGroup.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByName(): this {
        this.query.groupBy(RetailGroup.__teaqlFields.NAME_PROPERTY.member);
        return this;
    }

    groupByNameAs(retName: string): this {
        this.query.groupBy(RetailGroup.__teaqlFields.NAME_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(RetailGroup.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(RetailGroup.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(RetailGroup.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(RetailGroup.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---

    private async executeForListInternal(context: UserContext): Promise<SmartList<RetailGroup>> {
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
            row instanceof RetailGroup
                ? row
                : RetailGroup.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<RetailGroup>(data,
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
    ): Promise<SmartList<RetailGroup>> {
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
        const data = new SmartList<RetailGroup>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof RetailGroup
                ? row
                : RetailGroup.fromRecord(row as Record<string, unknown>, new EntityRoot())),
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

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<RetailGroup> {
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
                    yield entity instanceof RetailGroup
                        ? entity
                        : RetailGroup.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableRetailGroupRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<RetailGroup>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<RetailGroup>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<RetailGroup> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return RetailGroup.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<RetailGroup>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<RetailGroup> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<RetailGroup | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}