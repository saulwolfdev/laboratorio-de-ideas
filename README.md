# Laboratorio de ideas

[Inicio](https://laboratorio-de-ideas.netlify.app/) · [Norte Tecnológico](norte-tecnologico/) · [Libro](introduccion-a-la-ia/) · [60 gráficos](introduccion-a-la-ia/Graficos.md) · [40 sesiones](https://laboratorio-de-ideas.netlify.app/#escuchar)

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

## Ejemplos ejecutables

- [Conceptos locales](02-conceptos-locales/) · Cinco simulaciones en React y TypeScript.
- [React + LLM + MCP](01-react-llm-mcp/) · Integración avanzada con backend local y clave de API.

## Publicación

Netlify utiliza el comando de [netlify.toml](netlify.toml) desde la raíz. La compilación de los ejemplos locales queda en la carpeta de práctica. La integración con una clave privada se ejecuta en tu equipo.

Para verificar el portal de lectura con Node.js 22 o posterior, ejecutá `node build.mjs` y luego `node test-lectura.mjs`. La prueba simula la voz del navegador y verifica la carga, pausa, reanudación y reinicio de cada sesión. La reproducción audible depende de las voces del dispositivo.

El progreso se guarda en el almacenamiento local del navegador. No se sincroniza entre equipos.
