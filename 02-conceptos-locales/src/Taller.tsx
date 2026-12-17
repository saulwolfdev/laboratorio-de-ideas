import {useState} from 'react';
import {agregar, validar, type Propuesta} from './contrato';
import './taller.css';

const casos = [
  {nombre:'Catálogo', valor:'{"componente":"Producto","variante":"compacta"}'},
  {nombre:'Destacado', valor:'{"componente":"Producto","variante":"amplia"}'},
  {nombre:'Color inventado', valor:'{"componente":"Producto","variante":"amplia","color":"#ff0000"}'},
  {nombre:'Stock inventado', valor:'{"componente":"Producto","variante":"compacta","stock":99}'}
];
const encargo = 'En GIRA necesito comparar muchos productos en un celular. Elegí la densidad más conveniente. Respondé solo con un objeto JSON con exactamente dos claves. componente debe ser Producto y variante debe ser compacta (lista) o amplia (destacado). El catálogo controla el stock y el sistema controla los colores.';

function Producto({variante, stock, cantidad, alAgregar}: {
  variante: Propuesta['variante']; stock:number; cantidad:number; alAgregar:()=>void
}) {
  const limite = cantidad >= stock;
  return <div className={'fichaGira '+variante}>
    <strong>GIRA / Limonada de menta y jengibre · 1 L</strong>
    <span role="status">{!stock ? 'Agotado' : 'En carrito: '+cantidad+' de '+stock}</span>
    <button disabled={limite} onClick={alAgregar}>{!stock ? 'Sin stock' : limite ? 'Máximo alcanzado' : 'Agregar'}</button>
  </div>;
}

export default function Taller() {
  const [texto, escribir] = useState(casos[0].valor);
  const [claro, cambiar] = useState(false);
  const [stock, simular] = useState(2);
  const [cantidad, contar] = useState(0);
  let propuesta: Propuesta | undefined;
  let error = '';
  try { propuesta = validar(texto); }
  catch(e) { error = e instanceof SyntaxError ? 'JSON incompleto o inválido.' : String(e); }
  return <main className="tallerGira">
    <a href="/volumen-3#taller">← Volumen III · Volver al taller</a>
    <h1>¿Quién decide qué?</h1>
    <p>GIRA · Simulación local con datos ficticios. Probá los ejemplos o copiá el encargo en tu asistente y pegá su respuesta. Esta página no llama a un modelo.</p>
    <details><summary>Ver encargo para el agente</summary><p>{encargo}</p></details>
    <nav aria-label="Propuestas">{casos.map(c=><button key={c.nombre} aria-pressed={texto===c.valor} onClick={()=>escribir(c.valor)}>{c.nombre}</button>)}</nav>
    <label>Propuesta JSON<textarea rows={4} spellCheck={false} value={texto} onChange={e=>escribir(e.target.value)}/></label>
    <p role="status">{error || 'Contrato válido. Verificá la decisión de diseño.'}</p>
    <nav aria-label="Pruebas de la tarjeta">
      <button onClick={()=>cambiar(!claro)}>Probar tema {claro?'oscuro':'claro'}</button>
      <button onClick={()=>{simular(stock?0:2); contar(0)}}>{stock?'Simular agotado':'Reponer dos unidades'}</button>
      <button onClick={()=>contar(0)}>Vaciar carrito</button>
    </nav>
    {propuesta && <div data-gira={claro?'dia':'noche'}><Producto variante={propuesta.variante} stock={stock} cantidad={cantidad} alAgregar={()=>contar(n=>agregar(n,stock))}/></div>}
    <p>Cambiar de tema o variante conserva la cantidad. Cambiar el escenario de stock reinicia esta simulación.</p>
  </main>;
}
