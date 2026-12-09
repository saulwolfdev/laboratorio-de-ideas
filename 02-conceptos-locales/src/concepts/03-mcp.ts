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
