# Norte Tecnológico

[Volumen III · 43 capítulos, audio y práctica](../volumen-3/)


## Frontend Product Engineer · IA y sistemas de diseño

Diseño de producto, React y arquitectura de aplicaciones inteligentes. El objetivo es poder seguir una decisión desde la necesidad de la persona hasta el dato que la interfaz presenta, explicar cómo se obtuvo y demostrar qué ocurre cuando falla.

![Evolución desde diseño gráfico hasta Frontend Product Engineer con IA](perfil.svg)

## Un método que podés llevar a cualquier asistente

Un diseñador de producto recibe un pedido de búsqueda. El equipo ya tiene componentes en React y una biblioteca en Figma. Antes de pedirle una pantalla a la IA, reconstruí la decisión que tiene que tomar quien atiende el reclamo. Si hay dos personas con el mismo apellido, ¿qué dato permite elegir el pedido correcto sin exponer información innecesaria? Esa pregunta define qué información merece espacio en la pantalla, qué consulta debe soportar el servidor y qué va a medir el equipo.

### Separá el modelo, el entorno y el producto

El **modelo** interpreta el material que recibe y genera una salida. El **entorno** organiza el intercambio, decide qué archivos están disponibles y puede ofrecer herramientas para leer, ejecutar o editar. El **producto** define qué acción hace falta, quién la autoriza y qué resultado es válido. Cuando una herramienta acierta en un repositorio y falla en una conversación nueva, revisá qué información recibió cada una. El comportamiento puede haber cambiado porque perdió acceso a la biblioteca de componentes.

### Prepará el encargo antes de abrir el chat

1. **Observá la tarea.** Escribí quién usa la interfaz, en qué momento y qué error le costaría más. Establecé cómo se resuelve hoy para tener una referencia.
2. **Definí la decisión.** Separá lo que puede proponer el modelo de lo que exige evidencia del catálogo, una regla de negocio o la confirmación de alguien.
3. **Reuní el contexto.** Seleccioná el brief, los tokens semánticos, las propiedades y variantes reales, los estados, una historia de Storybook y un caso donde el patrón no aplica. Anotá versión y procedencia. Esa selección y su mantenimiento son parte de la ingeniería de contexto.
4. **Dale herramientas con alcance concreto.** Una consulta al catálogo puede bastar. Si un servidor MCP está disponible, verificá qué operación ofrece y qué devuelve. Sin esa conexión, probá con una ficha exportada. La aplicación controla la autorización y el acceso a datos.
5. **Pedí una entrega comprobable.** Elegí un formato, un ejemplo y una forma de expresar que falta información. Para proponer un componente exigí su nombre, variante y evidencia. Compará la referencia de Figma con las propiedades reales de React antes de aceptar una equivalencia.
6. **Probá antes de aceptar.** Ejecutá el validador, revisá teclado, foco, ampliación y errores. Observá si una persona resuelve la tarea. Registrá qué falló y qué cambiaste. Una prueba automática puede detectar un botón inexistente y pasar por alto una etiqueta confusa.

### La prueba de independencia

Guardá el mismo encargo y probalo en una sesión limpia. Cambiá de asistente cuando tengas otro disponible. Si el resultado se deteriora, averiguá si faltó una fuente, una capacidad de ejecución o una regla de decisión. Conservá las instrucciones compartidas en el proyecto y documentá aparte cómo entregarlas en cada entorno. Para aprender con una sola herramienta, compará primero una consigna libre y otra con el contrato completo.

[Abrir Lumbre y copiar el contexto](https://laboratorio-de-ideas.netlify.app/practica/?lumbre) · [Guía, código y pruebas](https://github.com/saulwolfdev/laboratorio-de-ideas/tree/main/02-conceptos-locales/src/lumbre)

### Tres miradas sobre una misma entrega

- **UX/UI con IA.** Revisá jerarquía, comprensión, teclado, contraste, corrección y estados intermedios.
- **Product Design con IA.** Explicá la necesidad observada, la alternativa manual, el resultado esperado y cómo decidirías retirar la función.
- **Frontend con IA.** Mostrá qué datos cruzan cada frontera, cómo se valida el resultado, qué componente se renderiza y qué pasa cuando el servicio falla.

### Si ya avanzaste en el volumen I

Entrá por el problema que querés resolver. El orden del libro sigue disponible para una lectura continua.

- Para preparar una consigna con evidencia, pasá del [capítulo 11](https://laboratorio-de-ideas.netlify.app/libro#capitulo-11) al [16](https://laboratorio-de-ideas.netlify.app/libro#capitulo-16). Después probá [cambiar de asistente en el 20](https://laboratorio-de-ideas.netlify.app/libro#capitulo-20).
- Para que el asistente encuentre componentes de tu equipo, retomá [RAG en el 8](https://laboratorio-de-ideas.netlify.app/libro#capitulo-8), modelá el catálogo en [MongoDB en el 14](https://laboratorio-de-ideas.netlify.app/libro#capitulo-14) y revisá [la evidencia en el 15](https://laboratorio-de-ideas.netlify.app/libro#capitulo-15).
- Para conectar el diseño con React, partí del [contrato de herramientas del 9](https://laboratorio-de-ideas.netlify.app/libro#capitulo-9), construí [la conexión MCP en el 18](https://laboratorio-de-ideas.netlify.app/libro#capitulo-18) y revisá [Figma, componentes y Storybook en el 25](https://laboratorio-de-ideas.netlify.app/libro#capitulo-25).
- Para preparar un caso de portfolio, usá [la evaluación del 23](https://laboratorio-de-ideas.netlify.app/libro#capitulo-23) y el [proyecto del 27](https://laboratorio-de-ideas.netlify.app/libro#capitulo-27). Mostrá una propuesta rechazada y la evidencia que te hizo corregirla.

## Arquitectura que quiero dominar

![De la interfaz al BFF y la orquestación de IA](arquitectura.svg)

Si pregunto por el stock desde una tarjeta de GIRA, React ya conoce el producto y el BFF puede consultar el inventario directamente. Si describo una compra con varias restricciones, la capa de IA puede traducir mi pedido a filtros. El catálogo sigue determinando qué productos están disponibles.

[Explorar el mapa completo](../introduccion-a-la-ia/Graficos.md#figura-14) · [Ir al plan de estudio](https://laboratorio-de-ideas.netlify.app/norte-tecnologico#plan-de-30-días)

## Stack de trabajo

| Área | Herramientas | Qué demostrar |
|---|---|---|
| Frontend | JavaScript, React, TypeScript, Next.js, TanStack Query, Zustand | Separar estado de interfaz y datos remotos. |
| Diseño | Figma, variables, Storybook, Tailwind, Radix y shadcn/ui | Pasar de un token semántico a un componente probado. |
| Integración | Node.js, Express, REST, BFF, MongoDB y Vector Search. PostgreSQL como alternativa. Automatización opcional con n8n. | Diseñar contratos, permisos y recuperación de errores. |
| IA | LLM, embeddings, búsqueda vectorial, RAG, herramientas, MCP, agentes y skills | Justificar cada conexión con un caso de prueba. |
| Desarrollo asistido | Codex, Claude Code y Antigravity | Comparar cambios contra una misma especificación. |
| Calidad y entrega | Git, GitHub, Vitest, Playwright, CI/CD, Vercel y Netlify | Mostrar una entrega reproducible con evidencia. |

## Plan de 30 días

Cuatro semanas de trabajo y dos días para revisar la demo y preparar una entrevista. Cada tarea se completa cuando podés mostrar el resultado.

### Semana 1 · React y TypeScript

- [ ] **Closures y asincronía**. Simulá dos respuestas que llegan en orden inverso. Conservá la selección más reciente.
- [ ] **Renderizado, estado y composición**. Dibujá el recorrido de las props y el callback de un selector de producto.
- [ ] **Hooks y custom hooks**. Extraé la consulta del catálogo y cubrí carga, error, vacío y reintento.
- [ ] **TypeScript aplicado a componentes**. Representá los estados con una unión discriminada y comprobá cada variante.
- [ ] **Next.js en cliente y servidor**. Decidí dónde leer datos y qué parte del carrito necesita interacción local.

### Semana 2 · Design Engineering

- [ ] **Tokens semánticos**. Nombrá los roles de superficie, acción y alerta de GIRA y probalos con dos temas.
- [ ] **Tailwind, Radix y shadcn/ui**. Elegí una primitiva para el carrito y probá el foco al abrir y cerrar.
- [ ] **Variantes y composición**. Resolvé un producto agotado y un nombre largo con la misma tarjeta.
- [ ] **Storybook y documentación**. Documentá los estados extremos y las propiedades públicas de la tarjeta.
- [ ] **Figma y código mediante MCP**. Compará una variable de Figma con el token de la aplicación y registrá la diferencia.

### Semana 3 · Arquitectura de IA

- [ ] **LLM, contexto y tokens**. Compará dos entradas del simulador y explicá qué cambia al agregar contexto.
- [ ] **Herramientas y salidas estructuradas**. Validá los argumentos de una consulta de stock y probá un producto inexistente.
- [ ] **Servidor MCP**. Identificá la herramienta de inventario, su esquema y su resultado.
- [ ] **Cliente MCP**. Seguí una llamada desde React hasta el servidor y registrá una traza sin secretos.
- [ ] **RAG, embeddings y agentes**. Compará la recuperación de una política vigente con una consulta de inventario.

### Semana 4 · Producto y empleabilidad

- [ ] **IA dentro de React**. Transformá una petición en filtros revisables para el catálogo de GIRA.
- [ ] **Vitest y Playwright**. Verificá el resultado de la función y la tarea completa en pantalla.
- [ ] **Decisiones de arquitectura**. Documentá qué resuelve el modelo, qué verifica el BFF y qué ocurre ante una caída.
- [ ] **CV, LinkedIn y portfolio**. Escribí un caso con problema, restricciones, decisión, evidencia y límites.
- [ ] **Demostración técnica**. Publicá el flujo con datos ficticios y explicá una falla que lograste reproducir.

## Rutina de estudio

| Actividad | Día de 4 h | Día de 2 h |
|---|---|---|
| React y fundamentos | 60 min | 30 min |
| IA y arquitectura | 60 min | 30 min |
| GIRA Delivery | 60 min | 30 min |
| CV, postulaciones y contactos | 60 min | 30 min |

## Tres casos para el portfolio

### Fraternity App

Representar un pago recibido y pendiente de asignación. Mostrar los estados con datos ficticios y probar que una respuesta tardía de diciembre jamás sobrescriba enero.

### GIRA Delivery

Convertir una consulta de compra en restricciones editables y sugerencias de productos. Verificar precios y disponibilidad en el servicio de catálogo antes de agregar al carrito.

### Laboratorio de Ideas

Resolver la misma consulta con una API, una herramienta y MCP. Mostrar los contratos y explicar cuándo la integración adicional facilita reutilizar una capacidad.

## Roles para orientar la búsqueda

Senior Frontend Engineer · Frontend Product Engineer · AI Product Engineer · Design Engineer · Frontend Engineer, AI Applications.

Para cada postulación, elegí la demo que mejor muestre el requisito central del puesto. Distinguí una simulación de una integración real y registrá únicamente resultados medidos.
