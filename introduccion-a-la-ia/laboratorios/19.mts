const areas = ["lectura", "dominio", "componente"] as const
type Area = typeof areas[number]
type Acta = {
  area: Area
  revision: string
  voto: "apta" | "objecion" | "duda"
  referencia: string
}
type Resultado = {
  estado: "revisar" | "incompleta" | "prototipar"
  motivos: string[]
}

function decidir(revision: string, actas: readonly Acta[]): Resultado {
  const motivos: string[] = []
  let objecion = false
  for (const area of areas) {
    const lote = actas.filter(a =>
      a.area === area && a.revision === revision
    )
    const fundadas = lote.filter(a => a.referencia.trim().length > 0)
    for (const a of fundadas) {
      if (a.voto === "objecion") {
        objecion = true
        motivos.push(area + " cuestiona " + a.referencia)
      }
    }
    if (lote.length !== 1) {
      motivos.push(area + (lote.length ? " duplicada" : " pendiente"))
    } else if (!fundadas.length || lote[0].voto === "duda") {
      motivos.push(area + " sin resolver")
    }
  }
  return {
    estado: objecion ? "revisar" :
      motivos.length ? "incompleta" : "prototipar",
    motivos
  }
}

const base: Acta[] = areas.map(area => ({
  area, revision: "R4", voto: "apta", referencia: "prueba-" + area
}))
function probar(actas: Acta[], esperado: Resultado["estado"]) {
  const resultado = decidir("R4", actas)
  if (resultado.estado !== esperado) throw Error(JSON.stringify(resultado))
  console.log(resultado)
}
probar(base, "prototipar")
probar([base[0], base[0], base[2]], "incompleta")
probar([...base.slice(1), { ...base[0], revision: "R3" }], "incompleta")
probar([...base.slice(1), { ...base[0], voto: "duda" }], "incompleta")
probar([{ ...base[1], voto: "objecion" }], "revisar")
probar([...base, { ...base[0], voto: "objecion" }], "revisar")
probar([...base.slice(1), { ...base[0], referencia: " " }], "incompleta")
