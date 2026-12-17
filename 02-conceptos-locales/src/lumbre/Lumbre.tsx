import {useState, useEffect, useRef} from 'react'
import {contexto, referencia, validar} from './contrato'
import './lumbre.css'

const mostrar=(p:unknown)=>JSON.stringify(p,null,2)
const invalida=mostrar({...referencia,piezas:["SuperInput","MagicButton"],tokens:{accion:"#2040ff",espacio:"11px"},estados:["inicial","listo"]})
const catalogo=[{id:328,apellido:"Ríos",estado:"En preparación"},{id:399,apellido:"Ríos",estado:"Entregado"},{id:516,apellido:"Luna",estado:"Despachado"}]
const normalizar=(s:string)=>s.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
function SearchField({etiqueta,q,cambiar}:{etiqueta:string,q:string,cambiar:(s:string)=>void}){
 return <label>{etiqueta}<input value={q} onChange={e=>cambiar(e.target.value)} required/></label>
}
function Button({accion}:{accion:string}){return <button className="run" type="submit">{accion}</button>}
function StatusNote({texto}:{texto:string}){return <p role="status">{texto}</p>}
function OrderList({items}:{items:typeof catalogo}){
 return <ul>{items.map(x=><li key={x.id}>#{x.id} · {x.apellido} · {x.estado}</li>)}</ul>
}

function Vista({propuesta}:{propuesta:typeof referencia}){
 const [q,cambiar]=useState("Ríos")
 const [mensaje,decir]=useState("Ingresá un apellido para comenzar.")
 const [items,ver]=useState<typeof catalogo>([])
 const [falla,fallar]=useState(false)
 const tarea=useRef<ReturnType<typeof setTimeout>|undefined>(undefined)
 useEffect(()=>()=>clearTimeout(tarea.current),[])
 function editar(texto:string){
   clearTimeout(tarea.current)
   cambiar(texto)
   decir("Ingresá un apellido para comenzar.")
   ver([])
 }
 return <form className="preview" onSubmit={e=>{
   e.preventDefault()
   clearTimeout(tarea.current)
   ver([])
   if(!normalizar(q)){decir("Escribí el apellido.");return}
   decir("Buscando pedidos…")
   tarea.current=setTimeout(()=>{
     if(falla){decir("Falló la consulta. Desactivá la falla y volvé a buscar.");return}
     const lista=catalogo.filter(x=>normalizar(x.apellido)===normalizar(q))
     ver(lista)
     decir(lista.length ? (lista.length===1?"Un pedido encontrado.":lista.length+" pedidos encontrados.") : "Sin pedidos. Revisá el apellido.")
   },1100)
 }}>
 <SearchField etiqueta={propuesta.etiqueta} q={q} cambiar={editar}/>
 <Button accion={propuesta.accion}/>
 <StatusNote texto={mensaje}/>
 <OrderList items={items}/>
 <label className="simulate"><input type="checkbox" checked={falla} onChange={e=>{fallar(e.target.checked);editar(q)}}/>Simular falla del servicio</label>
 </form>
}
export default function Lumbre(){
 const [texto,setTexto]=useState(invalida)
 const [salida,setSalida]=useState<ReturnType<typeof validar>>()
 const [aviso,avisar]=useState("")
 const actualizar=(s:string)=>{setTexto(s);setSalida(undefined)}
 return <main className="lumbre">
   <a href="/#practica">← Laboratorio de ideas</a>
   <header><small>LAB 03 · UX / PRODUCTO / FRONTEND</small><h1>Lumbre · Una interfaz, distintos asistentes</h1>
   <p>Buscá pedidos por apellido sin salir de una conversación. Compará propuestas con un único sistema de diseño. El ejercicio funciona en tu navegador con datos ficticios.</p></header>
   <details><summary>1. Ver el contexto para llevar a cualquier asistente</summary>
   <p>Copiá el encargo en una conversación nueva. Pegá la respuesta en el editor de abajo. También podés resolver todo con las dos muestras locales.</p>
   <pre>{contexto}</pre>
   <button onClick={async()=>{try{await navigator.clipboard.writeText(contexto);avisar("Contexto copiado.")}catch{avisar("Seleccioná y copiá el texto de arriba.")}}}>Copiar contexto</button> <span role="status">{aviso}</span>
   </details>
   <div className="columns">
    <section><h2>2. Revisá la propuesta</h2>
    <button onClick={()=>actualizar(invalida)}>Con errores</button>{" "}
    <button onClick={()=>actualizar(mostrar(referencia))}>Ejemplo válido</button>
    <label>JSON del asistente<textarea spellCheck={false} rows={13} value={texto} onChange={e=>actualizar(e.target.value)}/></label>
    <button className="run" onClick={()=>setSalida(validar(texto))}>Validar y previsualizar</button></section>
    <section><h2>3. Probá la interacción</h2>
    <div role="status">{!salida?"Validá la primera muestra. Corregí los errores o cargá el ejemplo válido.":salida.propuesta?"Contrato válido. Revisá ahora la experiencia.":<ul>{salida.errores.map(t=><li key={t}>{t}</li>)}</ul>}</div>
    {salida?.propuesta && <Vista propuesta={salida.propuesta}/>}
    <p>Probá «Ríos», «Luna» y «Vega». Editá el apellido mientras esperás. Simulá una falla y reintentá. ¿Podés distinguir dos pedidos y recuperar la búsqueda usando solo el teclado?</p>
    </section>
   </div>
   <p><a href="/norte-tecnologico#metodo">Método de trabajo</a> · <a href="/libro#capitulo-16">Ingeniería de contexto</a> · <a href="https://github.com/saulwolfdev/laboratorio-de-ideas/tree/main/02-conceptos-locales/src/lumbre">Código y pruebas</a></p>
 </main>
}
