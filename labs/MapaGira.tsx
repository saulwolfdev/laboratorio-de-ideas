import {useState} from 'react'
import './MapaGira.css'
const pasos=[
  [
    "Necesidad hablada o escrita",
    "Convertí mi pedido en una historia de usuario. Identificá qué quiere decidir la persona si pide seis unidades y quedan cinco."
  ],
  [
    "Context Engineering",
    "Revisá el catálogo de GIRA, los tokens y PackSelector. Separá reglas verificadas, supuestos y datos pendientes."
  ],
  [
    "Especificación estructurada",
    "Devolvé JSON con cantidad solicitada, stock, selección válida y subtotal. Cubrí 24, 5 y 0 unidades disponibles para un pedido de seis."
  ],
  [
    "Figma de alta fidelidad",
    "Usá instancias de PackQuote en APP. Componé la página con Auto Layout y las variables comerciales de GIRA."
  ],
  [
    "React + TypeScript",
    "Componé PackQuote con PackSelector y packPrice. Si falta stock, quitá la selección y explicá el motivo sin cambiar el pedido."
  ],
  [
    "Validación visual",
    "Compará capturas a 320 y 390 px con Figma. Señalá recortes, desvíos de espaciado y problemas de contraste."
  ],
  [
    "Storybook y Testing",
    "Probá x6 con stock 24, bajalo a 5 y elegí x3 con teclado. Verificá el subtotal de $18.000 y luego agotado con stock 0."
  ],
  [
    "Control de calidad",
    "Cruzá capturas y pruebas con el contrato. Indicá bloqueos, evidencia y controles pendientes antes de aprobar."
  ],
  [
    "GitHub",
    "Prepará una rama y un PR con el cambio mínimo, capturas, enlace al nodo de Figma, resultados y pasos para revertir."
  ],
  [
    "Producción",
    "Tras la aprobación, verificá el despliegue y repetí el caso en la URL pública. Informá la versión y el resultado sin generar compras."
  ]
]
export function MapaGira(){
 const [active,set]=useState(0)
 const [msg,notify]=useState('')
 const prompt='GIRA · Cotización de packs. '+pasos[active][1]
 function etapa(i:number){return <button key={i} type="button" aria-pressed={active===i} aria-controls="instruccion-gira" onClick={()=>{set(i);notify('');document.getElementById('instruccion-gira')?.scrollIntoView({block:'nearest'})}}><span>{String(i+1).padStart(2,'0')}</span>{pasos[i][0]}</button>}
 const arrow=<div className="flujo-flecha" aria-hidden="true">↓</div>
 return <div id="mapa-gira">
 <h3>Mapa · Del pedido a producción</h3>
 <p>Elegí una etapa para copiar su prompt. La especificación guía dos recorridos en paralelo. En el control de calidad se comparan diseño, código y pruebas.</p>
 <div className="flujo-gira">
 {etapa(0)}{arrow}{etapa(1)}{arrow}{etapa(2)}
 <svg aria-hidden="true" viewBox="0 0 300 30" preserveAspectRatio="none"><path d="M150 0V12 M75 26V12H225V26 M70 21L75 26L80 21 M220 21L225 26L230 21"/></svg>
 <div className="ramas-gira">{etapa(3)}{etapa(4)}{arrow}{arrow}{etapa(5)}{etapa(6)}</div>
 <svg aria-hidden="true" viewBox="0 0 300 30" preserveAspectRatio="none"><path d="M75 0V14H225V0 M150 14V27 M145 22L150 27L155 22"/></svg>
 {etapa(7)}{arrow}{etapa(8)}{arrow}{etapa(9)}
 </div>
 <div id="instruccion-gira" className="panel"><div aria-live="polite"><small>ETAPA {active+1} / {pasos[active][0]}</small><p>{prompt}</p></div>
 <button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(prompt);notify('Copiado')}catch{notify('Seleccioná el texto de arriba para copiarlo.')}}}>Copiar prompt de esta etapa</button> <span role="status">{msg}</span></div>
 <p><a href="https://www.figma.com/design/daJSsBW6eUTIgjVC4CQw89/GIRA-APP-DESIGN?node-id=20-206">Abrir el mapa editable en Figma ↗</a> · <a href="#pedido-gira">Preparar el pedido completo ↓</a></p>
 </div>
}
