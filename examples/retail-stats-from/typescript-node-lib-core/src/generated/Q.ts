import { TeaQLClient } from '../teaql-ts';
import { RetailGroupRequest } from './requests/RetailGroupRequest';
import { SalesRegionRequest } from './requests/SalesRegionRequest';
import { RetailStoreRequest } from './requests/RetailStoreRequest';
import { MemberAccountRequest } from './requests/MemberAccountRequest';
import { ProductCategoryRequest } from './requests/ProductCategoryRequest';
import { StockItemRequest } from './requests/StockItemRequest';
import { SalesChannelRequest } from './requests/SalesChannelRequest';
import { OrderStatusRequest } from './requests/OrderStatusRequest';
import { SalesOrderRequest } from './requests/SalesOrderRequest';
import { SalesLineRequest } from './requests/SalesLineRequest';
import { RefundStatusRequest } from './requests/RefundStatusRequest';
import { ReturnCreditRequest } from './requests/ReturnCreditRequest';

export class Q {
    static retailGroups(): RetailGroupRequest {
        return new RetailGroupRequest(false);
    }

    static retailGroupsWithMinimalFields(): RetailGroupRequest {
        return new RetailGroupRequest(true);
    }
    static salesRegions(): SalesRegionRequest {
        return new SalesRegionRequest(false);
    }

    static salesRegionsWithMinimalFields(): SalesRegionRequest {
        return new SalesRegionRequest(true);
    }
    static retailStores(): RetailStoreRequest {
        return new RetailStoreRequest(false);
    }

    static retailStoresWithMinimalFields(): RetailStoreRequest {
        return new RetailStoreRequest(true);
    }
    static memberAccounts(): MemberAccountRequest {
        return new MemberAccountRequest(false);
    }

    static memberAccountsWithMinimalFields(): MemberAccountRequest {
        return new MemberAccountRequest(true);
    }
    static productCategories(): ProductCategoryRequest {
        return new ProductCategoryRequest(false);
    }

    static productCategoriesWithMinimalFields(): ProductCategoryRequest {
        return new ProductCategoryRequest(true);
    }
    static stockItems(): StockItemRequest {
        return new StockItemRequest(false);
    }

    static stockItemsWithMinimalFields(): StockItemRequest {
        return new StockItemRequest(true);
    }
    static salesChannels(): SalesChannelRequest {
        return new SalesChannelRequest(false);
    }

    static salesChannelsWithMinimalFields(): SalesChannelRequest {
        return new SalesChannelRequest(true);
    }
    static orderStatuses(): OrderStatusRequest {
        return new OrderStatusRequest(false);
    }

    static orderStatusesWithMinimalFields(): OrderStatusRequest {
        return new OrderStatusRequest(true);
    }
    static salesOrders(): SalesOrderRequest {
        return new SalesOrderRequest(false);
    }

    static salesOrdersWithMinimalFields(): SalesOrderRequest {
        return new SalesOrderRequest(true);
    }
    static salesLines(): SalesLineRequest {
        return new SalesLineRequest(false);
    }

    static salesLinesWithMinimalFields(): SalesLineRequest {
        return new SalesLineRequest(true);
    }
    static refundStatuses(): RefundStatusRequest {
        return new RefundStatusRequest(false);
    }

    static refundStatusesWithMinimalFields(): RefundStatusRequest {
        return new RefundStatusRequest(true);
    }
    static returnCredits(): ReturnCreditRequest {
        return new ReturnCreditRequest(false);
    }

    static returnCreditsWithMinimalFields(): ReturnCreditRequest {
        return new ReturnCreditRequest(true);
    }
}