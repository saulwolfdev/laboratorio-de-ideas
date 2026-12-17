type Sesion = {
  persona: string
  org: string
  lee: boolean
  edita: boolean
}
type Coleccion = {
  id: string
  org: string
  audiencia: number
  fichas: Set<string>
}
type Revision = {
  id: string
  persona: string
  org: string
  destino: string
  audiencia: number
  clave: string
  vence: number
  recibo?: "agregada" | "existente"
}

function confirmar(s: Sesion, c: Coleccion, r: Revision, ahora: number) {
  if (!s.lee || s.persona !== r.persona || s.org !== r.org ||
      c.org !== r.org || c.id !== r.destino) return "sin_acceso"
  if (r.recibo) return r.recibo
  if (!s.edita) return "sin_acceso"
  if (ahora >= r.vence) return "vencida"
  if (r.audiencia !== c.audiencia) return "revisar"
  r.recibo = c.fichas.has(r.clave) ? "existente" : "agregada"
  c.fichas.add(r.clave)
  return r.recibo
}

const sol: Sesion = { persona: "sol", org: "gira", lee: true, edita: true }
const grupo: Coleccion = {
  id: "ops", org: "gira", audiencia: 4, fichas: new Set()
}
const preparar = (id: string): Revision => ({
  id, persona: sol.persona, org: sol.org, destino: grupo.id,
  audiencia: grupo.audiencia, clave: "demora-v2", vence: 100
})
function probar(actual: unknown, esperado: unknown) {
  if (actual !== esperado) throw new Error(String(actual) + " != " + esperado)
}
const primera = preparar("r1")
grupo.audiencia++
probar(confirmar(sol, grupo, primera, 70), "revisar")
const segunda = preparar("r2")
probar(confirmar(sol, grupo, segunda, 100), "vencida")
const tercera = preparar("r3")
probar(confirmar({ ...sol, edita: false }, grupo, tercera, 80), "sin_acceso")
probar(grupo.fichas.size, 0)
probar(confirmar(sol, grupo, tercera, 81), "agregada")
probar(confirmar({ ...sol, edita: false }, grupo, tercera, 110), "agregada")
probar(confirmar({ ...sol, org: "otra" }, grupo, tercera, 110), "sin_acceso")
probar(confirmar({ ...sol, lee: false }, grupo, tercera, 111), "sin_acceso")
probar(confirmar(sol, grupo, preparar("r4"), 90), "existente")
probar(grupo.fichas.size, 1)
console.log("Revisión comprobada")
