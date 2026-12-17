import './tokens.css'
export type Item = {id:string; nombre:string; stock:number}
export type Variante = 'compacta'|'amplia'

export function Producto({item, cantidad, variante, agregar}:{
  item:Item; cantidad:number; variante:Variante; agregar:()=>void
}) {
  const quedan = Math.max(0,item.stock-cantidad)
  const accion = quedan ? "Agregar" : item.stock ? "Máximo alcanzado" : "Sin stock"
  return <article className={variante}>
    <h2>{item.nombre}</h2>
    <p role="status">{item.stock ? 'En carrito: '+cantidad+' · Disponibles: '+quedan : 'Agotado'}</p>
    <button disabled={!quedan} onClick={agregar} aria-label={accion+' '+item.nombre}>
      {accion}
    </button>
  </article>
}
