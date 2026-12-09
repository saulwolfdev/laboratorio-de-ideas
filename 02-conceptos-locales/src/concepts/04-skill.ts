export const skill = {
  name: "consultar-inventario",
  instructions: [
    "Identificar el producto",
    "Consultar get_stock",
    "Informar el resultado sin inventar datos"
  ]
};

export function applySkill(task: string) {
  return { instructions: skill.instructions, task };
}
