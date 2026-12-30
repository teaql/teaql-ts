import type { Decimal, Long, LocalTime, EntityVersion } from 'teaql-ts';
import { RetailGroup } from './models/RetailGroup';
import { SalesRegion } from './models/SalesRegion';
import { RetailStore } from './models/RetailStore';
import { MemberAccount } from './models/MemberAccount';
import { ProductCategory } from './models/ProductCategory';
import { StockItem } from './models/StockItem';
import { SalesChannel } from './models/SalesChannel';
import { OrderStatus } from './models/OrderStatus';
import { SalesOrder } from './models/SalesOrder';
import { SalesLine } from './models/SalesLine';
import { RefundStatus } from './models/RefundStatus';
import { ReturnCredit } from './models/ReturnCredit';
import { CheckException, integer32Error, ExpressionPath, TeaQLNotLoadedError } from '../teaql-ts';
export { TeaQLNotLoadedError } from '../teaql-ts';

export class ValueExpression<T> {
    constructor(
        private readonly value: T | null | undefined,
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
        private readonly invalidValue?: CheckException,
    ) {}

    static missing<T>(): ValueExpression<T> {
        return new ValueExpression<T>(undefined, false);
    }

    static notLoaded<T>(error: TeaQLNotLoadedError): ValueExpression<T> {
        return new ValueExpression<T>(undefined, false, error);
    }

    static invalid<T>(error: CheckException): ValueExpression<T> {
        return new ValueExpression<T>(undefined, false, undefined, error);
    }

    eval(): T | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        if (this.invalidValue) throw this.invalidValue;
        return this.present ? this.value : undefined;
    }

    isPresent(): boolean {
        if (this.notLoaded) throw this.notLoaded.terminal('isPresent()');
        if (this.invalidValue) throw this.invalidValue;
        return this.present;
    }

    orElse(fallback: T): T {
        if (this.notLoaded) throw this.notLoaded.terminal('orElse(<fallback>)');
        if (this.invalidValue) throw this.invalidValue;
        const value = this.value;
        return this.present && value != null ? value : fallback;
    }
}

export class RetailGroupExpression {
    constructor(
        private readonly value: RetailGroup | null | undefined,
        private readonly root = 'RetailGroup(null)',
        private readonly path = ExpressionPath.root('E.retailGroup(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): RetailGroup | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }



    salesRegionList(): SalesRegionListExpression {
        const path = this.path.member('sales_region_list', 'salesRegionList');
        if (this.notLoaded) {
            return new SalesRegionListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return SalesRegionListExpression.missing(this.root, path);
        if (!this.value.isLoaded('salesRegionList')) {
            return new SalesRegionListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_region_list'));
        }
        return new SalesRegionListExpression(
            this.value.salesRegionList(), this.root, path,
        );
    }

    memberAccountList(): MemberAccountListExpression {
        const path = this.path.member('member_account_list', 'memberAccountList');
        if (this.notLoaded) {
            return new MemberAccountListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return MemberAccountListExpression.missing(this.root, path);
        if (!this.value.isLoaded('memberAccountList')) {
            return new MemberAccountListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'member_account_list'));
        }
        return new MemberAccountListExpression(
            this.value.memberAccountList(), this.root, path,
        );
    }

    productCategoryList(): ProductCategoryListExpression {
        const path = this.path.member('product_category_list', 'productCategoryList');
        if (this.notLoaded) {
            return new ProductCategoryListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return ProductCategoryListExpression.missing(this.root, path);
        if (!this.value.isLoaded('productCategoryList')) {
            return new ProductCategoryListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'product_category_list'));
        }
        return new ProductCategoryListExpression(
            this.value.productCategoryList(), this.root, path,
        );
    }

    salesChannelList(): SalesChannelListExpression {
        const path = this.path.member('sales_channel_list', 'salesChannelList');
        if (this.notLoaded) {
            return new SalesChannelListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return SalesChannelListExpression.missing(this.root, path);
        if (!this.value.isLoaded('salesChannelList')) {
            return new SalesChannelListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_channel_list'));
        }
        return new SalesChannelListExpression(
            this.value.salesChannelList(), this.root, path,
        );
    }

    orderStatusList(): OrderStatusListExpression {
        const path = this.path.member('order_status_list', 'orderStatusList');
        if (this.notLoaded) {
            return new OrderStatusListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return OrderStatusListExpression.missing(this.root, path);
        if (!this.value.isLoaded('orderStatusList')) {
            return new OrderStatusListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'order_status_list'));
        }
        return new OrderStatusListExpression(
            this.value.orderStatusList(), this.root, path,
        );
    }

    refundStatusList(): RefundStatusListExpression {
        const path = this.path.member('refund_status_list', 'refundStatusList');
        if (this.notLoaded) {
            return new RefundStatusListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return RefundStatusListExpression.missing(this.root, path);
        if (!this.value.isLoaded('refundStatusList')) {
            return new RefundStatusListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'refund_status_list'));
        }
        return new RefundStatusListExpression(
            this.value.refundStatusList(), this.root, path,
        );
    }
}

export class SalesRegionExpression {
    constructor(
        private readonly value: SalesRegion | null | undefined,
        private readonly root = 'SalesRegion(null)',
        private readonly path = ExpressionPath.root('E.salesRegion(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): SalesRegion | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    regionCode(): ValueExpression<string> {
        const path = this.path.member('region_code', 'regionCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('regionCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'region_code'),
            );
        }
        return new ValueExpression<string>(this.value.regionCode);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    retailGroupId(): ValueExpression<string | number> {
        const path = this.path.member('retail_group', 'retailGroupId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('retailGroup')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'),
            );
        }
        const reference = this.value.retailGroup;
        return new ValueExpression<string | number>(
            reference instanceof RetailGroup
                ? reference.id : reference as string | number | undefined,
        );
    }

    retailGroup(): RetailGroupExpression {
        const path = this.path.member('retail_group', 'retailGroup');
        if (this.notLoaded) {
            return new RetailGroupExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new RetailGroupExpression(undefined, this.root, path);
        if (!this.value.isLoaded('retailGroup')) {
            return new RetailGroupExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'));
        }
        const relation = this.value.retailGroup;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof RetailGroup)) {
            return new RetailGroupExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'));
        }
        const target = relation instanceof RetailGroup ? relation : undefined;
        return new RetailGroupExpression(target, this.root, path);
    }

    retailStoreList(): RetailStoreListExpression {
        const path = this.path.member('retail_store_list', 'retailStoreList');
        if (this.notLoaded) {
            return new RetailStoreListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return RetailStoreListExpression.missing(this.root, path);
        if (!this.value.isLoaded('retailStoreList')) {
            return new RetailStoreListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_store_list'));
        }
        return new RetailStoreListExpression(
            this.value.retailStoreList(), this.root, path,
        );
    }
}

export class RetailStoreExpression {
    constructor(
        private readonly value: RetailStore | null | undefined,
        private readonly root = 'RetailStore(null)',
        private readonly path = ExpressionPath.root('E.retailStore(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): RetailStore | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    storeCode(): ValueExpression<string> {
        const path = this.path.member('store_code', 'storeCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('storeCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'store_code'),
            );
        }
        return new ValueExpression<string>(this.value.storeCode);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    floorSqm(): ValueExpression<number> {
        const path = this.path.member('floor_sqm', 'floorSqm');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('floorSqm')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'floor_sqm'),
            );
        }
        const error = integer32Error(this.value.floorSqm, 'RetailStore', 'floor_sqm');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.floorSqm);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    salesRegionId(): ValueExpression<string | number> {
        const path = this.path.member('sales_region', 'salesRegionId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('salesRegion')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'sales_region'),
            );
        }
        const reference = this.value.salesRegion;
        return new ValueExpression<string | number>(
            reference instanceof SalesRegion
                ? reference.id : reference as string | number | undefined,
        );
    }

    salesRegion(): SalesRegionExpression {
        const path = this.path.member('sales_region', 'salesRegion');
        if (this.notLoaded) {
            return new SalesRegionExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new SalesRegionExpression(undefined, this.root, path);
        if (!this.value.isLoaded('salesRegion')) {
            return new SalesRegionExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_region'));
        }
        const relation = this.value.salesRegion;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof SalesRegion)) {
            return new SalesRegionExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_region'));
        }
        const target = relation instanceof SalesRegion ? relation : undefined;
        return new SalesRegionExpression(target, this.root, path);
    }

    salesOrderList(): SalesOrderListExpression {
        const path = this.path.member('sales_order_list', 'salesOrderList');
        if (this.notLoaded) {
            return new SalesOrderListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return SalesOrderListExpression.missing(this.root, path);
        if (!this.value.isLoaded('salesOrderList')) {
            return new SalesOrderListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_order_list'));
        }
        return new SalesOrderListExpression(
            this.value.salesOrderList(), this.root, path,
        );
    }
}

export class MemberAccountExpression {
    constructor(
        private readonly value: MemberAccount | null | undefined,
        private readonly root = 'MemberAccount(null)',
        private readonly path = ExpressionPath.root('E.memberAccount(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): MemberAccount | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    memberCode(): ValueExpression<string> {
        const path = this.path.member('member_code', 'memberCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('memberCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'member_code'),
            );
        }
        return new ValueExpression<string>(this.value.memberCode);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    retailGroupId(): ValueExpression<string | number> {
        const path = this.path.member('retail_group', 'retailGroupId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('retailGroup')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'),
            );
        }
        const reference = this.value.retailGroup;
        return new ValueExpression<string | number>(
            reference instanceof RetailGroup
                ? reference.id : reference as string | number | undefined,
        );
    }

    retailGroup(): RetailGroupExpression {
        const path = this.path.member('retail_group', 'retailGroup');
        if (this.notLoaded) {
            return new RetailGroupExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new RetailGroupExpression(undefined, this.root, path);
        if (!this.value.isLoaded('retailGroup')) {
            return new RetailGroupExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'));
        }
        const relation = this.value.retailGroup;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof RetailGroup)) {
            return new RetailGroupExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'));
        }
        const target = relation instanceof RetailGroup ? relation : undefined;
        return new RetailGroupExpression(target, this.root, path);
    }

    salesOrderList(): SalesOrderListExpression {
        const path = this.path.member('sales_order_list', 'salesOrderList');
        if (this.notLoaded) {
            return new SalesOrderListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return SalesOrderListExpression.missing(this.root, path);
        if (!this.value.isLoaded('salesOrderList')) {
            return new SalesOrderListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_order_list'));
        }
        return new SalesOrderListExpression(
            this.value.salesOrderList(), this.root, path,
        );
    }
}

export class ProductCategoryExpression {
    constructor(
        private readonly value: ProductCategory | null | undefined,
        private readonly root = 'ProductCategory(null)',
        private readonly path = ExpressionPath.root('E.productCategory(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): ProductCategory | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    categoryCode(): ValueExpression<string> {
        const path = this.path.member('category_code', 'categoryCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('categoryCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'category_code'),
            );
        }
        return new ValueExpression<string>(this.value.categoryCode);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    retailGroupId(): ValueExpression<string | number> {
        const path = this.path.member('retail_group', 'retailGroupId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('retailGroup')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'),
            );
        }
        const reference = this.value.retailGroup;
        return new ValueExpression<string | number>(
            reference instanceof RetailGroup
                ? reference.id : reference as string | number | undefined,
        );
    }

    retailGroup(): RetailGroupExpression {
        const path = this.path.member('retail_group', 'retailGroup');
        if (this.notLoaded) {
            return new RetailGroupExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new RetailGroupExpression(undefined, this.root, path);
        if (!this.value.isLoaded('retailGroup')) {
            return new RetailGroupExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'));
        }
        const relation = this.value.retailGroup;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof RetailGroup)) {
            return new RetailGroupExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'));
        }
        const target = relation instanceof RetailGroup ? relation : undefined;
        return new RetailGroupExpression(target, this.root, path);
    }

    stockItemList(): StockItemListExpression {
        const path = this.path.member('stock_item_list', 'stockItemList');
        if (this.notLoaded) {
            return new StockItemListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return StockItemListExpression.missing(this.root, path);
        if (!this.value.isLoaded('stockItemList')) {
            return new StockItemListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'stock_item_list'));
        }
        return new StockItemListExpression(
            this.value.stockItemList(), this.root, path,
        );
    }
}

export class StockItemExpression {
    constructor(
        private readonly value: StockItem | null | undefined,
        private readonly root = 'StockItem(null)',
        private readonly path = ExpressionPath.root('E.stockItem(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): StockItem | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    skuCode(): ValueExpression<string> {
        const path = this.path.member('sku_code', 'skuCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('skuCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'sku_code'),
            );
        }
        return new ValueExpression<string>(this.value.skuCode);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    productCategoryId(): ValueExpression<string | number> {
        const path = this.path.member('product_category', 'productCategoryId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('productCategory')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'product_category'),
            );
        }
        const reference = this.value.productCategory;
        return new ValueExpression<string | number>(
            reference instanceof ProductCategory
                ? reference.id : reference as string | number | undefined,
        );
    }

    productCategory(): ProductCategoryExpression {
        const path = this.path.member('product_category', 'productCategory');
        if (this.notLoaded) {
            return new ProductCategoryExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new ProductCategoryExpression(undefined, this.root, path);
        if (!this.value.isLoaded('productCategory')) {
            return new ProductCategoryExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'product_category'));
        }
        const relation = this.value.productCategory;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof ProductCategory)) {
            return new ProductCategoryExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'product_category'));
        }
        const target = relation instanceof ProductCategory ? relation : undefined;
        return new ProductCategoryExpression(target, this.root, path);
    }

    salesLineList(): SalesLineListExpression {
        const path = this.path.member('sales_line_list', 'salesLineList');
        if (this.notLoaded) {
            return new SalesLineListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return SalesLineListExpression.missing(this.root, path);
        if (!this.value.isLoaded('salesLineList')) {
            return new SalesLineListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_line_list'));
        }
        return new SalesLineListExpression(
            this.value.salesLineList(), this.root, path,
        );
    }
}

export class SalesChannelExpression {
    constructor(
        private readonly value: SalesChannel | null | undefined,
        private readonly root = 'SalesChannel(null)',
        private readonly path = ExpressionPath.root('E.salesChannel(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): SalesChannel | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    code(): ValueExpression<string> {
        const path = this.path.member('code', 'code');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('code')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'code'),
            );
        }
        return new ValueExpression<string>(this.value.code);
    }

    color(): ValueExpression<string> {
        const path = this.path.member('color', 'color');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('color')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'color'),
            );
        }
        return new ValueExpression<string>(this.value.color);
    }

    displayOrder(): ValueExpression<Decimal> {
        const path = this.path.member('display_order', 'displayOrder');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('displayOrder')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_order'),
            );
        }
        return new ValueExpression<Decimal>(this.value.displayOrder);
    }

    progress(): ValueExpression<Decimal> {
        const path = this.path.member('progress', 'progress');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('progress')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'progress'),
            );
        }
        return new ValueExpression<Decimal>(this.value.progress);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    retailGroupId(): ValueExpression<string | number> {
        const path = this.path.member('retail_group', 'retailGroupId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('retailGroup')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'),
            );
        }
        const reference = this.value.retailGroup;
        return new ValueExpression<string | number>(
            reference instanceof RetailGroup
                ? reference.id : reference as string | number | undefined,
        );
    }

    retailGroup(): RetailGroupExpression {
        const path = this.path.member('retail_group', 'retailGroup');
        if (this.notLoaded) {
            return new RetailGroupExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new RetailGroupExpression(undefined, this.root, path);
        if (!this.value.isLoaded('retailGroup')) {
            return new RetailGroupExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'));
        }
        const relation = this.value.retailGroup;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof RetailGroup)) {
            return new RetailGroupExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'));
        }
        const target = relation instanceof RetailGroup ? relation : undefined;
        return new RetailGroupExpression(target, this.root, path);
    }

    salesOrderList(): SalesOrderListExpression {
        const path = this.path.member('sales_order_list', 'salesOrderList');
        if (this.notLoaded) {
            return new SalesOrderListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return SalesOrderListExpression.missing(this.root, path);
        if (!this.value.isLoaded('salesOrderList')) {
            return new SalesOrderListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_order_list'));
        }
        return new SalesOrderListExpression(
            this.value.salesOrderList(), this.root, path,
        );
    }
}

export class OrderStatusExpression {
    constructor(
        private readonly value: OrderStatus | null | undefined,
        private readonly root = 'OrderStatus(null)',
        private readonly path = ExpressionPath.root('E.orderStatus(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): OrderStatus | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    code(): ValueExpression<string> {
        const path = this.path.member('code', 'code');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('code')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'code'),
            );
        }
        return new ValueExpression<string>(this.value.code);
    }

    color(): ValueExpression<string> {
        const path = this.path.member('color', 'color');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('color')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'color'),
            );
        }
        return new ValueExpression<string>(this.value.color);
    }

    displayOrder(): ValueExpression<Decimal> {
        const path = this.path.member('display_order', 'displayOrder');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('displayOrder')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_order'),
            );
        }
        return new ValueExpression<Decimal>(this.value.displayOrder);
    }

    progress(): ValueExpression<Decimal> {
        const path = this.path.member('progress', 'progress');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('progress')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'progress'),
            );
        }
        return new ValueExpression<Decimal>(this.value.progress);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    retailGroupId(): ValueExpression<string | number> {
        const path = this.path.member('retail_group', 'retailGroupId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('retailGroup')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'),
            );
        }
        const reference = this.value.retailGroup;
        return new ValueExpression<string | number>(
            reference instanceof RetailGroup
                ? reference.id : reference as string | number | undefined,
        );
    }

    retailGroup(): RetailGroupExpression {
        const path = this.path.member('retail_group', 'retailGroup');
        if (this.notLoaded) {
            return new RetailGroupExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new RetailGroupExpression(undefined, this.root, path);
        if (!this.value.isLoaded('retailGroup')) {
            return new RetailGroupExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'));
        }
        const relation = this.value.retailGroup;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof RetailGroup)) {
            return new RetailGroupExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'));
        }
        const target = relation instanceof RetailGroup ? relation : undefined;
        return new RetailGroupExpression(target, this.root, path);
    }

    salesOrderList(): SalesOrderListExpression {
        const path = this.path.member('sales_order_list', 'salesOrderList');
        if (this.notLoaded) {
            return new SalesOrderListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return SalesOrderListExpression.missing(this.root, path);
        if (!this.value.isLoaded('salesOrderList')) {
            return new SalesOrderListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_order_list'));
        }
        return new SalesOrderListExpression(
            this.value.salesOrderList(), this.root, path,
        );
    }
}

export class SalesOrderExpression {
    constructor(
        private readonly value: SalesOrder | null | undefined,
        private readonly root = 'SalesOrder(null)',
        private readonly path = ExpressionPath.root('E.salesOrder(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): SalesOrder | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    orderNumber(): ValueExpression<string> {
        const path = this.path.member('order_number', 'orderNumber');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('orderNumber')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'order_number'),
            );
        }
        return new ValueExpression<string>(this.value.orderNumber);
    }

    businessDate(): ValueExpression<string> {
        const path = this.path.member('business_date', 'businessDate');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('businessDate')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'business_date'),
            );
        }
        return new ValueExpression<string>(this.value.businessDate);
    }

    currencyCode(): ValueExpression<string> {
        const path = this.path.member('currency_code', 'currencyCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('currencyCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'currency_code'),
            );
        }
        return new ValueExpression<string>(this.value.currencyCode);
    }

    totalMinor(): ValueExpression<number> {
        const path = this.path.member('total_minor', 'totalMinor');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('totalMinor')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'total_minor'),
            );
        }
        const error = integer32Error(this.value.totalMinor, 'SalesOrder', 'total_minor');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.totalMinor);
    }

    costMinor(): ValueExpression<number> {
        const path = this.path.member('cost_minor', 'costMinor');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('costMinor')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'cost_minor'),
            );
        }
        const error = integer32Error(this.value.costMinor, 'SalesOrder', 'cost_minor');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.costMinor);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    retailStoreId(): ValueExpression<string | number> {
        const path = this.path.member('retail_store', 'retailStoreId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('retailStore')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'retail_store'),
            );
        }
        const reference = this.value.retailStore;
        return new ValueExpression<string | number>(
            reference instanceof RetailStore
                ? reference.id : reference as string | number | undefined,
        );
    }

    memberAccountId(): ValueExpression<string | number> {
        const path = this.path.member('member_account', 'memberAccountId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('memberAccount')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'member_account'),
            );
        }
        const reference = this.value.memberAccount;
        return new ValueExpression<string | number>(
            reference instanceof MemberAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    salesChannelId(): ValueExpression<string | number> {
        const path = this.path.member('sales_channel', 'salesChannelId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('salesChannel')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'sales_channel'),
            );
        }
        const reference = this.value.salesChannel;
        return new ValueExpression<string | number>(
            reference instanceof SalesChannel
                ? reference.id : reference as string | number | undefined,
        );
    }

    orderStatusId(): ValueExpression<string | number> {
        const path = this.path.member('order_status', 'orderStatusId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('orderStatus')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'order_status'),
            );
        }
        const reference = this.value.orderStatus;
        return new ValueExpression<string | number>(
            reference instanceof OrderStatus
                ? reference.id : reference as string | number | undefined,
        );
    }

    retailStore(): RetailStoreExpression {
        const path = this.path.member('retail_store', 'retailStore');
        if (this.notLoaded) {
            return new RetailStoreExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new RetailStoreExpression(undefined, this.root, path);
        if (!this.value.isLoaded('retailStore')) {
            return new RetailStoreExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_store'));
        }
        const relation = this.value.retailStore;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof RetailStore)) {
            return new RetailStoreExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_store'));
        }
        const target = relation instanceof RetailStore ? relation : undefined;
        return new RetailStoreExpression(target, this.root, path);
    }

    memberAccount(): MemberAccountExpression {
        const path = this.path.member('member_account', 'memberAccount');
        if (this.notLoaded) {
            return new MemberAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new MemberAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('memberAccount')) {
            return new MemberAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'member_account'));
        }
        const relation = this.value.memberAccount;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof MemberAccount)) {
            return new MemberAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'member_account'));
        }
        const target = relation instanceof MemberAccount ? relation : undefined;
        return new MemberAccountExpression(target, this.root, path);
    }

    salesChannel(): SalesChannelExpression {
        const path = this.path.member('sales_channel', 'salesChannel');
        if (this.notLoaded) {
            return new SalesChannelExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new SalesChannelExpression(undefined, this.root, path);
        if (!this.value.isLoaded('salesChannel')) {
            return new SalesChannelExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_channel'));
        }
        const relation = this.value.salesChannel;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof SalesChannel)) {
            return new SalesChannelExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_channel'));
        }
        const target = relation instanceof SalesChannel ? relation : undefined;
        return new SalesChannelExpression(target, this.root, path);
    }

    orderStatus(): OrderStatusExpression {
        const path = this.path.member('order_status', 'orderStatus');
        if (this.notLoaded) {
            return new OrderStatusExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new OrderStatusExpression(undefined, this.root, path);
        if (!this.value.isLoaded('orderStatus')) {
            return new OrderStatusExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'order_status'));
        }
        const relation = this.value.orderStatus;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof OrderStatus)) {
            return new OrderStatusExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'order_status'));
        }
        const target = relation instanceof OrderStatus ? relation : undefined;
        return new OrderStatusExpression(target, this.root, path);
    }

    salesLineList(): SalesLineListExpression {
        const path = this.path.member('sales_line_list', 'salesLineList');
        if (this.notLoaded) {
            return new SalesLineListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return SalesLineListExpression.missing(this.root, path);
        if (!this.value.isLoaded('salesLineList')) {
            return new SalesLineListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_line_list'));
        }
        return new SalesLineListExpression(
            this.value.salesLineList(), this.root, path,
        );
    }
}

export class SalesLineExpression {
    constructor(
        private readonly value: SalesLine | null | undefined,
        private readonly root = 'SalesLine(null)',
        private readonly path = ExpressionPath.root('E.salesLine(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): SalesLine | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    quantity(): ValueExpression<number> {
        const path = this.path.member('quantity', 'quantity');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('quantity')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'quantity'),
            );
        }
        const error = integer32Error(this.value.quantity, 'SalesLine', 'quantity');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.quantity);
    }

    unitPriceMinor(): ValueExpression<number> {
        const path = this.path.member('unit_price_minor', 'unitPriceMinor');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('unitPriceMinor')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'unit_price_minor'),
            );
        }
        const error = integer32Error(this.value.unitPriceMinor, 'SalesLine', 'unit_price_minor');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.unitPriceMinor);
    }

    discountMinor(): ValueExpression<number> {
        const path = this.path.member('discount_minor', 'discountMinor');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('discountMinor')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'discount_minor'),
            );
        }
        const error = integer32Error(this.value.discountMinor, 'SalesLine', 'discount_minor');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.discountMinor);
    }

    lineAmountMinor(): ValueExpression<number> {
        const path = this.path.member('line_amount_minor', 'lineAmountMinor');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('lineAmountMinor')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'line_amount_minor'),
            );
        }
        const error = integer32Error(this.value.lineAmountMinor, 'SalesLine', 'line_amount_minor');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.lineAmountMinor);
    }

    unitCostMinor(): ValueExpression<number> {
        const path = this.path.member('unit_cost_minor', 'unitCostMinor');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('unitCostMinor')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'unit_cost_minor'),
            );
        }
        const error = integer32Error(this.value.unitCostMinor, 'SalesLine', 'unit_cost_minor');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.unitCostMinor);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    salesOrderId(): ValueExpression<string | number> {
        const path = this.path.member('sales_order', 'salesOrderId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('salesOrder')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'sales_order'),
            );
        }
        const reference = this.value.salesOrder;
        return new ValueExpression<string | number>(
            reference instanceof SalesOrder
                ? reference.id : reference as string | number | undefined,
        );
    }

    stockItemId(): ValueExpression<string | number> {
        const path = this.path.member('stock_item', 'stockItemId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('stockItem')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'stock_item'),
            );
        }
        const reference = this.value.stockItem;
        return new ValueExpression<string | number>(
            reference instanceof StockItem
                ? reference.id : reference as string | number | undefined,
        );
    }

    salesOrder(): SalesOrderExpression {
        const path = this.path.member('sales_order', 'salesOrder');
        if (this.notLoaded) {
            return new SalesOrderExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new SalesOrderExpression(undefined, this.root, path);
        if (!this.value.isLoaded('salesOrder')) {
            return new SalesOrderExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_order'));
        }
        const relation = this.value.salesOrder;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof SalesOrder)) {
            return new SalesOrderExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_order'));
        }
        const target = relation instanceof SalesOrder ? relation : undefined;
        return new SalesOrderExpression(target, this.root, path);
    }

    stockItem(): StockItemExpression {
        const path = this.path.member('stock_item', 'stockItem');
        if (this.notLoaded) {
            return new StockItemExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new StockItemExpression(undefined, this.root, path);
        if (!this.value.isLoaded('stockItem')) {
            return new StockItemExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'stock_item'));
        }
        const relation = this.value.stockItem;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof StockItem)) {
            return new StockItemExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'stock_item'));
        }
        const target = relation instanceof StockItem ? relation : undefined;
        return new StockItemExpression(target, this.root, path);
    }

    returnCreditList(): ReturnCreditListExpression {
        const path = this.path.member('return_credit_list', 'returnCreditList');
        if (this.notLoaded) {
            return new ReturnCreditListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return ReturnCreditListExpression.missing(this.root, path);
        if (!this.value.isLoaded('returnCreditList')) {
            return new ReturnCreditListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'return_credit_list'));
        }
        return new ReturnCreditListExpression(
            this.value.returnCreditList(), this.root, path,
        );
    }
}

export class RefundStatusExpression {
    constructor(
        private readonly value: RefundStatus | null | undefined,
        private readonly root = 'RefundStatus(null)',
        private readonly path = ExpressionPath.root('E.refundStatus(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): RefundStatus | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    code(): ValueExpression<string> {
        const path = this.path.member('code', 'code');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('code')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'code'),
            );
        }
        return new ValueExpression<string>(this.value.code);
    }

    color(): ValueExpression<string> {
        const path = this.path.member('color', 'color');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('color')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'color'),
            );
        }
        return new ValueExpression<string>(this.value.color);
    }

    displayOrder(): ValueExpression<Decimal> {
        const path = this.path.member('display_order', 'displayOrder');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('displayOrder')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_order'),
            );
        }
        return new ValueExpression<Decimal>(this.value.displayOrder);
    }

    progress(): ValueExpression<Decimal> {
        const path = this.path.member('progress', 'progress');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('progress')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'progress'),
            );
        }
        return new ValueExpression<Decimal>(this.value.progress);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    retailGroupId(): ValueExpression<string | number> {
        const path = this.path.member('retail_group', 'retailGroupId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('retailGroup')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'),
            );
        }
        const reference = this.value.retailGroup;
        return new ValueExpression<string | number>(
            reference instanceof RetailGroup
                ? reference.id : reference as string | number | undefined,
        );
    }

    retailGroup(): RetailGroupExpression {
        const path = this.path.member('retail_group', 'retailGroup');
        if (this.notLoaded) {
            return new RetailGroupExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new RetailGroupExpression(undefined, this.root, path);
        if (!this.value.isLoaded('retailGroup')) {
            return new RetailGroupExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'));
        }
        const relation = this.value.retailGroup;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof RetailGroup)) {
            return new RetailGroupExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'retail_group'));
        }
        const target = relation instanceof RetailGroup ? relation : undefined;
        return new RetailGroupExpression(target, this.root, path);
    }

    returnCreditList(): ReturnCreditListExpression {
        const path = this.path.member('return_credit_list', 'returnCreditList');
        if (this.notLoaded) {
            return new ReturnCreditListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return ReturnCreditListExpression.missing(this.root, path);
        if (!this.value.isLoaded('returnCreditList')) {
            return new ReturnCreditListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'return_credit_list'));
        }
        return new ReturnCreditListExpression(
            this.value.returnCreditList(), this.root, path,
        );
    }
}

export class ReturnCreditExpression {
    constructor(
        private readonly value: ReturnCredit | null | undefined,
        private readonly root = 'ReturnCredit(null)',
        private readonly path = ExpressionPath.root('E.returnCredit(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): ReturnCredit | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    creditNumber(): ValueExpression<string> {
        const path = this.path.member('credit_number', 'creditNumber');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('creditNumber')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'credit_number'),
            );
        }
        return new ValueExpression<string>(this.value.creditNumber);
    }

    creditDate(): ValueExpression<string> {
        const path = this.path.member('credit_date', 'creditDate');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('creditDate')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'credit_date'),
            );
        }
        return new ValueExpression<string>(this.value.creditDate);
    }

    returnedUnits(): ValueExpression<number> {
        const path = this.path.member('returned_units', 'returnedUnits');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('returnedUnits')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'returned_units'),
            );
        }
        const error = integer32Error(this.value.returnedUnits, 'ReturnCredit', 'returned_units');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.returnedUnits);
    }

    refundMinor(): ValueExpression<number> {
        const path = this.path.member('refund_minor', 'refundMinor');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('refundMinor')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'refund_minor'),
            );
        }
        const error = integer32Error(this.value.refundMinor, 'ReturnCredit', 'refund_minor');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.refundMinor);
    }

    recoveredCostMinor(): ValueExpression<number> {
        const path = this.path.member('recovered_cost_minor', 'recoveredCostMinor');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('recoveredCostMinor')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'recovered_cost_minor'),
            );
        }
        const error = integer32Error(this.value.recoveredCostMinor, 'ReturnCredit', 'recovered_cost_minor');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.recoveredCostMinor);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    salesLineId(): ValueExpression<string | number> {
        const path = this.path.member('sales_line', 'salesLineId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('salesLine')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'sales_line'),
            );
        }
        const reference = this.value.salesLine;
        return new ValueExpression<string | number>(
            reference instanceof SalesLine
                ? reference.id : reference as string | number | undefined,
        );
    }

    refundStatusId(): ValueExpression<string | number> {
        const path = this.path.member('refund_status', 'refundStatusId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('refundStatus')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'refund_status'),
            );
        }
        const reference = this.value.refundStatus;
        return new ValueExpression<string | number>(
            reference instanceof RefundStatus
                ? reference.id : reference as string | number | undefined,
        );
    }

    salesLine(): SalesLineExpression {
        const path = this.path.member('sales_line', 'salesLine');
        if (this.notLoaded) {
            return new SalesLineExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new SalesLineExpression(undefined, this.root, path);
        if (!this.value.isLoaded('salesLine')) {
            return new SalesLineExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_line'));
        }
        const relation = this.value.salesLine;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof SalesLine)) {
            return new SalesLineExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'sales_line'));
        }
        const target = relation instanceof SalesLine ? relation : undefined;
        return new SalesLineExpression(target, this.root, path);
    }

    refundStatus(): RefundStatusExpression {
        const path = this.path.member('refund_status', 'refundStatus');
        if (this.notLoaded) {
            return new RefundStatusExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new RefundStatusExpression(undefined, this.root, path);
        if (!this.value.isLoaded('refundStatus')) {
            return new RefundStatusExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'refund_status'));
        }
        const relation = this.value.refundStatus;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof RefundStatus)) {
            return new RefundStatusExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'refund_status'));
        }
        const target = relation instanceof RefundStatus ? relation : undefined;
        return new RefundStatusExpression(target, this.root, path);
    }

}

export class RetailGroupListExpression {
    constructor(
        private readonly items: readonly RetailGroup[],
        private readonly root = 'RetailGroup(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): RetailGroupListExpression {
        return new RetailGroupListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): RetailGroupExpression {
        return this.item(0, true);
    }

    get(index: number): RetailGroupExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): RetailGroupExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new RetailGroupExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new RetailGroupExpression(undefined, this.root, itemPath)
            : new RetailGroupExpression(this.items[index], this.root, itemPath);
    }
}

export class SalesRegionListExpression {
    constructor(
        private readonly items: readonly SalesRegion[],
        private readonly root = 'SalesRegion(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): SalesRegionListExpression {
        return new SalesRegionListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): SalesRegionExpression {
        return this.item(0, true);
    }

    get(index: number): SalesRegionExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): SalesRegionExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new SalesRegionExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new SalesRegionExpression(undefined, this.root, itemPath)
            : new SalesRegionExpression(this.items[index], this.root, itemPath);
    }
}

export class RetailStoreListExpression {
    constructor(
        private readonly items: readonly RetailStore[],
        private readonly root = 'RetailStore(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): RetailStoreListExpression {
        return new RetailStoreListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): RetailStoreExpression {
        return this.item(0, true);
    }

    get(index: number): RetailStoreExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): RetailStoreExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new RetailStoreExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new RetailStoreExpression(undefined, this.root, itemPath)
            : new RetailStoreExpression(this.items[index], this.root, itemPath);
    }
}

export class MemberAccountListExpression {
    constructor(
        private readonly items: readonly MemberAccount[],
        private readonly root = 'MemberAccount(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): MemberAccountListExpression {
        return new MemberAccountListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): MemberAccountExpression {
        return this.item(0, true);
    }

    get(index: number): MemberAccountExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): MemberAccountExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new MemberAccountExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new MemberAccountExpression(undefined, this.root, itemPath)
            : new MemberAccountExpression(this.items[index], this.root, itemPath);
    }
}

export class ProductCategoryListExpression {
    constructor(
        private readonly items: readonly ProductCategory[],
        private readonly root = 'ProductCategory(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): ProductCategoryListExpression {
        return new ProductCategoryListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): ProductCategoryExpression {
        return this.item(0, true);
    }

    get(index: number): ProductCategoryExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): ProductCategoryExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new ProductCategoryExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new ProductCategoryExpression(undefined, this.root, itemPath)
            : new ProductCategoryExpression(this.items[index], this.root, itemPath);
    }
}

export class StockItemListExpression {
    constructor(
        private readonly items: readonly StockItem[],
        private readonly root = 'StockItem(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): StockItemListExpression {
        return new StockItemListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): StockItemExpression {
        return this.item(0, true);
    }

    get(index: number): StockItemExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): StockItemExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new StockItemExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new StockItemExpression(undefined, this.root, itemPath)
            : new StockItemExpression(this.items[index], this.root, itemPath);
    }
}

export class SalesChannelListExpression {
    constructor(
        private readonly items: readonly SalesChannel[],
        private readonly root = 'SalesChannel(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): SalesChannelListExpression {
        return new SalesChannelListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): SalesChannelExpression {
        return this.item(0, true);
    }

    get(index: number): SalesChannelExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): SalesChannelExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new SalesChannelExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new SalesChannelExpression(undefined, this.root, itemPath)
            : new SalesChannelExpression(this.items[index], this.root, itemPath);
    }
}

export class OrderStatusListExpression {
    constructor(
        private readonly items: readonly OrderStatus[],
        private readonly root = 'OrderStatus(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): OrderStatusListExpression {
        return new OrderStatusListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): OrderStatusExpression {
        return this.item(0, true);
    }

    get(index: number): OrderStatusExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): OrderStatusExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new OrderStatusExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new OrderStatusExpression(undefined, this.root, itemPath)
            : new OrderStatusExpression(this.items[index], this.root, itemPath);
    }
}

export class SalesOrderListExpression {
    constructor(
        private readonly items: readonly SalesOrder[],
        private readonly root = 'SalesOrder(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): SalesOrderListExpression {
        return new SalesOrderListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): SalesOrderExpression {
        return this.item(0, true);
    }

    get(index: number): SalesOrderExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): SalesOrderExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new SalesOrderExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new SalesOrderExpression(undefined, this.root, itemPath)
            : new SalesOrderExpression(this.items[index], this.root, itemPath);
    }
}

export class SalesLineListExpression {
    constructor(
        private readonly items: readonly SalesLine[],
        private readonly root = 'SalesLine(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): SalesLineListExpression {
        return new SalesLineListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): SalesLineExpression {
        return this.item(0, true);
    }

    get(index: number): SalesLineExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): SalesLineExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new SalesLineExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new SalesLineExpression(undefined, this.root, itemPath)
            : new SalesLineExpression(this.items[index], this.root, itemPath);
    }
}

export class RefundStatusListExpression {
    constructor(
        private readonly items: readonly RefundStatus[],
        private readonly root = 'RefundStatus(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): RefundStatusListExpression {
        return new RefundStatusListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): RefundStatusExpression {
        return this.item(0, true);
    }

    get(index: number): RefundStatusExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): RefundStatusExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new RefundStatusExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new RefundStatusExpression(undefined, this.root, itemPath)
            : new RefundStatusExpression(this.items[index], this.root, itemPath);
    }
}

export class ReturnCreditListExpression {
    constructor(
        private readonly items: readonly ReturnCredit[],
        private readonly root = 'ReturnCredit(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): ReturnCreditListExpression {
        return new ReturnCreditListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): ReturnCreditExpression {
        return this.item(0, true);
    }

    get(index: number): ReturnCreditExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): ReturnCreditExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new ReturnCreditExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new ReturnCreditExpression(undefined, this.root, itemPath)
            : new ReturnCreditExpression(this.items[index], this.root, itemPath);
    }
}

export class E {
    static retailGroup(
        value: RetailGroup | null | undefined,
    ): RetailGroupExpression {
        return new RetailGroupExpression(
            value, 'RetailGroup', ExpressionPath.root('E.retailGroup(<root>)', 'camelCase'),
        );
    }

    static salesRegion(
        value: SalesRegion | null | undefined,
    ): SalesRegionExpression {
        return new SalesRegionExpression(
            value, 'SalesRegion', ExpressionPath.root('E.salesRegion(<root>)', 'camelCase'),
        );
    }

    static retailStore(
        value: RetailStore | null | undefined,
    ): RetailStoreExpression {
        return new RetailStoreExpression(
            value, 'RetailStore', ExpressionPath.root('E.retailStore(<root>)', 'camelCase'),
        );
    }

    static memberAccount(
        value: MemberAccount | null | undefined,
    ): MemberAccountExpression {
        return new MemberAccountExpression(
            value, 'MemberAccount', ExpressionPath.root('E.memberAccount(<root>)', 'camelCase'),
        );
    }

    static productCategory(
        value: ProductCategory | null | undefined,
    ): ProductCategoryExpression {
        return new ProductCategoryExpression(
            value, 'ProductCategory', ExpressionPath.root('E.productCategory(<root>)', 'camelCase'),
        );
    }

    static stockItem(
        value: StockItem | null | undefined,
    ): StockItemExpression {
        return new StockItemExpression(
            value, 'StockItem', ExpressionPath.root('E.stockItem(<root>)', 'camelCase'),
        );
    }

    static salesChannel(
        value: SalesChannel | null | undefined,
    ): SalesChannelExpression {
        return new SalesChannelExpression(
            value, 'SalesChannel', ExpressionPath.root('E.salesChannel(<root>)', 'camelCase'),
        );
    }

    static orderStatus(
        value: OrderStatus | null | undefined,
    ): OrderStatusExpression {
        return new OrderStatusExpression(
            value, 'OrderStatus', ExpressionPath.root('E.orderStatus(<root>)', 'camelCase'),
        );
    }

    static salesOrder(
        value: SalesOrder | null | undefined,
    ): SalesOrderExpression {
        return new SalesOrderExpression(
            value, 'SalesOrder', ExpressionPath.root('E.salesOrder(<root>)', 'camelCase'),
        );
    }

    static salesLine(
        value: SalesLine | null | undefined,
    ): SalesLineExpression {
        return new SalesLineExpression(
            value, 'SalesLine', ExpressionPath.root('E.salesLine(<root>)', 'camelCase'),
        );
    }

    static refundStatus(
        value: RefundStatus | null | undefined,
    ): RefundStatusExpression {
        return new RefundStatusExpression(
            value, 'RefundStatus', ExpressionPath.root('E.refundStatus(<root>)', 'camelCase'),
        );
    }

    static returnCredit(
        value: ReturnCredit | null | undefined,
    ): ReturnCreditExpression {
        return new ReturnCreditExpression(
            value, 'ReturnCredit', ExpressionPath.root('E.returnCredit(<root>)', 'camelCase'),
        );
    }
}