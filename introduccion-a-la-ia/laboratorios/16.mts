type Brief = {
  pago: "registrado" | "desconocido"
  local: "pendiente" | "aceptado" | "desconocido"
  detallePersistente: boolean
}
type Ficha = {
  id: string
  ref: string
  estado: "pendiente" | "aceptado"
  vigente: boolean
  retomable: boolean
}

function verificar(b: Brief, fichas: Ficha[], dato: unknown): boolean {
  if (typeof dato !== "object" || dato === null || Array.isArray(dato)) {
    return false
  }
  if (Object.keys(dato).sort().join("|") !== "id|motivo|ref|tipo"
      || Object.keys(dato).length !== 4) return false
  const { tipo, motivo, id, ref } = dato as Record<string, unknown>
  const sinEleccion = (t: string, m: string) =>
    tipo === t && motivo === m && id === null && ref === null

  if (b.pago !== "registrado") return sinEleccion("revisar", "alcance")
  if (b.local === "desconocido") return sinEleccion("preguntar", "local")
  const espera = b.local === "pendiente"
  if (espera && !b.detallePersistente) {
    return sinEleccion("revisar", "alcance")
  }
  const aptas = fichas.filter(f =>
    f.vigente && f.estado === b.local && (!espera || f.retomable))
  if (!aptas.length) return sinEleccion("sin_candidato", "catalogo")
  return tipo === "elegir" && motivo === (espera ? "retomar" : "final")
    && aptas.some(f => f.id === id && f.ref === ref)
}

const b: Brief = {
  pago: "registrado", local: "pendiente", detallePersistente: true
}
const fichas: Ficha[] = [
  { id: "OrderStatus", ref: "catalogo-8#order-status",
    vigente: true, estado: "pendiente", retomable: true },
  { id: "BlockingProgress", ref: "catalogo-8#blocking-progress",
    vigente: true, estado: "pendiente", retomable: false },
  { id: "SuccessPage", ref: "catalogo-8#success",
    vigente: true, estado: "aceptado", retomable: false }
]
const si = { tipo: "elegir", motivo: "retomar",
  id: fichas[0].id, ref: fichas[0].ref }
const vacio = { id: null, ref: null }
const pregunta = { ...vacio, tipo: "preguntar", motivo: "local" }
const falta = { ...vacio, tipo: "sin_candidato", motivo: "catalogo" }
const revision = { ...vacio, tipo: "revisar", motivo: "alcance" }
const pruebas: [string, boolean][] = [
  ["válida", verificar(b, fichas, si)],
  ["cruzada", !verificar(b, fichas, { ...si, ref: fichas[1].ref })],
  ["extra", !verificar(b, fichas, { ...si, url: "otra" })],
  ["sin dato", verificar({ ...b, local: "desconocido" }, fichas, pregunta)],
  ["sin ficha", verificar(b, fichas.slice(1), falta)],
  ["sin detalle", verificar({ ...b, detallePersistente: false }, [], revision)],
  ["precedencia", verificar({ ...b, local: "desconocido",
    pago: "desconocido" }, [], revision)],
  ["aceptado", verificar({ ...b, local: "aceptado" }, fichas,
    { ...si, motivo: "final", id: fichas[2].id, ref: fichas[2].ref })],
  ["incompleta", !verificar(b, fichas, null)]
]
for (const [caso, pasa] of pruebas) {
  if (!pasa) throw new Error(caso)
}
console.log(pruebas.length, "pruebas superadas")
