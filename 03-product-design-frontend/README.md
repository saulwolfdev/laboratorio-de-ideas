# 03 · Product Design y Frontend Senior en un mismo flujo

[Empezá en APRENDIZAJE · Chat, mapa, Figma y ejercicio guiado](APRENDIZAJE.md)

Si el lunes te sumás a un equipo, tu primera tarea es entender qué decisión necesita el equipo y qué evidencia tenés. Usá GIRA como práctica local. En otro trabajo reemplazá sus reglas, rutas y referencias por las del producto real.

| Tiempo disponible | Qué hacer | Qué mostrar al cierre |
| --- | --- | --- |
| 1 semana | Días 1 a 5 | Una interacción de alta fidelidad comparada con la interfaz actual |
| 3 semanas | Días 1 a 15 | Un cambio aprobado en React y Next.js, con historias y pruebas |
| 1 mes | Días 1 a 20, cuatro semanas laborales | Flujo completo revisado, evidencia de uso y entrega al equipo |

Son recorridos acumulativos. Si ya dominás una tarea, demostrá su criterio de salida y avanzá. Reservá cada día un bloque para practicar sin asistencia, otro para revisar con Codex y un cierre para registrar evidencia. Las etapas de escritura requieren el alcance aprobado. Sin autorización, trabajá con las historias existentes y prepará la especificación pendiente.

**Accesos** · [Ocho prompts para Codex](figma-prompts.md) · [Práctica de React y TypeScript](../02-conceptos-locales/README.md) · Entorno local de GIRA (Gira-App/docs/vscode.md)

## Lunes por la mañana

1. **Primeros 30 minutos.** Pedí el objetivo del sprint, el problema reportado, el archivo Figma vigente, la biblioteca, el ticket y quién aprueba. Preguntá qué errores cuestan dinero y qué comportamiento debe conservarse.
2. **Siguientes 45 minutos.** Recorré la compra como cliente. Registrá dónde elegís tamaño, dónde sumás cantidad y cuándo cambia el importe. Guardá una captura del punto de partida con ancho y estado.
3. **Antes del mediodía.** Escribí una hipótesis comprobable. En GIRA, probá si alguien puede pedir dos packs x3 y explicar qué paga por envases antes de confirmar. Anotá qué observaste y qué todavía suponés.
4. **Cierre del día.** Compartí con el equipo el problema, dos alternativas, su costo, una recomendación y la decisión que necesitás. Elegí una señal de éxito y una de riesgo. Por ejemplo, completar la selección sin ayuda y detectar errores al interpretar el total. No inventes una línea base.

## Semana 1 · De la necesidad al prototipo de alta fidelidad

| Día | Cómo practicar | Evidencia de salida |
| --- | --- | --- |
| 1 · Producto | Seguí la agenda del lunes y ejecutá el prompt 01 o retomá GIRA en 02 | Brief de una página y preguntas abiertas |
| 2 · UX | Dibujá el recorrido normal y el de stock insuficiente. Compará agregar directo con abrir detalle. Resolvé D01–D09 con quien decide | Diagrama y decisiones con motivos |
| 3 · Sistema | Ejecutá 03. Compará una instancia de Figma con la historia Disponible. Rastreá precio, foto, color y espaciado hasta su fuente | Mapa de propiedades y faltantes |
| 4 · Figma | Con aprobación, aplicá 04 y 05 siguiendo la práctica de abajo. Probá la tarjeta dentro de la grilla real | Nodo editable y prototipo navegable |
| 5 · Revisión | Ejecutá 06. Pedí a alguien que agregue, corrija y explique el total sin darle pistas | Demo de cinco minutos, hallazgos y próximos cambios |

### Cómo construir alta fidelidad en Figma

1. Abrí el enlace al nodo de referencia. En el panel de capas distinguí instancia, componente principal y frame. Revisá la biblioteca habilitada y las variables vinculadas. Trabajá en el espacio acordado, conservando el original.
2. Insertá una instancia desde Assets si existe. Si falta y se autorizó crearla, armá un frame con foto, información y acciones. Usá Auto Layout con Shift+A en cada grupo que deba redistribuirse. Tomá separación, padding, radios y estilos de las referencias verificadas.
3. Probá Fill container para el bloque que ocupa el espacio restante y Hug contents para contenido que crece con el texto. Redimensioná el contenedor padre. Si el precio empuja el contador fuera del frame, revisá el ancho del grupo de texto y el ajuste de línea antes de reducir la tipografía.
4. Vinculá variables semánticas y estilos. Conservá el precio y el nombre como texto editable y la foto como recurso reemplazable. Verificá recorte, sombra y superposición sobre el fondo real. Si un valor no tiene fuente, registralo como pendiente.
5. Exponé propiedades de texto y de intercambio de instancia cuando correspondan. Reservá variantes para diferencias de estado. En Prototype conectá las transiciones aprobadas con Change to cuando sean variantes del mismo conjunto. Usá ejemplos representativos para cantidades y errores.
6. En Present probá primera suma, segunda suma, resta y recuperación. Cambiá el producto y estirá el frame. Revisá que se mantengan vínculos y jerarquía. El prototipo simula el flujo. El cálculo del stock y la persistencia se prueban en la app.

## Semana 2 · Del nodo a React y Storybook

| Día | Cómo practicar | Evidencia de salida |
| --- | --- | --- |
| 6 · Entorno | En Gira-App revisá Node y dependencias según la guía local. Iniciá npm run dev y npm run storybook en terminales separadas | App en localhost:3000 e historias en localhost:6006 |
| 7 · React | Abrí GIRA/Producto/Pack. Compará Disponible y SinStock. Seguí los argumentos hasta ProductCard. Explicá qué recibe, qué deriva y qué acción delega | Tabla de propiedades, eventos y responsable del estado |
| 8 · TypeScript | Separá tamaño permitido, cantidad y disponibilidad. Recorré addPack y updateCartLine. Identificá qué combinaciones serían inválidas | Contrato de componente y casos límite |
| 9 · Implementación | Con aprobación ejecutá 07 para el alcance acordado. Reutilizá Stepper y separá navegación de botones. Modelá estados con historias aisladas | Cambio local revisable e historias reproducibles |
| 10 · Accesibilidad | Usá Tab, Enter y Espacio. Comprobá el nombre de cada acción, foco tras eliminar, lectura del error y zoom | Registro de pruebas y defectos corregidos o pendientes |

## Semana 3 · Next.js e integración real

| Día | Cómo practicar | Evidencia de salida |
| --- | --- | --- |
| 11 · App Router | Seguí /combos/ desde src/app hasta la UI comercial. Marcá dónde se necesita navegador, eventos o almacenamiento y qué puede renderizar el servidor | Mapa de responsabilidades y límite cliente/servidor |
| 12 · Estado | Compará carga inicial, hidratación, recarga y navegación al carrito. Revisá que no se muestre un cero engañoso antes de leer la sesión | Recorrido con el mismo carrito y sin duplicar estado |
| 13 · Negocio | Probá dos x3 frente a un x6, envases parciales, último pack, stock compartido y local cerrado | Matriz con importes esperados y observados |
| 14 · Calidad | En el proyecto autorizado ejecutá npm run lint, npm run typecheck, npm test, npm run build-storybook y npm run build. Separá fallos preexistentes | Resultado de cada comando y reproducción de fallos |
| 15 · Entrega | Ejecutá 08 con el mismo ancho y datos en Figma, Storybook y Next.js. Mostrá el recorrido en móvil y escritorio | Comparación, diferencias justificadas y borrador de revisión técnica |

## Semana 4 · Criterio senior y seguimiento

| Día | Cómo practicar | Evidencia de salida |
| --- | --- | --- |
| 16 · Investigación | Observá a usuarios disponibles con la misma tarea. Separá cita, conducta e interpretación. Sin participantes, registrá una revisión experta como tal | Hallazgos priorizados por impacto y evidencia |
| 17 · Iteración | Elegí el problema de mayor impacto. Compará dos soluciones por comprensión, accesibilidad, esfuerzo y riesgo comercial | Decisión argumentada y alcance de revisión |
| 18 · Rendimiento | Medí carga de imágenes, saltos de diseño y respuesta del contador con las mismas condiciones antes y después | Mediciones reproducibles y límites del entorno |
| 19 · Sistema | Revisá si el cambio sirve en Home y combos. Documentá variantes, usos incorrectos y divergencias entre diseño y código | Ficha de componente y responsable de mantenimiento |
| 20 · Presentación | Mostrá problema, alternativa descartada, prototipo, interfaz, pruebas y pendientes. Explicá cómo revertir el cambio y qué medir después | Caso de estudio y plan de seguimiento sin atribuir impacto no medido |

## Cómo mantener Figma y código conectados

Para cada cambio conservá una fila como esta. Las rutas de Gira-App identifican archivos en el proyecto de práctica.

| Nodo Figma y versión | React | Historia | Ruta | Fuente de verdad |
| --- | --- | --- | --- | --- |
| Pendiente de enlace | ProductCard (Gira-App/src/components/composite/product-card.tsx) | GIRA/Producto/Pack → Disponible (Gira-App/stories/product-card.stories.tsx) | / | Tokens (Gira-App/design-system/tokens/) y diseño aprobado |
| Pendiente de enlace | Stepper y Cart (Gira-App/src/features/commerce/commerce-ui.tsx) | Revisar cobertura comercial (Gira-App/stories/commerce.stories.tsx) | /carrito/ | Reglas del carrito (Gira-App/src/features/commerce/cart-state.ts) |

- **Figma → código.** Copiá el enlace a la selección, anotá versión y estado, consultá Code Connect si hay mapeo y contrastá la captura con la historia. Confirmá que las propiedades tienen el mismo significado. Un nombre parecido no prueba equivalencia.
- **Código → Figma.** Identificá el cambio aprobado, vinculá la historia y actualizá solo el nodo autorizado. Compará propiedades, variables y captura. Si las dos fuentes cambiaron, presentá ambas diferencias antes de sobrescribir.
- **Sin Code Connect.** Conservá esta tabla con URL del nodo, ruta del archivo, historia, commit, responsable y fecha de revisión. No presupongas sincronización automática. Publicar mapeos o bibliotecas requiere autorización.

## Prompt de acompañamiento diario

> Actuá como mi mentor Senior Product Designer y Frontend React/Next. Leé laboratorio-de-ideas/03-product-design-frontend/README.md. Hoy hago el día [número] del recorrido [1 semana, 3 semanas o 1 mes]. Tengo [tiempo]. Empezá con una pregunta de diagnóstico y una tarea basada en [ticket o GIRA]. Esperá mi intento antes de dar la solución. Revisá mi evidencia como en una crítica de diseño y una revisión técnica. Pedime que explique una decisión, un riesgo y cómo lo probaría. Cerrá con lo demostrado, lo pendiente y el próximo ejercicio. Solo lectura hasta que autorice cambios.

**Ficha de cierre diario** · Día y objetivo [ ] · Evidencia o enlace [ ] · Decisión y alternativa descartada [ ] · Prueba y resultado [ ] · Bloqueo [ ] · Qué retomar mañana [ ].
