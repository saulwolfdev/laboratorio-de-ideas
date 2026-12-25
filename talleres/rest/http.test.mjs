import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { server } from './server.mjs'

test('flujo HTTP y rechazo de entradas vacías',async t => {
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  t.after(()=>server.close())
  const url = 'http://127.0.0.1:'+server.address().port+'/tareas'
  const call = q => fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q})})
  assert.equal((await call('   ')).status,400)
  const res = await call('Revisar el botón')
  assert.equal(res.status,201)
  assert.equal((await (await fetch(url)).json())[0].title,'Revisar el botón')
})
