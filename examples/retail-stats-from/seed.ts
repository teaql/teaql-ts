import type { UserContext } from '@teaql/teaql';
import { Q } from './typescript-node-lib-core/src/generated/Q';

export const DRAFT = '1001', PAID = '1003', ONLINE = '1001', COUNTER = '1002';

export async function seed(context: UserContext) {
  const roots = await Q.retailGroupsWithMinimalFields().limit(2)
    .comment('Read the chain created by schema initialization')
    .purpose('Link the region and members to the same chain').executeForList(context);
  if (roots.data.length !== 1) throw new Error('Expected one retail chain');
  const rootId = String(roots.data[0].id);
  const region = await Q.salesRegions().comment('Create the East region')
    .purpose('Organize the test stores').newEntity(context);
  region.updateRetailGroup(rootId).updateRegionCode('EAST').updateName('East');
  await region.auditAs('Register the sales region').save(context);

  async function store(code: string) {
    const item = await Q.retailStores().comment('Create a store')
      .purpose('Compare stores including those without sales').newEntity(context);
    item.updateSalesRegion(String(region.id)).updateStoreCode(code).updateName(code).updateFloorSqm(800);
    await item.auditAs('Register a store').save(context);
    return String(item.id);
  }
  async function member(code: string) {
    const buyer = await Q.memberAccounts().comment('Create a member')
      .purpose('Identify repeat buyers across stores').newEntity(context);
    buyer.updateRetailGroup(rootId).updateMemberCode(code);
    await buyer.auditAs('Register a member').save(context);
    return String(buyer.id);
  }
  async function order(no: string, shop: string, buyer: string, day: string,
                       channel: string, status: string, amount: number, currency = 'CNY') {
    const sale = await Q.salesOrders().comment('Create a sales order')
      .purpose('Check the monthly store report').newEntity(context);
    sale.updateRetailStore(shop).updateMemberAccount(buyer).updateOrderNumber(no)
      .updateSalesChannel(channel).updateOrderStatus(status).updateBusinessDate(day)
      .updateCurrencyCode(currency).updateTotalMinor(amount).updateCostMinor(0);
    await sale.auditAs('Record a sample order').save(context);
  }
  const e1 = await store('E1'), e2 = await store('E2'), e3 = await store('E3');
  const a = await member('A'), b = await member('B');
  await order('SO-1', e1, a, '2026-10-02', ONLINE, PAID, 20000);
  await order('SO-2', e1, a, '2026-10-02', ONLINE, DRAFT, 10000);
  await order('SO-3', e2, b, '2026-10-03', ONLINE, PAID, 30000);
  await order('SO-4', e2, a, '2026-10-04', COUNTER, PAID, 90000);
  await order('SO-5', e3, b, '2026-11-01', COUNTER, PAID, 777);
  await order('SO-6', e3, b, '2026-10-02', ONLINE, PAID, 888, 'USD');
  return {a, b};
}
