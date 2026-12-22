import React from 'react'
import {habilitado,type Vista} from './recibo'
import './tokens.css'
export function Recibo({vista,reintentar,abrir}:{vista:Vista;reintentar:()=>void;abrir:()=>void}){
 const p=vista.tipo==='dato'?vista.pago:null
 const texto=p ? (habilitado(vista)?'Pago verificado':'En revisión') :
 vista.tipo==='carga'?'Consultando el pago…':vista.tipo==='vacio'?'Todavía no hay pagos registrados.':'No pudimos consultar el pago.'
 return <section className="recibo" aria-label="Consulta de pago">
 <div role="status" aria-atomic="true">
 <strong className={habilitado(vista)?'ok':''}>{texto}</strong>
 {p&&<><h3>{p.concepto}</h3><div className="importe">{new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS'}).format(p.importe)}</div>
 <p>Referencia {p.id}</p>{!habilitado(vista)&&<p>El comprobante estará disponible cuando Tesorería confirme el pago.</p>}</>}
 </div>
 {vista.tipo==='error'&&<button onClick={reintentar}>Reintentar consulta</button>}
 {habilitado(vista)&&<button onClick={abrir}>Ver comprobante de ejemplo</button>}
 </section>
}
