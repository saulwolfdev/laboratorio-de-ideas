export function mockLLM(prompt: string) {
  // Simulación: un LLM real no funciona con estos if.
  if (/stock/i.test(prompt)) return "Consultar inventario";
  return "Hola, recibí: " + prompt;
}
