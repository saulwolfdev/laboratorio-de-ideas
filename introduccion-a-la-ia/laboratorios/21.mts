type Medida = { izquierda: number, derecha: number }
type Entrada = {
  proyecto: string
  archivo: string
  base: string
  candidata: string
  mapa: string
  antes: Medida | null
  despues: Medida | null
  casos: string[]
}

function preparar(e: Entrada) {
  const clave = JSON.stringify([
    e.proyecto, "figma", e.archivo, e.base, e.candidata,
    e.mapa, "promo-banco", "espacio-horizontal-v1"
  ])
  if (!e.antes || !e.despues) {
    return { clave, estado: "referencia-pendiente", casos: [] }
  }
  const izq = e.despues.izquierda - e.antes.izquierda
  const der = e.despues.derecha - e.antes.derecha
  if (izq === 0 && der === 0) {
    return { clave, estado: "mismo-espacio-horizontal", casos: [] }
  }
  const casos = [...new Set(e.casos)].sort()
  return {
    clave,
    estado: casos.length ? "probar" : "faltan-ejemplos",
    casos,
    delta: izq + der
  }
}

const ejemplo: Entrada = {
  proyecto: "gira", archivo: "demo", base: "71", candidata: "72",
  mapa: "4", antes: { izquierda: 8, derecha: 8 },
  despues: { izquierda: 12, derecha: 12 },
  casos: ["favoritos", "detalle", "favoritos"]
}
function exigir(condicion: boolean) {
  if (!condicion) throw Error("Falló una prueba del plan")
}
const plan = preparar(ejemplo)
exigir(plan.estado === "probar" && plan.delta === 8)
exigir(plan.casos.join(",") === "detalle,favoritos")
exigir(preparar({ ...ejemplo, despues: null }).estado === "referencia-pendiente")
exigir(preparar({ ...ejemplo, casos: [] }).estado === "faltan-ejemplos")
exigir(preparar({ ...ejemplo, despues: ejemplo.antes }).estado
  === "mismo-espacio-horizontal")
const asimetria = preparar({
  ...ejemplo, despues: { izquierda: 10, derecha: 6 }
})
exigir(asimetria.estado === "probar" && asimetria.delta === 0)
const cola = new Map<string, ReturnType<typeof preparar>>()
for (const entrada of [ejemplo, ejemplo, { ...ejemplo, mapa: "5" }]) {
  const p = preparar(entrada)
  if (!cola.has(p.clave)) cola.set(p.clave, p)
}
exigir(cola.size === 2)
console.log(plan, cola.size)
