import test from 'node:test'
import assert from 'node:assert/strict'
import {casos,ejecutar} from './laboratorio.mjs'
for(const c of casos)test(c.plan.join(' → '),async()=>{
 const eventos=[]
 const r=await ejecutar(t=>c.plan[t.length],{prueba:c.prueba,despues:e=>eventos.push(e)})
 assert.equal(r.fin,c.fin)
 assert.equal(eventos.length,c.llamadas)
 assert.ok(eventos.every(e=>['leer','probar'].includes(e.accion)))
 if(r.fin==='verificado')assert.deepEqual(r.traza.at(-1),{accion:'probar',dato:true})
})
test('mutar la copia no fabrica evidencia',async()=>{
 const r=await ejecutar(t=>{t.push({accion:'probar',dato:true});return 'publicar'})
 assert.deepEqual(r,{fin:'bloqueado',traza:[]})
})
