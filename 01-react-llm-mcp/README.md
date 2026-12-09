# 01 — React + LLM + MCP

Ejemplo educativo con inventario simulado, servidor MCP local mediante STDIO y OpenAI Responses API.

```mermaid
sequenceDiagram
 participant R as React
 participant B as Backend / MCP Client
 participant L as LLM
 participant M as MCP Server
 R->>B: POST /chat
 B->>L: Prompt + herramientas
 L->>B: Solicitud get_stock
 B->>M: callTool
 M-->>B: Stock
 B->>L: Resultado
 L-->>B: Respuesta
 B-->>R: Texto + traza
```

## Ejecutar

Requisitos: Node.js 22+, npm y una API key de OpenAI con acceso al modelo. Desde esta carpeta, ejecutá `npm install`. Copiá `.env.example` a `.env` y completá OPENAI_API_KEY. Nunca subas la clave a GitHub. El consumo de API se cobra por separado.

Terminal 1: `npm run backend`

Terminal 2: `npm run dev`

Abrí http://localhost:5173 y preguntá por Brahma o Heineken. La interfaz muestra la traza real del backend.

| Concepto | Código |
|---|---|
| UI | src/App.tsx |
| Agente / orquestador | backend/server.ts |
| LLM | OpenAI Responses API |
| MCP Client | backend/mcp-client.ts |
| MCP Server | mcp/server.ts |
| Tool | get_stock |
| Descubrimiento | listTools() |
| Ejecución | callTool() |

Inventario: Brahma 24; Heineken 12. No se conecta a Shopify ni a una base de datos real. No incluye autenticación ni persistencia. Solo desarrollo local. La integración real no ha sido probada.
