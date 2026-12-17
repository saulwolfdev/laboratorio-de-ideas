// La misma fuente alimenta el ejercicio, la consigna y la validación.
export const reglas = {
  version: "pedidos-1.0",
  objetivo: "Localizar un pedido por apellido y ver su estado sin salir de la conversación.",
  componentes: [
    {id:"SearchField", variante:"inline", rol:"Consultar por apellido con etiqueta visible"},
    {id:"Button", variante:"primary", rol:"Iniciar la búsqueda al enviar el formulario"},
    {id:"StatusNote", variante:"polite", rol:"Anunciar carga, vacío, resultado y error"},
    {id:"OrderList", variante:"compact", rol:"Distinguir pedidos por número y estado"}
  ],
  tokens: {accion:"action.primary", espacio:"space.3"},
  estados: ["inicial","cargando","vacio","error","listo"],
  limites: [
    "Usá únicamente las cuatro piezas del catálogo, una vez cada una y en el orden dado.",
    "El panel conserva el texto al fallar. Al editar se descarta el resultado anterior.",
    "Los datos de prueba son ficticios. No envíes datos a servicios externos.",
    "Si falta el catálogo, pedilo. No inventes piezas, no escribas código ni ejecutes herramientas."
  ]
}
export const referencia = {
  version: reglas.version,
  piezas: reglas.componentes.map(c=>c.id+"."+c.variante),
  tokens: reglas.tokens,
  estados: reglas.estados,
  etiqueta: "Apellido del cliente",
  accion: "Buscar pedidos"
}
export const contexto = [
  "Actuá como parte del equipo de UX, producto y frontend. Devolvé únicamente un objeto JSON válido sin Markdown.",
  JSON.stringify(reglas,null,2),
  'Usá las claves version, piezas, tokens, estados, etiqueta y accion. En piezas escribí cada id y variante separados por punto. En tokens y estados copiá los valores exactos del contrato.',
  'Proponé una etiqueta visible en castellano que incluya la palabra apellido y un texto de acción que empiece con Buscar. Máximo 44 caracteres por texto. Escribí en texto plano.'
].join("\n\n")

export function validar(texto:string): {errores:string[], propuesta?:typeof referencia} {
  let p:unknown
  try {p=JSON.parse(texto)} catch {return {errores:["El texto debe ser JSON sin bloques de código."]}}
  if(!p || typeof p!=="object" || Array.isArray(p)) return {errores:["Esperamos un objeto."]}
  const obj=p as Record<string,unknown>
  const errores:string[]=[]
  const igual=(a:unknown,b:string[])=>Array.isArray(a)&&a.length===b.length&&b.every((x,i)=>a[i]===x)
  if(Object.keys(obj).some(k=>!Object.hasOwn(referencia,k)))errores.push("Hay propiedades fuera del contrato.")
  if(obj.version!==reglas.version) errores.push("Revisá la versión del catálogo.")
  if(!igual(obj.piezas,referencia.piezas))errores.push("Compará nombres, variantes y orden con el catálogo.")
  if(!igual(obj.estados,referencia.estados))errores.push("Comprobá los cinco estados, incluido el error.")
  const t=obj.tokens as Record<string,unknown>|undefined
  if(!t||typeof t!=="object"||Object.keys(t).length!==2||t.accion!==reglas.tokens.accion||t.espacio!==reglas.tokens.espacio)
    errores.push("Usá los dos tokens semánticos del contrato.")
  const corto=(s:unknown,r:RegExp)=>typeof s==="string" && s.length<=44 && !/[<>\n\r]/.test(s) && r.test(s)
  if(!corto(obj.etiqueta,/\bapellido\b/i))errores.push("La etiqueta debe mencionar apellido y ocupar hasta 44 caracteres.")
  if(!corto(obj.accion,/^buscar\b/i))errores.push("El texto del botón debe empezar con Buscar y ocupar hasta 44 caracteres.")
  return errores.length?{errores}:{errores,propuesta:p as typeof referencia}
}
