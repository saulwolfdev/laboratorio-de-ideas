import {MapaGira} from './MapaGira'
import {useState} from 'react'

const figma = 'https://www.figma.com/design/daJSsBW6eUTIgjVC4CQw89/GIRA-APP-DESIGN?node-id='
const github = 'https://github.com/saulwolfdev/Gira-App'
const brief = 'Quiero ver cuánto cuesta el pack de seis Brahma. Si solo quedan cinco, avisame y dejame elegir tres sin cambiar mi pedido automáticamente.'
const levels = [
 ['Átomo','PackPrice','Recibe un importe y lo muestra en pesos. El descuento se calcula en el catálogo.','16-47'],
 ['Molécula','PackSelector','Agrupa radios, cantidad, importe y disponibilidad. Una sola elección por marca.','16-71'],
 ['Organismo','PackQuote','Relaciona la elección con el stock y anuncia el subtotal o el motivo de bloqueo.','14-41'],
 ['Plantilla','PackDetailTemplate','Ordena la cabecera, el espacio de cotización y la aclaración de envío.','16-245'],
 ['Página','PackDetailPage','Llena la plantilla con Brahma, seis unidades solicitadas y cinco disponibles.','16-271']
]
const routes = [
 ['Figma de alta fidelidad','Abrí la página APP de '+figma+'16-41. Inspeccioná los componentes y las variables comerciales. Trabajá con instancias y Auto Layout. Conservá los originales. En la plantilla 16:245 usá un ancho máximo de 416 px, margen interior de 16 y separación de 24. El organismo mide hasta 384 px con radio 20 y padding 16. Las tres opciones se reparten el ancho con gap 4. Respetá tipografías, contraste, gradientes y el borde discontinuo de falta de stock. Compará selección, bloqueo parcial y agotado a 320 y 390 px. Entregá enlaces a las instancias y capturas. Si faltan permisos, informá el bloqueo.'],
 ['React y Storybook','Abrí '+github+'. Leé src/features/commerce/catalog.ts, commerce-ui.tsx, pack-quote.tsx y stories/pack-quote.stories.tsx. Reutilizá los componentes, tokens CSS y packPrice. Preservá fieldset, legend, radios nativos, foco visible y role=status. Cuando el tamaño supere el stock, pasá null al selector y ocultá el subtotal. Actualizá historias y pruebas de teclado. Trabajá en rama, sin alterar checkout. Entregá el diff y las pruebas ejecutadas.'],
 ['Auditar Figma y React','Compará '+figma+'16-241 con las historias de '+github+'. Tomá capturas al mismo ancho. Revisá tipografía, jerarquía, espacios, radios, importes, foco, texto ampliado al 200 % y navegación por teclado. Devolvé por cada diferencia el nodo, archivo, valor esperado, observado y corrección mínima. Separá lo que comprobaste de lo que no pudiste ejecutar. No edites durante esta revisión.']
]
export function Gira(){
 const [need,edit]=useState(brief)
 const [route,choose]=useState(0)
 const [notice,say]=useState('')
 const [stock,change]=useState(24)
 const [size,pick]=useState(6)
 const prices=new Map([[3,'$18.000'],[6,'$34.000'],[12,'$68.000']])
 const prompt=[
  'Objetivo del usuario. '+need.trim(),
  'Contexto. GIRA, simulador de comercio. Revisá el sistema antes de diseñar. Fuente de referencia https://gira-app.netlify.app/dev-hub/design-system/. Ante un conflicto con el pedido, identificá qué dato hay que confirmar. No inventes precios, stock ni permisos.',
  'Composición con Atomic Design. '+levels.map(([level,name,rule])=>level+' · '+name+'. '+rule).join(' '),
  'Entrega. '+routes[route][1],
  'Caso actual de simulación. Brahma x'+size+', stock '+stock+'. '+(size<=stock?'Subtotal esperado '+prices.get(size):stock?'Solo x3 está habilitado. Ningún radio marcado ni subtotal.':'Todos los radios deshabilitados. Sin subtotal.'),
  'Validación. Comprobá x3 por $18.000, x6 por $34.000 y x12 por $68.000. Con x6 elegido bajá el stock de 24 a 5, elegí x3 y después bajá a cero. No sustituyas la elección del usuario.'
 ].join('\n\n')
 return <section id="gira">
  <small>GIRA / DISEÑO Y CÓDIGO</small><h2>De un pedido hablado a una pantalla de alta fidelidad</h2>
  <p>El pedido parece simple hasta que baja el stock. Si la interfaz cambia seis por tres silenciosamente, el precio sigue siendo correcto para el catálogo y el pedido deja de representar la intención de la persona. Esa decisión de UX es la primera regla que vamos a darle al agente.</p>
  <p><a href={figma+'16-41'}>Biblioteca en Figma ↗</a> · <a href={figma+'16-241'}>Pantallas ↗</a> · <a href={github+'/blob/main/docs/pack-quote.md'}>Guía y contrato ↗</a> · <a href="https://gira-app.netlify.app/dev-hub/">Dev Hub ↗</a></p>
  <MapaGira/>
  <h3 id="pedido-gira">1. Definí qué puede cambiar</h3>
  <p>Esta simulación local usa los valores de ejemplo de Brahma. Probá bajar el stock a cinco. Después elegí tres. El prompt se actualiza con cada decisión.</p>
  <div className="panel">
  <label>Unidades disponibles<select value={stock} onChange={e=>{change(Number(e.target.value));say('')}}>{[24,5,0].map(n=><option key={n}>{n}</option>)}</select></label>
  <fieldset style={{border:0,padding:0,margin:0,minWidth:0}}><legend>Elegí tu pack</legend>
  {[...prices].map(([n,p])=><label style={{display:'block',padding:'10px 0'}} key={n}><input type="radio" name="gira-size" checked={size===n&&stock>=n} disabled={stock<n} onChange={()=>{pick(n);say('')}}/> x{n} · {p} {stock<n?' · Sin stock':''}</label>)}</fieldset>
  <p role="status">{stock>=size?'Subtotal · '+prices.get(size):stock?'Pack sin stock. Elegí otro tamaño.':'Sin stock para armar un pack'}</p></div>
  <h3>2. Conectá las piezas con Atomic Design</h3>
  <p>Seguí el precio desde el átomo hasta la página. Cada enlace abre la pieza correspondiente en el mismo lienzo de GIRA.</p>
  {levels.map(([level,name,rule,id])=><p key={name}><a href={figma+id}>{level} · {name} ↗</a><br/>{rule}</p>)}
  <h3>3. Prepará el prompt</h3>
  <p>Dictá la intención con el micrófono de tu teclado o escribila. Conservá el caso de packs para usar estas reglas. Para otro producto, cambiá también el contrato, los componentes y las pruebas antes de ejecutar.</p>
  <label>Necesidad del usuario<textarea rows={4} value={need} onChange={e=>{edit(e.target.value);say('')}}/></label>
  <label>Destino<select value={route} onChange={e=>{choose(Number(e.target.value));say('')}}>{routes.map(([name],i)=><option key={i} value={i}>{name}</option>)}</select></label>
  <pre>{prompt}</pre>
  <button disabled={!need.trim()} onClick={async()=>{try{await navigator.clipboard.writeText(prompt);say('Prompt copiado.')}catch{say('Seleccioná el texto de arriba para copiarlo.')}}}>Copiar prompt</button> <span role="status">{notice}</span>
  <h3>4. Ejecutá y compará</h3>
  <p>Pegalo en un agente con acceso al destino. Para Figma, conectá el archivo con permiso de edición. Para React, abrí Gira-App en una rama. Este generador solo prepara texto localmente. Después usá la opción de auditoría para comparar ambos resultados.</p>
  <p><a href={github+'/blob/main/src/features/commerce/pack-quote.tsx'}>Implementación React ↗</a> · <a href={github+'/blob/main/stories/pack-quote.stories.tsx'}>Historias y pruebas ↗</a> · <a href="https://gira-app.netlify.app/storybook/?path=/story/gira-pack-quote--pagina">Storybook ↗</a></p>
 </section>
}
