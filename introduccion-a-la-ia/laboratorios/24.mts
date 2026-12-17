import assert from "node:assert/strict"

type Estado = "trabajo" | "pregunta" | "lista" | "cancelada"
type Vista = Readonly<{
  id: string
  version: number
  estado: Estado
  detalle: string
}>
type Motivo = "aceptada" | "ajena" | "vieja" | "repetida" | "cerrada"
type Cambio = { vista: Vista | null, motivo: Motivo }

function integrar(id: string, previa: Vista | null, nueva: Vista): Cambio {
  if (previa && previa.id !== id) throw Error("vista inicial incorrecta")
  if (nueva.id !== id) return { vista: previa, motivo: "ajena" }
  if (!Number.isSafeInteger(nueva.version) || nueva.version < 1)
    throw Error("versión inválida")
  if (previa) {
    if (nueva.version < previa.version)
      return { vista: previa, motivo: "vieja" }
    if (nueva.version === previa.version) {
      if (nueva.estado !== previa.estado || nueva.detalle !== previa.detalle)
        throw Error("conflicto de versión")
      return { vista: previa, motivo: "repetida" }
    }
    if (previa.estado === "lista" || previa.estado === "cancelada")
      return { vista: previa, motivo: "cerrada" }
  }
  return { vista: nueva, motivo: "aceptada" }
}

function cumplimiento(muestra: (number | null)[], limite = 5000) {
  if (!Number.isFinite(limite) || limite < 0) throw Error("límite inválido")
  let buenas = 0
  let ausentes = 0
  for (const ms of muestra) {
    if (ms === null) ausentes++
    else if (!Number.isFinite(ms) || ms < 0) throw Error("duración inválida")
    else if (ms <= limite) buenas++
  }
  const total = muestra.length
  return { total, buenas, ausentes, fraccion: total ? buenas / total : null }
}

const inicio: Vista = {
  id: "R41", version: 1, estado: "trabajo", detalle: "Buscando pares"
}
const duda: Vista = {
  ...inicio, version: 2, estado: "pregunta", detalle: "Elegí el tema"
}
const fin: Vista = {
  ...inicio, version: 4, estado: "lista", detalle: "Un texto pendiente"
}
const entregas = [inicio, duda, inicio, { ...fin, id: "R42" }, duda, fin]
let actual: Vista | null = null
const motivos: Motivo[] = []
const versiones: number[] = []
for (const aviso of entregas) {
  const cambio: Cambio = integrar("R41", actual, aviso)
  actual = cambio.vista
  motivos.push(cambio.motivo)
  versiones.push(actual?.version ?? 0)
}

assert.deepEqual(versiones, [1, 2, 2, 2, 2, 4])
assert.deepEqual(motivos, [
  "aceptada", "aceptada", "vieja", "ajena", "repetida", "aceptada"
])
assert.throws(() => integrar("R41", duda, { ...duda, detalle: "Otro" }),
  /conflicto/)
assert.equal(integrar("R41", fin, { ...inicio, version: 5 }).motivo, "cerrada")
const balance = cumplimiento([0, 5000, 5001, null])
assert.deepEqual(balance, { total: 4, buenas: 2, ausentes: 1, fraccion: 0.5 })
assert.equal(cumplimiento([]).fraccion, null)
assert.throws(() => cumplimiento([-3]), /duración/)
console.log(versiones, motivos, balance)
