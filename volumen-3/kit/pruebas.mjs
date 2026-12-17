import test from 'node:test'
import assert from 'node:assert/strict'
import {crear} from './api.mjs'
import {sumar} from './src/reglas.mjs'
test('El carrito respeta el límite',()=>{
  assert.equal(sumar(0,0),0)
  assert.equal(sumar(1,2),2)
  assert.equal(sumar(2,2),2)
})
for(const [texto,motor,estado,esperada] of [
  ['comparar',undefined,200,'compacta'],['detalle',undefined,200,'amplia'],
  ['',undefined,400],['detalle',async()=>({variante:'amplia',stock:55}),502],
  ['detalle',async()=>({variante:'otra'}),502],['detalle',async()=>{throw Error()},502]
]) test('Consulta '+texto+' espera '+estado,async t=>{
  const server=crear(motor)
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  t.after(()=>server.close())
  const r=await fetch('http://127.0.0.1:'+server.address().port+'/api/vista',{method:'POST',body:JSON.stringify({texto})})
  assert.equal(r.status,estado)
  const datos=await r.json()
  assert.equal(datos.variante,esperada)
  if(estado===200) assert.equal(datos.catalogo[0].stock,2)
  else assert.equal(datos.catalogo,undefined)
})
