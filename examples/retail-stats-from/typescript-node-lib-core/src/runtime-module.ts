import { compareDecimals, decimal, compareLongs, long, localTime } from './teaql-ts';
import { ContextFix, ObjectLocation, RuntimeModule } from "teaql-ts";
import { CheckerPresentationModel } from "teaql-ts";
import { ENTITY_SCHEMAS } from "./teaql-node-sql";
import { ensureGeneratedBootstrap } from "./generated-bootstrap";

/** Generated canonical KSML to selected-wire mapping. Never infer this from TS members. */
export const GENERATED_WIRE_MODEL_METADATA = Object.freeze({
  profile: "camelCase" as const,
  entities: Object.freeze({
    "RetailGroup": Object.freeze({
      entityType: "RetailGroup",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "SalesRegion": Object.freeze({
      entityType: "SalesRegion",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "retail_group": Object.freeze({ canonicalName: "retail_group", wireName: "retailGroup", aliases: Object.freeze([] as string[]) }),
        "region_code": Object.freeze({ canonicalName: "region_code", wireName: "regionCode", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "RetailStore": Object.freeze({
      entityType: "RetailStore",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "sales_region": Object.freeze({ canonicalName: "sales_region", wireName: "salesRegion", aliases: Object.freeze([] as string[]) }),
        "store_code": Object.freeze({ canonicalName: "store_code", wireName: "storeCode", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "floor_sqm": Object.freeze({ canonicalName: "floor_sqm", wireName: "floorSqm", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "MemberAccount": Object.freeze({
      entityType: "MemberAccount",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "retail_group": Object.freeze({ canonicalName: "retail_group", wireName: "retailGroup", aliases: Object.freeze([] as string[]) }),
        "member_code": Object.freeze({ canonicalName: "member_code", wireName: "memberCode", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "ProductCategory": Object.freeze({
      entityType: "ProductCategory",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "retail_group": Object.freeze({ canonicalName: "retail_group", wireName: "retailGroup", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "category_code": Object.freeze({ canonicalName: "category_code", wireName: "categoryCode", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "StockItem": Object.freeze({
      entityType: "StockItem",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "product_category": Object.freeze({ canonicalName: "product_category", wireName: "productCategory", aliases: Object.freeze([] as string[]) }),
        "sku_code": Object.freeze({ canonicalName: "sku_code", wireName: "skuCode", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "SalesChannel": Object.freeze({
      entityType: "SalesChannel",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "retail_group": Object.freeze({ canonicalName: "retail_group", wireName: "retailGroup", aliases: Object.freeze([] as string[]) }),
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "code": Object.freeze({ canonicalName: "code", wireName: "code", aliases: Object.freeze([] as string[]) }),
        "color": Object.freeze({ canonicalName: "color", wireName: "color", aliases: Object.freeze([] as string[]) }),
        "display_order": Object.freeze({ canonicalName: "display_order", wireName: "displayOrder", aliases: Object.freeze([] as string[]) }),
        "progress": Object.freeze({ canonicalName: "progress", wireName: "progress", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "OrderStatus": Object.freeze({
      entityType: "OrderStatus",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "retail_group": Object.freeze({ canonicalName: "retail_group", wireName: "retailGroup", aliases: Object.freeze([] as string[]) }),
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "code": Object.freeze({ canonicalName: "code", wireName: "code", aliases: Object.freeze([] as string[]) }),
        "color": Object.freeze({ canonicalName: "color", wireName: "color", aliases: Object.freeze([] as string[]) }),
        "display_order": Object.freeze({ canonicalName: "display_order", wireName: "displayOrder", aliases: Object.freeze([] as string[]) }),
        "progress": Object.freeze({ canonicalName: "progress", wireName: "progress", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "SalesOrder": Object.freeze({
      entityType: "SalesOrder",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "retail_store": Object.freeze({ canonicalName: "retail_store", wireName: "retailStore", aliases: Object.freeze([] as string[]) }),
        "member_account": Object.freeze({ canonicalName: "member_account", wireName: "memberAccount", aliases: Object.freeze([] as string[]) }),
        "sales_channel": Object.freeze({ canonicalName: "sales_channel", wireName: "salesChannel", aliases: Object.freeze([] as string[]) }),
        "order_status": Object.freeze({ canonicalName: "order_status", wireName: "orderStatus", aliases: Object.freeze([] as string[]) }),
        "order_number": Object.freeze({ canonicalName: "order_number", wireName: "orderNumber", aliases: Object.freeze([] as string[]) }),
        "business_date": Object.freeze({ canonicalName: "business_date", wireName: "businessDate", aliases: Object.freeze([] as string[]) }),
        "currency_code": Object.freeze({ canonicalName: "currency_code", wireName: "currencyCode", aliases: Object.freeze([] as string[]) }),
        "total_minor": Object.freeze({ canonicalName: "total_minor", wireName: "totalMinor", aliases: Object.freeze([] as string[]) }),
        "cost_minor": Object.freeze({ canonicalName: "cost_minor", wireName: "costMinor", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "SalesLine": Object.freeze({
      entityType: "SalesLine",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "sales_order": Object.freeze({ canonicalName: "sales_order", wireName: "salesOrder", aliases: Object.freeze([] as string[]) }),
        "stock_item": Object.freeze({ canonicalName: "stock_item", wireName: "stockItem", aliases: Object.freeze([] as string[]) }),
        "quantity": Object.freeze({ canonicalName: "quantity", wireName: "quantity", aliases: Object.freeze([] as string[]) }),
        "unit_price_minor": Object.freeze({ canonicalName: "unit_price_minor", wireName: "unitPriceMinor", aliases: Object.freeze([] as string[]) }),
        "discount_minor": Object.freeze({ canonicalName: "discount_minor", wireName: "discountMinor", aliases: Object.freeze([] as string[]) }),
        "line_amount_minor": Object.freeze({ canonicalName: "line_amount_minor", wireName: "lineAmountMinor", aliases: Object.freeze([] as string[]) }),
        "unit_cost_minor": Object.freeze({ canonicalName: "unit_cost_minor", wireName: "unitCostMinor", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "RefundStatus": Object.freeze({
      entityType: "RefundStatus",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "retail_group": Object.freeze({ canonicalName: "retail_group", wireName: "retailGroup", aliases: Object.freeze([] as string[]) }),
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "code": Object.freeze({ canonicalName: "code", wireName: "code", aliases: Object.freeze([] as string[]) }),
        "color": Object.freeze({ canonicalName: "color", wireName: "color", aliases: Object.freeze([] as string[]) }),
        "display_order": Object.freeze({ canonicalName: "display_order", wireName: "displayOrder", aliases: Object.freeze([] as string[]) }),
        "progress": Object.freeze({ canonicalName: "progress", wireName: "progress", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "ReturnCredit": Object.freeze({
      entityType: "ReturnCredit",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "sales_line": Object.freeze({ canonicalName: "sales_line", wireName: "salesLine", aliases: Object.freeze([] as string[]) }),
        "refund_status": Object.freeze({ canonicalName: "refund_status", wireName: "refundStatus", aliases: Object.freeze([] as string[]) }),
        "credit_number": Object.freeze({ canonicalName: "credit_number", wireName: "creditNumber", aliases: Object.freeze([] as string[]) }),
        "credit_date": Object.freeze({ canonicalName: "credit_date", wireName: "creditDate", aliases: Object.freeze([] as string[]) }),
        "returned_units": Object.freeze({ canonicalName: "returned_units", wireName: "returnedUnits", aliases: Object.freeze([] as string[]) }),
        "refund_minor": Object.freeze({ canonicalName: "refund_minor", wireName: "refundMinor", aliases: Object.freeze([] as string[]) }),
        "recovered_cost_minor": Object.freeze({ canonicalName: "recovered_cost_minor", wireName: "recoveredCostMinor", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    })
  }),
});

/** Passive generated metadata manifest. It never modifies the database schema. */
export const GENERATED_RUNTIME_MODULE = new RuntimeModule(ENTITY_SCHEMAS, {
  "RetailGroup": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "SalesRegion": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["retail_group"] === undefined) || mutation.payload["retail_group"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("retail_group") });

      if ((mutation.action === "Create" && mutation.payload["region_code"] === undefined) || mutation.payload["region_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("region_code") });
      if (mutation.payload["region_code"] != null && [...String(mutation.payload["region_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("region_code"), inputValue: mutation.payload["region_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "RetailStore": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["sales_region"] === undefined) || mutation.payload["sales_region"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("sales_region") });

      if ((mutation.action === "Create" && mutation.payload["store_code"] === undefined) || mutation.payload["store_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("store_code") });
      if (mutation.payload["store_code"] != null && [...String(mutation.payload["store_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("store_code"), inputValue: mutation.payload["store_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["floor_sqm"] === undefined) || mutation.payload["floor_sqm"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("floor_sqm") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "MemberAccount": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["retail_group"] === undefined) || mutation.payload["retail_group"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("retail_group") });

      if ((mutation.action === "Create" && mutation.payload["member_code"] === undefined) || mutation.payload["member_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("member_code") });
      if (mutation.payload["member_code"] != null && [...String(mutation.payload["member_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("member_code"), inputValue: mutation.payload["member_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "ProductCategory": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["retail_group"] === undefined) || mutation.payload["retail_group"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("retail_group") });

      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["category_code"] === undefined) || mutation.payload["category_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("category_code") });
      if (mutation.payload["category_code"] != null && [...String(mutation.payload["category_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("category_code"), inputValue: mutation.payload["category_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "StockItem": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["product_category"] === undefined) || mutation.payload["product_category"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("product_category") });

      if ((mutation.action === "Create" && mutation.payload["sku_code"] === undefined) || mutation.payload["sku_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("sku_code") });
      if (mutation.payload["sku_code"] != null && [...String(mutation.payload["sku_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("sku_code"), inputValue: mutation.payload["sku_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "SalesChannel": {
    checkAndFix(context, mutation, results) {
      if ((mutation.action === "Create" && mutation.payload["retail_group"] === undefined) || mutation.payload["retail_group"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("retail_group") });


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["code"] === undefined) || mutation.payload["code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("code") });
      if (mutation.payload["code"] != null && [...String(mutation.payload["code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("code"), inputValue: mutation.payload["code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["color"] === undefined) || mutation.payload["color"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("color") });
      if (mutation.payload["color"] != null && [...String(mutation.payload["color"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("color"), inputValue: mutation.payload["color"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_order"] === undefined) || mutation.payload["display_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_order") });

      if ((mutation.action === "Create" && mutation.payload["progress"] === undefined) || mutation.payload["progress"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("progress") });


    },
  },
  "OrderStatus": {
    checkAndFix(context, mutation, results) {
      if ((mutation.action === "Create" && mutation.payload["retail_group"] === undefined) || mutation.payload["retail_group"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("retail_group") });


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["code"] === undefined) || mutation.payload["code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("code") });
      if (mutation.payload["code"] != null && [...String(mutation.payload["code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("code"), inputValue: mutation.payload["code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["color"] === undefined) || mutation.payload["color"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("color") });
      if (mutation.payload["color"] != null && [...String(mutation.payload["color"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("color"), inputValue: mutation.payload["color"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_order"] === undefined) || mutation.payload["display_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_order") });

      if ((mutation.action === "Create" && mutation.payload["progress"] === undefined) || mutation.payload["progress"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("progress") });


    },
  },
  "SalesOrder": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["retail_store"] === undefined) || mutation.payload["retail_store"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("retail_store") });

      if ((mutation.action === "Create" && mutation.payload["member_account"] === undefined) || mutation.payload["member_account"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("member_account") });

      if ((mutation.action === "Create" && mutation.payload["sales_channel"] === undefined) || mutation.payload["sales_channel"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("sales_channel") });

      if ((mutation.action === "Create" && mutation.payload["order_status"] === undefined) || mutation.payload["order_status"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("order_status") });

      if ((mutation.action === "Create" && mutation.payload["order_number"] === undefined) || mutation.payload["order_number"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("order_number") });
      if (mutation.payload["order_number"] != null && [...String(mutation.payload["order_number"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("order_number"), inputValue: mutation.payload["order_number"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["business_date"] === undefined) || mutation.payload["business_date"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("business_date") });

      if ((mutation.action === "Create" && mutation.payload["currency_code"] === undefined) || mutation.payload["currency_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("currency_code") });
      if (mutation.payload["currency_code"] != null && [...String(mutation.payload["currency_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("currency_code"), inputValue: mutation.payload["currency_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["total_minor"] === undefined) || mutation.payload["total_minor"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("total_minor") });

      if ((mutation.action === "Create" && mutation.payload["cost_minor"] === undefined) || mutation.payload["cost_minor"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("cost_minor") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "SalesLine": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["sales_order"] === undefined) || mutation.payload["sales_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("sales_order") });

      if ((mutation.action === "Create" && mutation.payload["stock_item"] === undefined) || mutation.payload["stock_item"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("stock_item") });

      if ((mutation.action === "Create" && mutation.payload["quantity"] === undefined) || mutation.payload["quantity"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("quantity") });

      if ((mutation.action === "Create" && mutation.payload["unit_price_minor"] === undefined) || mutation.payload["unit_price_minor"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("unit_price_minor") });

      if ((mutation.action === "Create" && mutation.payload["discount_minor"] === undefined) || mutation.payload["discount_minor"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("discount_minor") });

      if ((mutation.action === "Create" && mutation.payload["line_amount_minor"] === undefined) || mutation.payload["line_amount_minor"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("line_amount_minor") });

      if ((mutation.action === "Create" && mutation.payload["unit_cost_minor"] === undefined) || mutation.payload["unit_cost_minor"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("unit_cost_minor") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "RefundStatus": {
    checkAndFix(context, mutation, results) {
      if ((mutation.action === "Create" && mutation.payload["retail_group"] === undefined) || mutation.payload["retail_group"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("retail_group") });


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["code"] === undefined) || mutation.payload["code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("code") });
      if (mutation.payload["code"] != null && [...String(mutation.payload["code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("code"), inputValue: mutation.payload["code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["color"] === undefined) || mutation.payload["color"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("color") });
      if (mutation.payload["color"] != null && [...String(mutation.payload["color"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("color"), inputValue: mutation.payload["color"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_order"] === undefined) || mutation.payload["display_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_order") });

      if ((mutation.action === "Create" && mutation.payload["progress"] === undefined) || mutation.payload["progress"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("progress") });


    },
  },
  "ReturnCredit": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["sales_line"] === undefined) || mutation.payload["sales_line"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("sales_line") });

      if ((mutation.action === "Create" && mutation.payload["refund_status"] === undefined) || mutation.payload["refund_status"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("refund_status") });

      if ((mutation.action === "Create" && mutation.payload["credit_number"] === undefined) || mutation.payload["credit_number"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("credit_number") });
      if (mutation.payload["credit_number"] != null && [...String(mutation.payload["credit_number"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("credit_number"), inputValue: mutation.payload["credit_number"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["credit_date"] === undefined) || mutation.payload["credit_date"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("credit_date") });

      if ((mutation.action === "Create" && mutation.payload["returned_units"] === undefined) || mutation.payload["returned_units"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("returned_units") });

      if ((mutation.action === "Create" && mutation.payload["refund_minor"] === undefined) || mutation.payload["refund_minor"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("refund_minor") });

      if ((mutation.action === "Create" && mutation.payload["recovered_cost_minor"] === undefined) || mutation.payload["recovered_cost_minor"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("recovered_cost_minor") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  }
}, { ...{
  defaultDomainRoot: { entity: "RetailGroup", id: "1", values: { "name": "Summit Retail", "createTime": "createTime()", "updateTime": "updateTime()" } },
  constants: [
    { entity: "SalesChannel", id: "1001", values: { "retailGroup": "1", "name": "Online", "code": "ONLINE", "color": "#156A78", "displayOrder": decimal("1"), "progress": decimal("0") } },
    { entity: "SalesChannel", id: "1002", values: { "retailGroup": "1", "name": "Counter", "code": "COUNTER", "color": "#B75F28", "displayOrder": decimal("2"), "progress": decimal("0") } },
    { entity: "OrderStatus", id: "1001", values: { "retailGroup": "1", "name": "Draft", "code": "DRAFT", "color": "#687386", "displayOrder": decimal("1"), "progress": decimal("0") } },
    { entity: "OrderStatus", id: "1002", values: { "retailGroup": "1", "name": "Confirmed", "code": "CONFIRMED", "color": "#415DC5", "displayOrder": decimal("2"), "progress": decimal("50") } },
    { entity: "OrderStatus", id: "1003", values: { "retailGroup": "1", "name": "Paid", "code": "PAID", "color": "#11744E", "displayOrder": decimal("3"), "progress": decimal("100") } },
    { entity: "OrderStatus", id: "1004", values: { "retailGroup": "1", "name": "Cancelled", "code": "CANCELLED", "color": "#A04B36", "displayOrder": decimal("4"), "progress": decimal("0") } },
    { entity: "RefundStatus", id: "1001", values: { "retailGroup": "1", "name": "Requested", "code": "REQUESTED", "color": "#687386", "displayOrder": decimal("1"), "progress": decimal("0") } },
    { entity: "RefundStatus", id: "1002", values: { "retailGroup": "1", "name": "Settled", "code": "SETTLED", "color": "#11744E", "displayOrder": decimal("2"), "progress": decimal("100") } },
    { entity: "RefundStatus", id: "1003", values: { "retailGroup": "1", "name": "Rejected", "code": "REJECTED", "color": "#A04B36", "displayOrder": decimal("3"), "progress": decimal("0") } }
  ]
}, ensure: ensureGeneratedBootstrap }).withCheckerPresentation(CheckerPresentationModel.fromJson("{\"schema\":\"teaql.checker-model/v1\",\"revision\":\"sha256:6b0a3c5861f021904a5f426b0fc5ddc65ca7b5c2ad340b452a03f9500211aab9\",\"entities\":{\"MemberAccount\":{\"labels\":{\"en\":\"Member Account\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"member_code\",\"labels\":{\"en\":\"member code\"},\"aliases\":[\"MemberCode\",\"memberCode\"]},{\"name\":\"retail_group\",\"targetType\":\"RetailGroup\",\"labels\":{\"en\":\"Retail Group\"},\"aliases\":[\"RetailGroup\",\"retailGroup\"]},{\"name\":\"sales_order_list\",\"targetType\":\"SalesOrder\",\"labels\":{\"en\":\"Sales Order\"},\"aliases\":[\"SalesOrderList\",\"salesOrderList\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"OrderStatus\":{\"labels\":{\"en\":\"Order Status\"},\"fields\":[{\"name\":\"code\",\"labels\":{\"en\":\"code\"},\"aliases\":[\"Code\"]},{\"name\":\"color\",\"labels\":{\"en\":\"color\"},\"aliases\":[\"Color\"]},{\"name\":\"display_order\",\"labels\":{\"en\":\"display order\"},\"aliases\":[\"DisplayOrder\",\"displayOrder\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"progress\",\"labels\":{\"en\":\"progress\"},\"aliases\":[\"Progress\"]},{\"name\":\"retail_group\",\"targetType\":\"RetailGroup\",\"labels\":{\"en\":\"Retail Group\"},\"aliases\":[\"RetailGroup\",\"retailGroup\"]},{\"name\":\"sales_order_list\",\"targetType\":\"SalesOrder\",\"labels\":{\"en\":\"Sales Order\"},\"aliases\":[\"SalesOrderList\",\"salesOrderList\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"ProductCategory\":{\"labels\":{\"en\":\"Product Category\"},\"fields\":[{\"name\":\"category_code\",\"labels\":{\"en\":\"category code\"},\"aliases\":[\"CategoryCode\",\"categoryCode\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"retail_group\",\"targetType\":\"RetailGroup\",\"labels\":{\"en\":\"Retail Group\"},\"aliases\":[\"RetailGroup\",\"retailGroup\"]},{\"name\":\"stock_item_list\",\"targetType\":\"StockItem\",\"labels\":{\"en\":\"Stock Item\"},\"aliases\":[\"StockItemList\",\"stockItemList\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"RefundStatus\":{\"labels\":{\"en\":\"Refund Status\"},\"fields\":[{\"name\":\"code\",\"labels\":{\"en\":\"code\"},\"aliases\":[\"Code\"]},{\"name\":\"color\",\"labels\":{\"en\":\"color\"},\"aliases\":[\"Color\"]},{\"name\":\"display_order\",\"labels\":{\"en\":\"display order\"},\"aliases\":[\"DisplayOrder\",\"displayOrder\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"progress\",\"labels\":{\"en\":\"progress\"},\"aliases\":[\"Progress\"]},{\"name\":\"retail_group\",\"targetType\":\"RetailGroup\",\"labels\":{\"en\":\"Retail Group\"},\"aliases\":[\"RetailGroup\",\"retailGroup\"]},{\"name\":\"return_credit_list\",\"targetType\":\"ReturnCredit\",\"labels\":{\"en\":\"Return Credit\"},\"aliases\":[\"ReturnCreditList\",\"returnCreditList\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"RetailGroup\":{\"labels\":{\"en\":\"Retail Group\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"member_account_list\",\"targetType\":\"MemberAccount\",\"labels\":{\"en\":\"Member Account\"},\"aliases\":[\"MemberAccountList\",\"memberAccountList\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"order_status_list\",\"targetType\":\"OrderStatus\",\"labels\":{\"en\":\"Order Status\"},\"aliases\":[\"OrderStatusList\",\"orderStatusList\"]},{\"name\":\"product_category_list\",\"targetType\":\"ProductCategory\",\"labels\":{\"en\":\"Product Category\"},\"aliases\":[\"ProductCategoryList\",\"productCategoryList\"]},{\"name\":\"refund_status_list\",\"targetType\":\"RefundStatus\",\"labels\":{\"en\":\"Refund Status\"},\"aliases\":[\"RefundStatusList\",\"refundStatusList\"]},{\"name\":\"sales_channel_list\",\"targetType\":\"SalesChannel\",\"labels\":{\"en\":\"Sales Channel\"},\"aliases\":[\"SalesChannelList\",\"salesChannelList\"]},{\"name\":\"sales_region_list\",\"targetType\":\"SalesRegion\",\"labels\":{\"en\":\"Sales Region\"},\"aliases\":[\"SalesRegionList\",\"salesRegionList\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"RetailStore\":{\"labels\":{\"en\":\"Retail Store\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"floor_sqm\",\"labels\":{\"en\":\"floor sqm\"},\"aliases\":[\"FloorSqm\",\"floorSqm\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"sales_order_list\",\"targetType\":\"SalesOrder\",\"labels\":{\"en\":\"Sales Order\"},\"aliases\":[\"SalesOrderList\",\"salesOrderList\"]},{\"name\":\"sales_region\",\"targetType\":\"SalesRegion\",\"labels\":{\"en\":\"Sales Region\"},\"aliases\":[\"SalesRegion\",\"salesRegion\"]},{\"name\":\"store_code\",\"labels\":{\"en\":\"store code\"},\"aliases\":[\"StoreCode\",\"storeCode\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"ReturnCredit\":{\"labels\":{\"en\":\"Return Credit\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"credit_date\",\"labels\":{\"en\":\"credit date\"},\"aliases\":[\"CreditDate\",\"creditDate\"]},{\"name\":\"credit_number\",\"labels\":{\"en\":\"credit number\"},\"aliases\":[\"CreditNumber\",\"creditNumber\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"recovered_cost_minor\",\"labels\":{\"en\":\"recovered cost minor\"},\"aliases\":[\"RecoveredCostMinor\",\"recoveredCostMinor\"]},{\"name\":\"refund_minor\",\"labels\":{\"en\":\"refund minor\"},\"aliases\":[\"RefundMinor\",\"refundMinor\"]},{\"name\":\"refund_status\",\"targetType\":\"RefundStatus\",\"labels\":{\"en\":\"Refund Status\"},\"aliases\":[\"RefundStatus\",\"refundStatus\"]},{\"name\":\"returned_units\",\"labels\":{\"en\":\"returned units\"},\"aliases\":[\"ReturnedUnits\",\"returnedUnits\"]},{\"name\":\"sales_line\",\"targetType\":\"SalesLine\",\"labels\":{\"en\":\"Sales Line\"},\"aliases\":[\"SalesLine\",\"salesLine\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"SalesChannel\":{\"labels\":{\"en\":\"Sales Channel\"},\"fields\":[{\"name\":\"code\",\"labels\":{\"en\":\"code\"},\"aliases\":[\"Code\"]},{\"name\":\"color\",\"labels\":{\"en\":\"color\"},\"aliases\":[\"Color\"]},{\"name\":\"display_order\",\"labels\":{\"en\":\"display order\"},\"aliases\":[\"DisplayOrder\",\"displayOrder\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"progress\",\"labels\":{\"en\":\"progress\"},\"aliases\":[\"Progress\"]},{\"name\":\"retail_group\",\"targetType\":\"RetailGroup\",\"labels\":{\"en\":\"Retail Group\"},\"aliases\":[\"RetailGroup\",\"retailGroup\"]},{\"name\":\"sales_order_list\",\"targetType\":\"SalesOrder\",\"labels\":{\"en\":\"Sales Order\"},\"aliases\":[\"SalesOrderList\",\"salesOrderList\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"SalesLine\":{\"labels\":{\"en\":\"Sales Line\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"discount_minor\",\"labels\":{\"en\":\"discount minor\"},\"aliases\":[\"DiscountMinor\",\"discountMinor\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"line_amount_minor\",\"labels\":{\"en\":\"line amount minor\"},\"aliases\":[\"LineAmountMinor\",\"lineAmountMinor\"]},{\"name\":\"quantity\",\"labels\":{\"en\":\"quantity\"},\"aliases\":[\"Quantity\"]},{\"name\":\"return_credit_list\",\"targetType\":\"ReturnCredit\",\"labels\":{\"en\":\"Return Credit\"},\"aliases\":[\"ReturnCreditList\",\"returnCreditList\"]},{\"name\":\"sales_order\",\"targetType\":\"SalesOrder\",\"labels\":{\"en\":\"Sales Order\"},\"aliases\":[\"SalesOrder\",\"salesOrder\"]},{\"name\":\"stock_item\",\"targetType\":\"StockItem\",\"labels\":{\"en\":\"Stock Item\"},\"aliases\":[\"StockItem\",\"stockItem\"]},{\"name\":\"unit_cost_minor\",\"labels\":{\"en\":\"unit cost minor\"},\"aliases\":[\"UnitCostMinor\",\"unitCostMinor\"]},{\"name\":\"unit_price_minor\",\"labels\":{\"en\":\"unit price minor\"},\"aliases\":[\"UnitPriceMinor\",\"unitPriceMinor\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"SalesOrder\":{\"labels\":{\"en\":\"Sales Order\"},\"fields\":[{\"name\":\"business_date\",\"labels\":{\"en\":\"business date\"},\"aliases\":[\"BusinessDate\",\"businessDate\"]},{\"name\":\"cost_minor\",\"labels\":{\"en\":\"cost minor\"},\"aliases\":[\"CostMinor\",\"costMinor\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"currency_code\",\"labels\":{\"en\":\"currency code\"},\"aliases\":[\"CurrencyCode\",\"currencyCode\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"member_account\",\"targetType\":\"MemberAccount\",\"labels\":{\"en\":\"Member Account\"},\"aliases\":[\"MemberAccount\",\"memberAccount\"]},{\"name\":\"order_number\",\"labels\":{\"en\":\"order number\"},\"aliases\":[\"OrderNumber\",\"orderNumber\"]},{\"name\":\"order_status\",\"targetType\":\"OrderStatus\",\"labels\":{\"en\":\"Order Status\"},\"aliases\":[\"OrderStatus\",\"orderStatus\"]},{\"name\":\"retail_store\",\"targetType\":\"RetailStore\",\"labels\":{\"en\":\"Retail Store\"},\"aliases\":[\"RetailStore\",\"retailStore\"]},{\"name\":\"sales_channel\",\"targetType\":\"SalesChannel\",\"labels\":{\"en\":\"Sales Channel\"},\"aliases\":[\"SalesChannel\",\"salesChannel\"]},{\"name\":\"sales_line_list\",\"targetType\":\"SalesLine\",\"labels\":{\"en\":\"Sales Line\"},\"aliases\":[\"SalesLineList\",\"salesLineList\"]},{\"name\":\"total_minor\",\"labels\":{\"en\":\"total minor\"},\"aliases\":[\"TotalMinor\",\"totalMinor\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"SalesRegion\":{\"labels\":{\"en\":\"Sales Region\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"region_code\",\"labels\":{\"en\":\"region code\"},\"aliases\":[\"RegionCode\",\"regionCode\"]},{\"name\":\"retail_group\",\"targetType\":\"RetailGroup\",\"labels\":{\"en\":\"Retail Group\"},\"aliases\":[\"RetailGroup\",\"retailGroup\"]},{\"name\":\"retail_store_list\",\"targetType\":\"RetailStore\",\"labels\":{\"en\":\"Retail Store\"},\"aliases\":[\"RetailStoreList\",\"retailStoreList\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"StockItem\":{\"labels\":{\"en\":\"Stock Item\"},\"fields\":[{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"product_category\",\"targetType\":\"ProductCategory\",\"labels\":{\"en\":\"Product Category\"},\"aliases\":[\"ProductCategory\",\"productCategory\"]},{\"name\":\"sales_line_list\",\"targetType\":\"SalesLine\",\"labels\":{\"en\":\"Sales Line\"},\"aliases\":[\"SalesLineList\",\"salesLineList\"]},{\"name\":\"sku_code\",\"labels\":{\"en\":\"sku code\"},\"aliases\":[\"SkuCode\",\"skuCode\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]}}}"));