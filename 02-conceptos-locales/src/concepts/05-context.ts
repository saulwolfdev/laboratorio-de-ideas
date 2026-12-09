export function buildContext(question: string, facts: string) {
  return [
    { role: "system", content: "Respondé usando los datos disponibles." },
    { role: "user", content: "Datos: " + facts + "\nPregunta: " + question }
  ];
}
