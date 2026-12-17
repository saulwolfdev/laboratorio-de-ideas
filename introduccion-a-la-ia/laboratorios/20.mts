type Orden = "esfuerzo" | "exploracion"
type Recuerdo = {
  persona: string
  proyecto: string
  finalidad: "comparar" | "exportar"
  orden: Orden
  desde: number
  hasta: number
  activo: boolean
}
type Consulta = Pick<Recuerdo, "persona" | "proyecto" | "finalidad"> & {
  ahora: number
  habilitada: boolean
}

function recuperar(
  registros: readonly Recuerdo[], q: Consulta
): Orden | "ninguno" | "conflicto" {
  if (!q.habilitada || !Number.isFinite(q.ahora)) return "ninguno"
  const aplicables = registros.filter(r =>
    r.activo &&
    r.persona === q.persona &&
    r.proyecto === q.proyecto &&
    r.finalidad === q.finalidad &&
    Number.isFinite(r.desde) && Number.isFinite(r.hasta) &&
    r.desde <= q.ahora && q.ahora < r.hasta
  )
  if (aplicables.length > 1) return "conflicto"
  return aplicables[0]?.orden ?? "ninguno"
}

const r: Recuerdo = {
  persona: "ana", proyecto: "club", finalidad: "comparar",
  orden: "esfuerzo", desde: 10, hasta: 100, activo: true
}
const q: Consulta = {
  persona: "ana", proyecto: "club", finalidad: "comparar",
  ahora: 50, habilitada: true
}
function comprobar(
  cambio: Partial<Consulta>, esperado: string, registros = [r]
) {
  const obtenido = recuperar(registros, { ...q, ...cambio })
  if (obtenido !== esperado) throw Error(obtenido + " != " + esperado)
}

comprobar({}, "esfuerzo")
comprobar({ ahora: 10 }, "esfuerzo")
comprobar({ ahora: 9 }, "ninguno")
comprobar({ ahora: 100 }, "ninguno")
comprobar({ proyecto: "festival" }, "ninguno")
comprobar({ persona: "eva" }, "ninguno")
comprobar({ finalidad: "exportar" }, "ninguno")
comprobar({ habilitada: false }, "ninguno")
comprobar({}, "ninguno", [{ ...r, activo: false }])
comprobar({}, "conflicto", [r, { ...r, orden: "exploracion" }])
console.log("Pasaron las diez comprobaciones de alcance.")
