import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { server } from './server.mjs'

test('flujo HTTP y rechazo de entradas vacías',async t => {
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  t.after(()=>server.close())
  const url = 'http://127.0.0.1:'+server.address().port+'/token'
  const call = q => fetch(url+'?q='+encodeURIComponent(q))
  assert.equal((await call('   ')).status,400)
  const res = await call('md/padding')
  assert.equal(res.status,200)
  assert.equal((await call('otro')).status,404)
  assert.match(JSON.stringify(await res.json()),/16px/)
})
