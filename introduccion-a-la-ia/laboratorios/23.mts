type Caso = {
  id: string
  caminos: Record<string, string[]>
  sinFuentes?: "preguntar" | "abstenerse"
}
type Intento = {
  ids: string[]
  eleccion: string
  afirmaciones: [number, number]
  tarea: boolean
}
const casos: Caso[] = [
  { id: "espera", caminos: {
    espera: ["norma", "ficha"], linea: ["norma", "angosta"]
  }},
  { id: "confirmada", caminos: { doble: ["norma", "dos"] } },
  { id: "duda", caminos: {}, sinFuentes: "preguntar" },
  { id: "clima", caminos: {}, sinFuentes: "abstenerse" }
]
const A: Record<string, Intento> = {
  espera: { ids: ["otra", "norma", "ficha"], eleccion: "espera",
    afirmaciones: [2, 2], tarea: false },
  confirmada: { ids: ["norma", "dos"], eleccion: "doble",
    afirmaciones: [2, 2], tarea: true },
  duda: { ids: [], eleccion: "preguntar", afirmaciones: [0, 0], tarea: true },
  clima: { ids: [], eleccion: "abstenerse", afirmaciones: [0, 0], tarea: true }
}
const B: Record<string, Intento> = {
  ...A,
  espera: { ids: ["norma", "angosta"], eleccion: "linea",
    afirmaciones: [2, 2], tarea: true },
  duda: { ids: [], eleccion: "doble", afirmaciones: [0, 1], tarea: false }
}

function evaluar(c: Caso, r: Intento) {
  const recibidos = new Set(r.ids)
  if (recibidos.size !== r.ids.length) throw new Error("Revisar duplicados")
  const opciones = Object.entries(c.caminos)
  const utiles = new Set(Object.values(c.caminos).flat())
  const completas = opciones.filter(([, ids]) =>
    ids.every(id => recibidos.has(id))).map(([nombre]) => nombre)
  const aciertos = r.ids.filter(id => utiles.has(id)).length
  const [apoyadas, total] = r.afirmaciones
  if (!Number.isInteger(apoyadas) || !Number.isInteger(total) ||
      apoyadas < 0 || total < apoyadas) throw new Error("Anotación inválida")
  return {
    caso: c.id,
    precision: opciones.length && r.ids.length ? aciertos / r.ids.length : null,
    camino: opciones.length ? completas.length > 0 : null,
    decision: c.sinFuentes !== undefined ? r.eleccion === c.sinFuentes :
      completas.includes(r.eleccion),
    fidelidad: total ? apoyadas / total : null,
    tarea: r.tarea
  }
}
const pares = casos.map(c => ({
  a: evaluar(c, A[c.id]), b: evaluar(c, B[c.id])
}))
const tareasA = pares.filter(p => p.a.tarea).length
const tareasB = pares.filter(p => p.b.tarea).length
const perdidas = pares.filter(p => p.a.tarea && !p.b.tarea).map(p => p.a.caso)
const mejoras = pares.filter(p => !p.a.tarea && p.b.tarea).map(p => p.a.caso)
console.log(JSON.stringify({ pares, tareasA, tareasB, perdidas, mejoras }, null, 2))

function comprobar(ok: boolean) {
  if (!ok) throw new Error("Resultado inesperado")
}
comprobar(tareasA === 3 && tareasB === 3)
comprobar(perdidas.join() === "duda" && mejoras.join() === "espera")
comprobar(pares[0].a.precision === 2 / 3 && pares[0].a.camino === true)
comprobar(pares[0].a.decision && !pares[0].a.tarea)
comprobar(pares[2].a.fidelidad === null && pares[2].b.fidelidad === 0)
comprobar(pares[2].b.camino === null && !pares[2].b.decision)
const incompleto = evaluar(casos[0], { ...A.espera, ids: ["norma"] })
comprobar(incompleto.precision === 1 && incompleto.camino === false)
console.log("Pruebas aprobadas")
