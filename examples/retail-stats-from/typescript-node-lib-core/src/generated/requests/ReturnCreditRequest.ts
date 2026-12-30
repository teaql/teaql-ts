import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { ReturnCredit } from '../models/ReturnCredit';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class ReturnCreditRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("ReturnCredit");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "ReturnCredit" {
        return "ReturnCredit";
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

    purpose(p: string): ExecutableReturnCreditRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableReturnCreditRequest(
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
        this.query.select([ReturnCredit.__teaqlFields.ID_PROPERTY.member, ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member, ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member, ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member, ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member, ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member, ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member, ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([ReturnCredit.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }



    selectCreditNumber(): this {
        this.query.select([ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]);
        return this;
    }

    selectCreditDate(): this {
        this.query.select([ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member]);
        return this;
    }

    selectReturnedUnits(): this {
        this.query.select([ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member]);
        return this;
    }

    selectRefundMinor(): this {
        this.query.select([ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member]);
        return this;
    }

    selectRecoveredCostMinor(): this {
        this.query.select([ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectSalesLineWith(request: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        this.query.select([ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member]);
        this.query.relationQuery(
            ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member, request.toQuery(), ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectSalesLineWith", relation: ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member });
        return this;
    }
    selectRefundStatusWith(request: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        this.query.select([ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member]);
        this.query.relationQuery(
            ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member, request.toQuery(), ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectRefundStatusWith", relation: ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member });
        return this;
    }

    withSalesLineMatching(request: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutSalesLineMatching(request: { readonly entityName: "SalesLine"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withRefundStatusMatching(request: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutRefundStatusMatching(request: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }




        withIdIs(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterBySalesLine(val: any): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterBySalesLineIn(...vals: any[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withSalesLineIsKnown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withSalesLineIsUnknown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByRefundStatus(val: any): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByRefundStatusIn(...vals: any[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRefundStatusIsKnown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRefundStatusIsUnknown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withRefundStatusIsRequested(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$eq": "1001" } });
            return this;
        }
        withRefundStatusIsSettled(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$eq": "1002" } });
            return this;
        }
        withRefundStatusIsRejected(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$eq": "1003" } });
            return this;
        }

        withCreditNumberContaining(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withCreditNumberIs(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreditNumberIsNot(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreditNumberIn(...vals: string[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreditNumberNotIn(...vals: string[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreditNumberGreaterThan(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreditNumberGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreditNumberLessThan(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreditNumberLessThanOrEqualTo(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreditNumberBetween(lower: string, upper: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreditNumberIsKnown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreditNumberIsUnknown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withCreditNumberNotContaining(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withCreditNumberStartingWith(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withCreditNumberNotStartingWith(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withCreditNumberEndingWith(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withCreditNumberNotEndingWith(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withCreditNumberSoundingLike(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreditDateIs(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreditDateIsNot(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreditDateIn(...vals: string[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreditDateNotIn(...vals: string[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreditDateGreaterThan(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreditDateGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreditDateLessThan(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreditDateLessThanOrEqualTo(val: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreditDateBetween(lower: string, upper: string): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreditDateIsKnown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreditDateIsUnknown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withReturnedUnitsIs(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withReturnedUnitsIsNot(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withReturnedUnitsIn(...vals: number[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withReturnedUnitsNotIn(...vals: number[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withReturnedUnitsGreaterThan(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withReturnedUnitsGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withReturnedUnitsLessThan(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withReturnedUnitsLessThanOrEqualTo(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withReturnedUnitsBetween(lower: number, upper: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withReturnedUnitsIsKnown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withReturnedUnitsIsUnknown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withRefundMinorIs(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withRefundMinorIsNot(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withRefundMinorIn(...vals: number[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRefundMinorNotIn(...vals: number[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withRefundMinorGreaterThan(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withRefundMinorGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withRefundMinorLessThan(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withRefundMinorLessThanOrEqualTo(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withRefundMinorBetween(lower: number, upper: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withRefundMinorIsKnown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRefundMinorIsUnknown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withRecoveredCostMinorIs(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withRecoveredCostMinorIsNot(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withRecoveredCostMinorIn(...vals: number[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRecoveredCostMinorNotIn(...vals: number[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withRecoveredCostMinorGreaterThan(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withRecoveredCostMinorGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withRecoveredCostMinorLessThan(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withRecoveredCostMinorLessThanOrEqualTo(val: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withRecoveredCostMinorBetween(lower: number, upper: number): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withRecoveredCostMinorIsKnown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRecoveredCostMinorIsUnknown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [ReturnCredit.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }



    orderByCreditNumberAscending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member, "asc");
        return this;
    }

    orderByCreditNumberDescending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member, "desc");
        return this;
    }

    orderByCreditDateAscending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member, "asc");
        return this;
    }

    orderByCreditDateDescending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member, "desc");
        return this;
    }

    orderByReturnedUnitsAscending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, "asc");
        return this;
    }

    orderByReturnedUnitsDescending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, "desc");
        return this;
    }

    orderByRefundMinorAscending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, "asc");
        return this;
    }

    orderByRefundMinorDescending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, "desc");
        return this;
    }

    orderByRecoveredCostMinorAscending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, "asc");
        return this;
    }

    orderByRecoveredCostMinorDescending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(ReturnCredit.__teaqlFields.VERSION_PROPERTY.member, "desc");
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

    minReturnedUnits(): this {
        return this.minReturnedUnitsAs("minOfReturnedUnits");
    }

    minReturnedUnitsAs(retName: string): this {
        this.query.aggregate("min", ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, retName);
        return this;
    }
    maxReturnedUnits(): this {
        return this.maxReturnedUnitsAs("maxOfReturnedUnits");
    }

    maxReturnedUnitsAs(retName: string): this {
        this.query.aggregate("max", ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, retName);
        return this;
    }
    sumReturnedUnits(): this {
        return this.sumReturnedUnitsAs("sumOfReturnedUnits");
    }

    sumReturnedUnitsAs(retName: string): this {
        this.query.aggregate("sum", ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, retName);
        return this;
    }
    avgReturnedUnits(): this {
        return this.avgReturnedUnitsAs("avgOfReturnedUnits");
    }

    avgReturnedUnitsAs(retName: string): this {
        this.query.aggregate("avg", ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, retName);
        return this;
    }
    standardDeviationReturnedUnits(): this {
        return this.standardDeviationReturnedUnitsAs("standardDeviationOfReturnedUnits");
    }

    standardDeviationReturnedUnitsAs(retName: string): this {
        this.query.aggregate("stddev", ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationReturnedUnits(): this {
        return this.squareRootOfPopulationStandardDeviationReturnedUnitsAs("squareRootOfPopulationStandardDeviationOfReturnedUnits");
    }

    squareRootOfPopulationStandardDeviationReturnedUnitsAs(retName: string): this {
        this.query.aggregate("stddev_pop", ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceReturnedUnits(): this {
        return this.sampleVarianceReturnedUnitsAs("sampleVarianceOfReturnedUnits");
    }

    sampleVarianceReturnedUnitsAs(retName: string): this {
        this.query.aggregate("var_samp", ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceReturnedUnits(): this {
        return this.samplePopulationVarianceReturnedUnitsAs("samplePopulationVarianceOfReturnedUnits");
    }

    samplePopulationVarianceReturnedUnitsAs(retName: string): this {
        this.query.aggregate("var_pop", ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, retName);
        return this;
    }
    minRefundMinor(): this {
        return this.minRefundMinorAs("minOfRefundMinor");
    }

    minRefundMinorAs(retName: string): this {
        this.query.aggregate("min", ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, retName);
        return this;
    }
    maxRefundMinor(): this {
        return this.maxRefundMinorAs("maxOfRefundMinor");
    }

    maxRefundMinorAs(retName: string): this {
        this.query.aggregate("max", ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, retName);
        return this;
    }
    sumRefundMinor(): this {
        return this.sumRefundMinorAs("sumOfRefundMinor");
    }

    sumRefundMinorAs(retName: string): this {
        this.query.aggregate("sum", ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, retName);
        return this;
    }
    avgRefundMinor(): this {
        return this.avgRefundMinorAs("avgOfRefundMinor");
    }

    avgRefundMinorAs(retName: string): this {
        this.query.aggregate("avg", ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, retName);
        return this;
    }
    standardDeviationRefundMinor(): this {
        return this.standardDeviationRefundMinorAs("standardDeviationOfRefundMinor");
    }

    standardDeviationRefundMinorAs(retName: string): this {
        this.query.aggregate("stddev", ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationRefundMinor(): this {
        return this.squareRootOfPopulationStandardDeviationRefundMinorAs("squareRootOfPopulationStandardDeviationOfRefundMinor");
    }

    squareRootOfPopulationStandardDeviationRefundMinorAs(retName: string): this {
        this.query.aggregate("stddev_pop", ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceRefundMinor(): this {
        return this.sampleVarianceRefundMinorAs("sampleVarianceOfRefundMinor");
    }

    sampleVarianceRefundMinorAs(retName: string): this {
        this.query.aggregate("var_samp", ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceRefundMinor(): this {
        return this.samplePopulationVarianceRefundMinorAs("samplePopulationVarianceOfRefundMinor");
    }

    samplePopulationVarianceRefundMinorAs(retName: string): this {
        this.query.aggregate("var_pop", ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, retName);
        return this;
    }
    minRecoveredCostMinor(): this {
        return this.minRecoveredCostMinorAs("minOfRecoveredCostMinor");
    }

    minRecoveredCostMinorAs(retName: string): this {
        this.query.aggregate("min", ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    maxRecoveredCostMinor(): this {
        return this.maxRecoveredCostMinorAs("maxOfRecoveredCostMinor");
    }

    maxRecoveredCostMinorAs(retName: string): this {
        this.query.aggregate("max", ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    sumRecoveredCostMinor(): this {
        return this.sumRecoveredCostMinorAs("sumOfRecoveredCostMinor");
    }

    sumRecoveredCostMinorAs(retName: string): this {
        this.query.aggregate("sum", ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    avgRecoveredCostMinor(): this {
        return this.avgRecoveredCostMinorAs("avgOfRecoveredCostMinor");
    }

    avgRecoveredCostMinorAs(retName: string): this {
        this.query.aggregate("avg", ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    standardDeviationRecoveredCostMinor(): this {
        return this.standardDeviationRecoveredCostMinorAs("standardDeviationOfRecoveredCostMinor");
    }

    standardDeviationRecoveredCostMinorAs(retName: string): this {
        this.query.aggregate("stddev", ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationRecoveredCostMinor(): this {
        return this.squareRootOfPopulationStandardDeviationRecoveredCostMinorAs("squareRootOfPopulationStandardDeviationOfRecoveredCostMinor");
    }

    squareRootOfPopulationStandardDeviationRecoveredCostMinorAs(retName: string): this {
        this.query.aggregate("stddev_pop", ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceRecoveredCostMinor(): this {
        return this.sampleVarianceRecoveredCostMinorAs("sampleVarianceOfRecoveredCostMinor");
    }

    sampleVarianceRecoveredCostMinorAs(retName: string): this {
        this.query.aggregate("var_samp", ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceRecoveredCostMinor(): this {
        return this.samplePopulationVarianceRecoveredCostMinorAs("samplePopulationVarianceOfRecoveredCostMinor");
    }

    samplePopulationVarianceRecoveredCostMinorAs(retName: string): this {
        this.query.aggregate("var_pop", ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, retName);
        return this;
    }

    // --- Group By ---
    groupById(): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupBySalesLine(): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member);
        return this;
    }

    groupBySalesLineAs(retName: string): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member, retName);
        return this;
    }
    groupByRefundStatus(): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member);
        return this;
    }

    groupByRefundStatusAs(retName: string): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member, retName);
        return this;
    }
    groupByCreditNumber(): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member);
        return this;
    }

    groupByCreditNumberAs(retName: string): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member, retName);
        return this;
    }
    groupByCreditDate(): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member);
        return this;
    }

    groupByCreditDateAs(retName: string): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member, retName);
        return this;
    }
    groupByReturnedUnits(): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member);
        return this;
    }

    groupByReturnedUnitsAs(retName: string): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, retName);
        return this;
    }
    groupByRefundMinor(): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member);
        return this;
    }

    groupByRefundMinorAs(retName: string): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, retName);
        return this;
    }
    groupByRecoveredCostMinor(): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member);
        return this;
    }

    groupByRecoveredCostMinorAs(retName: string): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(ReturnCredit.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetBySalesLineAs(
        facetName: string,
        request: { readonly entityName: "SalesLine"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetBySalesLineAs", relation: ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByRefundStatusAs(
        facetName: string,
        request: { readonly entityName: "RefundStatus"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByRefundStatusAs", relation: ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<ReturnCredit>> {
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
            row instanceof ReturnCredit
                ? row
                : ReturnCredit.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<ReturnCredit>(data,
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
    ): Promise<SmartList<ReturnCredit>> {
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
        const data = new SmartList<ReturnCredit>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof ReturnCredit
                ? row
                : ReturnCredit.fromRecord(row as Record<string, unknown>, new EntityRoot())),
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

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<ReturnCredit> {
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
                    yield entity instanceof ReturnCredit
                        ? entity
                        : ReturnCredit.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableReturnCreditRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<ReturnCredit>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<ReturnCredit>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<ReturnCredit> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return ReturnCredit.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<ReturnCredit>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<ReturnCredit> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<ReturnCredit | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}