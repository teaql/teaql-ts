import assert from 'node:assert/strict';
import { UserContext } from '@teaql/teaql';
import { E } from './typescript-node-lib-core/src/generated/E';
import { Q } from './typescript-node-lib-core/src/generated/Q';
import { SQLiteTeaQLClient } from './typescript-node-lib-core/src/teaql-node-sqlite';
import { COUNTER, DRAFT, ONLINE, PAID, seed } from './seed';

function dashboard(context: UserContext) {
  // Each invocation builds an independent child request. Only the parent executes.
  const orders = () => Q.salesOrdersWithMinimalFields()
    .withBusinessDateGreaterThanOrEqualTo('2026-10-01')
    .withBusinessDateLessThan('2026-11-01').withCurrencyCodeIs('CNY')
    .countAs('orders').sumTotalMinorAs('amount').limit(100);
  const paid = () => orders().withOrderStatusIsPaid();
  return Q.retailStoresWithMinimalFields().selectStoreCode()
    .statsFromSalesOrdersAs('byStatus', orders().groupByOrderStatusAs('status').comment('Include drafts'))
    .statsFromSalesOrdersAs('byChannel', paid().groupBySalesChannelAs('channel').comment('Compare channels'))
    .statsFromSalesOrdersAs('byMember', paid().groupByMemberAccountAs('member').comment('Identify buyers'))
    .statsFromSalesOrdersAs('byDay', paid().groupByBusinessDateAs('day').comment('Track daily sales'))
    .withStatsFromPageSummary().orderByStoreCodeAscending().limit(10)
    .comment('Load stores with four independent order breakdowns')
    .purpose('Compare October sales across stores and the visible page')
    .executeForList(context);
}

function check(parent: object, alias: string, key: string, expected: [string, number, number][]) {
  // Empty grouped aliases may be absent. SQL group order is unspecified.
  const rows: unknown = Object.hasOwn(parent, alias) ? Reflect.get(parent, alias) : [];
  assert(Array.isArray(rows), alias);
  assert.deepEqual(new Set(rows), new Set(expected.map(([value, orders, amount]) =>
    ({[key]: value, orders, amount}))), alias);
  assert.equal(rows.length, expected.length);
  console.log(alias, rows);
}

async function main() {
  const client = new SQLiteTeaQLClient(':memory:').setDiagnosticSQLLogSink(undefined);
  try {
    const context = new UserContext().insertResource('dataService', client);
    await context.ensureSchema();
    const {a, b} = await seed(context);
    const page = await dashboard(context);
    assert.deepEqual(page.data.map(store => E.retailStore(store).storeCode().eval()), ['E1', 'E2', 'E3']);
    const [e1, e2, empty] = page.data;
    console.log('E1');
    check(e1, 'byStatus', 'status', [[DRAFT, 1, 10000], [PAID, 1, 20000]]);
    check(e1, 'byChannel', 'channel', [[ONLINE, 1, 20000]]);
    check(e1, 'byMember', 'member', [[a, 1, 20000]]);
    check(e1, 'byDay', 'day', [['2026-10-02', 1, 20000]]);
    console.log('E2');
    check(e2, 'byStatus', 'status', [[PAID, 2, 120000]]);
    check(e2, 'byChannel', 'channel', [[ONLINE, 1, 30000], [COUNTER, 1, 90000]]);
    check(e2, 'byMember', 'member', [[b, 1, 30000], [a, 1, 90000]]);
    check(e2, 'byDay', 'day', [['2026-10-03', 1, 30000], ['2026-10-04', 1, 90000]]);
    console.log('E3');
    check(empty, 'byStatus', 'status', []);
    check(empty, 'byChannel', 'channel', []);
    check(empty, 'byMember', 'member', []);
    check(empty, 'byDay', 'day', []);
    console.log('Visible page');
    check(page.summary, 'byStatus', 'status', [[DRAFT, 1, 10000], [PAID, 3, 140000]]);
    check(page.summary, 'byChannel', 'channel', [[ONLINE, 2, 50000], [COUNTER, 1, 90000]]);
    check(page.summary, 'byMember', 'member', [[a, 2, 110000], [b, 1, 30000]]);
    check(page.summary, 'byDay', 'day',
      [['2026-10-02', 1, 20000], ['2026-10-03', 1, 30000], ['2026-10-04', 1, 90000]]);
    console.log('PASS TypeScript statsFrom: 3 stores, 4 breakdowns, 12 store groups and 9 page groups');
  } finally {
    await client.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
