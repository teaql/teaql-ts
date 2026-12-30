import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { RetailGroup } from './RetailGroup';
import { ReturnCredit } from './ReturnCredit';

const teaqlConstruction = Symbol("managed entity construction");

export class RefundStatus {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        RETAIL_GROUP_PROPERTY: { member: "retailGroup", model: "retail_group" },
        ID_PROPERTY: { member: "id", model: "id" },
        NAME_PROPERTY: { member: "name", model: "name" },
        CODE_PROPERTY: { member: "code", model: "code" },
        COLOR_PROPERTY: { member: "color", model: "color" },
        DISPLAY_ORDER_PROPERTY: { member: "displayOrder", model: "display_order" },
        PROGRESS_PROPERTY: { member: "progress", model: "progress" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("RefundStatus",
        [RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.model, RefundStatus.__teaqlFields.ID_PROPERTY.model, RefundStatus.__teaqlFields.NAME_PROPERTY.model, RefundStatus.__teaqlFields.CODE_PROPERTY.model, RefundStatus.__teaqlFields.COLOR_PROPERTY.model, RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.model, RefundStatus.__teaqlFields.PROGRESS_PROPERTY.model, RefundStatus.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        retailGroup?: RetailGroup | string;
        id?: string;
        name?: string;
        code?: string;
        color?: string;
        displayOrder?: Decimal;
        progress?: Decimal;
        version?: EntityVersion;

    private constructor(init?: Partial<RefundStatus>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --RefundStatus.teaqlTemporaryId, writable: true, enumerable: false });
        Object.defineProperty(this, "_returnCreditList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            delete fields["returnCreditList"];
            Object.assign(this, fields);
            if ((init as any).retailGroup && typeof (init as any).retailGroup === "object") {
                this.retailGroup = (init as any).retailGroup instanceof RetailGroup
                    ? (init as any).retailGroup
                    : RetailGroup.fromRecord((init as any).retailGroup);
                this.markLoaded(RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member);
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

    private teaqlEntityKey(): EntityKey { return { entity: "RefundStatus", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: RefundStatus.__teaqlFields.ID_PROPERTY.member, canonical: RefundStatus.__teaqlFields.ID_PROPERTY.model }, { member: RefundStatus.__teaqlFields.NAME_PROPERTY.member, canonical: RefundStatus.__teaqlFields.NAME_PROPERTY.model }, { member: RefundStatus.__teaqlFields.CODE_PROPERTY.member, canonical: RefundStatus.__teaqlFields.CODE_PROPERTY.model }, { member: RefundStatus.__teaqlFields.COLOR_PROPERTY.member, canonical: RefundStatus.__teaqlFields.COLOR_PROPERTY.model }, { member: RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, canonical: RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.model }, { member: RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, canonical: RefundStatus.__teaqlFields.PROGRESS_PROPERTY.model }, { member: RefundStatus.__teaqlFields.VERSION_PROPERTY.member, canonical: RefundStatus.__teaqlFields.VERSION_PROPERTY.model }]) {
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

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): RefundStatus {
        const entity = EntityCreation.hydrated(new RefundStatus(record as Partial<RefundStatus>, teaqlConstruction));
        return root ? entity.teaqlAttachRoot(root, true) : entity;
    }

    toJSON(): Record<string, unknown> {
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
                .map(([key, value]) => [key, RefundStatus.teaqlJsonValue(value, active)]));
            const childrenReturnCreditList = this.returnCreditList();
            if (childrenReturnCreditList.isLoaded || childrenReturnCreditList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["returnCreditList"] = RefundStatus.teaqlJsonValue(childrenReturnCreditList, active);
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

    static refer(id: string | number): RefundStatus {
        return RefundStatus.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): RefundStatus {
        return EntityCreation.bootstrap(context, "RefundStatus", id,
            reserved => new RefundStatus({id: reserved} as Partial<RefundStatus>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<RefundStatus> {
        return EntityCreation.create(context, "RefundStatus",
            reserved => new RefundStatus({id: reserved} as Partial<RefundStatus>, teaqlConstruction, true));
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

    async save(context: UserContext): Promise<RefundStatus> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "RefundStatus", location: ObjectLocation.property("id"),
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
                entityType: "RefundStatus", location: ObjectLocation.property("return_credit_list"),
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
        graph.discardRestoredFields(RefundStatus.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        for (const child of (this as any)._returnCreditList) child.teaqlDiscardRestoredGraph(graph, seen);
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(RefundStatus.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.model]: "RetailGroup"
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
            const currentParent = child.refundStatus;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("refundStatus") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateRefundStatus(this);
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
        RefundStatus.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member, canonical: RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.model }, { member: RefundStatus.__teaqlFields.ID_PROPERTY.member, canonical: RefundStatus.__teaqlFields.ID_PROPERTY.model }, { member: RefundStatus.__teaqlFields.NAME_PROPERTY.member, canonical: RefundStatus.__teaqlFields.NAME_PROPERTY.model }, { member: RefundStatus.__teaqlFields.CODE_PROPERTY.member, canonical: RefundStatus.__teaqlFields.CODE_PROPERTY.model }, { member: RefundStatus.__teaqlFields.COLOR_PROPERTY.member, canonical: RefundStatus.__teaqlFields.COLOR_PROPERTY.model }, { member: RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, canonical: RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.model }, { member: RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, canonical: RefundStatus.__teaqlFields.PROGRESS_PROPERTY.model }, { member: RefundStatus.__teaqlFields.VERSION_PROPERTY.member, canonical: RefundStatus.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "RefundStatus", location: ObjectLocation.property(notLoaded.canonical),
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
        graph.discardRestoredFields(RefundStatus.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member, canonical: RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.model }, { member: RefundStatus.__teaqlFields.ID_PROPERTY.member, canonical: RefundStatus.__teaqlFields.ID_PROPERTY.model }, { member: RefundStatus.__teaqlFields.NAME_PROPERTY.member, canonical: RefundStatus.__teaqlFields.NAME_PROPERTY.model }, { member: RefundStatus.__teaqlFields.CODE_PROPERTY.member, canonical: RefundStatus.__teaqlFields.CODE_PROPERTY.model }, { member: RefundStatus.__teaqlFields.COLOR_PROPERTY.member, canonical: RefundStatus.__teaqlFields.COLOR_PROPERTY.model }, { member: RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, canonical: RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.model }, { member: RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, canonical: RefundStatus.__teaqlFields.PROGRESS_PROPERTY.model }, { member: RefundStatus.__teaqlFields.VERSION_PROPERTY.member, canonical: RefundStatus.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "RefundStatus",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "RefundStatus", action,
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
            const currentParent = child.refundStatus;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("refundStatus") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateRefundStatus(this);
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
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<RefundStatus> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "RefundStatus",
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
                const currentParent = child.refundStatus;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("refundStatus") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateRefundStatus(this);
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
                for (const field of [{ member: RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member, canonical: RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.model }, { member: RefundStatus.__teaqlFields.ID_PROPERTY.member, canonical: RefundStatus.__teaqlFields.ID_PROPERTY.model }, { member: RefundStatus.__teaqlFields.NAME_PROPERTY.member, canonical: RefundStatus.__teaqlFields.NAME_PROPERTY.model }, { member: RefundStatus.__teaqlFields.CODE_PROPERTY.member, canonical: RefundStatus.__teaqlFields.CODE_PROPERTY.model }, { member: RefundStatus.__teaqlFields.COLOR_PROPERTY.member, canonical: RefundStatus.__teaqlFields.COLOR_PROPERTY.model }, { member: RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member, canonical: RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.model }, { member: RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member, canonical: RefundStatus.__teaqlFields.PROGRESS_PROPERTY.model }, { member: RefundStatus.__teaqlFields.VERSION_PROPERTY.member, canonical: RefundStatus.__teaqlFields.VERSION_PROPERTY.model }]) {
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
            const currentParent = child.refundStatus;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("refundStatus") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateRefundStatus(this);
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
            [RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.model]: this.retailGroup,
            [RefundStatus.__teaqlFields.ID_PROPERTY.model]: this.id,
            [RefundStatus.__teaqlFields.NAME_PROPERTY.model]: this.name,
            [RefundStatus.__teaqlFields.CODE_PROPERTY.model]: this.code,
            [RefundStatus.__teaqlFields.COLOR_PROPERTY.model]: this.color,
            [RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.model]: this.displayOrder,
            [RefundStatus.__teaqlFields.PROGRESS_PROPERTY.model]: this.progress,
            [RefundStatus.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(RefundStatus.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), RefundStatus.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateName(value: string): this {
        this.name = value;
        this.markLoaded(RefundStatus.__teaqlFields.NAME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), RefundStatus.__teaqlFields.NAME_PROPERTY.model, value);
        return this;
    }

    updateCode(value: string): this {
        this.code = value;
        this.markLoaded(RefundStatus.__teaqlFields.CODE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), RefundStatus.__teaqlFields.CODE_PROPERTY.model, value);
        return this;
    }

    updateColor(value: string): this {
        this.color = value;
        this.markLoaded(RefundStatus.__teaqlFields.COLOR_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), RefundStatus.__teaqlFields.COLOR_PROPERTY.model, value);
        return this;
    }

    updateDisplayOrder(value: Decimal): this {
        if (value != null) value = decimal(value);
        this.displayOrder = value;
        this.markLoaded(RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), RefundStatus.__teaqlFields.DISPLAY_ORDER_PROPERTY.model, value);
        return this;
    }

    updateProgress(value: Decimal): this {
        if (value != null) value = decimal(value);
        this.progress = value;
        this.markLoaded(RefundStatus.__teaqlFields.PROGRESS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), RefundStatus.__teaqlFields.PROGRESS_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(RefundStatus.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), RefundStatus.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateRetailGroup(value: any): this {
        this.retailGroup = value?.id ?? value;
        this.markLoaded(RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), RefundStatus.__teaqlFields.RETAIL_GROUP_PROPERTY.model, this.retailGroup);
        return this;
    }

    returnCreditList(): SmartList<ReturnCredit> {
        return (this as any)._returnCreditList;
    }
}