# Prácticas independientes

[Guía interactiva con lectura por voz](https://laboratorio-de-ideas.netlify.app/roadmap/ecosistemas) · [Laboratorio de Ideas](../README.md)

Cada carpeta contiene un proyecto autónomo. Elegí una práctica, descargá su ZIP y seguí el README desde la carpeta descomprimida. Usá Node 24.2 o posterior. Podés ejecutar cada ejemplo sin instalar los otros cuatro.

| Proyecto y código | Qué vas a probar | Guía | Descarga |
| --- | --- | --- | --- |
| [Button con Next.js y Storybook](./boton/) | Sincronizar tokens y comprobar variantes | [Ver flujo](https://laboratorio-de-ideas.netlify.app/roadmap/ecosistemas#boton) | [boton.zip](https://laboratorio-de-ideas.netlify.app/roadmap/boton.zip) |
| [API REST](./rest/) | Crear y consultar tareas | [Ver flujo](https://laboratorio-de-ideas.netlify.app/roadmap/ecosistemas#rest) | [rest.zip](https://laboratorio-de-ideas.netlify.app/roadmap/rest.zip) |
| [Backend for Frontend](./bff/) | Combinar catálogo e inventario | [Ver flujo](https://laboratorio-de-ideas.netlify.app/roadmap/ecosistemas#bff) | [bff.zip](https://laboratorio-de-ideas.netlify.app/roadmap/bff.zip) |
| [RAG](./rag/) | Recuperar fuentes y generar con un modelo local opcional | [Ver flujo](https://laboratorio-de-ideas.netlify.app/roadmap/ecosistemas#rag) | [rag.zip](https://laboratorio-de-ideas.netlify.app/roadmap/rag.zip) |
| [MCP](./mcp/) | Descubrir e invocar una herramienta desde Node | [Ver flujo](https://laboratorio-de-ideas.netlify.app/roadmap/ecosistemas#mcp) | [mcp.zip](https://laboratorio-de-ideas.netlify.app/roadmap/mcp.zip) |

## Cómo mantener el material

La versión integrada vive en `main`. Para experimentar, trabajá en una rama temporal y revisá las pruebas antes de integrar. Conservá el código, las pruebas y las instrucciones dentro de la carpeta de cada práctica.

La [página de prácticas](../roadmap/ecosistemas.html) explica los flujos. Durante el despliegue, [kit.py](../kit.py) genera los ZIP desde esas mismas carpetas y copia las hojas de estilo del botón. Si agregás una práctica, actualizá el índice, la página y la lista de proyectos de ese script.

Las claves de Figma se configuran en el entorno local. El botón incluye datos de demostración. RAG funciona en modo de recuperación sin modelo y permite conectar Ollama para la generación.
