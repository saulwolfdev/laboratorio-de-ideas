import assert from "node:assert/strict"

type Pieza = { id: string, ruta: string }
type Propuesta = { id: unknown, razon: unknown }
type Adaptador = (dato: unknown) => Propuesta
type Vista =
  | { modo: "manual", causa: "invalida" }
  | { modo: "asistido", id: string, razon: string, ruta: string }

function objeto(dato: unknown): Record<string, unknown> {
  return dato !== null && typeof dato === "object" && !Array.isArray(dato)
    ? dato as Record<string, unknown>
    : {}
}

const alfa: Adaptador = dato => {
  const r = objeto(dato)
  return { id: r.eleccion, razon: r.motivo }
}
const beta: Adaptador = dato => {
  const r = objeto(objeto(dato).resultado)
  return { id: r.codigo, razon: r.texto }
}

function evaluar(p: Propuesta, fichas: readonly Pieza[]): Vista {
  const pieza = fichas.find(f => f.id === p.id)
  const razon = typeof p.razon === "string" ? p.razon.trim() : ""
  if (!pieza || !razon || razon.length > 240)
    return { modo: "manual", causa: "invalida" }
  return { modo: "asistido", id: pieza.id, razon, ruta: pieza.ruta }
}

const piezas = [
  { id: "estado", ruta: "/catalogo/estado" },
  { id: "alerta", ruta: "/catalogo/alerta" }
]
const razon = "Identifica la cuota sin interrumpir la lectura."
const esperada: Vista = {
  modo: "asistido", id: "estado", razon, ruta: "/catalogo/estado"
}

const motores: [Adaptador, (id: unknown, texto: unknown) => unknown][] = [
  [alfa, (id, texto) => ({ eleccion: id, motivo: texto, ruta: "/otra" })],
  [beta, (id, texto) => ({
    resultado: { codigo: id, texto, enlace: "/otra" }
  })]
]

for (const [adaptar, respuesta] of motores) {
  const valida = adaptar(respuesta("estado", razon))
  assert.deepEqual(evaluar(valida, piezas), esperada)
  assert.equal(evaluar(valida, []).modo, "manual")
  for (const dato of [
    null, [], {}, respuesta("privada", razon), respuesta("estado", "  "),
    respuesta(42, razon), respuesta("estado", "x".repeat(241))
  ]) {
    assert.deepEqual(evaluar(adaptar(dato), piezas),
      { modo: "manual", causa: "invalida" })
  }
}

function balance(entrada: number, salida: number, otrosMicros: number,
  decisiones: number) {
  for (const n of [entrada, salida, otrosMicros, decisiones]) {
    if (!Number.isSafeInteger(n) || n < 0) throw Error("cantidad inválida")
  }
  const micros = entrada * 2 + salida * 8 + otrosMicros
  if (!Number.isSafeInteger(micros)) throw Error("importe fuera de rango")
  return {
    micros,
    unitario: decisiones ? micros / decisiones / 1_000_000 : null
  }
}

const taller = balance(90 * 1500, 90 * 250, 3_150_000, 72)
assert.deepEqual(taller, { micros: 3_600_000, unitario: 0.05 })
assert.equal(balance(0, 0, 100, 0).unitario, null)
assert.throws(() => balance(-1, 0, 0, 1), /cantidad/)
console.log("Dos adaptadores verificados", taller)
