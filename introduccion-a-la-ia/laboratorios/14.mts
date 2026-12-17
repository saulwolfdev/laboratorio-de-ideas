type Candidata = {
  id: string
  biblioteca: string
  estado: string
  vector: number[]
}

function coseno(a: number[], b: number[]): number {
  if (!a.length || a.length !== b.length || ![...a, ...b].every(Number.isFinite)) {
    throw new Error("Coordenadas inválidas")
  }
  const na = Math.hypot(...a)
  const nb = Math.hypot(...b)
  if (!na || !nb || !Number.isFinite(na * nb) || na * nb === 0) {
    throw new Error("Norma inválida")
  }
  return a.reduce((suma, x, i) => suma + x * b[i], 0) / (na * nb)
}

function buscar(q: number[], fichas: Candidata[], biblioteca: string) {
  return fichas
    .filter(f => f.biblioteca === biblioteca && f.estado === "publicado")
    .map(f => ({ id: f.id, similitud: coseno(q, f.vector) }))
    .sort((a, b) => b.similitud - a.similitud || a.id.localeCompare(b.id))
}

function exigir(ok: boolean) {
  if (!ok) throw new Error("Falló una prueba de búsqueda")
}

const fichas: Candidata[] = [
  { id: "A", biblioteca: "gira", estado: "publicado", vector: [1, 0] },
  { id: "B", biblioteca: "gira", estado: "publicado", vector: [0, 1] },
  { id: "C", biblioteca: "gira", estado: "retirado", vector: [6, 8] },
  { id: "D", biblioteca: "otra", estado: "publicado", vector: [3, 4] }
]
const filas = buscar([3, 4], fichas, "gira")
exigir(filas.map(f => f.id).join(",") === "B,A")
exigir(Math.abs(filas[0].similitud - 0.8) < 1e-10)
exigir(buscar([3, 4], fichas, "vacia").length === 0)
for (const v of [[0, 0], [1], [NaN, 2]]) {
  let rechazo = false
  try { coseno([3, 4], v) } catch { rechazo = true }
  exigir(rechazo)
}
console.log("Pruebas correctas", filas)
