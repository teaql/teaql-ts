# Case 008 · Store sales in four dimensions with TypeScript

A store manager needs to compare the order queue with paid revenue. One
typed store query returns four independent breakdowns for October 2026.
The database computes each count and sum. The application never fetches
order lists to calculate totals.

From the runtime root with Node.js 22, run

```sh
npm ci
npm run demo:retail-stats-from
```

The command type-checks [main.ts](main.ts) and runs the checked-in
[domain library](typescript-node-lib-core) against this checkout's sources.
The runner bundles in memory. [Six audited orders](seed.ts) are saved in a
fresh in-memory SQLite database. No separate generator or npm release is
required to run the report.

## How to read the report

| Alias | Orders included | Group key |
| --- | --- | --- |
| `byStatus` | All | Order status |
| `byChannel` | Paid | Sales channel |
| `byMember` | Paid | Member account |
| `byDay` | Paid | Business date |

E1 has a 10,000-fen draft and a 20,000-fen paid order. Only the status
breakdown includes the draft. E2 has two paid orders worth 120,000 fen,
split across two channels. E3 still appears with no matching groups.
The query excludes both a November 1 order and an October USD order.

Each `orders()` call creates an independent typed request. `paid()` restricts
that request with `withOrderStatusIsPaid()`. The four `statsFromSalesOrdersAs` calls attach
separate breakdowns. The result keys for status, channel and member are IDs.
An empty grouped alias may be absent.

`withStatsFromPageSummary()` also returns groups for the visible store page.
The example checks all 12 per-store groups and 9 page groups. Member A bought
in both stores. The runtime returns two paid orders and 110,000 fen for A
in `page.summary.byMember`. Reading the summary requires no additional
application query.

One parent execution can issue multiple SQL statements. A separate child
request per alias keeps the four dimensions independent. A single grouping
on all four fields would instead produce their intersections.

## Find the generated methods with Assist

Run these commands in this directory with a generator that supports the
typed TypeScript methods. The checked-in example uses [model.xml](model.xml).

```sh
cargo teaql typescript-assist-query/retail_store --input model.xml
cargo teaql typescript-assist-query/retail_store.sales_order_list --input model.xml
cargo teaql typescript-assist-query/sales_order.order_status --input model.xml
cargo teaql typescript-assist-query/sales_order.total_minor --input model.xml
```
