import {test} from 'node:test'
import assert from 'node:assert/strict'
import ts from 'typescript'
import {generar,interpretar,base} from './motor.ts'
for(const p of ['Acceso ancho 440','Tarjeta Fibonacci','Botón secundario alto 52 con flecha']){
 test(p,()=>{
 const f=interpretar(p,base)
 const d=generar(f)
 assert.deepEqual(d,generar(JSON.parse(JSON.stringify(f))))
 if(p.includes('52'))assert.ok(f.alto===52&&f.icono&&f.variante==='secondary')
 if(p.includes('440'))assert.equal(f.ancho,440)
 if(p.includes('Fibonacci'))assert.equal(f.escala,'fibonacci')
 for(const src of [d.code,d.stories])assert.deepEqual(ts.transpileModule(src,{compilerOptions:{jsx:ts.JsxEmit.ReactJSX},reportDiagnostics:true}).diagnostics,[])
 })
}
test('rechaza tamaños inválidos',()=>assert.throws(()=>generar({...base,alto:2})))
test('texto como dato',()=>assert.ok(generar({...base,titulo:'{danger()}'}).code.includes('{"{danger()}"}')))
