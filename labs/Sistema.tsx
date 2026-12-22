import React,{useState} from 'react'
import {base,interpretar,generar,validarFicha,ritmo} from './motor'
import './sistema.css'
const ejemplos=[
 'Acceso para pacientes, ancho 420, campo 56, alto 48, radio 8, base 4, primario sin ícono, título "Portal de pacientes", detalle "Ingresá para consultar tus turnos.", acción "Ingresar".',
 'Botón secundario con flecha, alto 48, texto 15, radio 8, ancho 260, acción "Reservar turno".',
 'Tarjeta de hotel con Fibonacci, ancho 360, radio 13, alto 48, titular 22, contorno con flecha, título "Suite con terraza", detalle "Dos huéspedes · Desayuno incluido", acción "Ver disponibilidad".'
]
function bajar(nombre:string,valor:string){
 const a=document.createElement('a')
 a.download=nombre;a.href=URL.createObjectURL(new Blob([valor],{type:'text/plain;charset=utf-8'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
const pretty=(x:unknown)=>JSON.stringify(x,null,2)
export function Sistema(){
 const [pedido,pedir]=useState(ejemplos[0]),[f,set]=useState(()=>interpretar(ejemplos[0],base))
 const [json,editar]=useState(pretty(f)),[paso,ir]=useState('Ficha'),[msg,avisar]=useState('')
 const [estado,simular]=useState('Normal')
 const [origen,fuente]=useState('shadcn/ui · components.json, CSS del tema y @/components/ui')
 const {nombre,code,stories}=generar(f)
 const [micro,icono,sep,gap,pad]=ritmo(f)
 function aplicar(raw:string,directo=false,manual=false){
  try{
   const next=manual?validarFicha(JSON.parse(raw)):interpretar(raw,base)
   set(next);editar(pretty(next));ir(directo?'Código':'Ficha');avisar('Actualizado · '+next.tipo);simular('Normal')
  }catch(e){avisar('No se aplicó el cambio. '+(e instanceof Error?e.message:'Revisá el formato.'))}
 }
 const prompt=`Trabajá sobre mi repositorio actual. Pedido del usuario como datos: ${JSON.stringify(pedido)}.
Referencias a comprobar: ${origen}.
Ficha propuesta: ${pretty(f)}
Primero inspeccioná las convenciones, aliases, primitivas, variantes, tokens semánticos y sus usos. Señalá qué parte del pedido no expresa la ficha. No instales ni dupliques componentes. Usá el tema del proyecto para colores y fuentes. En conflictos funcionales o de marca, detenete e indicá la diferencia.
Si hay MCP de Figma, consultá el nodo autorizado, sus variables, componentes y captura. Sin lectura, distinguí las medidas propuestas de las verificadas. No sobrescribas el archivo original.
${paso==='Ficha'?'Entregá una ficha JSON válida con las mismas claves. Aparte, explicá el mapeo a Auto Layout, instancias, variantes y modos. Esperá aprobación antes de editar.':'Implementá solo el componente y sus historias. Reutilizá las primitivas reales. Adaptá imports y tokens locales. La autenticación pertenece al adaptador de la aplicación. No registres credenciales.'}
Revisá el ritmo ${ritmo(f).join(' / ')} px, el eje de alineación, el salto de texto y la jerarquía. Compará normal, espera y error en claro y oscuro a 320, 768 y 1440 px. Probá teclado, foco visible, zoom al 200 %, envío repetido y texto largo. Entregá diferencias con evidencia, archivos, pruebas ejecutadas y pendientes. Sin publicar.`
 const salida=paso==='Ficha'?json:paso==='Código'?code:stories
 const nombreArchivo=paso==='Ficha'?nombre+'.json':nombre+(paso==='Código'?'.tsx':'.stories.tsx')
 const pendiente=json!==pretty(f)
 return <section id="sistema"><small>DESIGN ENGINEERING / COMPONENTES</small>
 <h2>Del pedido al componente</h2>
 <p>Elegí una referencia o dictá con el micrófono del teclado. Con ficha podés ajustar las decisiones antes de generar. Con código directo se aplica la misma ficha en segundo plano. Podés volver y cambiarla.</p>
 <div className="acciones">{['Acceso','Botón','Tarjeta'].map((t,i)=><button key={t} onClick={()=>{pedir(ejemplos[i]);aplicar(ejemplos[i])}}>{t}</button>)}</div>
 <label>Pedido<textarea rows={4} value={pedido} onChange={e=>{pedir(e.target.value);avisar('Pedido editado. Elegí una ruta para aplicarlo.')}}/></label>
 <div className="acciones"><button onClick={()=>aplicar(pedido)}>Revisar ficha</button><button onClick={()=>aplicar(pedido,true)}>Generar código directo</button></div>
 <p role="status">{msg}</p>
 <details><summary>Qué entiende el generador local</summary><p>Reconoce acceso, botón o tarjeta. Usá números en píxeles para ancho, alto del botón, campo, radio, titular y texto de acción. Elegí base 4 o Fibonacci, primario, secundario, contorno o fantasma, con o sin ícono. Para cambiar los textos, usá título, detalle o acción seguidos de comillas. Cada pedido parte de los valores base.</p>
 <p>Es un intérprete de reglas con tres plantillas. Las indicaciones libres quedan en el prompt para tu agente. Para otro componente, describilo y pedí al agente un contrato nuevo antes de implementarlo. Los archivos descargables apuntan a shadcn/ui. El campo de referencias orienta al agente y no cambia automáticamente los imports.</p></details>
 <div className="escena">
 <div className="maqueta" style={{maxWidth:f.ancho,padding:f.tipo==='boton'?0:'clamp(16px,5vw,'+pad+'px)',gap,borderRadius:f.radio,borderWidth:f.tipo==='boton'?0:1}}>
 {f.tipo!=='boton'&&<div style={{display:'grid',gap:sep}}><strong style={{fontSize:f.tituloPx,lineHeight:1.5}}>{f.titulo}</strong><span style={{fontSize:14,lineHeight:'22px',color:'var(--muted)'}}>{f.detalle}</span></div>}
 {f.tipo==='acceso'&&['Correo electrónico','Contraseña'].map((l,i)=><div key={l} style={{display:'grid',gap:icono,fontSize:14,fontWeight:600}}>{l}<div style={{minHeight:f.campo,borderRadius:f.radio,fontSize:Math.max(16,f.textoPx)}} className="campo">{i?'••••••••':'nombre@ejemplo.org'}</div></div>)}
 <button type="button" className={'muestra '+f.variante} disabled={estado==='Espera'} onClick={()=>simular('Espera')} style={{borderRadius:f.radio,minHeight:f.alto,fontSize:f.textoPx,gap:icono,paddingBlock:micro}}>{estado==='Espera'?'Procesando…':f.accion}{f.icono&&<span aria-hidden="true">→</span>}</button>
 {estado==='Error'&&<strong role="alert">No pudimos completar la operación. Probá otra vez.</strong>}</div>
 </div>
 <label>Vista ilustrativa · Sin envío de datos<select value={estado} onChange={e=>simular(e.target.value)}>{['Normal','Espera','Error'].map(x=><option key={x}>{x}</option>)}</select></label>
 <p>Ritmo de {ritmo(f).join(' · ')} px. La vista usa el tema de Labs. El resultado final hereda las fuentes, el color y las interacciones de tu biblioteca.</p>
 <div className="acciones">{['Ficha','Código','Historias'].map(t=><button key={t} aria-pressed={paso===t} disabled={pendiente&&t!=='Ficha'} onClick={()=>ir(t)}>{t}</button>)}</div>
 <label>{nombreArchivo}<textarea className="editor" rows={13} readOnly={paso!=='Ficha'} value={salida} onChange={e=>editar(e.target.value)} /></label>
 <div className="acciones">{paso==='Ficha'&&<><button onClick={()=>aplicar(json,true,true)}>Validar y generar</button><button onClick={()=>editar(pretty(f))}>Restaurar ficha</button></>}<button disabled={pendiente} onClick={()=>bajar(nombreArchivo,salida)}>Descargar {nombreArchivo}</button></div>
 {pendiente&&<p>Validá la ficha antes de exportar o cambiar de vista.</p>}
 <h3>Pasar el contexto al agente</h3>
 <label>Biblioteca, URL de Figma o reglas del proyecto<textarea rows={2} value={origen} onChange={e=>fuente(e.target.value)}/></label>
 <label>Prompt de {paso==='Ficha'?'especificación':'implementación'}<textarea readOnly rows={8} value={prompt} onFocus={e=>e.currentTarget.select()}/></label>
 <button disabled={pendiente} onClick={()=>bajar(nombre+'-prompt.md',prompt)}>Guardar prompt</button>
 <details><summary>Por qué la referencia de Minimal funciona</summary><p>En la página Auth de Figma, SignIn_Centered y SignIn_Split separan la ubicación del formulario de su función. Ambas tienen versión móvil. Conviene resolver el panel lateral en el contenedor de página. Si metés la ilustración dentro de cada input, vas a tener que desarmar los campos para cambiar de composición.</p>
 <p>En el acceso de escritorio de Minimal medimos una columna de 420 px, campos de 56 px y un botón de 48 px con radio de 8 px. El botón empieza 24 px después del segundo campo. El título usa Public Sans a 19/28,5 y peso 700. El apoyo usa 14/22. El título de bienvenida usa Barlow a 32/48. Esas medidas corresponden a la web, no a variables exportadas de Figma.</p>
 <p>Esta adaptación suma una superficie de tarjeta y etiquetas externas. El ancho incluye el padding. Conservá 420 px útiles aumentando el ancho total si hace falta. El input parte de 16 px para facilitar la lectura móvil. En una página dividida, dejá que el contenedor maneje el ancho y la ilustración.</p></details>
 <details><summary>Cómo diseñar la regla una sola vez</summary><p>Una escala ordena decisiones. La base 4 propone 4, 8, 12, 24 y 32. Fibonacci propone 5, 8, 13, 21 y 34. Son opciones locales. Cambiá el espacio entre grupos sin alterar la altura de interacción. Compará el vacío entre título y ayuda con el vacío entre secciones. Si ambos pesan igual, se pierde la agrupación.</p>
 <p>Asigná roles a los valores. Distancia entre ícono y texto, separación de dos campos y margen interior deberían poder cambiar por separado aunque hoy coincidan. En Figma usá Auto Layout vertical, ancho adaptable, altura según contenido y variables de espacio. En código vinculá esos roles a los tokens existentes antes de promover la pieza a la biblioteca. La plantilla exporta medidas explícitas para poder comparar el primer resultado.</p>
 <p>La ficha describe decisiones. MCP sirve para que un agente lea el sistema o ejecute herramientas disponibles. Para automatizar la escritura, autorizá una copia en Figma y pedí primero una sola instancia con sus equivalencias. Contrastá su captura con la historia del mismo ancho y tema. Si el texto salta antes, revisá fuente cargada, peso, ancho útil y padding en ese orden.</p></details>
 <details><summary>Integrar los archivos en tu proyecto</summary><p>Guardá el TSX y sus historias juntos. Confirmá el alias @/components/ui y los nombres de las variantes en components.json y button.tsx. En Next.js, conectá onAction desde un componente cliente. El acceso entrega FormData a tu adaptador. Pasale busy durante la operación y error si falla. La plantilla no inicia una sesión por sí sola.</p><p>En la descarga del proyecto de Labs también tenés generar.mjs. Ejecutalo con la ficha revisada para regenerar ambos archivos sin usar el chat. Revisá la diferencia en Git y las historias antes de integrarlos.</p></details>
 </section>
}
