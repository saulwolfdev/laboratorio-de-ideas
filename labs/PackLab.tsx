import {useState} from 'react'
import './PackLab.css'

export const catalogo = {
 nombre:'Brahma', unidades:3, precioARS:18000,
 imagen:'https://gira-app.netlify.app/assets/products/brahma-chopp.webp'
}
export const radios=[8,12,16,20,24,32] as const
type Radio=typeof radios[number]

export function BotonCantidad({sumar,disabled,accion}:{sumar:boolean;disabled:boolean;accion:()=>void}){
 return <button type="button" disabled={disabled} aria-label={sumar?'Sumar un pack':'Restar un pack'} onClick={accion}>{sumar?'+':'−'}</button>
}

export function Selector({cantidad,maximo,cambiar}:{cantidad:number;maximo:number;cambiar:(n:number)=>void}){
 return <div className="pasos-pack" role="group" aria-label="Cantidad de packs">
  <BotonCantidad sumar={false} disabled={cantidad<=0} accion={()=>cambiar(cantidad-1)}/>
  <output aria-label="Packs elegidos">{cantidad}</output>
  <BotonCantidad sumar disabled={cantidad>=maximo} accion={()=>cambiar(cantidad+1)}/>
 </div>
}

export function PackLab({stock=6,radio=20,soloControl=false}:{stock?:number;radio?:Radio;soloControl?:boolean}){
 const [cantidad,cambiar]=useState(0)
 const maximo=Number.isSafeInteger(stock)&&stock>=0?Math.floor(stock/catalogo.unidades):0
 const invalido=cantidad>maximo
 const selector=<Selector cantidad={cantidad} maximo={maximo} cambiar={cambiar}/>
 const estado=invalido?'Falta stock. Restá packs.':maximo===0?'Sin stock':cantidad===maximo?'Máximo elegido':'Pack × 3'
 const total=invalido?'—':'$'+(cantidad*catalogo.precioARS).toLocaleString('es-AR')
 return <article className="gira-ejemplo" style={{borderRadius:'var(--radius-'+radio+')'}}>
  {!soloControl&&<img src={catalogo.imagen} alt="Botella de Brahma Chopp" width="352" height="176"/>}
  <span role="status">{estado}</span>
  {!soloControl&&<div><h4>{catalogo.nombre}</h4><p>3 botellas por pack · $18.000</p></div>}
  <div className="monto-pack"><div>SUBTOTAL<strong aria-live="polite">{total}</strong></div>{selector}</div>
 </article>
}
