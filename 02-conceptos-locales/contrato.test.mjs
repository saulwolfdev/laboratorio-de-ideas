import assert from 'node:assert/strict';
import {validar,agregar} from './src/contrato.ts';
for(const variante of ['compacta','amplia']){
  const p={componente:'Producto',variante};
  assert.deepEqual(validar(JSON.stringify(p)),p);
  for(const extra of [{stock:99},{color:'red'},{variante:'vip'},{componente:'Otro'}])
    assert.throws(()=>validar(JSON.stringify({...p,...extra})));
}
for(const t of ['[]','null','{','{}','"Producto"']) assert.throws(()=>validar(t));
assert.equal(agregar(0,0),0);
assert.equal(agregar(0,2),1);
assert.equal(agregar(1,2),2);
assert.equal(agregar(2,2),2);
