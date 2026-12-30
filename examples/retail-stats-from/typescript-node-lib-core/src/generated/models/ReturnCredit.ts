import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { SalesLine } from './SalesLine';
import { RefundStatus } from './RefundStatus';

const teaqlConstruction = Symbol("managed entity construction");

export class ReturnCredit {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        SALES_LINE_PROPERTY: { member: "salesLine", model: "sales_line" },
        REFUND_STATUS_PROPERTY: { member: "refundStatus", model: "refund_status" },
        CREDIT_NUMBER_PROPERTY: { member: "creditNumber", model: "credit_number" },
        CREDIT_DATE_PROPERTY: { member: "creditDate", model: "credit_date" },
        RETURNED_UNITS_PROPERTY: { member: "returnedUnits", model: "returned_units" },
        REFUND_MINOR_PROPERTY: { member: "refundMinor", model: "refund_minor" },
        RECOVERED_COST_MINOR_PROPERTY: { member: "recoveredCostMinor", model: "recovered_cost_minor" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("ReturnCredit",
        [ReturnCredit.__teaqlFields.ID_PROPERTY.model, ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.model, ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.model, ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.model, ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.model, ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.model, ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.model, ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.model, ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.model, ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.model, ReturnCredit.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        salesLine?: SalesLine | string;
        refundStatus?: RefundStatus | string;
        creditNumber?: string;
        creditDate?: string;
        returnedUnits?: number;
        refundMinor?: number;
        recoveredCostMinor?: number;
        createTime?: string;
        updateTime?: string;
        version?: EntityVersion;

    private constructor(init?: Partial<ReturnCredit>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        { const error = integer32Error(init?.returnedUnits, "ReturnCredit", ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(init?.refundMinor, "ReturnCredit", ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(init?.recoveredCostMinor, "ReturnCredit", ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.model); if (error) throw error; }




        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --ReturnCredit.teaqlTemporaryId, writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            Object.assign(this, fields);
            if ((init as any).salesLine && typeof (init as any).salesLine === "object") {
                this.salesLine = (init as any).salesLine instanceof SalesLine
                    ? (init as any).salesLine
                    : SalesLine.fromRecord((init as any).salesLine);
                this.markLoaded(ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member);
            }
            if ((init as any).refundStatus && typeof (init as any).refundStatus === "object") {
                this.refundStatus = (init as any).refundStatus instanceof RefundStatus
                    ? (init as any).refundStatus
                    : RefundStatus.fromRecord((init as any).refundStatus);
                this.markLoaded(ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member);
            }
        }
        const key = this.teaqlEntityKey();
        if ((this as any).version !== undefined) (this as any).version = entityVersion((this as any).version);
        if ((this as any)._action === "Create") (this as any)._root.markAsNew(key);
        else if ((this as any).version !== undefined) (this as any)._root.setOriginalVersion(key, (this as any).version);
        LoadedScalarSnapshot.captureFor(this, this.teaqlMutationPayload(), key, (this as any).version,
            creation ? "creationBaseline" : "hydrated");
    }

    private teaqlEntityKey(): EntityKey { return { entity: "ReturnCredit", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: ReturnCredit.__teaqlFields.ID_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.ID_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.VERSION_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.VERSION_PROPERTY.model }]) {
            if (Object.prototype.hasOwnProperty.call(values, field.canonical)) (this as any)[field.member] = values[field.canonical];
        }
    }
    private teaqlAttachRoot(root: EntityRoot, hydration = false): this {
        if ((this as any)._root !== root) {
            root.mergeEntityFrom((this as any)._root, this.teaqlEntityKey());
            (this as any)._root = root;
        }
        return this;
    }

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): ReturnCredit {
        const entity = EntityCreation.hydrated(new ReturnCredit(record as Partial<ReturnCredit>, teaqlConstruction));
        return root ? entity.teaqlAttachRoot(root, true) : entity;
    }

    toJSON(): Record<string, unknown> {
        { const error = integer32Error(this.returnedUnits, "ReturnCredit", ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(this.refundMinor, "ReturnCredit", ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(this.recoveredCostMinor, "ReturnCredit", ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.model); if (error) throw error; }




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
                .map(([key, value]) => [key, ReturnCredit.teaqlJsonValue(value, active)]));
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

    static refer(id: string | number): ReturnCredit {
        return ReturnCredit.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): ReturnCredit {
        return EntityCreation.bootstrap(context, "ReturnCredit", id,
            reserved => new ReturnCredit({id: reserved} as Partial<ReturnCredit>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<ReturnCredit> {
        return EntityCreation.create(context, "ReturnCredit",
            reserved => new ReturnCredit({id: reserved} as Partial<ReturnCredit>, teaqlConstruction, true));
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

    async save(context: UserContext): Promise<ReturnCredit> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "ReturnCredit", location: ObjectLocation.property("id"),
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
        return true;
    }

    /** @internal Pure pending-state check; nested cancellation is not an implicit cascade. */
    private teaqlHasPendingGraph(seen = new Set<object>()): boolean {
        if (seen.has(this)) return false;
        seen.add(this);
        let pending = (this as any)._action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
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
        return pending;
    }

    /** @internal Read-only first pass: no ledger attachment, FK edits or no-op shortcut. */
    private teaqlValidateLoadedIdentities(seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        LoadedScalarSnapshot.forEntity(this)?.validateNativeIdentity(this.teaqlEntityKey(), this.id, this.version);
    }

    /** @internal Cancel known no-ops across the graph before any derived FK edits. */
    private teaqlDiscardRestoredGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(ReturnCredit.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(ReturnCredit.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.model]: "SalesLine",
            [ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.model]: "RefundStatus"
        }, () => ({ ...this.teaqlMutationPayload(),
            __teaql_key: this.teaqlEntityKey(), __teaql_action: (this as any)._action,
            __teaql_comment: (this as any)._comment,
            __teaql_load: {fullyLoaded: (this as any)._fullyLoaded, fields: [...(this as any)._loadedFields].sort()},
        }));
        // Keep omitted nodes in the immutable input review, not in the write plan.
        if (this.teaqlIsCancelledNew()) return;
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
        ReturnCredit.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: ReturnCredit.__teaqlFields.ID_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.ID_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.VERSION_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "ReturnCredit", location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity"}]);
            }
        }
        let graphPending = pending;
        return graphPending;
    }

    /** @internal Validates and fixes the complete graph before its first mutation. */
    teaqlPreflightGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return;
        seen.add(this);
        const action = (this as any)._action;
        graph.discardRestoredFields(ReturnCredit.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: ReturnCredit.__teaqlFields.ID_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.ID_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.VERSION_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "ReturnCredit",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "ReturnCredit", action,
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
    }

    /** @internal Used by generated relation cascades inside the root graph transaction. */
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<ReturnCredit> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "ReturnCredit",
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
                for (const field of [{ member: ReturnCredit.__teaqlFields.ID_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.ID_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: ReturnCredit.__teaqlFields.VERSION_PROPERTY.member, canonical: ReturnCredit.__teaqlFields.VERSION_PROPERTY.model }]) {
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
            [ReturnCredit.__teaqlFields.ID_PROPERTY.model]: this.id,
            [ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.model]: this.salesLine,
            [ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.model]: this.refundStatus,
            [ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.model]: this.creditNumber,
            [ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.model]: this.creditDate,
            [ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.model]: this.returnedUnits,
            [ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.model]: this.refundMinor,
            [ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.model]: this.recoveredCostMinor,
            [ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [ReturnCredit.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(ReturnCredit.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateCreditNumber(value: string): this {
        this.creditNumber = value;
        this.markLoaded(ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.CREDIT_NUMBER_PROPERTY.model, value);
        return this;
    }

    updateCreditDate(value: string): this {
        this.creditDate = value;
        this.markLoaded(ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.CREDIT_DATE_PROPERTY.model, value);
        return this;
    }

    updateReturnedUnits(value: number): this {
        this.returnedUnits = value;
        this.markLoaded(ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.RETURNED_UNITS_PROPERTY.model, value);
        return this;
    }

    updateRefundMinor(value: number): this {
        this.refundMinor = value;
        this.markLoaded(ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.REFUND_MINOR_PROPERTY.model, value);
        return this;
    }

    updateRecoveredCostMinor(value: number): this {
        this.recoveredCostMinor = value;
        this.markLoaded(ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.RECOVERED_COST_MINOR_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(ReturnCredit.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateSalesLine(value: any): this {
        this.salesLine = value?.id ?? value;
        this.markLoaded(ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.SALES_LINE_PROPERTY.model, this.salesLine);
        return this;
    }


    updateRefundStatus(value: any): this {
        this.refundStatus = value?.id ?? value;
        this.markLoaded(ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.model, this.refundStatus);
        return this;
    }
    public updateRefundStatusToRequested(): ReturnCredit {
        this.refundStatus = "1001";
        this.markLoaded(ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.model, this.refundStatus);
        return this;
    }
    public updateRefundStatusToSettled(): ReturnCredit {
        this.refundStatus = "1002";
        this.markLoaded(ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.model, this.refundStatus);
        return this;
    }
    public updateRefundStatusToRejected(): ReturnCredit {
        this.refundStatus = "1003";
        this.markLoaded(ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), ReturnCredit.__teaqlFields.REFUND_STATUS_PROPERTY.model, this.refundStatus);
        return this;
    }

}