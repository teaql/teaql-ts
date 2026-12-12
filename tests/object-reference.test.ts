import {UserContext} from '../src/core/context';
import {LoadedScalarSnapshot} from '../src/core/loaded-scalar-snapshot';
import {ObjectReferenceCodec} from '../src/core/object-reference';
import {SmartList} from '../src/core/smart-list';
import {EntitySchema} from '../src/sql/core';
import {EnvironmentAesGcmObjectReferenceCodec as Codec, ObjectReferenceRuntimeBuilder, ObjectReferenceModels, protectedDto, protectedList,
  readProtectedJson, writeProtectedJson} from '../src/object-reference';

const env = {TEAQL_SECURE_DOC_REF_KEY: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='};
const codec = new Codec(env);
const context = new UserContext(undefined, codec);
const vector = 'tsr1.8PHy8_T19vf4-fr76QZDAHw60nTgCAhlcbWdSWjcDqGnUXUWqz3eO19VtUE';
type Bag = Record<string, unknown>;
class Item {
  static __teaqlFields = Object.fromEntries(['id','version','details','items','quantity'].map(member => [member,{member,model:member}]));
  static fromRecord(row: Bag) { return Object.assign(new Item(), row); }
  isLoaded(name: string) { return Object.prototype.hasOwnProperty.call(this, name); }
  toJSON(): Bag {return Object.fromEntries(Object.entries(this));}
}
const schema: EntitySchema = {table:'order_item_data', columns:{}, relations:{
  items:{targetEntity:'OrderItem',many:true,localKey:'id',foreignKey:'parent'},
}};
const models = new ObjectReferenceModels();
const shape = models.register('OrderItem','order_item',Item,schema,'camelCase',{id:['legacyId']});

test('each registry binds an exact KSML name to only one native type', () => {
  class ArchivedItem extends Item {
    static fromRecord(row: Bag) { return Object.assign(new ArchivedItem(), row); }
  }
  const registry = new ObjectReferenceModels();
  const current = registry.register('OrderItem', 'order_item', Item, schema);
  expect(() => registry.register('ArchivedItem', 'order_item', ArchivedItem, schema)).toThrow('REFERENCE_CONFIGURATION');
  expect(() => registry.register('OrderItem', 'Order_Item', ArchivedItem, schema)).toThrow('REFERENCE_CONFIGURATION');
  expect(() => registry.register('ArchivedItem', 'Order_Item', ArchivedItem, schema, 'camelCase', {details: ['_secureDocRef']}))
    .toThrow('REFERENCE_FIELD_COLLISION');
  const archived = registry.register('ArchivedItem', 'Order_Item', ArchivedItem, schema);

  const json = writeProtectedJson(context, current, Item.fromRecord({id: '41', version: 2}));
  expect(readProtectedJson(context, current, json)).toBeInstanceOf(Item);
  expect(() => readProtectedJson(context, archived, json)).toThrow('REFERENCE_INVALID');
  const archivedJson = writeProtectedJson(context, archived, ArchivedItem.fromRecord({id: '41', version: 2}));
  expect(readProtectedJson(context, archived, archivedJson)).toBeInstanceOf(ArchivedItem);
});

test('authenticates exact types and signed 64-bit identities using the shared vector', () => {
  expect(codec.restore(context, vector,'order_item')).toEqual({id:-(1n<<63n),version:(1n<<63n)-1n});
  const row = {id:0n,version:-2n};
  const token = codec.protect(context, '订单',row);
  expect(codec.protect(context, '订单',row)).not.toBe(token);
  expect(codec.restore(context, token,'订单')).toEqual(row);
  for (const invalid of [token+'=',token.slice(1),token.replace('tsr1','tsr2'),token.slice(0,17)+'!'+token.slice(18)]) {
    expect(() => codec.restore(context, invalid,'订单')).toThrow('REFERENCE_INVALID');
  }
  expect(() => codec.restore(context, token, '订单 ')).toThrow('REFERENCE_INVALID');
  expect(() => codec.protect(context, '\ud800',row)).toThrow('REFERENCE_PROTECT_FAILED');
  expect(() => codec.protect(context, 'type',{id:1n<<63n,version:0n})).toThrow('REFERENCE_PROTECT_FAILED');
  for (const key of [undefined,'',env.TEAQL_SECURE_DOC_REF_KEY+' ',env.TEAQL_SECURE_DOC_REF_KEY.slice(0,-2)+'9=']) {
    expect(() => new Codec({TEAQL_SECURE_DOC_REF_KEY:key})).toThrow('REFERENCE_CONFIGURATION');
  }
  const alternate = new Codec({TEAQL_SECURE_DOC_REF_KEY: Buffer.alloc(32, 8).toString('base64')});
  expect(() => alternate.restore(context, token,'订单')).toThrow('REFERENCE_INVALID');
});

test('context preserves opaque tokens and extended identities, and disabled contexts fail explicitly', () => {
  const row = {id:1n,version:2n,region:'local'};
  const custom: ObjectReferenceCodec = {protect:jest.fn(()=>'custom-token'),restore:jest.fn(()=>row)};
  const ctx = new UserContext(undefined, custom);
  expect(ctx.protectObjectReference('order_item',row)).toBe('custom-token');
  expect((custom.protect as jest.Mock).mock.calls[0][2]).toBe(row);
  expect(ctx.restoreObjectReference('custom-token','order_item')).toBe(row);
  expect(() => new UserContext().restoreObjectReference(vector,'order_item')).toThrow('REFERENCE_UNAVAILABLE');
});

test('typed list and DTO preserve ordinary maps, loaded state and create policy per position', () => {
  const shapeDto = protectedDto<{rows:Item[]; info:Bag}>({rows:protectedList(shape)});
  const info = {id:77,_secureDocRef:'ordinary'};
  const fresh = Item.fromRecord({id:'400',version:0,quantity:3});
  LoadedScalarSnapshot.captureFor(fresh,{},undefined,undefined,'creationBaseline');
  const row = Item.fromRecord({id:'11',version:0,items:[fresh,Item.fromRecord({id:'7'})],details:info});
  const warn = jest.spyOn(context.runtimeLogger,'write').mockReturnValue(true);
  try {
    const text = writeProtectedJson(context,shapeDto,{rows:[row],info});
    const rendered = JSON.parse(text);
    expect(rendered.rows[0]).toEqual({_secureDocRef:expect.any(String),items:[{quantity:3},{}],details:info});
    expect(rendered.info).toEqual(info);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][3]).toMatchObject({instance_path:'/rows/0/items/1',missing_fields:['version']});
    const result = readProtectedJson(context,shapeDto,text,(_type,path) => path.includes('/items/')?'create':'existing');
    expect(result.rows[0]).toBeInstanceOf(Item);
    expect(result.rows[0]).toMatchObject({id:'11',version:0,items:[{quantity:3},{}],details:info});
    for(const [items,expected] of [[SmartList.empty(),undefined],[[],[]],[null,null]] as const) {
      expect(JSON.parse(writeProtectedJson(context,shape,Item.fromRecord({id:1,version:2,items}))).items).toEqual(expected);
    }
  } finally { warn.mockRestore(); }
});

test.each([
  ['{"id":null}', 'REFERENCE_RAW_IDENTITY'], ['{"version":0}', 'REFERENCE_RAW_IDENTITY'],
  ['{"legacyId":1}', 'REFERENCE_RAW_IDENTITY'], ['{"id":1,"legacyId":1}', 'REFERENCE_DUPLICATE_MEMBER'],
  ['{"id":null,"_secureDocRef":null}', 'REFERENCE_RAW_IDENTITY'], ['{"_secureDocRef":null}', 'REFERENCE_INVALID'],
  ['{"_secureDocRef":"a","_secureDocRef":"b"}', 'REFERENCE_DUPLICATE_MEMBER'], ['{}','REFERENCE_REQUIRED'],
])('protected reader rejects %s', (text, code) => expect(() => readProtectedJson(context,shape,text)).toThrow(code));

test('nested failures carry paths, and registered and dynamic reserved fields fail', () => {
  expect(() => readProtectedJson(context, shape, JSON.stringify({_secureDocRef:vector,items:[2]}))).toThrow('/items/0');
  expect(() => readProtectedJson(context,shape,JSON.stringify({_secureDocRef:vector}),'create')).toThrow('REFERENCE_INPUT_MODE');
  expect(() => writeProtectedJson(context,shape,Item.fromRecord({_secureDocRef:'collision'}))).toThrow('REFERENCE_FIELD_COLLISION');
  expect(() => models.register('Other','other',Item,schema,'camelCase',{details:['_secureDocRef']})).toThrow('REFERENCE_FIELD_COLLISION');
});


test('startup resolves custom before default, and disabled protected bindings fail before inspecting input', () => {
  const runtime = new ObjectReferenceRuntimeBuilder().objectReferenceCodec(codec).enableObjectReferences().build({});
  expect(runtime.newContext().objectReferenceCodec).toBe(codec);
  expect(runtime.newContext().objectReferenceCodec).toBe(codec);
  expect(() => new ObjectReferenceRuntimeBuilder().enableObjectReferences().build({})).toThrow('REFERENCE_CONFIGURATION');
  const off = new ObjectReferenceRuntimeBuilder().build({}).newContext();
  expect(() => readProtectedJson(off, protectedList(shape), '[]','create')).toThrow('REFERENCE_UNAVAILABLE');
  expect(() => writeProtectedJson(off, protectedList(shape), [])).toThrow('REFERENCE_UNAVAILABLE');
});
