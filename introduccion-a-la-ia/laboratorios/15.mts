function fusionar(listas: string[][], k = 60): string[] {
  if (!Number.isFinite(k) || k < 0) throw new Error("Constante inválida")
  const puntos = new Map<string, number>()
  for (const lista of listas) {
    const unicos = [...new Set(lista)]
    unicos.forEach((id, i) => {
      const aporte = 1 / (k + i + 1)
      puntos.set(id, (puntos.get(id) ?? 0) + aporte)
    })
  }
  return [...puntos.keys()].sort((a, b) => {
    const diferencia = puntos.get(b)! - puntos.get(a)!
    return diferencia || (a < b ? -1 : a > b ? 1 : 0)
  })
}

function probar(listas: string[][], esperados: string[]) {
  const salida = fusionar(listas)
  if (JSON.stringify(salida) !== JSON.stringify(esperados)) {
    throw new Error("Orden inesperado " + salida.join(", "))
  }
}

probar([["REG17-3", "PEN-4"], ["PEN-4", "REG21-2"]],
  ["PEN-4", "REG17-3", "REG21-2"])
probar([["A", "A", "B"], ["B", "A"]], ["A", "B"])
probar([[], ["X"]], ["X"])
probar([["Z"], ["A"]], ["A", "Z"])
probar([[], []], [])
console.log("Cinco pruebas de fusión correctas")
