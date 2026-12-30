import {Trabajo} from "./Trabajo"
import {Gira} from "./Gira"
import {Sistema} from "./Sistema"
import {flushSync} from 'react-dom'
import React,{useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {etapas,pasos} from './ruta'
import {Recibo} from './Recibo'
import {validar,type Vista} from './recibo'
import spec from './SPEC.md?raw'
import './style.css'
const repo='https://github.com/saulwolfdev/laboratorio-de-ideas/tree/main/labs'
function Ruta(){
 const [fin,set]=useState<number[]>(()=>{try{const a=JSON.parse(localStorage.getItem('labs:ruta1')||'[]');return Array.isArray(a)?a:[]}catch{return []}})
 const [error,warn]=useState(false)
 return <section id="ruta"><small>01 / ROADMAP</small><h2>Ejercicios extra por tema</h2>
 <p>Para postularte esta semana, priorizá cuatro cosas. Explicá un flujo de usuario, implementá sus estados en React, defendé un contrato de datos y demostrá cómo detectaste un error de la IA. Si hoy tenés una hora, hacé el día 1 y probá el escenario pendiente. Podés empezar a postularte hoy.</p>
 <p><b>{etapas.filter((_,i)=>fin.includes(i)).length} de 12 entregas</b> · Guardado en este navegador</p>
 {error&&<p role="alert">No se pudo guardar el avance.</p>}
 {etapas.map(([t,d,a,e],i)=><React.Fragment key={t}>{[0,7,10].includes(i)&&<h3>{i===0?'7 días · Una demo':i===7?'30 días · Un producto':'90 días · Un ecosistema'}</h3>}
 <details open={i===0}><summary>{fin.includes(i)?'✓ ':''}{t} <em>{d}</em></summary><p>{a}</p><p><b>Entregable</b> · {e}</p><label><input type="checkbox" checked={fin.includes(i)} onChange={()=>{const next=fin.includes(i)?fin.filter(x=>x!==i):[...fin,i];set(next);try{localStorage.setItem('labs:ruta1',JSON.stringify(next))}catch{warn(true)}}}/> Lo puedo demostrar</label></details></React.Fragment>)}
 </section>
}
function Taller(){
 const [i,choose]=useState(0),[ctx,edit]=useState('Fraternity App · Una persona consulta su cuota. Solo Tesorería puede verificarla. Nunca mostrar un recibo de un pago pendiente.'),[fuentes,put]=useState('SPEC.md, tokens.css, Recibo.tsx, recibo.ts y Recibo.stories.tsx'),[msg,say]=useState('')
 const out=useRef<HTMLTextAreaElement>(null)
 const texto=['Producto y regla crítica',ctx,'Fuentes que debés comprobar',fuentes,'Tarea',pasos[i][1],'Aceptación',pasos[i][2],'Declarar qué pudiste consultar, qué asumiste y qué falta validar. Usar datos ficticios. No publicar cambios.'].join('\n\n')
 return <section id="prompts"><small>02 / INGENIERÍA DE CONTEXTO</small><h2>Del pedido a la entrega</h2>
 <p>El pedido inicial es “quiero ver mi recibo”. La pregunta que cambia el diseño es quién confirma el pago. Si subir una foto alcanzara para mostrar “Pagado”, un usuario podría tomar una carga pendiente como confirmación. Esa diferencia define la especificación, la variante visual y la prueba.</p>
 <details><summary>Abrir la especificación de ejemplo · SPEC.md</summary><pre>{spec}</pre></details>
 <p>Usá una etapa por vez. Guardá el resultado revisado en el repo y agregalo a las fuentes del paso siguiente. Un nombre de archivo en el prompt solo sirve si el asistente puede leerlo. Adjuntalo o pegá su contenido cuando haga falta.</p>
 <div className="panel" onChange={()=>say('')}>
 <label>Producto, usuario y regla crítica<textarea rows={4} value={ctx} onChange={e=>edit(e.target.value)}/></label>
 <label>Archivos, nodo de Figma y decisiones aprobadas<textarea rows={2} value={fuentes} onChange={e=>put(e.target.value)}/></label>
 <label>Elegí la etapa<select value={i} onChange={e=>choose(+e.target.value)}>{pasos.map(([t],n)=><option value={n} key={t}>{t}</option>)}</select></label>
 <label>Prompt preparado<textarea ref={out} rows={12} readOnly value={texto}/></label>
 <button onClick={async()=>{try{await navigator.clipboard.writeText(texto);say('Copiado')}catch{out.current?.select();say('Texto seleccionado. Usá Copiar.')}}}>Copiar prompt</button> <span role="status">{msg}</span>
 <p><b>Antes de avanzar</b> · {pasos[i][2]}</p></div>
 <h3>Cómo conectar diseño y código</h3>
 <div className="map"><div>Figma<br/><small>Variables · Variantes</small></div><div>Repositorio<br/><small>Tokens · Contratos</small></div><div>↓ Contexto aprobado ↓<br/><b>Especificación y tareas</b></div><div>React<br/><small>Interfaz · Pruebas</small></div><div>Node / BFF<br/><small>Datos · Permisos</small></div></div>
 <details><summary>Conectar Figma con el asistente</summary><p>Elegí un componente y copiá el enlace al nodo. En un cliente compatible agregá el servidor remoto de Figma <code>https://mcp.figma.com/mcp</code> y autorizá la cuenta de trabajo que corresponda. MCP es el protocolo mediante el cual el cliente descubre herramientas. Probá lectura con el paso 04. Contrastá el nombre de una instancia y el valor de una variable con el archivo abierto. Si no coinciden, revisá nodo, modo y permisos antes de generar.</p><p>Sin conexión, pasá una ficha con captura, medidas, contenido, nombre de instancia, variantes, estados y variables. Por ejemplo, la intención de éxito se llama <code>status/success</code> en nuestra ficha y <code>--success</code> en CSS. Un cambio en la ficha requiere revisar el código. No hay sincronización automática.</p><a href="https://developers.figma.com/docs/figma-mcp-server/">Documentación de Figma MCP ↗</a></details>
 <details><summary>De los tokens a Storybook</summary><p>Un token semántico asigna una intención a un valor. En modo claro el éxito usa #09644b y en oscuro #7fe4bb. La tarjeta consume la misma variable. Una variante expresa una diferencia de comportamiento. En revisión cambia el mensaje y desaparece la acción. No resuelvas esa diferencia cambiando solo el verde.</p><p>En un proyecto con Storybook para React, copiá Recibo.tsx, recibo.ts, tokens.css y Recibo.stories.tsx juntos dentro de la ruta de historias. Abrí Verificado y Pendiente con igual ancho y tema. Compará tipografía, jerarquía, espaciado y foco. La historia aísla la vista. Para comprobar que abre el diálogo usá la demo integrada.</p><a href="https://storybook.js.org/docs/writing-stories">Guía de historias ↗</a></details>
 <details><summary>Planificar un cambio en un producto grande</summary><p>Si empezás de cero, definí el contrato y construí un recorrido mínimo. En una base existente, capturá primero el comportamiento actual con una prueba. Para agregar envío por correo, Tesorería es dueña de la confirmación, Identidad del destinatario y Notificaciones del envío. El frontend puede ofrecer “Reenviar” cuando los tres contratos estén claros.</p><p>En el tablero separá descubrimiento, listo, en curso, revisión y validado. Abrí una tarea por resultado observable. Si el servicio de correo se retrasa, probá con una respuesta simulada y mantené la consulta independiente. Documentá en una decisión de arquitectura por qué fallar el envío no revierte el pago. Registrá quién decide y cómo desactivar la función.</p><p>La ficha SPEC.md es una plantilla propia. Si tu equipo usa <a href="https://github.com/github/spec-kit">Spec Kit</a>, trasladá reglas a la especificación, alternativas al plan y criterios a tareas verificables. Conservá los mismos criterios al cambiar de asistente.</p></details>
 </section>
}
const casos=['Verificado','Pendiente','Sin registros','Error de red','Dato inválido','Texto largo','Carga sostenida']
function Lab(){
 const [caso,cambiar]=useState(0),[vista,set]=useState<Vista>({tipo:'carga'})
 const dialog=useRef<HTMLDialogElement>(null)
 function elegir(n:number){if(n===caso)return;set({tipo:'carga'});cambiar(n)}
 const url=import.meta.env.DEV?'/api/recibo':'./pago.json'
 useEffect(()=>{
 const ctrl=new AbortController()
 const timer=setTimeout(async()=>{
 try{
 if(caso===6)return
 if(caso===3)throw Error()
 const r=await fetch(url,{signal:ctrl.signal})
 if(!r.ok)throw Error()
 const x=await r.json()
 if(caso===1)x.estado='pendiente'
 if(caso===4)x.importe='ayer'
 if(caso===5)x.concepto='Aporte extraordinario para la organización de la actividad anual de todas las filiales'
 if(!ctrl.signal.aborted)set(validar(caso===2?null:x))
 }catch{if(!ctrl.signal.aborted)set({tipo:'error'})}
 },400)
 return ()=>{clearTimeout(timer);ctrl.abort()}
 },[caso,url])
 return <section id="demo"><small>03 / LAB 01 · REACT + TYPESCRIPT</small><h2>¿Ya puedo ver mi comprobante?</h2>
 <p>Datos ficticios. En la web usamos un JSON estático. Al ejecutar el kit con npm run dev, React consulta un endpoint local de Node. El reintento simula que se recuperó la conexión.</p>
 <div className="split"><div><label>Escenario<select value={caso} onChange={e=>elegir(+e.target.value)}>{casos.map((c,i)=><option key={c} value={i}>{c}</option>)}</select></label>
 <p>Probá pasar de verificado a pendiente. Incluso mientras carga, la acción anterior debe desaparecer. Elegí “Carga sostenida” para inspeccionar la espera y cambiá de escenario para salir.</p></div>
 <Recibo vista={vista} reintentar={()=>elegir(0)} abrir={()=>dialog.current?.showModal()}/></div>
 <dialog ref={dialog}><h3>Comprobante de práctica</h3>{vista.tipo==='dato'&&<p>{vista.pago.id} · {vista.pago.concepto} · ARS {vista.pago.importe}</p>}<p>Ejemplo ficticio sin validez fiscal.</p><form method="dialog"><button>Cerrar</button></form></dialog>
 <details><summary>Seguí la ejecución en el código</summary><p>El selector dispara un evento. React guarda el escenario y limpia la vista anterior. El efecto espera 400 ms para que puedas ver la carga. Si cambiás de opción, cancela la espera y la consulta. El servidor devuelve JSON. TypeScript describe lo esperado, pero no comprueba los datos que llegan por red. Por eso validar recibe unknown y comprueba el contenido antes de mostrarlo.</p><p>Recibo recibe la vista y dos funciones del padre. Al pulsar Reintentar, el hijo solicita el cambio. El padre decide volver al escenario verificado. Un modelo podría explicar el estado, pero la función habilitado sigue decidiendo qué mostrar. El servidor de producción tendría que autorizar el acceso por separado.</p></details>
 <details><summary>Ejercicio de entrevista · 25 minutos</summary><p>Agregá el estado “observado” con motivo y acción para corregir el comprobante. Antes de tocar React, escribí una prueba que prohíba abrirlo. Extendé el contrato, diseñá la variante, agregá su historia y recién entonces implementá. Probá un motivo vacío y otro largo. No aceptes que el caso observado caiga en el mensaje de pendiente.</p><p>Explicá en voz alta por qué la regla está fuera del componente, cómo verificaste el cambio y qué falta antes de usar datos reales. Como segunda prueba, cambiá el caso por una entrega cancelada de GIRA Delivery. Reutilizá la estructura visual y redefiní los permisos.</p></details>
 <p><a className="cta" href="./kit.zip" download>Descargar proyecto ZIP</a> <a href={repo}>Ver código en GitHub ↗</a></p>
 <pre>npm ci{'\n'}npm test{'\n'}npm run dev</pre>
 <p>Usá Node 22.18 o superior de la rama 22, o Node 24. Ejecutá los comandos dentro de la carpeta descomprimida. El kit funciona sin claves de IA.</p></section>
}
function App(){return <><header><a href="/">← Laboratorio de Ideas</a><a href="/roadmap/trabajo?dias=7#hoy">Mi semana laboral</a><a href="/norte-tecnologico">Norte Tecnológico</a><button data-theme-toggle="">◐ Tema</button></header>
 <main><small>LABS / FRONTEND PRODUCT ENGINEER CON IA</small><h1>Del pedido<br/>al componente<span>.</span></h1>
 <p className="lead">Acá ensayás decisiones de producto. Prepará el pedido, inspeccioná el diseño y probá estados antes de implementar. Para programar, descargá el proyecto y ejecutá el ticket.</p>
 <nav><a href="/roadmap/trabajo#ticket">Figma a React · Instructivo</a><a href="./kit.zip" download>Descargar ZIP</a><a href="#trabajo">Primer ticket</a><a href="/roadmap/trabajo">Volver al plan</a><a href="#gira">GIRA · Atomic Design</a><a href="#sistema">Generador</a><a href="#prompts">10 prompts</a><a href="#demo">Probar componente ↓</a></nav>
 <Trabajo/><Sistema/><Gira/><Taller/><Lab/><Ruta/><footer><a href="/#practica">Más laboratorios</a> · <a href="/volumen-3">Volumen III</a> · <a href="/ampliaciones">Ampliaciones y audio</a></footer></main></>}
flushSync(()=>createRoot(document.getElementById('root')!).render(<App/>))
if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())

