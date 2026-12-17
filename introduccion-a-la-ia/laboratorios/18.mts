export const version = "2025-06-18"
export const buscar = "buscar_componentes_v1"
export const abrir = "abrir_componente_v1"
export const patron = "^[A-Za-z]{1,48}$"
export type Objeto = Record<string, unknown>
export type Categoria = "recibos" | "historial"
export type Ficha = {
  id: string; revision: number; vigente: boolean
  movil: boolean; recuperable: boolean; nota: string
}
export function objeto(x: unknown): x is Objeto {
  return typeof x === "object" && x !== null && !Array.isArray(x)
}
export function exacto(x: Objeto, ...claves: string[]) {
  return Object.keys(x).length === claves.length &&
    claves.every(k => Object.hasOwn(x, k))
}
export function nombre(x: unknown): x is string {
  return typeof x === "string" && new RegExp(patron).test(x)
}
export function categoria(x: unknown): x is Categoria {
  return x === "recibos" || x === "historial"
}
export const herramientas = [
  {
    name: buscar, description: "Lista identificadores visibles por categoría.",
    inputSchema: { type: "object", required: ["categoria"],
      properties: { categoria: { type: "string", enum: ["recibos", "historial"] } },
      additionalProperties: false }
  },
  {
    name: abrir, description: "Lee una ficha visible encontrada en esta sesión.",
    inputSchema: { type: "object", required: ["id"],
      properties: { id: { type: "string", pattern: patron } },
      additionalProperties: false }
  }
]
export function ids(x: unknown): string[] {
  if (!objeto(x) || !exacto(x, "ids") || !Array.isArray(x.ids)
      || x.ids.length > 50 || !x.ids.every(nombre) ||
      new Set(x.ids).size !== x.ids.length) throw new Error("lista_invalida")
  return x.ids
}
export function leer(x: unknown, pedido: string): Ficha {
  if (!objeto(x) || !exacto(x, "id", "revision", "vigente",
      "movil", "recuperable", "nota") ||
      !nombre(x.id) || x.id !== pedido || typeof x.revision !== "number" ||
      !Number.isSafeInteger(x.revision) || x.revision < 1 ||
      typeof x.vigente !== "boolean" || typeof x.movil !== "boolean" ||
      typeof x.recuperable !== "boolean" || typeof x.nota !== "string" ||
      x.nota.length > 500) throw new Error("ficha_invalida")
  return { id: x.id, revision: x.revision, vigente: x.vigente,
    movil: x.movil, recuperable: x.recuperable, nota: x.nota }
}
export function apta(f: Ficha) {
  return f.vigente && f.movil && f.recuperable
}

const muestra = { id: "Detalle", revision: 3, vigente: true,
  movil: true, recuperable: true, nota: "Desde historial" }
if (!apta(leer(muestra, "Detalle")) || apta({ ...muestra, vigente: false })) {
  throw new Error("vigencia")
}
for (const prueba of [
  () => leer({ ...muestra, movil: "false" }, "Detalle"),
  () => leer(muestra, "OtraFicha"),
  () => ids({ ids: ["Duplicada", "Duplicada"] })
]) {
  let rechazada = false
  try { prueba() } catch { rechazada = true }
  if (!rechazada) throw new Error("entrada aceptada por error")
}
