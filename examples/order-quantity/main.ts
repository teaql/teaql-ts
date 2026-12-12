import {randomBytes} from 'node:crypto';
import {nextEntityVersion} from '@teaql/teaql';
import {ObjectReferenceModels, ObjectReferenceRuntimeBuilder, readProtectedJson, writeProtectedJson} from '@teaql/teaql/object-reference';
import {OrderItem} from '../browser-sqlite/orders-lib/src/generated/models/OrderItem';
import {ENTITY_SCHEMAS} from '../browser-sqlite/orders-lib/src/teaql-schemas';

function requestedQuantity(args: string[]): number {
  if (args.length === 0) return 5;
  const quantity = Number(args[0]);
  if (args.length !== 1 || !/^[0-9]+$/.test(args[0]) || !Number.isInteger(quantity) ||
      quantity < 1 || quantity > 2147483647) {
    throw new Error('usage: npm run demo:order-quantity -- [quantity from 1 to 2147483647]');
  }
  return quantity;
}

function changeQuantity(quantity: number): void {
  const key = process.env.TEAQL_SECURE_DOC_REF_KEY ?? randomBytes(32).toString('base64');
  const runtime = new ObjectReferenceRuntimeBuilder().enableObjectReferences()
    .build({TEAQL_SECURE_DOC_REF_KEY: key});
  const context = runtime.newContext();
  const items = new ObjectReferenceModels().register('OrderItem', 'order_item', OrderItem, ENTITY_SCHEMAS.OrderItem);
  let stored = OrderItem.fromRecord({id: '8172', version: 3, quantity: 2});
  const loaded = writeProtectedJson(context, items, stored);
  console.log('Loaded:', loaded);

  // The client submits the same reference and edits just the quantity.
  const submitted = JSON.stringify({...JSON.parse(loaded), quantity});
  console.log('Submitted:', submitted);

  // The server restores the identity and checks the version against the current row.
  const edited = readProtectedJson(context, items, submitted);
  if (edited.id !== stored.id || edited.version !== stored.version) {
    throw new Error('The order line is missing or its version has changed.');
  }
  if (edited.quantity === undefined || edited.quantity < 1) throw new Error('A positive quantity is required.');
  stored = OrderItem.fromRecord({
    id: stored.id, version: nextEntityVersion('Update', stored.version), quantity: edited.quantity,
  });
  console.log('Saved:', writeProtectedJson(context, items, stored));
}

try {
  changeQuantity(requestedQuantity(process.argv.slice(2)));
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Order update failed.');
  process.exitCode = 1;
}
