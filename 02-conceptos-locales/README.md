# LAB 02 — Conceptos en código

Cinco ejemplos ejecutables en React y TypeScript, sin API keys, backend ni servicios externos. Node.js 22+ para desarrollo. Ejecutá `npm install` y `npm run dev` desde esta carpeta. Abrí la URL que muestra Vite.

Cada pestaña presenta el código fuente real (importado con `?raw`), una entrada editable, un botón de ejecución y su resultado. No se usa un LLM real ni una conexión MCP real: son simulaciones didácticas. No se evalúa código introducido por el usuario.

## 01 · LLM

Un modelo recibe un prompt y genera una salida. Aquí usamos reglas locales para representar esa interfaz, no un modelo neuronal.

Archivo: [01-llm.ts](src/concepts/01-llm.ts)

```ts
export function mockLLM(prompt: string) {
  // Simulación: un LLM real no funciona con estos if.
  if (/stock/i.test(prompt)) return "Consultar inventario";
  return "Hola, recibí: " + prompt;
}
```

## 02 · Tool

Una herramienta es una función que realiza una operación concreta y devuelve datos.

Archivo: [02-tool.ts](src/concepts/02-tool.ts)

```ts
export function getStock(product: string) {
  const inventory: Record<string, number> = {
    brahma: 24, heineken: 12
  };
  return { product, stock: inventory[product.toLowerCase()] ?? null };
}
```

## 03 · MCP

El cliente solicita una herramienta mediante mensajes JSON-RPC; el servidor responde. Simulamos ambos extremos en memoria, sin conexión de red.

Archivo: [03-mcp.ts](src/concepts/03-mcp.ts)

```ts
import { getStock } from "./02-tool";

export function mockServer(raw: string) {
  const req = JSON.parse(raw);
  const reply = (result: unknown) =>
    JSON.stringify({ jsonrpc: "2.0", id: req.id, result });
  if (req.method === "tools/list") {
    return reply({ tools: [{
      name: "get_stock",
      description: "Consultar inventario",
      inputSchema: {
        type: "object",
        properties: { product: { type: "string" } },
        required: ["product"]
      }
    }] });
  }
  if (req.method === "tools/call" &&
      req.params?.name === "get_stock" &&
      typeof req.params.arguments?.product === "string") {
    return reply({ content: [{
      type: "text",
      text: JSON.stringify(getStock(req.params.arguments.product))
    }] });
  }
  return JSON.stringify({ jsonrpc: "2.0", id: req.id,
    error: { code: -32602, message: "Solicitud no soportada" } });
}

export function exchange(method: string, product: string) {
  // El cliente arma una solicitud y recibe la respuesta.
  const request = JSON.stringify({
    jsonrpc: "2.0", id: 1, method,
    ...(method === "tools/call" ? {
      params: { name: "get_stock", arguments: { product } }
    } : {})
  });
  return { request: JSON.parse(request),
    response: JSON.parse(mockServer(request)) };
}
```

## 04 · Skill

Una skill agrupa instrucciones reutilizables. Este ejemplo muestra cómo se incorpora una guía a una tarea; no la ejecuta automáticamente.

Archivo: [04-skill.ts](src/concepts/04-skill.ts)

```ts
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
```

## 05 · Context

El contexto es la información que acompaña la consulta. Cambiá los datos y observá el mensaje que recibiría un modelo.

Archivo: [05-context.ts](src/concepts/05-context.ts)

```ts
export function buildContext(question: string, facts: string) {
  return [
    { role: "system", content: "Respondé usando los datos disponibles." },
    { role: "user", content: "Datos: " + facts + "\nPregunta: " + question }
  ];
}
```

## Probá
- LLM: escribí una pregunta con y sin la palabra stock.
- Tool: ingresá brahma, heineken o un nombre desconocido.
- MCP: primero tools/list y después tools/call; compará solicitud y respuesta.
- Skill: cambiá la tarea; las instrucciones se mantienen.
- Context: cambiá los datos y observá el array de mensajes.

El MCP real agrega negociación de capacidades, inicialización, transporte y validación de mensajes. Este ejemplo solo enseña el intercambio de herramientas. La instalación y el build no fueron ejecutados en el entorno del usuario.
