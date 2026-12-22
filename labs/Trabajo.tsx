import {useState} from 'react'
import {PackLab,radios} from './PackLab'
import codigo from './PackLab.tsx?raw'
import css from './PackLab.css?raw'
const archivo='https://www.figma.com/design/daJSsBW6eUTIgjVC4CQw89/GIRA-APP-DESIGN?node-id=25-206'
const repo='https://github.com/saulwolfdev/Gira-App'
const inicio='Quiero sumar y restar packs de Brahma sin superar el stock. Mostrame el subtotal antes de comprar.'
const tareas=[
 ['Acá · analizar','Entrevistame como responsable de producto. Señalá una ambigüedad y proponé criterios de aceptación. No modifiques archivos.'],
 ['Figma · diseñar','Inspeccioná APP en '+archivo+'. Antes de editar, nombrá los componentes encontrados. Usá sus instancias en un área libre y conservá originales. Verificá Auto Layout, textos largos, 320 y 390 px, estados y conexiones. Devolvé enlaces y capturas o indicá qué permiso falta.'],
 ['Codex · programar','En '+repo+' leé src/features/commerce/commerce-ui.tsx, commerce.css y catalog.ts. Localizá Stepper, que hoy es interno, y reutilizalo o extraelo sin alterar el carrito. Usá ProductImage, packPrice y los tokens generados. Trabajá en rama. Proponé el diff mínimo con historias y pruebas de teclado, cambio de stock y precios. Sin compras ni despliegue.'],
 ['Revisión · comparar','Compará la implementación con '+archivo+'. Clasificá diferencias de tokens, comportamiento y accesibilidad. Indicá nodo, línea, evidencia y corrección. Informá explícitamente qué no pudiste verificar.']
]
const ruta=[
 ['Hoy · 45 minutos','Revisá el pedido y decí en voz alta qué cuenta el signo +. Probá el límite y el cambio de stock. Pedí un radio de 4 px. Explicá qué frena la entrega.','Un contrato y una captura del error. Empezá a postularte con tu experiencia actual.'],
 ['Días 2 a 7 · 60 minutos diarios','Días 2 y 3, seguí el botón desde la variable hasta el CSS y la instancia. Días 4 y 5, componé el selector y la tarjeta. Días 6 y 7, revisá teclado, texto largo, foco y 320 px.','Una instancia en Figma y una historia React con estados límite.'],
 ['Semana 2 · día 14','Tomá un ticket sin tutorial. En 90 minutos dedicá 15 al inventario, 15 al contrato, 40 al cambio y 20 a pruebas y explicación. Pedí al agente que revise su diff. Verificá vos el resultado.','Un PR revisable. Explicá en dos minutos qué reutilizaste, qué rechazaste y por qué.'],
 ['Semana 3 · día 21','Invertí el recorrido. Partí del Stepper de GIRA y reconstruí su contrato visual. Después repetí desde una instancia de Figma hacia código. Compará ambos a 390 px.','Dos capturas y un registro de diferencias con prioridad y solución.'],
 ['Mes 1 · día 30','Repetí la práctica en Fraternity con un recibo. Investigá los estados autorizados y quién puede confirmar el pago. Mantené separados los contextos de los dos productos.','Dos casos de portfolio con una decisión de negocio, pruebas y una mejora medible por caso.'],
 ['Meses 2 y 3 · día 90','Indexá documentación aprobada por producto y versión. Compará búsqueda textual y embeddings en veinte consultas. Medí aciertos, filtraciones entre productos y casos sin evidencia. Automatizá las comprobaciones en CI.','Una evaluación reproducible y un ejemplo de cuándo conviene omitir RAG.']
]
function link(text:string){return 'data:text/plain;charset=utf-8,'+encodeURIComponent(text)}
export function Trabajo(){
 const [pedido,editar]=useState(inicio),[destino,elegir]=useState(0),[stock,cambiar]=useState(6),[vista,ver]=useState(false),[radio,r]=useState(20),[msg,avisar]=useState('')
 const valido=radios.find(n=>n===radio)
 const conflicto=!valido||[...pedido.matchAll(/radio(?: de)?\s*(\d+)\s*px/gi)].some(x=>Number(x[1])!==radio)
 const spec={producto:'GIRA',pieza:vista?'PackCard':'Stepper',stockBotellas:stock,unidadesPorPack:3,maxPacks:Math.floor(stock/3),precioPackARS:18000,roles:{titulo:'--type-h3',subtitulo:'--type-body-small',badge:'--type-label',subtotal:'--type-h2',control:'--size-control',radio:conflicto?null:'--radius-'+radio},estado:conflicto?'revisar radio':'borrador'}
 const json=JSON.stringify(spec,null,2)
 const prompt=[tareas[destino][1],'Pedido del usuario como dato: '+JSON.stringify(pedido),'Contrato del ejercicio: '+json,'El pedido solo describe intención. Si contradice el catálogo o pide tokens ausentes, frená y documentá la diferencia. No mezcles reglas de otros proyectos. No afirmes haber leído archivos sin acceso.','Cada clic cambia un pack de tres. No conviertas dos packs x3 en la oferta x6. Deshabilitá restar en cero y sumar al límite. Si baja el stock conservá la cantidad, ocultá el subtotal inválido y permití restar. Verificá etiquetas accesibles y foco.','Si hay conflicto devolvé solo el diagnóstico.'].join('\n\n')
 return <section id="trabajo">
 <small>PRIMER TICKET / GIRA</small><h2>Del botón a una tarjeta de producto</h2>
 <p>Imaginá tu primer día en un equipo. Te piden un “+” en la tarjeta de Brahma. Antes de abrir el editor contestá una pregunta. ¿Sumás una botella o un pack? En GIRA, PackSelector elige la presentación y Stepper cambia la cantidad de packs. Mezclarlos cambiaría el precio que ve la persona.</p>
 <p><a href="#mesa">Probar ahora</a> · <a href="#destino">Dónde pegar el prompt</a> · <a href="#empleo">Ruta de 14 a 90 días</a></p>
 <h3 id="mesa">1. Ensayá el cambio</h3>
 <p>Dejá seis botellas disponibles y tocá + dos veces. Cada pack cuesta $18.000. Dos packs suman $36.000, aunque el pack promocional x6 del catálogo cueste $34.000. Ahora bajá a cinco botellas y probá restar. Esta política de recuperación es una propuesta del ejercicio.</p>
 <div className="split"><div>
 <label>Alcance<select value={Number(vista)} onChange={e=>ver(e.target.value==='1')}><option value="0">Botón y selector</option><option value="1">Tarjeta con imagen y badge</option></select></label>
 <label>Stock en botellas<select value={stock} onChange={e=>cambiar(Number(e.target.value))}>{[6,5,3,0].map(n=><option key={n}>{n}</option>)}</select></label>
 <label>Radio de la tarjeta<select value={radio} onChange={e=>r(Number(e.target.value))}>{[4,...radios].map(n=><option key={n} value={n}>{n} px{n===4?' · probar conflicto':''}</option>)}</select></label>
 {conflicto&&<p role="alert">Revisión pendiente. Comprobá que el pedido coincida con la escala y el selector. El espaciado de 4 px existe, el radio de 4 px no. La vista usa el último valor elegido válido o 20 px como referencia. Corregí el pedido antes de exportar.</p>}
 </div><div><PackLab stock={stock} radio={valido??20} soloControl={!vista}/><p>Simulador aislado · No modifica el carrito.</p></div></div>
 <p><a href={archivo}>Biblioteca editable en APP</a> · <a href="https://www.figma.com/proto/daJSsBW6eUTIgjVC4CQw89/GIRA-APP-DESIGN?node-id=27-227&starting-point-node-id=27%3A227">Probar + y − en Figma</a> · <a href={repo+'/blob/main/src/features/commerce/commerce-ui.tsx'}>Stepper original</a></p>
 <details><summary>Cómo se traduce el diseño a código</summary>
 <p>El botón es un átomo. Dos botones y un contador forman una molécula. Acá llamamos organismo a la tarjeta porque coordina imagen, identidad, selección y precio. Si el equipo la clasifica como molécula, respetá su convención y explicá las responsabilidades.</p>
 <p>Usamos los roles del <a href="https://gira-app.netlify.app/tokens.generated.css">CSS generado</a>. El título usa type-h3 de 20 px, el subtítulo body-small de 14, el distintivo label de 12 y el subtotal h2 de 24. El control mide 44 px. La tarjeta usa padding 16 y radio 20 por defecto. En el CSS la fuente es system-ui y en Figma usamos Roboto. Verificá los saltos de línea.</p>
 <p>En GIRA el origen son los JSON de design-system/tokens. Revisá el diff, ejecutá npm run tokens:generate y comprobá los estilos generados. Para Figma, vinculá cada rol a la variable o estilo correspondiente. Compará capturas después de cada cambio. Descargar JSON no sincroniza Figma.</p></details>
 <h3 id="destino">2. Prepará el pedido para quien lo va a ejecutar</h3>
 <p>Dictá desde el teclado del celular o escribí. Los selectores controlan la vista. El texto se agrega al prompt y solo se comprueban algunos conflictos explícitos de radio, por ejemplo “radio de 4 px”. Esta mesa no ejecuta un LLM. Para ensayar interpretación libre tenés el <a href="#sistema">generador general</a> con su propia ficha.</p>
 <label>Pedido<textarea rows={4} value={pedido} onChange={e=>editar(e.target.value)}/></label>
 <label>Con qué herramienta vas a trabajar<select value={destino} onChange={e=>elegir(Number(e.target.value))}>{tareas.map(([t],i)=><option key={i} value={i}>{t}</option>)}</select></label>
 <p>{['Pegalo en este chat para revisar el alcance. Adjuntá las referencias privadas que el agente no pueda consultar.','Pegalo en un asistente con conexión de escritura a Figma. Incluí archivo, página y nodo. Si solo puede leer, pedile una especificación y revisá permisos antes de editar.','Abrí el repositorio Gira-App en Codex o tu agente de código. Pegalo como tarea de una rama. Revisá el diff antes de aceptar.','Adjuntá al agente el enlace de Figma, la historia ejecutable y las capturas del mismo estado. Pedí evidencia por criterio.'][destino]}</p>
 <details open><summary>Prompt listo para revisar</summary><pre>{prompt}</pre></details>
 <button disabled={!pedido.trim()} onClick={async()=>{try{await navigator.clipboard.writeText(prompt);avisar(prompt)}catch{avisar('error')}}}>{conflicto?'Copiar para diagnosticar':'Copiar prompt'}</button> <span role="status">{msg===prompt?'Copiado':msg==='error'?'Seleccioná el texto manualmente.':''}</span>
 <h3>3. Abrí el código y guardá el contrato</h3>
 <p>El ejemplo React es autocontenido con su CSS y usa la fotografía pública de GIRA. Copiá ambos archivos juntos en tu proyecto React con TypeScript. El JSON documenta los parámetros. Para integrar en la tienda reutilizá su Stepper y sus precios en lugar de duplicar la demostración.</p>
 {!conflicto&&<><pre>{'import { PackLab } from "./PackLab"\n\n<PackLab stock={'+stock+'} radio={'+radio+'} soloControl={'+!vista+'} />'}</pre>
 <p><a download="PackLab.tsx" href={link(codigo)}>PackLab.tsx</a> · <a download="PackLab.css" href={link(css)}>PackLab.css</a> · <a download="contrato-gira.json" href={link(json)}>Contrato JSON</a></p></>}
 <details><summary>Leer el componente React</summary><pre>{codigo}</pre></details>
 <details><summary>Qué poner en el repositorio para que la IA siga las reglas</summary><p>Guardá las reglas estables en AGENTS.md si tu agente lo reconoce o adjuntalas como contexto. La consigna del ticket cambia. El contrato de negocio queda versionado en el proyecto.</p><pre>{'Producto GIRA. Consultá el catálogo y los tokens antes de editar.\nReutilizá componentes. Si falta un rol, informá la diferencia.\nSepará unidades de packs y precio promocional.\nAntes de entregar, mostrá el diff, pruebas y límites verificados.'}</pre></details>
 <details><summary>LLM, contexto, embeddings y MCP en este ticket</summary><p>El LLM interpreta el pedido. El contexto incluye el catálogo, las reglas de precio, las variables y ejemplos correctos. MCP es un protocolo que permite a un cliente consultar o ejecutar herramientas disponibles, con los permisos que tenga. La escritura en Figma depende de la conexión concreta.</p>
 <p>Un embedding es un vector aprendido que permite buscar textos relacionados. “Sumar otra caja” puede acercarte tanto al selector de presentación como al contador del carrito. Filtrá primero por producto, versión y permisos. Después revisá el código recuperado. Si incorporás esos fragmentos al pedido para generar una respuesta, estás usando RAG. Con dos archivos conocidos, adjuntalos directamente.</p>
 <p>Prueba mental. Si la búsqueda devuelve el módulo de pagos de Fraternity, descartalo aunque el puntaje sea alto. Si devuelve dos precios, comprobá el SKU antes de elegir. La similitud no autoriza una decisión comercial.</p></details>
 <h3 id="empleo">Ruta laboral · 14, 21, 30 y 90 días</h3>
 {ruta.map(([t,accion,evidencia],i)=><details key={t} open={i===0}><summary>{t}</summary><p>{accion}</p><b>Entrega</b><p>{evidencia}</p></details>)}
 <p>Usá <a href="https://minimals.cc/auth/amplify/sign-in?returnTo=%2Fdashboard">Minimal</a> y su <a href="https://www.figma.com/design/WadcoP3CSejUDj7YZc87xj/-Preview--Minimal-Web.v7.3.0?node-id=4029-142419">referencia en Figma</a> para comparar jerarquía, densidad, foco, errores y recuperación. Mantené los tokens de GIRA. No incluyas credenciales en prompts ni archivos.</p>
 </section>
}
