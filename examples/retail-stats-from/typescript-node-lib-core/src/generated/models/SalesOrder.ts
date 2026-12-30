import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { RetailStore } from './RetailStore';
import { MemberAccount } from './MemberAccount';
import { SalesChannel } from './SalesChannel';
import { OrderStatus } from './OrderStatus';
import { SalesLine } from './SalesLine';

const teaqlConstruction = Symbol("managed entity construction");

export class SalesOrder {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        RETAIL_STORE_PROPERTY: { member: "retailStore", model: "retail_store" },
        MEMBER_ACCOUNT_PROPERTY: { member: "memberAccount", model: "member_account" },
        SALES_CHANNEL_PROPERTY: { member: "salesChannel", model: "sales_channel" },
        ORDER_STATUS_PROPERTY: { member: "orderStatus", model: "order_status" },
        ORDER_NUMBER_PROPERTY: { member: "orderNumber", model: "order_number" },
        BUSINESS_DATE_PROPERTY: { member: "businessDate", model: "business_date" },
        CURRENCY_CODE_PROPERTY: { member: "currencyCode", model: "currency_code" },
        TOTAL_MINOR_PROPERTY: { member: "totalMinor", model: "total_minor" },
        COST_MINOR_PROPERTY: { member: "costMinor", model: "cost_minor" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("SalesOrder",
        [SalesOrder.__teaqlFields.ID_PROPERTY.model, SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.model, SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.model, SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.model, SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.model, SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.model, SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.model, SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.model, SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.model, SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.model, SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.model, SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.model, SalesOrder.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        retailStore?: RetailStore | string;
        memberAccount?: MemberAccount | string;
        salesChannel?: SalesChannel | string;
        orderStatus?: OrderStatus | string;
        orderNumber?: string;
        businessDate?: string;
        currencyCode?: string;
        totalMinor?: number;
        costMinor?: number;
        createTime?: string;
        updateTime?: string;
        version?: EntityVersion;

    private constructor(init?: Partial<SalesOrder>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        { const error = integer32Error(init?.totalMinor, "SalesOrder", SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(init?.costMinor, "SalesOrder", SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.model); if (error) throw error; }




        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --SalesOrder.teaqlTemporaryId, writable: true, enumerable: false });
        Object.defineProperty(this, "_salesLineList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            delete fields["salesLineList"];
            Object.assign(this, fields);
            if ((init as any).retailStore && typeof (init as any).retailStore === "object") {
                this.retailStore = (init as any).retailStore instanceof RetailStore
                    ? (init as any).retailStore
                    : RetailStore.fromRecord((init as any).retailStore);
                this.markLoaded(SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member);
            }
            if ((init as any).memberAccount && typeof (init as any).memberAccount === "object") {
                this.memberAccount = (init as any).memberAccount instanceof MemberAccount
                    ? (init as any).memberAccount
                    : MemberAccount.fromRecord((init as any).memberAccount);
                this.markLoaded(SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member);
            }
            if ((init as any).salesChannel && typeof (init as any).salesChannel === "object") {
                this.salesChannel = (init as any).salesChannel instanceof SalesChannel
                    ? (init as any).salesChannel
                    : SalesChannel.fromRecord((init as any).salesChannel);
                this.markLoaded(SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member);
            }
            if ((init as any).orderStatus && typeof (init as any).orderStatus === "object") {
                this.orderStatus = (init as any).orderStatus instanceof OrderStatus
                    ? (init as any).orderStatus
                    : OrderStatus.fromRecord((init as any).orderStatus);
                this.markLoaded(SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member);
            }
            if (Array.isArray((init as any).salesLineList)) {
                const selected = (init as any).salesLineList;
                (this as any)._salesLineList = new SmartList(selected.map(
                    (child: unknown) => child instanceof SalesLine
                        ? child
                        : SalesLine.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("salesLineList");
            }
        }
        const key = this.teaqlEntityKey();
        if ((this as any).version !== undefined) (this as any).version = entityVersion((this as any).version);
        if ((this as any)._action === "Create") (this as any)._root.markAsNew(key);
        else if ((this as any).version !== undefined) (this as any)._root.setOriginalVersion(key, (this as any).version);
        LoadedScalarSnapshot.captureFor(this, this.teaqlMutationPayload(), key, (this as any).version,
            creation ? "creationBaseline" : "hydrated");
    }

    private teaqlEntityKey(): EntityKey { return { entity: "SalesOrder", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: SalesOrder.__teaqlFields.ID_PROPERTY.member, canonical: SalesOrder.__teaqlFields.ID_PROPERTY.model }, { member: SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member, canonical: SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.model }, { member: SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member, canonical: SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.model }, { member: SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member, canonical: SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.model }, { member: SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, canonical: SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.model }, { member: SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, canonical: SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.model }, { member: SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: SalesOrder.__teaqlFields.VERSION_PROPERTY.member, canonical: SalesOrder.__teaqlFields.VERSION_PROPERTY.model }]) {
            if (Object.prototype.hasOwnProperty.call(values, field.canonical)) (this as any)[field.member] = values[field.canonical];
        }
    }
    private teaqlAttachRoot(root: EntityRoot, hydration = false): this {
        if ((this as any)._root !== root) {
            root.mergeEntityFrom((this as any)._root, this.teaqlEntityKey());
            (this as any)._root = root;
        }
        for (const child of (this as any)._salesLineList) child.teaqlAttachRoot(root, hydration);
        return this;
    }

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): SalesOrder {
        const entity = EntityCreation.hydrated(new SalesOrder(record as Partial<SalesOrder>, teaqlConstruction));
        return root ? entity.teaqlAttachRoot(root, true) : entity;
    }

    toJSON(): Record<string, unknown> {
        { const error = integer32Error(this.totalMinor, "SalesOrder", SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(this.costMinor, "SalesOrder", SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.model); if (error) throw error; }




        return this.teaqlJson(new Set());
    }

    private static teaqlJsonValue(value: any, active: Set<object>): any {
        if (value === null || value === undefined) return value;
        if (typeof value.teaqlJson === "function") return value.teaqlJson(active);
        if (Array.isArray(value)) return Array.from(value, item => this.teaqlJsonValue(item, active));
        if (typeof value.toJSON === "function") return value.toJSON();
        if (typeof value === "object") return Object.fromEntries(Object.entries(value).map(
            ([key, item]) => [key, this.teaqlJsonValue(item, active)]));
        return typeof value === "bigint" ? value.toString() : value;
    }

    private teaqlJson(active: Set<object>): Record<string, unknown> {
        if (active.has(this)) return { id: this.id, version: this.version };
        active.add(this);
        try {
            // Only enumerable business/query data participates; runtime state is private.
            const payload = Object.fromEntries(Object.entries(this).filter(([key]) => this.isLoaded(key))
                .map(([key, value]) => [key, SalesOrder.teaqlJsonValue(value, active)]));
            const childrenSalesLineList = this.salesLineList();
            if (childrenSalesLineList.isLoaded || childrenSalesLineList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["salesLineList"] = SalesOrder.teaqlJsonValue(childrenSalesLineList, active);
            }
            return payload;
        } finally { active.delete(this); }
    }

    isLoaded(field: string): boolean {
        return (this as any)._fullyLoaded || (this as any)._loadedFields.has(field);
    }

    markLoaded(...fields: string[]): this {
        for (const field of fields) (this as any)._loadedFields.add(field);
        return this;
    }

    markLoadedOnly(...fields: string[]): this {
        (this as any)._fullyLoaded = false;
        (this as any)._loadedFields = new Set(fields);
        return this;
    }

    static refer(id: string | number): SalesOrder {
        return SalesOrder.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): SalesOrder {
        return EntityCreation.bootstrap(context, "SalesOrder", id,
            reserved => new SalesOrder({id: reserved} as Partial<SalesOrder>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<SalesOrder> {
        return EntityCreation.create(context, "SalesOrder",
            reserved => new SalesOrder({id: reserved} as Partial<SalesOrder>, teaqlConstruction, true));
    }

    markForDeletion(): this {
        (this as any)._action = "Delete";
        (this as any)._root.markAsDeleted(this.teaqlEntityKey());
        return this;
    }

    auditAs(comment: string): this {
        (this as any)._comment = new MutationIntent(comment).comment;
        return this;
    }

    async save(context: UserContext): Promise<SalesOrder> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "SalesOrder", location: ObjectLocation.property("id"),
                message: "Cannot save a cancelled new root"}]);
            if (!this.teaqlValidateMutationOrigins()) return this;
            const service = context.requireResource<TeaQLDataService>("dataService");
            return await service.executeGraphSave(intent, async (graph) => {
                return this.teaqlSaveWithinGraph(context, service, graph);
            }, (graph) => {
                this.teaqlPreflightGraph(context, service, graph);
                this.teaqlValidateLoadedIdentities();
                this.teaqlAdmitGraph();
                graph.sealPreparedGraph();
            }, (graph) => {
                this.teaqlValidateLoadedIdentities();
                this.teaqlDiscardRestoredGraph(graph);
                this.teaqlAdmitGraph();
                this.teaqlNormalizeGraph(graph);
                return this.teaqlAdmitGraph();
            });
        } catch (error) {
            (context as UserContext & { recordTransactionSaveFailure?(error: unknown): void })
                .recordTransactionSaveFailure?.(error);
            throw error;
        }
    }

    /** @internal Cancellation is admitted only for a real Context-reserved creation. */
    private teaqlIsCancelledNew(): boolean {
        const key = this.teaqlEntityKey(), root = (this as any)._root;
        if ((this as any)._action !== "Delete" || !root.isNew(key) || !root.isDeleted(key)) return false;
        EntityCreation.requireMutation(this, key, this.id, "Create", root, true);
        for (const child of (this as any)._salesLineList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "SalesOrder", location: ObjectLocation.property("sales_line_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        return true;
    }

    /** @internal Pure pending-state check; nested cancellation is not an implicit cascade. */
    private teaqlHasPendingGraph(seen = new Set<object>()): boolean {
        if (seen.has(this)) return false;
        seen.add(this);
        let pending = (this as any)._action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        for (const child of (this as any)._salesLineList) pending = child.teaqlHasPendingGraph(seen) || pending;
        return pending;
    }

    /** @internal Pure provenance pass before resolving any Context resources. */
    private teaqlValidateMutationOrigins(seen = new Set<object>()): boolean {
        if (seen.has(this)) return false;
        seen.add(this);
        const ledger = (this as any)._root as EntityRoot & {
            requireKnownTransactionOutcome?(entity: object): void;
        };
        ledger.requireKnownTransactionOutcome?.(this);
        if (this.teaqlIsCancelledNew()) return false;
        const action = (this as any)._action;
        let pending = action !== "Update" || ledger.hasPending(this.teaqlEntityKey());
        EntityCreation.requireMutation(this, this.teaqlEntityKey(), this.id, action, ledger, pending);
        for (const child of (this as any)._salesLineList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        return pending;
    }

    /** @internal Read-only first pass: no ledger attachment, FK edits or no-op shortcut. */
    private teaqlValidateLoadedIdentities(seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        LoadedScalarSnapshot.forEntity(this)?.validateNativeIdentity(this.teaqlEntityKey(), this.id, this.version);
        for (const [index, child] of (this as any)._salesLineList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("sales_line_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
    }

    /** @internal Cancel known no-ops across the graph before any derived FK edits. */
    private teaqlDiscardRestoredGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(SalesOrder.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        for (const child of (this as any)._salesLineList) child.teaqlDiscardRestoredGraph(graph, seen);
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(SalesOrder.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.model]: "RetailStore",
            [SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.model]: "MemberAccount",
            [SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.model]: "SalesChannel",
            [SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.model]: "OrderStatus"
        }, () => ({ ...this.teaqlMutationPayload(),
            __teaql_key: this.teaqlEntityKey(), __teaql_action: (this as any)._action,
            __teaql_comment: (this as any)._comment,
            __teaql_load: {fullyLoaded: (this as any)._fullyLoaded, fields: [...(this as any)._loadedFields].sort()},
            "sales_line_list": graph.sourceMembers((this as any)._salesLineList)
        }));
        // Keep omitted nodes in the immutable input review, not in the write plan.
        if (this.teaqlIsCancelledNew()) return;
        for (const child of (this as any)._salesLineList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.salesOrder;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("salesOrder") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSalesOrder(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
    }

    /** @internal Whole-input version/completeness pass; does not use Context or Fix. */
    private teaqlAdmitGraph(seen = new Set<object>()): boolean {
        if (this.teaqlIsCancelledNew()) return false;
        if (seen.has(this)) return false;
        seen.add(this);
        const action = (this as any)._action;
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        EntityCreation.requireMutation(this, this.teaqlEntityKey(), this.id, action, (this as any)._root, pending);
        LoadedScalarSnapshot.forEntity(this)?.validateMutationVersion((this as any)._root, this.teaqlEntityKey());
        SalesOrder.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: SalesOrder.__teaqlFields.ID_PROPERTY.member, canonical: SalesOrder.__teaqlFields.ID_PROPERTY.model }, { member: SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member, canonical: SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.model }, { member: SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member, canonical: SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.model }, { member: SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member, canonical: SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.model }, { member: SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member, canonical: SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.model }, { member: SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member, canonical: SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.model }, { member: SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member, canonical: SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.model }, { member: SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member, canonical: SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.model }, { member: SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, canonical: SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.model }, { member: SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, canonical: SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.model }, { member: SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: SalesOrder.__teaqlFields.VERSION_PROPERTY.member, canonical: SalesOrder.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "SalesOrder", location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity"}]);
            }
        }
        let graphPending = pending;
        for (const [index, child] of (this as any)._salesLineList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("sales_line_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        return graphPending;
    }

    /** @internal Validates and fixes the complete graph before its first mutation. */
    teaqlPreflightGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return;
        seen.add(this);
        const action = (this as any)._action;
        graph.discardRestoredFields(SalesOrder.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: SalesOrder.__teaqlFields.ID_PROPERTY.member, canonical: SalesOrder.__teaqlFields.ID_PROPERTY.model }, { member: SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member, canonical: SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.model }, { member: SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member, canonical: SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.model }, { member: SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member, canonical: SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.model }, { member: SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member, canonical: SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.model }, { member: SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member, canonical: SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.model }, { member: SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member, canonical: SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.model }, { member: SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member, canonical: SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.model }, { member: SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, canonical: SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.model }, { member: SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, canonical: SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.model }, { member: SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: SalesOrder.__teaqlFields.VERSION_PROPERTY.member, canonical: SalesOrder.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "SalesOrder",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "SalesOrder", action,
            payload: action === "Update"
                ? (this as any)._root.change(this.teaqlEntityKey())
                : this.teaqlMutationPayload(),
            id: (this as any).id,
            version: LoadedScalarSnapshot.forEntity(this)?.persistedVersion,
            comment: (this as any)._comment,
            ledgerKey: this.teaqlEntityKey(), ledgerRoot: (this as any)._root,
        }, parent, (this as any)._comment).withLoadedSnapshot(LoadedScalarSnapshot.forEntity(this) ?? new LoadedScalarSnapshot());
        if (pending) service.preflightMutation(request);
        const scope = request.scopeFor(this.teaqlEntityKey());
        for (const [index, child] of (this as any)._salesLineList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.salesOrder;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("salesOrder") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSalesOrder(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("sales_line_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
    }

    /** @internal Used by generated relation cascades inside the root graph transaction. */
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<SalesOrder> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "SalesOrder",
            action: (this as any)._action,
            payload: action === "Update" ? ledgerPayload : this.teaqlMutationPayload(),
            id: (this as any).id,
            version: LoadedScalarSnapshot.forEntity(this)?.persistedVersion,
            comment: (this as any)._comment
            ,ledgerKey: this.teaqlEntityKey()
            ,ledgerRoot: (this as any)._root
        };
        const request = graph.request(mutation, parent, (this as any)._comment)
            .withLoadedSnapshot(LoadedScalarSnapshot.forEntity(this) ?? new LoadedScalarSnapshot());
        if (action === "Update" && !(this as any)._root.hasPending(this.teaqlEntityKey())) {
            const scope = request.scopeFor(this.teaqlEntityKey());
            for (const [index, child] of (this as any)._salesLineList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.salesOrder;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("salesOrder") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateSalesOrder(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("sales_line_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            return this;
        }
        const result = await service.executeMutation(request);
        graph.validatePreparedSources();
        if (!result.persistedRecord) {
            throw new Error("Mutation did not return the authoritative persisted record");
        }
        const rollbackState = {
            ownProperties: Object.getOwnPropertyDescriptors(this),
            ledgerId: (this as any)._ledgerId,
            action: (this as any)._action,
            loadedFields: new Set((this as any)._loadedFields),
            fullyLoaded: (this as any)._fullyLoaded,
            loadedSnapshot: LoadedScalarSnapshot.forEntity(this),
        };
        const oldKey = this.teaqlEntityKey();
        Object.assign(this, result.persistedRecord);
        (this as any)._ledgerId = (this as any).id ?? (this as any)._ledgerId;
        const newKey = this.teaqlEntityKey();
        (this as any)._root.rekey(oldKey, newKey);
        const committedSnapshot = this.teaqlScalarSnapshot();
        const ledger: EntityRoot = (this as any)._root;
        let restoreVersion: (() => void) | undefined;
        service.afterGraphRollback(() => {
            restoreVersion?.();
            for (const name of Object.getOwnPropertyNames(this)) {
                if (!Object.prototype.hasOwnProperty.call(rollbackState.ownProperties, name)) delete (this as any)[name];
            }
            Object.defineProperties(this, rollbackState.ownProperties);
            (this as any)._ledgerId = rollbackState.ledgerId;
            (this as any)._action = rollbackState.action;
            (this as any)._loadedFields = rollbackState.loadedFields;
            (this as any)._fullyLoaded = rollbackState.fullyLoaded;
            LoadedScalarSnapshot.restoreFor(this, rollbackState.loadedSnapshot);
            ledger.rekey(newKey, oldKey);
            if (restoreVersion) {
                const pending = ledger.change(oldKey);
                for (const field of [{ member: SalesOrder.__teaqlFields.ID_PROPERTY.member, canonical: SalesOrder.__teaqlFields.ID_PROPERTY.model }, { member: SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member, canonical: SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.model }, { member: SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member, canonical: SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.model }, { member: SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member, canonical: SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.model }, { member: SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member, canonical: SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.model }, { member: SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member, canonical: SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.model }, { member: SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member, canonical: SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.model }, { member: SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member, canonical: SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.model }, { member: SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member, canonical: SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.model }, { member: SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member, canonical: SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.model }, { member: SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: SalesOrder.__teaqlFields.VERSION_PROPERTY.member, canonical: SalesOrder.__teaqlFields.VERSION_PROPERTY.model }]) {
                    if (field.canonical !== "id" && field.canonical !== "version"
                        && Object.prototype.hasOwnProperty.call(pending, field.canonical)) {
                        (this as any)[field.member] = pending[field.canonical];
                    }
                }
                if (ledger.isDeleted(oldKey)) (this as any)._action = "Delete";
            }
        });
        (this as any)._loadedFields = new Set(Object.keys(result.persistedRecord));
        (this as any)._fullyLoaded = false;
        // Normalize the native action before the prepared result captures it.
        // The ledger keeps pending deletion until commit; rollback restores
        // rollbackState.action so the same graph can retry every mutation kind.
        (this as any)._action = "Update";
        graph.acceptPreparedResult((this as any)._root, oldKey, newKey);
        const scope = request.scopeFor(newKey);
        for (const [index, child] of (this as any)._salesLineList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.salesOrder;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("salesOrder") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSalesOrder(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("sales_line_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        const committed = () => {
            graph.validatePreparedSources();
            LoadedScalarSnapshot.restoreFor(this, committedSnapshot);
            ledger.clearEntity(newKey);
            if ((this as any).version !== undefined) ledger.acceptCommittedVersion(newKey, (this as any).version);
            graph.finishPreparedCommit(ledger, newKey);
        };
        if (service.afterGraphPersistence) {
            service.afterGraphPersistence(committed, () => {
                graph.validatePreparedSources();
                restoreVersion = (ledger as EntityRoot & {
                    stagePersistedVersion(key: EntityKey, version: EntityVersion): () => void;
                }).stagePersistedVersion(newKey, result.version ?? (this as any).version);
                LoadedScalarSnapshot.restoreFor(this, committedSnapshot);
                graph.finishPreparedCommit(ledger, newKey);
            });
        } else service.afterGraphCommit(committed);
        return this;
    }

    private teaqlMutationPayload(): Record<string, unknown> {
        return {
            [SalesOrder.__teaqlFields.ID_PROPERTY.model]: this.id,
            [SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.model]: this.retailStore,
            [SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.model]: this.memberAccount,
            [SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.model]: this.salesChannel,
            [SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.model]: this.orderStatus,
            [SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.model]: this.orderNumber,
            [SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.model]: this.businessDate,
            [SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.model]: this.currencyCode,
            [SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.model]: this.totalMinor,
            [SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.model]: this.costMinor,
            [SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [SalesOrder.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(SalesOrder.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateOrderNumber(value: string): this {
        this.orderNumber = value;
        this.markLoaded(SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.ORDER_NUMBER_PROPERTY.model, value);
        return this;
    }

    updateBusinessDate(value: string): this {
        this.businessDate = value;
        this.markLoaded(SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.BUSINESS_DATE_PROPERTY.model, value);
        return this;
    }

    updateCurrencyCode(value: string): this {
        this.currencyCode = value;
        this.markLoaded(SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.CURRENCY_CODE_PROPERTY.model, value);
        return this;
    }

    updateTotalMinor(value: number): this {
        this.totalMinor = value;
        this.markLoaded(SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.TOTAL_MINOR_PROPERTY.model, value);
        return this;
    }

    updateCostMinor(value: number): this {
        this.costMinor = value;
        this.markLoaded(SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.COST_MINOR_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(SalesOrder.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateRetailStore(value: any): this {
        this.retailStore = value?.id ?? value;
        this.markLoaded(SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.RETAIL_STORE_PROPERTY.model, this.retailStore);
        return this;
    }


    updateMemberAccount(value: any): this {
        this.memberAccount = value?.id ?? value;
        this.markLoaded(SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.MEMBER_ACCOUNT_PROPERTY.model, this.memberAccount);
        return this;
    }


    updateSalesChannel(value: any): this {
        this.salesChannel = value?.id ?? value;
        this.markLoaded(SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.model, this.salesChannel);
        return this;
    }
    public updateSalesChannelToOnline(): SalesOrder {
        this.salesChannel = "1001";
        this.markLoaded(SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.model, this.salesChannel);
        return this;
    }
    public updateSalesChannelToCounter(): SalesOrder {
        this.salesChannel = "1002";
        this.markLoaded(SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.SALES_CHANNEL_PROPERTY.model, this.salesChannel);
        return this;
    }


    updateOrderStatus(value: any): this {
        this.orderStatus = value?.id ?? value;
        this.markLoaded(SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.model, this.orderStatus);
        return this;
    }
    public updateOrderStatusToDraft(): SalesOrder {
        this.orderStatus = "1001";
        this.markLoaded(SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.model, this.orderStatus);
        return this;
    }
    public updateOrderStatusToConfirmed(): SalesOrder {
        this.orderStatus = "1002";
        this.markLoaded(SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.model, this.orderStatus);
        return this;
    }
    public updateOrderStatusToPaid(): SalesOrder {
        this.orderStatus = "1003";
        this.markLoaded(SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.model, this.orderStatus);
        return this;
    }
    public updateOrderStatusToCancelled(): SalesOrder {
        this.orderStatus = "1004";
        this.markLoaded(SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesOrder.__teaqlFields.ORDER_STATUS_PROPERTY.model, this.orderStatus);
        return this;
    }

    salesLineList(): SmartList<SalesLine> {
        return (this as any)._salesLineList;
    }
}