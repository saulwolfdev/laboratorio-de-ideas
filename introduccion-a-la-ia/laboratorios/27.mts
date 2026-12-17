type Uso = "filtrar" | "vincular"
type Pieza = {
  id: string
  equipo: string
  revision: string
  desde: number
  intencion: Uso | "apoyo"
  requiere: string[]
  condicion: string
  guia: string
}
type Contexto = { equipo: string; revision: string; edicion: number }
type Decision =
  | { tipo: "aclarar" }
  | { tipo: "sinOpcion" }
  | { tipo: "incompleta" }
  | { tipo: "lista"; principal: Pieza; apoyos: Pieza[] }

const contexto = { equipo: "gira", revision: "r7", edicion: 2 }
const base = { equipo: "gira", revision: "r7" }
const catalogo: Pieza[] = [
  { ...base, id: "SearchField", desde: 1, intencion: "filtrar",
    requiere: ["OrderList"], condicion: "Entrega el texto de búsqueda",
    guia: "/r7/search-field" },
  { ...base, id: "OrderList", desde: 2, intencion: "apoyo",
    requiere: [], condicion: "Muestra varias filas",
    guia: "/r7/order-list" },
  { ...base, id: "OrderPicker", desde: 3, intencion: "vincular",
    requiere: [], condicion: "Devuelve el identificador elegido",
    guia: "/r7/order-picker" }
]

function decidir(uso: unknown, ctx: Contexto, piezas: Pieza[]): Decision {
  if (uso !== "filtrar" && uso !== "vincular") return { tipo: "aclarar" }
  const disponibles = piezas.filter(p => p.equipo === ctx.equipo &&
    p.revision === ctx.revision && p.desde <= ctx.edicion)
  const opciones = disponibles.filter(p => p.intencion === uso)
  if (opciones.length === 0) return { tipo: "sinOpcion" }
  if (opciones.length > 1) return { tipo: "aclarar" }
  const principal = opciones[0]
  if (!principal.guia.trim() || !principal.condicion.trim())
    return { tipo: "incompleta" }
  const apoyos: Pieza[] = []
  for (const id of principal.requiere) {
    const apoyo = disponibles.find(p => p.id === id)
    if (!apoyo || apoyo.intencion !== "apoyo" || apoyo.requiere.length ||
        !apoyo.guia.trim() || !apoyo.condicion.trim())
      return { tipo: "incompleta" }
    apoyos.push(apoyo)
  }
  return { tipo: "lista", principal, apoyos }
}

function verificar(ok: boolean, caso: string) {
  if (!ok) throw new Error(caso)
}
const salida = decidir("filtrar", contexto, catalogo)
verificar(salida.tipo === "lista" && salida.principal.id === "SearchField" &&
  salida.apoyos[0]?.id === "OrderList", "composición")
verificar(decidir(null, contexto, catalogo).tipo === "aclarar", "duda")
verificar(decidir("vincular", contexto, catalogo).tipo === "sinOpcion", "edición")
const tercera = decidir("vincular", { ...contexto, edicion: 3 }, catalogo)
verificar(tercera.tipo === "lista" && tercera.principal.id === "OrderPicker", "selector")
const ajena = catalogo.map(p => p.id === "OrderList" ? { ...p, equipo: "otro" } : p)
verificar(decidir("filtrar", contexto, ajena).tipo === "incompleta", "equipo")
const anterior = catalogo.map(p => p.id === "OrderList" ? { ...p, revision: "r6" } : p)
verificar(decidir("filtrar", contexto, anterior).tipo === "incompleta", "revisión")
console.log("Seis casos correctos", salida)
