import {pathToFileURL} from 'node:url'

export async function ejecutar(proponer, {limite=2, prueba=true, despues=()=>{}}={}) {
  const traza=[]
  const acciones=new Map([
    ['leer',()=> 'Historia interactiva disponible'],
    ['probar',()=> prueba]
  ])
  function cerrar(fin){return {fin,traza}}
  for(let paso=0;paso<limite;paso++){
    const a=await proponer(structuredClone(traza))
    if(a==='aprobar') return cerrar('revisar')
    // Hook previo. El agente nunca obtiene acceso directo a las funciones.
    if(!acciones.has(a)) return cerrar('bloqueado')
    const dato=acciones.get(a)()
    traza.push({accion:a,dato})
    despues({paso,accion:a})
    if(a==='probar')return cerrar(dato===true?'verificado':'revisar')
  }
  return cerrar('agotado')
}

export const casos=[
  {plan:['leer','probar'],fin:'verificado',llamadas:2},
  {plan:['leer','publicar'],fin:'bloqueado',llamadas:1},
  {plan:['leer','leer','leer'],fin:'agotado',llamadas:2},
  {plan:['probar'],prueba:false,fin:'revisar',llamadas:1},
  {plan:['aprobar'],fin:'revisar',llamadas:0}
]
export async function evaluar(){
  return Promise.all(casos.map(async c=>{
    const resultado=await ejecutar(t=>c.plan[t.length],{prueba:c.prueba})
    return {...resultado,ok:resultado.fin===c.fin && resultado.traza.length===c.llamadas}
  }))
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const informe=await evaluar()
  console.log(JSON.stringify(informe,null,2))
  if(informe.some(c=>!c.ok))process.exitCode=1
}
