import { OrderBy, SelectQuery } from '../src/core/ast';
import { SmartList } from '../src/core/smart-list';
import { UserContext } from '../src/core/context';
import { executeRelationFacets } from '../src/core/facet';
import { EntitySchema, SQLExecutionEvidenceStore } from '../src/sql/core';
import { SQLiteTeaQLClient } from '../src/sql/sqlite';

const id = (columnName: string) => ({ columnName, logicalType: 'integer' as const, decode: 'string' as const });
const text = (columnName: string) => ({ columnName, logicalType: 'text' as const, decode: 'string' as const });
const common = { id: id('id'), version: id('version') };
const schemas: Record<string, EntitySchema> = {
  Store: {
    table: 'stats_store', columns: { ...common, code: text('code') },
    relations: { sales: { targetEntity: 'Sale', localKey: 'id', foreignKey: 'store', many: true } },
  },
  Sale: {
    table: 'stats_sale',
    columns: {
      ...common, store: id('store'), buyer: id('buyer'), status: text('status'), channel: text('channel'),
      day: text('day'), amount: { columnName: 'amount', logicalType: 'integer', decode: 'number', nullable: true },
    },
    relations: { store: { targetEntity: 'Store', localKey: 'store', foreignKey: 'id', many: false } },
  },
};

let client: SQLiteTeaQLClient;
let evidence: SQLExecutionEvidenceStore;
beforeEach(async () => {
  client = new SQLiteTeaQLClient(':memory:', schemas).setDiagnosticSQLLogSink(undefined);
  await new UserContext().insertResource('dataService', client).ensureSchema();
  for (const id of ['1', '2', '3']) {
    await client.executeMutation({ entity: 'Store', id, action: 'Create', payload: { code: 'E' + id },
      comment: 'Include two active stores and one empty store' });
  }
  for (const [id, store, buyer, status, channel, day, amount] of [
    ['1', '1', '7', 'PAID', 'WEB', '01', 300],
    ['2', '1', '7', 'PAID', 'WEB', '01', 200],
    ['3', '1', '8', 'PAID', 'SHOP', '02', 900],
    ['4', '1', '8', 'DRAFT', 'SHOP', '03', 100],
    ['5', '2', '8', 'PAID', 'WEB', '01', null],
    ['6', '2', '8', 'PAID', 'SHOP', '02', 0],
  ] as const) {
    await client.executeMutation({ entity: 'Sale', id, action: 'Create',
      payload: { store, buyer, status, channel, day, amount }, comment: 'Record a sales fixture' });
  }
  evidence = new SQLExecutionEvidenceStore();
  client.setRuntimeTelemetrySink(evidence);
});
afterEach(async () => client.close());

const stores = () => new SelectQuery('Store').select(['code']).order(OrderBy.asc('id')).limit(10)
  .comment('Load stores').purpose('Compare store activity');
const totals = () => new SelectQuery('Sale').aggregate('Count', 'id', 'orders')
  .aggregate('Sum', 'amount', 'value').limit(20);
const paid = () => totals().filter({ status: { $eq: 'PAID' } });
const stats = () => stores()
  .statsFrom('sales', 'byStatus', totals().groupBy('status', 'state').comment('Include drafts'), false,
    { kind: 'aggregate', method: 'statsFromSalesAs', relation: 'sales', alias: 'byStatus' })
  .statsFrom('sales', 'byChannel', paid().groupBy('channel'))
  .statsFrom('sales', 'byMember', paid().groupBy('buyer', 'member'))
  .statsFrom('sales', 'byDay', paid().groupBy('day'));

test('four independent batched dimensions keep all matching groups and all parents', async () => {
  const [first, second, empty] = await client.executeQuery(stats());
  expect(first.byStatus).toEqual([
    { state: 'DRAFT', orders: 1, value: 100 }, { state: 'PAID', orders: 3, value: 1400 },
  ]);
  expect(first.byChannel).toEqual([
    { channel: 'SHOP', orders: 1, value: 900 }, { channel: 'WEB', orders: 2, value: 500 },
  ]);
  expect(first.byMember).toEqual([
    { member: '7', orders: 2, value: 500 }, { member: '8', orders: 1, value: 900 },
  ]);
  expect(first.byDay).toEqual([{ day: '01', orders: 2, value: 500 }, { day: '02', orders: 1, value: 900 }]);
  expect(first).not.toHaveProperty('sales');
  expect(second.byChannel).toEqual([
    { channel: 'SHOP', orders: 1, value: 0 }, { channel: 'WEB', orders: 1, value: null },
  ]);
  expect(Object.keys(empty).sort()).toEqual(['code', 'id', 'version']);
  const calls = evidence.snapshot();
  expect(calls).toHaveLength(5);
  expect(calls.slice(1).every(call => /GROUP BY/.test(call.parameterizedSQL))).toBe(true);
  expect(calls.every(call => call.purpose === 'Compare store activity')).toBe(true);
  expect(calls[1].comment).toBe('Load stores');
  expect(calls[1].traceChain?.map(frame => frame.detail)).toEqual([
    'Compare store activity', 'Load stores', "statsFromSalesAs('byStatus')", 'Include drafts',
  ]);
  expect(calls[1].tracePath.map(frame => frame.name)).toContain('sales');
});

test('order, offset and limit apply within each parent, snapshots retain explicit owner aliases', async () => {
  const child = paid().groupBy('store', 'shop').groupBy('channel', 'source')
    .order(OrderBy.desc('channel')).limit(1);
  const query = stores().statsFrom('sales', 'first', child);
  child.offset(1);
  query.statsFrom('sales', 'next', child);
  child.filter({ id: { $eq: '999' } });
  const [a, b] = await client.executeQuery(query);
  expect(a.first).toEqual([{ shop: '1', source: 'WEB', orders: 2, value: 500 }]);
  expect(a.next).toEqual([{ shop: '1', source: 'SHOP', orders: 1, value: 900 }]);
  expect(b.first).toEqual([{ shop: '2', source: 'WEB', orders: 1, value: null }]);
  expect(b.next).toEqual([{ shop: '2', source: 'SHOP', orders: 1, value: 0 }]);
  expect(evidence.snapshot()).toHaveLength(3);
  expect(child.groupByItems).toEqual(['store', 'channel']);
});

test('scalar mode and legacy object and count helpers keep their separate empty contracts', async () => {
  const query = stores().statsFrom('sales', 'gross', new SelectQuery('Sale')
    .aggregate('Sum', 'amount', 'salesTotal').limit(1), true)
    .statsFrom('sales', 'units', new SelectQuery('Sale').limit(1), true)
    .statsFrom('sales', 'perStatus', new SelectQuery('Sale').groupBy('status').limit(10))
    .relationAggregate('sales', 'legacy', totals(), false)
    .relationAggregate('sales', 'count', new SelectQuery('Sale'));
  const [a, b, c] = await client.executeQuery(query);
  expect(a).toMatchObject({ gross: 1500, legacy: { orders: 4, value: 1500 }, count: 4 });
  expect(b.gross).toBe(0);
  expect(a.perStatus).toEqual([{ status: 'DRAFT', perStatus: 1 }, { status: 'PAID', perStatus: 3 }]);
  expect(c).not.toHaveProperty('perStatus');
  expect(c).toMatchObject({ gross: null, units: 0, legacy: {}, count: 0 });
});

test('stream chunks and the tail retain independent groups', async () => {
  const rows = [];
  for await (const chunk of client.executeForStream(stats(), 2)) rows.push(...chunk);
  expect(rows[0].byMember).toHaveLength(2);
  expect(rows[1].byChannel).toHaveLength(2);
  expect(rows[2]).not.toHaveProperty('byDay');
});

test('reverse stats under facets inherit the full filtered outer set before paging', async () => {
  const target = new SelectQuery('Store').statsFrom('sales', 'breakdown', totals().groupBy('channel'))
    .aggregate('Count', 'id', 'orders').order(OrderBy.asc('id')).limit(10);
  const outer = new SelectQuery('Sale').filter({ status: { $eq: 'PAID' } }).offset(1).limit(1)
    .facetBy('stores', 'store', { toQuery: () => target }).comment('Page sales').purpose('Compare paid sales');
  const facets = await executeRelationFacets(client, q => q, outer, outer.facets);
  const [first, second, empty] = facets.stores;
  expect(first.orders).toBe(3);
  expect(first.breakdown).toEqual([
    { channel: 'SHOP', orders: 1, value: 900 }, { channel: 'WEB', orders: 2, value: 500 },
  ]);
  expect(second.orders).toBe(2);
  expect(empty).not.toHaveProperty('breakdown');
  target.aggregate('Count', 'id', 'breakdown');
  await expect(executeRelationFacets(client, q => q, outer, outer.facets)).rejects.toThrow(/Conflicting/);
});

test('ambiguous aliases, invalid measures and mismatched entities fail before any reads', async () => {
  for (const name of ['', ' ', '__proto__', 'constructor', 'prototype', '__teaql_partition_rank']) {
    expect(() => stores().statsFrom('sales', name, totals())).toThrow(/alias/i);
  }
  expect(() => stats().statsFrom('sales', 'byStatus', totals())).toThrow(/Duplicate/);
  expect(() => stores().statsFrom('sales', 'm', totals(), true)).toThrow(/one measure/);
  expect(() => stores().statsFrom('sales', 'm', totals().groupBy('store'), true)).toThrow(/one measure/);
  expect(() => stores().statsFrom('sales', 'm', new SelectQuery('Sale').groupBy('status'), true))
    .toThrow(/without grouping/);
  for (const name of ['id', 'sales', 'code']) {
    await expect(client.executeQuery(stores().statsFrom('sales', name, totals()))).rejects.toThrow(/alias/i);
  }
  await expect(client.executeQuery(stores().statsFrom('sales', 'm',
    new SelectQuery('Store').aggregate('Count', 'id', 'n')))).rejects.toThrow(/reverse collection/);
  await expect(client.executeQuery(stores().statsFrom('sales', 'm', totals().groupBy('buyer', 'value'))))
    .rejects.toThrow(/alias/i);
  expect(evidence.snapshot()).toHaveLength(0);
});

test('a named exact count sees all matching parents without executing their statistics', async () => {
  const q = stores().limit(1).offset(1).aggregate('Count', 'id', 'total')
    .statsFrom('sales', 'byStatus', totals().groupBy('status')).withStatsFromPageSummary();
  await expect(client.executeCount(q, 'total')).resolves.toBe(3);
  expect(evidence.snapshot()).toHaveLength(1);
  // List requests remove the count after executeCount. Direct aggregate execution has no parents.
  await expect(client.executeQuery(q)).rejects.toThrow(/requires parent entities/);
  expect(evidence.snapshot()).toHaveLength(1);
});

test('page summaries group the source rows across the current store page independently of per-store limits', async () => {
  const q = stores().statsFrom('sales', 'buyer', paid().groupBy('buyer').order(OrderBy.desc('buyer')).limit(1))
    .statsFrom('sales', 'total', paid())
    .withStatsFromPageSummary();
  const page = await client.executeQuery(q);
  expect(page).toBeInstanceOf(SmartList);
  if (!(page instanceof SmartList)) throw new Error('Missing page summary');
  expect(page[0].buyer).toEqual([{ buyer: '8', orders: 1, value: 900 }]);
  expect(page.summary.buyer).toEqual([{ buyer: '8', orders: 3, value: 900 }]);
  expect(page.summary.total).toEqual([{ orders: 5, value: 1400 }]);
  expect(evidence.snapshot()).toHaveLength(5);

  const one = await client.executeQuery(q.clone().offset(1).limit(1));
  if (!(one instanceof SmartList)) throw new Error('Missing single store summary');
  expect(one.summary.total).toEqual([{ orders: 2, value: 0 }]);
  expect(one.summary.total).not.toBe(one[0].total);
  expect(evidence.snapshot()).toHaveLength(8);
  const empty = await client.executeQuery(q.clone().offset(3).limit(1));
  if (!(empty instanceof SmartList)) throw new Error('Missing empty page');
  expect(empty.summary).toEqual({});
  expect(() => stores().withStatsFromPageSummary()).toThrow(/Declare statsFrom/);
  await expect(client.executeForStream(q, 1)[Symbol.asyncIterator]().next()).rejects.toThrow(/list execution/);
});
