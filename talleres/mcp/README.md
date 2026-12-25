# MCP · Cliente → servidor MCP → herramienta

Usá Node 24.2 o posterior. Desde esta carpeta ejecutá en orden

```sh
npm ci
npm test
npm run dev
```

Abrí http://127.0.0.1:4204 y observá la pestaña Red del navegador. El formulario de index.html llama a GET /token. server.mjs valida la solicitud y logic.mjs arma la respuesta. Para detener usá Ctrl+C.

Probá md/padding y después algo inexistente. En un cliente MCP configurá un servidor stdio con command node y args con la ruta absoluta a stdio.mjs. Pedile leer md/padding mediante leer_token. El catálogo didáctico local es independiente de Figma.

Ejercicio local con datos ficticios. Las pruebas de http.test.mjs usan un puerto libre.
