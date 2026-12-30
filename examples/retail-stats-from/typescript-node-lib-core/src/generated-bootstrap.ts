import { UserContext, decimal, long, localTime } from './teaql-ts';
import { Q } from './generated/Q';
import { RetailGroup } from './generated/models/RetailGroup';
import { SalesChannel } from './generated/models/SalesChannel';
import { OrderStatus } from './generated/models/OrderStatus';
import { RefundStatus } from './generated/models/RefundStatus';

/** @internal Generated typed Mutation bootstrap; never call from application code. */
export async function ensureGeneratedBootstrap(context: UserContext): Promise<void> {
  let domainRoot = (await Q.retailGroups().withIdIs('1').comment('what: locate generated Domain Root').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!domainRoot) {
    domainRoot = RetailGroup.teaqlBootstrapNew(context, '1');
    domainRoot.updateName("Summit Retail");
    await domainRoot.auditAs('create generated Domain Root RetailGroup').save(context);
  }
  context.withActiveRoot({ entity: 'RetailGroup', id: domainRoot.id! });
  let constantSalesChannel1001 = (await Q.salesChannels().withIdIs("1001").comment('what: locate generated constant SalesChannel(1001)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantSalesChannel1001) {
    constantSalesChannel1001 = SalesChannel.teaqlBootstrapNew(context, "1001");
    constantSalesChannel1001.updateRetailGroup(domainRoot);
    constantSalesChannel1001.updateName("Online");
    constantSalesChannel1001.updateCode("ONLINE");
    constantSalesChannel1001.updateColor("#156A78");
    constantSalesChannel1001.updateDisplayOrder(decimal("1"));
    constantSalesChannel1001.updateProgress(decimal("0"));
    await constantSalesChannel1001.auditAs('create model constant SalesChannel(1001)').save(context);
  } else {
    let changed = false;
    if (String((constantSalesChannel1001.retailGroup as any)?.id ?? constantSalesChannel1001.retailGroup) !== String(domainRoot.id)) { constantSalesChannel1001.updateRetailGroup(domainRoot); changed = true; }
    if (constantSalesChannel1001.name !== "Online") { constantSalesChannel1001.updateName("Online"); changed = true; }
    if (constantSalesChannel1001.code !== "ONLINE") { constantSalesChannel1001.updateCode("ONLINE"); changed = true; }
    if (constantSalesChannel1001.color !== "#156A78") { constantSalesChannel1001.updateColor("#156A78"); changed = true; }
    if (constantSalesChannel1001.displayOrder !== decimal("1")) { constantSalesChannel1001.updateDisplayOrder(decimal("1")); changed = true; }
    if (constantSalesChannel1001.progress !== decimal("0")) { constantSalesChannel1001.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantSalesChannel1001.auditAs('reconcile model constant SalesChannel(1001)').save(context);
  }
  let constantSalesChannel1002 = (await Q.salesChannels().withIdIs("1002").comment('what: locate generated constant SalesChannel(1002)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantSalesChannel1002) {
    constantSalesChannel1002 = SalesChannel.teaqlBootstrapNew(context, "1002");
    constantSalesChannel1002.updateRetailGroup(domainRoot);
    constantSalesChannel1002.updateName("Counter");
    constantSalesChannel1002.updateCode("COUNTER");
    constantSalesChannel1002.updateColor("#B75F28");
    constantSalesChannel1002.updateDisplayOrder(decimal("2"));
    constantSalesChannel1002.updateProgress(decimal("0"));
    await constantSalesChannel1002.auditAs('create model constant SalesChannel(1002)').save(context);
  } else {
    let changed = false;
    if (String((constantSalesChannel1002.retailGroup as any)?.id ?? constantSalesChannel1002.retailGroup) !== String(domainRoot.id)) { constantSalesChannel1002.updateRetailGroup(domainRoot); changed = true; }
    if (constantSalesChannel1002.name !== "Counter") { constantSalesChannel1002.updateName("Counter"); changed = true; }
    if (constantSalesChannel1002.code !== "COUNTER") { constantSalesChannel1002.updateCode("COUNTER"); changed = true; }
    if (constantSalesChannel1002.color !== "#B75F28") { constantSalesChannel1002.updateColor("#B75F28"); changed = true; }
    if (constantSalesChannel1002.displayOrder !== decimal("2")) { constantSalesChannel1002.updateDisplayOrder(decimal("2")); changed = true; }
    if (constantSalesChannel1002.progress !== decimal("0")) { constantSalesChannel1002.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantSalesChannel1002.auditAs('reconcile model constant SalesChannel(1002)').save(context);
  }
  let constantOrderStatus1001 = (await Q.orderStatuses().withIdIs("1001").comment('what: locate generated constant OrderStatus(1001)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantOrderStatus1001) {
    constantOrderStatus1001 = OrderStatus.teaqlBootstrapNew(context, "1001");
    constantOrderStatus1001.updateRetailGroup(domainRoot);
    constantOrderStatus1001.updateName("Draft");
    constantOrderStatus1001.updateCode("DRAFT");
    constantOrderStatus1001.updateColor("#687386");
    constantOrderStatus1001.updateDisplayOrder(decimal("1"));
    constantOrderStatus1001.updateProgress(decimal("0"));
    await constantOrderStatus1001.auditAs('create model constant OrderStatus(1001)').save(context);
  } else {
    let changed = false;
    if (String((constantOrderStatus1001.retailGroup as any)?.id ?? constantOrderStatus1001.retailGroup) !== String(domainRoot.id)) { constantOrderStatus1001.updateRetailGroup(domainRoot); changed = true; }
    if (constantOrderStatus1001.name !== "Draft") { constantOrderStatus1001.updateName("Draft"); changed = true; }
    if (constantOrderStatus1001.code !== "DRAFT") { constantOrderStatus1001.updateCode("DRAFT"); changed = true; }
    if (constantOrderStatus1001.color !== "#687386") { constantOrderStatus1001.updateColor("#687386"); changed = true; }
    if (constantOrderStatus1001.displayOrder !== decimal("1")) { constantOrderStatus1001.updateDisplayOrder(decimal("1")); changed = true; }
    if (constantOrderStatus1001.progress !== decimal("0")) { constantOrderStatus1001.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantOrderStatus1001.auditAs('reconcile model constant OrderStatus(1001)').save(context);
  }
  let constantOrderStatus1002 = (await Q.orderStatuses().withIdIs("1002").comment('what: locate generated constant OrderStatus(1002)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantOrderStatus1002) {
    constantOrderStatus1002 = OrderStatus.teaqlBootstrapNew(context, "1002");
    constantOrderStatus1002.updateRetailGroup(domainRoot);
    constantOrderStatus1002.updateName("Confirmed");
    constantOrderStatus1002.updateCode("CONFIRMED");
    constantOrderStatus1002.updateColor("#415DC5");
    constantOrderStatus1002.updateDisplayOrder(decimal("2"));
    constantOrderStatus1002.updateProgress(decimal("50"));
    await constantOrderStatus1002.auditAs('create model constant OrderStatus(1002)').save(context);
  } else {
    let changed = false;
    if (String((constantOrderStatus1002.retailGroup as any)?.id ?? constantOrderStatus1002.retailGroup) !== String(domainRoot.id)) { constantOrderStatus1002.updateRetailGroup(domainRoot); changed = true; }
    if (constantOrderStatus1002.name !== "Confirmed") { constantOrderStatus1002.updateName("Confirmed"); changed = true; }
    if (constantOrderStatus1002.code !== "CONFIRMED") { constantOrderStatus1002.updateCode("CONFIRMED"); changed = true; }
    if (constantOrderStatus1002.color !== "#415DC5") { constantOrderStatus1002.updateColor("#415DC5"); changed = true; }
    if (constantOrderStatus1002.displayOrder !== decimal("2")) { constantOrderStatus1002.updateDisplayOrder(decimal("2")); changed = true; }
    if (constantOrderStatus1002.progress !== decimal("50")) { constantOrderStatus1002.updateProgress(decimal("50")); changed = true; }
    if (changed) await constantOrderStatus1002.auditAs('reconcile model constant OrderStatus(1002)').save(context);
  }
  let constantOrderStatus1003 = (await Q.orderStatuses().withIdIs("1003").comment('what: locate generated constant OrderStatus(1003)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantOrderStatus1003) {
    constantOrderStatus1003 = OrderStatus.teaqlBootstrapNew(context, "1003");
    constantOrderStatus1003.updateRetailGroup(domainRoot);
    constantOrderStatus1003.updateName("Paid");
    constantOrderStatus1003.updateCode("PAID");
    constantOrderStatus1003.updateColor("#11744E");
    constantOrderStatus1003.updateDisplayOrder(decimal("3"));
    constantOrderStatus1003.updateProgress(decimal("100"));
    await constantOrderStatus1003.auditAs('create model constant OrderStatus(1003)').save(context);
  } else {
    let changed = false;
    if (String((constantOrderStatus1003.retailGroup as any)?.id ?? constantOrderStatus1003.retailGroup) !== String(domainRoot.id)) { constantOrderStatus1003.updateRetailGroup(domainRoot); changed = true; }
    if (constantOrderStatus1003.name !== "Paid") { constantOrderStatus1003.updateName("Paid"); changed = true; }
    if (constantOrderStatus1003.code !== "PAID") { constantOrderStatus1003.updateCode("PAID"); changed = true; }
    if (constantOrderStatus1003.color !== "#11744E") { constantOrderStatus1003.updateColor("#11744E"); changed = true; }
    if (constantOrderStatus1003.displayOrder !== decimal("3")) { constantOrderStatus1003.updateDisplayOrder(decimal("3")); changed = true; }
    if (constantOrderStatus1003.progress !== decimal("100")) { constantOrderStatus1003.updateProgress(decimal("100")); changed = true; }
    if (changed) await constantOrderStatus1003.auditAs('reconcile model constant OrderStatus(1003)').save(context);
  }
  let constantOrderStatus1004 = (await Q.orderStatuses().withIdIs("1004").comment('what: locate generated constant OrderStatus(1004)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantOrderStatus1004) {
    constantOrderStatus1004 = OrderStatus.teaqlBootstrapNew(context, "1004");
    constantOrderStatus1004.updateRetailGroup(domainRoot);
    constantOrderStatus1004.updateName("Cancelled");
    constantOrderStatus1004.updateCode("CANCELLED");
    constantOrderStatus1004.updateColor("#A04B36");
    constantOrderStatus1004.updateDisplayOrder(decimal("4"));
    constantOrderStatus1004.updateProgress(decimal("0"));
    await constantOrderStatus1004.auditAs('create model constant OrderStatus(1004)').save(context);
  } else {
    let changed = false;
    if (String((constantOrderStatus1004.retailGroup as any)?.id ?? constantOrderStatus1004.retailGroup) !== String(domainRoot.id)) { constantOrderStatus1004.updateRetailGroup(domainRoot); changed = true; }
    if (constantOrderStatus1004.name !== "Cancelled") { constantOrderStatus1004.updateName("Cancelled"); changed = true; }
    if (constantOrderStatus1004.code !== "CANCELLED") { constantOrderStatus1004.updateCode("CANCELLED"); changed = true; }
    if (constantOrderStatus1004.color !== "#A04B36") { constantOrderStatus1004.updateColor("#A04B36"); changed = true; }
    if (constantOrderStatus1004.displayOrder !== decimal("4")) { constantOrderStatus1004.updateDisplayOrder(decimal("4")); changed = true; }
    if (constantOrderStatus1004.progress !== decimal("0")) { constantOrderStatus1004.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantOrderStatus1004.auditAs('reconcile model constant OrderStatus(1004)').save(context);
  }
  let constantRefundStatus1001 = (await Q.refundStatuses().withIdIs("1001").comment('what: locate generated constant RefundStatus(1001)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantRefundStatus1001) {
    constantRefundStatus1001 = RefundStatus.teaqlBootstrapNew(context, "1001");
    constantRefundStatus1001.updateRetailGroup(domainRoot);
    constantRefundStatus1001.updateName("Requested");
    constantRefundStatus1001.updateCode("REQUESTED");
    constantRefundStatus1001.updateColor("#687386");
    constantRefundStatus1001.updateDisplayOrder(decimal("1"));
    constantRefundStatus1001.updateProgress(decimal("0"));
    await constantRefundStatus1001.auditAs('create model constant RefundStatus(1001)').save(context);
  } else {
    let changed = false;
    if (String((constantRefundStatus1001.retailGroup as any)?.id ?? constantRefundStatus1001.retailGroup) !== String(domainRoot.id)) { constantRefundStatus1001.updateRetailGroup(domainRoot); changed = true; }
    if (constantRefundStatus1001.name !== "Requested") { constantRefundStatus1001.updateName("Requested"); changed = true; }
    if (constantRefundStatus1001.code !== "REQUESTED") { constantRefundStatus1001.updateCode("REQUESTED"); changed = true; }
    if (constantRefundStatus1001.color !== "#687386") { constantRefundStatus1001.updateColor("#687386"); changed = true; }
    if (constantRefundStatus1001.displayOrder !== decimal("1")) { constantRefundStatus1001.updateDisplayOrder(decimal("1")); changed = true; }
    if (constantRefundStatus1001.progress !== decimal("0")) { constantRefundStatus1001.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantRefundStatus1001.auditAs('reconcile model constant RefundStatus(1001)').save(context);
  }
  let constantRefundStatus1002 = (await Q.refundStatuses().withIdIs("1002").comment('what: locate generated constant RefundStatus(1002)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantRefundStatus1002) {
    constantRefundStatus1002 = RefundStatus.teaqlBootstrapNew(context, "1002");
    constantRefundStatus1002.updateRetailGroup(domainRoot);
    constantRefundStatus1002.updateName("Settled");
    constantRefundStatus1002.updateCode("SETTLED");
    constantRefundStatus1002.updateColor("#11744E");
    constantRefundStatus1002.updateDisplayOrder(decimal("2"));
    constantRefundStatus1002.updateProgress(decimal("100"));
    await constantRefundStatus1002.auditAs('create model constant RefundStatus(1002)').save(context);
  } else {
    let changed = false;
    if (String((constantRefundStatus1002.retailGroup as any)?.id ?? constantRefundStatus1002.retailGroup) !== String(domainRoot.id)) { constantRefundStatus1002.updateRetailGroup(domainRoot); changed = true; }
    if (constantRefundStatus1002.name !== "Settled") { constantRefundStatus1002.updateName("Settled"); changed = true; }
    if (constantRefundStatus1002.code !== "SETTLED") { constantRefundStatus1002.updateCode("SETTLED"); changed = true; }
    if (constantRefundStatus1002.color !== "#11744E") { constantRefundStatus1002.updateColor("#11744E"); changed = true; }
    if (constantRefundStatus1002.displayOrder !== decimal("2")) { constantRefundStatus1002.updateDisplayOrder(decimal("2")); changed = true; }
    if (constantRefundStatus1002.progress !== decimal("100")) { constantRefundStatus1002.updateProgress(decimal("100")); changed = true; }
    if (changed) await constantRefundStatus1002.auditAs('reconcile model constant RefundStatus(1002)').save(context);
  }
  let constantRefundStatus1003 = (await Q.refundStatuses().withIdIs("1003").comment('what: locate generated constant RefundStatus(1003)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantRefundStatus1003) {
    constantRefundStatus1003 = RefundStatus.teaqlBootstrapNew(context, "1003");
    constantRefundStatus1003.updateRetailGroup(domainRoot);
    constantRefundStatus1003.updateName("Rejected");
    constantRefundStatus1003.updateCode("REJECTED");
    constantRefundStatus1003.updateColor("#A04B36");
    constantRefundStatus1003.updateDisplayOrder(decimal("3"));
    constantRefundStatus1003.updateProgress(decimal("0"));
    await constantRefundStatus1003.auditAs('create model constant RefundStatus(1003)').save(context);
  } else {
    let changed = false;
    if (String((constantRefundStatus1003.retailGroup as any)?.id ?? constantRefundStatus1003.retailGroup) !== String(domainRoot.id)) { constantRefundStatus1003.updateRetailGroup(domainRoot); changed = true; }
    if (constantRefundStatus1003.name !== "Rejected") { constantRefundStatus1003.updateName("Rejected"); changed = true; }
    if (constantRefundStatus1003.code !== "REJECTED") { constantRefundStatus1003.updateCode("REJECTED"); changed = true; }
    if (constantRefundStatus1003.color !== "#A04B36") { constantRefundStatus1003.updateColor("#A04B36"); changed = true; }
    if (constantRefundStatus1003.displayOrder !== decimal("3")) { constantRefundStatus1003.updateDisplayOrder(decimal("3")); changed = true; }
    if (constantRefundStatus1003.progress !== decimal("0")) { constantRefundStatus1003.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantRefundStatus1003.auditAs('reconcile model constant RefundStatus(1003)').save(context);
  }
}
