import {test} from 'node:test'
import assert from 'node:assert/strict'
import {validar,habilitado} from './recibo.ts'
const p={id:'F-042',concepto:'Cuota',importe:28500,estado:'verificado'}
test('autoriza la vista verificada',()=>assert.ok(habilitado(validar(p))))
test('bloquea el pendiente',()=>assert.equal(habilitado(validar({...p,estado:'pendiente'})),false))
test('vacío es distinto de error',()=>assert.deepEqual(validar(null),{tipo:'vacio'}))
for(const dato of [{importe:-1},{importe:'28500'},{estado:'probable'},{id:''},{concepto:null}])
 test('rechaza '+JSON.stringify(dato),()=>assert.throws(()=>validar({...p,...dato})))
