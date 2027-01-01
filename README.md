# Laboratorio de ideas

[Investigación complementaria · Design Engineering con IA](https://laboratorio-de-ideas.netlify.app/roadmap/design-engineering-ia.html)

[Auditoría de los 70 capítulos](ampliaciones/) · [Nueve ampliaciones con audio](https://laboratorio-de-ideas.netlify.app/ampliaciones)

[Volumen III · 43 capítulos, audio y práctica](volumen-3/)


[Inicio](https://laboratorio-de-ideas.netlify.app/) · [Norte 2027 · Frontend Product Engineer con IA](norte-tecnologico/) · [Libro](introduccion-a-la-ia/) · [105 gráficos](introduccion-a-la-ia/Graficos.md) · [85 sesiones de los volúmenes I y II](https://laboratorio-de-ideas.netlify.app/#escuchar)

## Ruta de lectura y práctica

Cada capítulo combina teoría, ejemplos y una práctica. La última columna indica qué podés construir o comprobar al estudiar ese capítulo.

| Capítulo | Material | Práctica propuesta |
|---|---|---|
| I | [Computación e IA](introduccion-a-la-ia/Norte-01.md) | Distinguir el estado de una cuota del estado de la consulta. |
| II | [Reglas y aprendizaje](introduccion-a-la-ia/Norte-02.md) | Entrenar un perceptrón y observar un caso que no separa. |
| III | [Redes neuronales](introduccion-a-la-ia/Norte-03.md) | Comprobar las derivadas y seguir la pérdida. |
| IV | [Encoding y tokens](introduccion-a-la-ia/Norte-04.md) | Inspeccionar texto, entrenar BPE y decodificar fragmentos. |
| V | [Embeddings](introduccion-a-la-ia/Norte-05.md) | Buscar componentes y contrastar medidas de similitud. |
| VI | [Transformers](introduccion-a-la-ia/Norte-06.md) | Calcular atención en una secuencia de eventos. |
| VII | [Modelos de lenguaje](introduccion-a-la-ia/Norte-07.md) | Explorar decisiones de decodificación. |
| VIII | [RAG](introduccion-a-la-ia/Norte-08.md) | Fusionar rankings y verificar citas. |
| IX | [APIs, BFF y MCP](introduccion-a-la-ia/Norte-09.md) | Comparar tres recorridos de una consulta de inventario. |
| X | [Agentes](introduccion-a-la-ia/Norte-10.md) | Diseñar condiciones de finalización y un registro de acciones. |
| XI | [Contexto y diseño](introduccion-a-la-ia/Norte-11.md) | Traducir requisitos de interfaz a pruebas observables. |
| XII | [Ingeniería de producto](introduccion-a-la-ia/Norte-12.md) | Defender una arquitectura de frontend con IA en una entrevista. |

## Volumen II · Ingeniería de aplicaciones con IA

[Índice de lectura](https://laboratorio-de-ideas.netlify.app/#volumen-2) · [Método transferible](norte-tecnologico/) · [Lumbre en React](02-conceptos-locales/src/lumbre/)

- [Capítulo XIII · Modelos locales e inferencia con Ollama](introduccion-a-la-ia/Norte-13.md)
- [Capítulo XIV · MongoDB, documentos y búsqueda vectorial](introduccion-a-la-ia/Norte-14.md)
- [Capítulo XV · RAG avanzado con MongoDB y Next.js](introduccion-a-la-ia/Norte-15.md)
- [Capítulo XVI · Ingeniería de contexto y prompts para producto](introduccion-a-la-ia/Norte-16.md)
- [Capítulo XVII · Agentes, herramientas y planificación en TypeScript](introduccion-a-la-ia/Norte-17.md)
- [Capítulo XVIII · Cliente y servidor MCP con Node.js](introduccion-a-la-ia/Norte-18.md)
- [Capítulo XIX · Sistemas multiagente y decisiones en equipo](introduccion-a-la-ia/Norte-19.md)
- [Capítulo XX · Skills, memoria y reglas reutilizables](introduccion-a-la-ia/Norte-20.md)
- [Capítulo XXI · Automatización con Node.js, webhooks y n8n](introduccion-a-la-ia/Norte-21.md)
- [Capítulo XXII · Privacidad, permisos y supervisión humana](introduccion-a-la-ia/Norte-22.md)
- [Capítulo XXIII · Evaluación de IA y experiencia de uso](introduccion-a-la-ia/Norte-23.md)
- [Capítulo XXIV · Observabilidad y comunicación entre agentes](introduccion-a-la-ia/Norte-24.md)
- [Capítulo XXV · Del sistema de diseño a React con IA](introduccion-a-la-ia/Norte-25.md)
- [Capítulo XXVI · Cloud, entrega continua y recuperación](introduccion-a-la-ia/Norte-26.md)
- [Capítulo XXVII · Lumbre · Proyecto de UX, producto y frontend con IA](introduccion-a-la-ia/Norte-27.md)

## Ejemplos ejecutables

[Cinco prácticas independientes con código, pruebas y descargas](talleres/) · [Abrir la guía interactiva y escucharla](https://laboratorio-de-ideas.netlify.app/roadmap/ecosistemas)

- [Lumbre](https://laboratorio-de-ideas.netlify.app/practica/?lumbre) · Probá el mismo contrato con respuestas de distintos asistentes.

- [Conceptos locales](02-conceptos-locales/) · Cinco simulaciones en React y TypeScript.
- [React + LLM + MCP](01-react-llm-mcp/) · Integración avanzada con backend local y clave de API.

[15 ejemplos ejecutables con Node y TypeScript](introduccion-a-la-ia/laboratorios/) · [Cliente y servidor MCP](introduccion-a-la-ia/laboratorios/mcp/)

## Publicación

Netlify utiliza el comando de [netlify.toml](netlify.toml) desde la raíz. La compilación de los ejemplos locales queda en la carpeta de práctica. La integración con una clave privada se ejecuta en tu equipo.

Para verificar el portal con Node 22.18 o posterior, ejecutá `node build.mjs` y `node test-volumen-ii.mjs`. Las 85 sesiones usan la [voz neuronal DaveFX de Piper](https://huggingface.co/rhasspy/piper-voices/tree/main/es/es_ES/davefx/medium). La ficha identifica el conjunto de entrenamiento como CC0. Para regenerar una sesión en Linux usá Python 3.12, FFmpeg y las dependencias de requirements-voz.txt. Guardá el modelo ONNX y su JSON en modelos/, sacá de audio-neuronal/ el MP3 que quieras volver a producir y ejecutá `python narrar.py` desde la raíz. El generador verifica las huellas de los dos archivos. Conservá la versión anterior hasta revisar el audio nuevo. El reproductor usa archivos de audio nativos y guarda el segundo de cada sesión en el navegador. La lectura integrada del HTML sin conexión depende de las voces locales.

El progreso se guarda en el almacenamiento local del navegador. No se sincroniza entre equipos.
[Roadmap profesional](03-product-design-frontend/) · [IA aplicada](03-product-design-frontend/APRENDIZAJE.md) · [Prompts](03-product-design-frontend/figma-prompts.md)
