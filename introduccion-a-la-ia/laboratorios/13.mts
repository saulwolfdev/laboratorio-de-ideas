import assert from "node:assert/strict"

function percentil(ms: number[], p: number) {
  if (!ms.length || !(p > 0 && p <= 1) ||
      ms.some(t => !Number.isFinite(t) || t < 0)) {
    throw new RangeError("Muestra o proporción inválida")
  }
  const ordenados = [...ms].sort((a, b) => a - b)
  return ordenados[Math.ceil(ms.length * p) - 1]
}

const tiempos = [500, 2500, 500, 500, 500]
assert.equal(percentil(tiempos, 0.5), 500)
assert.equal(percentil(tiempos, 0.95), 2500)
assert.equal(tiempos[1], 2500)
assert.throws(() => percentil([], 0.5))
assert.throws(() => percentil([NaN], 0.5))
console.log("La mediana es 500 ms y el p95 de la muestra es 2500 ms")
