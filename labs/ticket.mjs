// Ticket 01. Ejecutar desde el directorio del kit con Node 22.18+ o 24.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const css=readFileSync('PackLab.css','utf8')
const component=readFileSync('PackLab.tsx','utf8')
const fixture={origen:'ejemplo',nodo:'tarjeta-demo',radioPx:20}
function preparar(f){
 if(!f||!['ejemplo','figma'].includes(f.origen)||typeof f.nodo!=='string'||!f.nodo.trim()) throw Error('Indicá el origen y el nodo')
 if(f.origen==='figma'&&!/^\d+[:-]\d+$/.test(f.nodo))throw Error('Verificá el ID de Figma')
 if(!Number.isInteger(f.radioPx)) throw Error('Falta un radio único en píxeles')
 const permitidos=component.match(/export const radios=\[([\d, ]+)\]/)?.[1].split(',').map(Number)??[]
 const n=f.radioPx
 if(!permitidos.includes(n)||!css.includes('--radius-'+n+': '+n+'px;'))throw Error('Radio sin correspondencia. Revisalo con diseño antes de generar.')
 return 'import React, {useState} from "react"\nimport {createRoot} from "react-dom/client"\nimport {PackLab} from "./PackLab"\n'+
 'function Entrega(){\n  const [stock,setStock]=useState(6)\n  return <main><h1>Revisión de stock</h1><PackLab radio={'+n+'} stock={stock} soloControl />\n'+
 '    <p>Stock en unidades: {stock}</p>{[0,3,6].map(s=><button key={s} onClick={()=>setStock(s)}>Stock {s}</button>)}\n'+
 '  </main>\n}\ncreateRoot(document.getElementById("root")!).render(<Entrega />)\n'
}
assert.match(preparar(fixture),/radio=\{20\}/)
for(const mal of [null,19,'20',-1])assert.throws(()=>preparar({...fixture,radioPx:mal}))
assert.throws(()=>preparar({...fixture,origen:'figma'}))
console.log('Pruebas de correspondencia correctas')
if(process.argv[2]!=='--test'){
 const f=process.argv[2]?JSON.parse(readFileSync(process.argv[2],'utf8')):fixture
 const tsx=preparar(f)
 if(['Entrega.tsx','entrega.html'].some(p=>existsSync(p)))throw Error('Ya hay una entrega. Guardala en otra carpeta antes de repetir.')
 writeFileSync('Entrega.tsx',tsx,{flag:'wx'})
 writeFileSync('entrega.html','<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Ticket 01</title><div id="root"></div><script type="module" src="./Entrega.tsx"></script></html>',{flag:'wx'})
 console.log('Origen declarado:',f.origen,'Nodo:',f.nodo,'· npm run dev y abrí /entrega.html')
}