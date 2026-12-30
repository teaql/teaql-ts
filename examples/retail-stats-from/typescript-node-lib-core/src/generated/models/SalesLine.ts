import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { SalesOrder } from './SalesOrder';
import { StockItem } from './StockItem';
import { ReturnCredit } from './ReturnCredit';

const teaqlConstruction = Symbol("managed entity construction");

export class SalesLine {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        SALES_ORDER_PROPERTY: { member: "salesOrder", model: "sales_order" },
        STOCK_ITEM_PROPERTY: { member: "stockItem", model: "stock_item" },
        QUANTITY_PROPERTY: { member: "quantity", model: "quantity" },
        UNIT_PRICE_MINOR_PROPERTY: { member: "unitPriceMinor", model: "unit_price_minor" },
        DISCOUNT_MINOR_PROPERTY: { member: "discountMinor", model: "discount_minor" },
        LINE_AMOUNT_MINOR_PROPERTY: { member: "lineAmountMinor", model: "line_amount_minor" },
        UNIT_COST_MINOR_PROPERTY: { member: "unitCostMinor", model: "unit_cost_minor" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("SalesLine",
        [SalesLine.__teaqlFields.ID_PROPERTY.model, SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.model, SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.model, SalesLine.__teaqlFields.QUANTITY_PROPERTY.model, SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.model, SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.model, SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.model, SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.model, SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.model, SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.model, SalesLine.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        salesOrder?: SalesOrder | string;
        stockItem?: StockItem | string;
        quantity?: number;
        unitPriceMinor?: number;
        discountMinor?: number;
        lineAmountMinor?: number;
        unitCostMinor?: number;
        createTime?: string;
        updateTime?: string;
        version?: EntityVersion;

    private constructor(init?: Partial<SalesLine>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        { const error = integer32Error(init?.quantity, "SalesLine", SalesLine.__teaqlFields.QUANTITY_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(init?.unitPriceMinor, "SalesLine", SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(init?.discountMinor, "SalesLine", SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(init?.lineAmountMinor, "SalesLine", SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(init?.unitCostMinor, "SalesLine", SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.model); if (error) throw error; }




        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --SalesLine.teaqlTemporaryId, writable: true, enumerable: false });
        Object.defineProperty(this, "_returnCreditList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            delete fields["returnCreditList"];
            Object.assign(this, fields);
            if ((init as any).salesOrder && typeof (init as any).salesOrder === "object") {
                this.salesOrder = (init as any).salesOrder instanceof SalesOrder
                    ? (init as any).salesOrder
                    : SalesOrder.fromRecord((init as any).salesOrder);
                this.markLoaded(SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member);
            }
            if ((init as any).stockItem && typeof (init as any).stockItem === "object") {
                this.stockItem = (init as any).stockItem instanceof StockItem
                    ? (init as any).stockItem
                    : StockItem.fromRecord((init as any).stockItem);
                this.markLoaded(SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member);
            }
            if (Array.isArray((init as any).returnCreditList)) {
                const selected = (init as any).returnCreditList;
                (this as any)._returnCreditList = new SmartList(selected.map(
                    (child: unknown) => child instanceof ReturnCredit
                        ? child
                        : ReturnCredit.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("returnCreditList");
            }
        }
        const key = this.teaqlEntityKey();
        if ((this as any).version !== undefined) (this as any).version = entityVersion((this as any).version);
        if ((this as any)._action === "Create") (this as any)._root.markAsNew(key);
        else if ((this as any).version !== undefined) (this as any)._root.setOriginalVersion(key, (this as any).version);
        LoadedScalarSnapshot.captureFor(this, this.teaqlMutationPayload(), key, (this as any).version,
            creation ? "creationBaseline" : "hydrated");
    }

    private teaqlEntityKey(): EntityKey { return { entity: "SalesLine", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: SalesLine.__teaqlFields.ID_PROPERTY.member, canonical: SalesLine.__teaqlFields.ID_PROPERTY.model }, { member: SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, canonical: SalesLine.__teaqlFields.QUANTITY_PROPERTY.model }, { member: SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: SalesLine.__teaqlFields.VERSION_PROPERTY.member, canonical: SalesLine.__teaqlFields.VERSION_PROPERTY.model }]) {
            if (Object.prototype.hasOwnProperty.call(values, field.canonical)) (this as any)[field.member] = values[field.canonical];
        }
    }
    private teaqlAttachRoot(root: EntityRoot, hydration = false): this {
        if ((this as any)._root !== root) {
            root.mergeEntityFrom((this as any)._root, this.teaqlEntityKey());
            (this as any)._root = root;
        }
        for (const child of (this as any)._returnCreditList) child.teaqlAttachRoot(root, hydration);
        return this;
    }

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): SalesLine {
        const entity = EntityCreation.hydrated(new SalesLine(record as Partial<SalesLine>, teaqlConstruction));
        return root ? entity.teaqlAttachRoot(root, true) : entity;
    }

    toJSON(): Record<string, unknown> {
        { const error = integer32Error(this.quantity, "SalesLine", SalesLine.__teaqlFields.QUANTITY_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(this.unitPriceMinor, "SalesLine", SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(this.discountMinor, "SalesLine", SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(this.lineAmountMinor, "SalesLine", SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(this.unitCostMinor, "SalesLine", SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.model); if (error) throw error; }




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
                .map(([key, value]) => [key, SalesLine.teaqlJsonValue(value, active)]));
            const childrenReturnCreditList = this.returnCreditList();
            if (childrenReturnCreditList.isLoaded || childrenReturnCreditList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["returnCreditList"] = SalesLine.teaqlJsonValue(childrenReturnCreditList, active);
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

    static refer(id: string | number): SalesLine {
        return SalesLine.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): SalesLine {
        return EntityCreation.bootstrap(context, "SalesLine", id,
            reserved => new SalesLine({id: reserved} as Partial<SalesLine>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<SalesLine> {
        return EntityCreation.create(context, "SalesLine",
            reserved => new SalesLine({id: reserved} as Partial<SalesLine>, teaqlConstruction, true));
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

    async save(context: UserContext): Promise<SalesLine> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "SalesLine", location: ObjectLocation.property("id"),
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
        for (const child of (this as any)._returnCreditList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "SalesLine", location: ObjectLocation.property("return_credit_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        return true;
    }

    /** @internal Pure pending-state check; nested cancellation is not an implicit cascade. */
    private teaqlHasPendingGraph(seen = new Set<object>()): boolean {
        if (seen.has(this)) return false;
        seen.add(this);
        let pending = (this as any)._action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        for (const child of (this as any)._returnCreditList) pending = child.teaqlHasPendingGraph(seen) || pending;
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
        for (const child of (this as any)._returnCreditList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        return pending;
    }

    /** @internal Read-only first pass: no ledger attachment, FK edits or no-op shortcut. */
    private teaqlValidateLoadedIdentities(seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        LoadedScalarSnapshot.forEntity(this)?.validateNativeIdentity(this.teaqlEntityKey(), this.id, this.version);
        for (const [index, child] of (this as any)._returnCreditList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("return_credit_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
    }

    /** @internal Cancel known no-ops across the graph before any derived FK edits. */
    private teaqlDiscardRestoredGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(SalesLine.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        for (const child of (this as any)._returnCreditList) child.teaqlDiscardRestoredGraph(graph, seen);
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(SalesLine.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.model]: "SalesOrder",
            [SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.model]: "StockItem"
        }, () => ({ ...this.teaqlMutationPayload(),
            __teaql_key: this.teaqlEntityKey(), __teaql_action: (this as any)._action,
            __teaql_comment: (this as any)._comment,
            __teaql_load: {fullyLoaded: (this as any)._fullyLoaded, fields: [...(this as any)._loadedFields].sort()},
            "return_credit_list": graph.sourceMembers((this as any)._returnCreditList)
        }));
        // Keep omitted nodes in the immutable input review, not in the write plan.
        if (this.teaqlIsCancelledNew()) return;
        for (const child of (this as any)._returnCreditList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.salesLine;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("salesLine") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSalesLine(this);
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
        SalesLine.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: SalesLine.__teaqlFields.ID_PROPERTY.member, canonical: SalesLine.__teaqlFields.ID_PROPERTY.model }, { member: SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member, canonical: SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.model }, { member: SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member, canonical: SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.model }, { member: SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, canonical: SalesLine.__teaqlFields.QUANTITY_PROPERTY.model }, { member: SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: SalesLine.__teaqlFields.VERSION_PROPERTY.member, canonical: SalesLine.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "SalesLine", location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity"}]);
            }
        }
        let graphPending = pending;
        for (const [index, child] of (this as any)._returnCreditList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("return_credit_list").index(index);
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
        graph.discardRestoredFields(SalesLine.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: SalesLine.__teaqlFields.ID_PROPERTY.member, canonical: SalesLine.__teaqlFields.ID_PROPERTY.model }, { member: SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member, canonical: SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.model }, { member: SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member, canonical: SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.model }, { member: SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, canonical: SalesLine.__teaqlFields.QUANTITY_PROPERTY.model }, { member: SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: SalesLine.__teaqlFields.VERSION_PROPERTY.member, canonical: SalesLine.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "SalesLine",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "SalesLine", action,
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
        for (const [index, child] of (this as any)._returnCreditList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.salesLine;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("salesLine") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSalesLine(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("return_credit_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
    }

    /** @internal Used by generated relation cascades inside the root graph transaction. */
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<SalesLine> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "SalesLine",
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
            for (const [index, child] of (this as any)._returnCreditList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.salesLine;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("salesLine") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateSalesLine(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("return_credit_list").index(index);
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
                for (const field of [{ member: SalesLine.__teaqlFields.ID_PROPERTY.member, canonical: SalesLine.__teaqlFields.ID_PROPERTY.model }, { member: SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member, canonical: SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.model }, { member: SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member, canonical: SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.model }, { member: SalesLine.__teaqlFields.QUANTITY_PROPERTY.member, canonical: SalesLine.__teaqlFields.QUANTITY_PROPERTY.model }, { member: SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member, canonical: SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.model }, { member: SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: SalesLine.__teaqlFields.VERSION_PROPERTY.member, canonical: SalesLine.__teaqlFields.VERSION_PROPERTY.model }]) {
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
        for (const [index, child] of (this as any)._returnCreditList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.salesLine;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("salesLine") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSalesLine(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("return_credit_list").index(index);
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
            [SalesLine.__teaqlFields.ID_PROPERTY.model]: this.id,
            [SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.model]: this.salesOrder,
            [SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.model]: this.stockItem,
            [SalesLine.__teaqlFields.QUANTITY_PROPERTY.model]: this.quantity,
            [SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.model]: this.unitPriceMinor,
            [SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.model]: this.discountMinor,
            [SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.model]: this.lineAmountMinor,
            [SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.model]: this.unitCostMinor,
            [SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [SalesLine.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(SalesLine.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesLine.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateQuantity(value: number): this {
        this.quantity = value;
        this.markLoaded(SalesLine.__teaqlFields.QUANTITY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesLine.__teaqlFields.QUANTITY_PROPERTY.model, value);
        return this;
    }

    updateUnitPriceMinor(value: number): this {
        this.unitPriceMinor = value;
        this.markLoaded(SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesLine.__teaqlFields.UNIT_PRICE_MINOR_PROPERTY.model, value);
        return this;
    }

    updateDiscountMinor(value: number): this {
        this.discountMinor = value;
        this.markLoaded(SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesLine.__teaqlFields.DISCOUNT_MINOR_PROPERTY.model, value);
        return this;
    }

    updateLineAmountMinor(value: number): this {
        this.lineAmountMinor = value;
        this.markLoaded(SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesLine.__teaqlFields.LINE_AMOUNT_MINOR_PROPERTY.model, value);
        return this;
    }

    updateUnitCostMinor(value: number): this {
        this.unitCostMinor = value;
        this.markLoaded(SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesLine.__teaqlFields.UNIT_COST_MINOR_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesLine.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesLine.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(SalesLine.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesLine.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateSalesOrder(value: any): this {
        this.salesOrder = value?.id ?? value;
        this.markLoaded(SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesLine.__teaqlFields.SALES_ORDER_PROPERTY.model, this.salesOrder);
        return this;
    }


    updateStockItem(value: any): this {
        this.stockItem = value?.id ?? value;
        this.markLoaded(SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SalesLine.__teaqlFields.STOCK_ITEM_PROPERTY.model, this.stockItem);
        return this;
    }

    returnCreditList(): SmartList<ReturnCredit> {
        return (this as any)._returnCreditList;
    }
}