type Categoria = "recibos" | "historial"
type Ficha = {
  id: string; categoria: Categoria; revision: number; vigente: boolean
  movil: boolean; recuperable: boolean; nota: string
}
type Accion =
  | { accion: "buscar"; categoria: Categoria }
  | { accion: "abrir"; id: string }
  | { accion: "elegir"; id: string; revision: number }
  | { accion: "terminar"; causa: "sin_evidencia" }
type Observacion = {
  ids: string[]; abiertas: Ficha[]; lecturasRestantes: number
}
type Proponer = (o: Observacion) => Promise<unknown>

const catalogo: Ficha[] = [
  { id: "ReceiptPanel", categoria: "recibos", revision: 6, vigente: true,
    movil: false, recuperable: true, nota: "Para móvil, consultar historial" },
  { id: "ReceiptToast", categoria: "recibos", revision: 4, vigente: true,
    movil: true, recuperable: false, nota: "Aviso temporal" },
  { id: "ReceiptDetail", categoria: "historial", revision: 3, vigente: true,
    movil: true, recuperable: true, nota: "Reapertura desde historial" }
]

function interpretar(x: unknown): Accion | null {
  if (!x || typeof x !== "object" || Array.isArray(x)) return null
  const d = x as Record<string, unknown>
  const exacto = (...claves: string[]) =>
    claves.length === Object.keys(d).length && claves.every(k => Object.hasOwn(d, k))
  if (d.accion === "buscar" && exacto("accion", "categoria") &&
      (d.categoria === "recibos" || d.categoria === "historial")) {
    return { accion: "buscar", categoria: d.categoria }
  }
  if (d.accion === "terminar" && exacto("accion", "causa") &&
      d.causa === "sin_evidencia") return { accion: "terminar", causa: d.causa }
  if (typeof d.id !== "string" || !/^[A-Za-z]{1,48}$/.test(d.id)) return null
  if (d.accion === "abrir" && exacto("accion", "id")) {
    return { accion: "abrir", id: d.id }
  }
  if (d.accion === "elegir" && exacto("accion", "id", "revision") &&
      typeof d.revision === "number" && Number.isSafeInteger(d.revision)
      && d.revision > 0) {
    return { accion: "elegir", id: d.id, revision: d.revision }
  }
  return null
}

async function correr(proponer: Proponer, permiso: (id: string) => boolean,
                      maxLecturas = 4) {
  const ids = new Set<string>()
  const abiertas = new Map<string, Ficha>()
  const vistas = new Set<Categoria>()
  const historial: string[] = []
  let lecturas = 0
  const fin = (estado: string, ficha?: Ficha) =>
    ({ estado, lecturas, historial, ficha })
  for (let turno = 0; turno < 5; turno++) {
    const visibles = [...ids].filter(permiso)
    const o = { ids: visibles, lecturasRestantes: maxLecturas - lecturas,
      abiertas: [...abiertas.values()].filter(f => permiso(f.id)) }
    let salida: unknown
    try { salida = await proponer(structuredClone(o)) }
    catch { return fin("servicio") }
    const a = interpretar(salida)
    if (!a) return fin("formato")
    if (a.accion === "terminar") return fin("sin_evidencia")
    if (a.accion === "elegir") {
      if (!permiso(a.id)) return fin("acceso")
      const leida = abiertas.get(a.id)
      const actual = catalogo.find(f => f.id === a.id)
      if (!leida || leida.revision !== a.revision ||
          !actual || actual.revision !== a.revision ||
          !actual.vigente || !actual.movil || !actual.recuperable) {
        return fin("incompatible")
      }
      return fin("elegido", structuredClone(actual))
    }
    if (lecturas >= maxLecturas) return fin("limite")
    if (a.accion === "buscar") {
      if (vistas.has(a.categoria)) return fin("repeticion")
      vistas.add(a.categoria)
      lecturas++
      const resultados = catalogo.filter(f =>
        f.categoria === a.categoria && permiso(f.id))
      for (const f of resultados) ids.add(f.id)
      historial.push("buscar " + a.categoria + " / " + resultados.length)
    } else {
      if (!ids.has(a.id) || !permiso(a.id)) return fin("acceso")
      if (abiertas.has(a.id)) return fin("repeticion")
      lecturas++
      const f = catalogo.find(f => f.id === a.id)
      if (!f) return fin("cambio")
      abiertas.set(f.id, structuredClone(f))
      historial.push("abrir " + f.id + " / " + f.revision)
    }
  }
  return fin("limite")
}

const guion = (...pasos: unknown[]): Proponer => async () => pasos.shift()
const recibos = { accion: "buscar", categoria: "recibos" }
const historial = { accion: "buscar", categoria: "historial" }
const abrir = (id: string) => ({ accion: "abrir", id })
const detalle = abrir("ReceiptDetail")
const elegir = { accion: "elegir", id: detalle.id, revision: 3 }
const acceso = () => true
const normal = await correr(guion(recibos, abrir("ReceiptPanel"),
  historial, detalle, elegir), acceso)
if (normal.ficha?.id !== detalle.id || normal.lecturas !== 4) {
  throw new Error("recorrido principal")
}
const pruebas: [string, Proponer, (id: string) => boolean, number][] = [
  ["formato", guion({ ...recibos, admin: true }), acceso, 4],
  ["acceso", guion(detalle), acceso, 4],
  ["acceso", guion(historial, detalle), id => id !== detalle.id, 4],
  ["incompatible", guion(historial, elegir), acceso, 4],
  ["incompatible", guion(historial, detalle, { ...elegir, revision: 1 }), acceso, 4],
  ["repeticion", guion(recibos, recibos), acceso, 4],
  ["limite", guion(historial, detalle), acceso, 1],
  ["servicio", async () => { throw new Error("sin conexión") }, acceso, 4],
  ["sin_evidencia", guion({ accion: "terminar", causa: "sin_evidencia" }), acceso, 4]
]
for (const [esperado, proveedor, permitido, limite] of pruebas) {
  const resultado = await correr(proveedor, permitido, limite)
  if (resultado.estado !== esperado || resultado.ficha !== undefined) {
    throw new Error(esperado)
  }
}
console.log(normal.historial, pruebas.length + 1, "pruebas superadas")
