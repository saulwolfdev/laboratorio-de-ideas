type Registro = {
  nombre: string
  condicion: string
  fuente: string
  texto: string
  ruta: string
}
type Base = { id: string; nombre: string; condicion: string }
type Ficha = Base & (
  | { estado: "documentada"; detalle: string; ruta: string }
  | { estado: "pendiente"; motivo: string }
)
const catalogo = new Map<string, Registro>([
  ["aviso", {
    nombre: "Aviso persistente",
    condicion: "Permanece mientras el comercio siga cerrado",
    fuente: "guia-7",
    texto: "La pantalla debe mantener el aviso hasta resolver la causa.",
    ruta: "/guias/aviso"
  }],
  ["breve", {
    nombre: "Notificación breve",
    condicion: "Desaparece aunque el problema continúe",
    fuente: "guia-9",
    texto: "Usala para confirmar acciones que ya terminaron.",
    ruta: "/guias/breve"
  }]
])

function presentar(entrada: unknown): Ficha[] {
  if (!Array.isArray(entrada)) throw new Error("Respuesta inválida")
  const vistas = new Set<string>()
  const salida: Ficha[] = []
  for (const item of entrada) {
    if (!item || typeof item !== "object" || typeof item.id !== "string") continue
    const id = item.id
    const registro = catalogo.get(id)
    if (!registro || vistas.has(id)) continue
    vistas.add(id)
    const { nombre, condicion, texto, ruta, fuente } = registro
    const base = { id, nombre, condicion }
    if (item.fuente === fuente && texto.trim() && ruta.trim()) {
      salida.push({ ...base, estado: "documentada", detalle: texto, ruta })
    } else {
      salida.push({ ...base, estado: "pendiente", motivo: "Falta verificar la fuente" })
    }
  }
  return salida
}

const resultado = presentar([
  { id: "aviso", fuente: "guia-7", ruta: "/otra" },
  { id: "breve", fuente: "guia-7" },
  { id: "breve", fuente: "guia-9" },
  { id: "retirado", fuente: "guia-1" },
  null
])
if (resultado.length !== 2 ||
    resultado[0].estado !== "documentada" ||
    resultado[0].ruta !== "/guias/aviso" ||
    resultado[1].estado !== "pendiente") throw new Error("Falló la presentación")
if (presentar([]).length !== 0) throw new Error("Lista vacía")
let rechazo = false
try { presentar({}) } catch { rechazo = true }
if (!rechazo) throw new Error("Faltó rechazar el formato")
console.log("Tres pruebas pasaron")
