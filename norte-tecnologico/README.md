# Norte Tecnológico

## Frontend Product Engineer con IA

Diseño de producto, React y arquitectura de aplicaciones inteligentes. El objetivo es poder seguir una decisión desde la necesidad de la persona hasta el dato que la interfaz presenta, explicar cómo se obtuvo y demostrar qué ocurre cuando falla.

![Evolución desde diseño gráfico hasta Frontend Product Engineer con IA](perfil.svg)

## Arquitectura que quiero dominar

![De la interfaz al BFF y la orquestación de IA](arquitectura.svg)

Si pregunto por el stock desde una tarjeta de GIRA, React ya conoce el producto y el BFF puede consultar el inventario directamente. Si describo una compra con varias restricciones, la capa de IA puede traducir mi pedido a filtros. El catálogo sigue determinando qué productos están disponibles.

[Explorar el mapa completo](../introduccion-a-la-ia/Graficos.md#figura-14) · [Ir al plan de estudio](https://laboratorio-de-ideas.netlify.app/norte-tecnologico#plan-de-30-días)

## Stack de trabajo

| Área | Herramientas | Qué demostrar |
|---|---|---|
| Frontend | JavaScript, React, TypeScript, Next.js, TanStack Query, Zustand | Separar estado de interfaz y datos remotos. |
| Diseño | Figma, variables, Storybook, Tailwind, Radix y shadcn/ui | Pasar de un token semántico a un componente probado. |
| Integración | Node.js, Express, REST, BFF, PostgreSQL, Supabase y Vercel AI SDK | Diseñar contratos, permisos y recuperación de errores. |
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
