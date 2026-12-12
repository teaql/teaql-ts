// Bundle this native consumer with esbuild, mapping generated imports of teaql-ts to @teaql/teaql.
import {readFileSync} from 'node:fs';
import {ObjectReferenceError} from '@teaql/teaql';
import {ObjectReferenceRuntimeBuilder, ObjectReferenceModels, readProtectedJson, writeProtectedJson} from '@teaql/teaql/object-reference';
import {OrderItem} from '../../examples/browser-sqlite/orders-lib/src/generated/models/OrderItem';
import {ENTITY_SCHEMAS} from '../../examples/browser-sqlite/orders-lib/src/teaql-schemas';

const context = new ObjectReferenceRuntimeBuilder().enableObjectReferences().build().newContext();
const shape = new ObjectReferenceModels().register('OrderItem', 'order_item', OrderItem, ENTITY_SCHEMAS.OrderItem);
const [op, type, id, version] = process.argv.slice(2);
const input = () => readFileSync(0, 'utf8');
try {
  switch (op) {
    case 'issue':
      console.log(context.protectObjectReference(type, {id: BigInt(id), version: BigInt(version)}));
      break;
    case 'restore': {
      const row = context.restoreObjectReference(input(), type);
      console.log(String(row.id), String(row.version));
      break;
    }
    case 'write-json':
      console.log(writeProtectedJson(context, shape, OrderItem.fromRecord(JSON.parse(input()))));
      break;
    case 'read-json': {
      const row = readProtectedJson(context, shape, input()).toJSON();
      console.log(JSON.stringify({...row, version: String(row.version)}));
      break;
    }
    default: throw new TypeError('Unknown peer operation');
  }
} catch (error) {
  if (!(error instanceof ObjectReferenceError)) throw error;
  console.error(error.code);
  process.exitCode = 2;
}
