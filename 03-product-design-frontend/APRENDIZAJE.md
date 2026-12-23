# APRENDIZAJE · Cómo pasar de la teoría a un trabajo real

**Empezá por [Del botón a la tarjeta](https://laboratorio-de-ideas.netlify.app/labs/#trabajo)**. Después abrí el [roadmap](README.md) y los [prompts](figma-prompts.md). El caso conductor viene de la conversación Introducción a la inteligencia artificial del proyecto APRENDIZAJE. Usá tu propio chat de aprendizaje para registrar los resultados.

Los destinos externos se recuperaron de la conversación. Verificá su versión al abrirlos. tsx. Diferenciá el ejemplo didáctico de la implementación comercial de GIRA.

## Recorrido visual

~~~mermaid
flowchart TD
 A[Problema de producto] --> B[Contexto y reglas]
 B --> C[Prompt con alcance y evidencia]
 C --> D[Inspección del sistema y código]
 D --> E[Atomic Design y Figma editable]
 E --> F[Prototipo y revisión humana]
 F --> G[React y Storybook]
 G --> H[Next.js y carrito]
 H --> I[Prueba de uso y comparación]
 I --> B
~~~

| Momento | Abrí | Hacé y explicá |
| --- | --- | --- |
| Día 1 | [Norte tecnológico](https://laboratorio-de-ideas.netlify.app/norte-tecnologico) y [mapa del Laboratorio](https://laboratorio-de-ideas.netlify.app/labs/#mapa-gira) | Ubicá qué decide una persona y qué puede proponer el modelo. Recorré el [mapa editable](https://www.figma.com/design/daJSsBW6eUTIgjVC4CQw89/GIRA-APP-DESIGN?node-id=20-206) |
| Días 2 y 3 | [Atomic Design](https://laboratorio-de-ideas.netlify.app/labs/#gira) y [sistema de GIRA](https://gira-app.netlify.app/design-system/) | Marcá botón, contador, tarjeta, grilla y pantalla. Identificá propiedades, tokens y reglas antes de pedir cambios |
| Días 4 y 5 | [Ejercicio en Figma](https://www.figma.com/design/daJSsBW6eUTIgjVC4CQw89/GIRA-APP-DESIGN?node-id=25-206) y [prototipo](https://www.figma.com/proto/daJSsBW6eUTIgjVC4CQw89/GIRA-APP-DESIGN?node-id=27-227&starting-point-node-id=27%3A227) | Probá dos sumas y una resta. Revisá qué capas son editables y qué sucede al llegar al límite. Confirmá el nodo antes de editar |
| Semana 2 | [PackLab.tsx en GitHub](https://github.com/saulwolfdev/laboratorio-de-ideas/blob/main/labs/PackLab.tsx) y ProductCard de GIRA (Gira-App/src/components/composite/product-card.tsx) | Buscá dónde se guarda la cantidad en cada caso. Si la tarjeta solo navega, seguí el flujo hasta el carrito. Compará props, manejo de eventos y persistencia |
| Semana 3 | [Dev Hub de GIRA](https://gira-app.netlify.app/dev-hub/) y carrito (Gira-App/src/features/commerce/cart-state.ts) | Demostrá cómo se valida stock compartido y qué cambia si el cliente declara menos envases |
| Semana 4 | [Ficha de continuidad](figma-prompts.md#ficha-de-continuidad) | Documentá una respuesta incorrecta de la IA, la fuente que la contradice, tu corrección y la prueba que evita repetirla |

## Taller de IA aplicada al diseño

Abrí [Conceptos locales](../02-conceptos-locales/README.md). Usá las cinco pestañas como simulaciones. Después contrastá el resultado con una herramienta real disponible en Codex.

| Concepto | Ejercicio sobre el mismo pedido |
| --- | --- |
| LLM y prompt | Pedí una tarjeta con contador. Repetí con fuentes, restricciones y formato de salida. Contá cuántas suposiciones comerciales agregó en cada intento |
| Contexto | Incluí producto activo, tamaño, cantidad, envases, stock y estado del local. Retirá un dato y comprobá si el modelo pregunta o lo inventa |
| Embeddings y recuperación | Compará “me faltan botellas para devolver” con “envases retornables”. Buscá qué documento responde y por qué. Un embedding representa similitud semántica. Si solo buscaste texto, registrá búsqueda literal. Para practicar recuperación sin infraestructura, elegí manualmente el fragmento pertinente y exigí que la respuesta lo cite |
| Tool y MCP | Diferenciá la acción de inspeccionar un nodo del protocolo que permite acceder a esa herramienta. Verificá permisos, identificador y respuesta antes de confiar en ella |
| Skill y arquitectura agéntica | Escribí una secuencia de inspección, propuesta, aprobación, ejecución y revisión. Simulá acceso denegado y definí cómo retomar sin duplicar la tarjeta |
| Ética conversacional | Si falla el guardado, redactá un mensaje que indique qué se conservó y cómo reintentar. Probá que la interfaz no anuncie una compra inexistente |

### Usá también los otros chats de APRENDIZAJE

Esta selección se organiza por los títulos del proyecto. Son ejercicios propuestos para conectar cada tema con la práctica.

- IA para UX y Cursos de IA · elegí una técnica y compará dos respuestas al mismo brief.
- Norte tecnológico y Arquitectura agéntica · dibujá dónde viven el estado, las herramientas y la aprobación.
- Ética de la IA conversacional · revisá mensajes de error y cargos inesperados.
- Perfil de ingeniería IA y Programa AI Engineering Henry · vinculá cada competencia que estudies con una evidencia técnica y una pregunta de entrevista.

## Prompt para retomar sin perder el hilo

> Estoy en el día [n] del Laboratorio de Ideas. Leé laboratorio-de-ideas/03-product-design-frontend/APRENDIZAJE.md y el roadmap. Consultá los mensajes pertinentes de APRENDIZAJE → INTRODUCCIÓN A LA INTELIGENCIA ARTIFICIAL si tenés acceso. Contrastá las novedades con mi última ficha [pegar]. Explicame el concepto con un diagrama, un ejemplo de GIRA, su nodo de Figma y el archivo React correspondiente. Pedime una predicción antes de mostrar el resultado. Señalá qué está simulado y qué verificaste. Cerrá con un ejercicio de entrevista y una ficha para el próximo día. Solo lectura.

Las conversaciones nuevas requieren una revisión posterior. Estos enlaces no mantienen una sincronización automática. Si el chat no es accesible, usá la última ficha y pedí solo el fragmento faltante.
