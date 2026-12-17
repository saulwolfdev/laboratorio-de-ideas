import {useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Producto, type Item, type Variante} from './Producto'
import {sumar} from './reglas.mjs'
function App(){
  const [vista,mostrar]=useState<{catalogo:Item[];variante:Variante}>()
  const [carrito,guardar]=useState<Record<string,number>>({})
  const [noche,tema]=useState(true)
  const [mensaje,avisar]=useState('')
  const [ocupado,esperar]=useState(false)
  return <main data-tema={noche?'noche':'dia'}>
    <h1>GIRA · Catálogo de prueba</h1>
    <button onClick={()=>tema(!noche)}>Cambiar tema</button>
    <form onSubmit={async e=>{
      e.preventDefault()
      const texto=new FormData(e.currentTarget).get('texto')
      esperar(true); avisar('Consultando…')
      try {
        const r=await fetch('/api/vista',{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({texto}),signal:AbortSignal.timeout(6000)})
        if(!r.ok) throw Error()
        const datos=await r.json()
        mostrar(datos); avisar('Vista '+datos.variante)
      }catch{mostrar(undefined);avisar('No pudimos consultar el catálogo. Revisá el BFF y reintentá.')}
      finally{esperar(false)}
    }}>
      <label>Pedí una lista o una vista de detalle <input name="texto" defaultValue="comparar" required maxLength={160}/></label>
      <button disabled={ocupado}>Consultar</button>
    </form>
    <p role="status">{mensaje}</p>
    {vista?.catalogo.map(item=><Producto key={item.id} item={item} variante={vista.variante}
      cantidad={carrito[item.id]??0} agregar={()=>guardar(prev=>({...prev,[item.id]:sumar(prev[item.id]??0,item.stock)}))}/>)}
  </main>
}
createRoot(document.getElementById('root')!).render(<App/>)
