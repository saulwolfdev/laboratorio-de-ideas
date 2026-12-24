# Norte Tecnológico 2027

[Escuchar los tres volúmenes y las ampliaciones](https://laboratorio-de-ideas.netlify.app/norte-tecnologico#escuchar-norte)

**Nuestro Norte Tecnológico 2027 queda definido como Frontend Product Engineer especializado en inteligencia artificial aplicada y Design Engineering.**

El objetivo final es que puedas entender un problema, diseñar la solución, construir el producto, integrar inteligencia artificial y demostrar su impacto real.

[Auditoría de los 70 capítulos](#auditoria-2027) · [C. Inteligencia artificial aplicada](#c-inteligencia-artificial-aplicada) · [Puestos de trabajo](#roles-para-orientar-la-búsqueda)



[Volumen III · 43 capítulos, audio y práctica](../volumen-3/)


## Senior Frontend Product Engineer con IA

Quiero detectar dónde se traba una persona, diseñar la interacción y construirla en React y TypeScript hasta poder medir si resolvió el problema. Mi especialidad combina UX/UI, sistemas de diseño e IA aplicada al producto.

La referencia es Product Design Engineer en Tellos. Para practicar ese recorrido, tomá una sola decisión de compra y seguí sus consecuencias desde el primer boceto en Figma hasta el comportamiento en producción.

[Primer ticket de GIRA](https://laboratorio-de-ideas.netlify.app/labs/#trabajo) · [Roadmap de 20 días](../03-product-design-frontend/) · [Plan de 30 días](#plan-de-30-días) · [Grupos A, B, C y D](#roles-para-orientar-la-búsqueda) · [Qué es fundamental](#qué-es-fundamental-en-2027)

[Prioridades de IA aplicada](#c-inteligencia-artificial-aplicada) · [Backend](#d-backend-para-product-engineers) · [Cloud](#e-cloud-y-producción) · [Producto](#f-producto-y-negocio) · [Ejercicios fundamentales](#qué-es-fundamental-en-2027)

### Frontend Product Engineer · IA y sistemas de diseño

Diseño de producto, React y arquitectura de aplicaciones inteligentes. El objetivo es poder seguir una decisión desde la necesidad de la persona hasta el dato que la interfaz presenta, explicar cómo se obtuvo y demostrar qué ocurre cuando falla.

## Mapa de conocimientos por puesto

Las letras de este mapa distinguen áreas de estudio. Los grupos laborales A, B, C y D clasifican oportunidades. Por ejemplo, el puesto de Tellos pertenece al grupo A y sirve para practicar las áreas de frontend, diseño, IA y producto.

Las prioridades orientan el estudio para el perfil de Frontend Product Engineer con IA. Los ejercicios son propuestas de portfolio basadas en las búsquedas analizadas en diciembre de 2026. Cada empresa puede pedir una combinación distinta.

### A. Frontend Engineering

| Conocimiento | Prioridad |
|---|---|
| JavaScript moderno | 🔴 Fundamental |
| TypeScript avanzado | 🔴 Fundamental |
| React avanzado | 🔴 Fundamental |
| Next.js | 🔴 Fundamental |
| HTML semántico y CSS moderno | 🔴 Fundamental |
| Tailwind CSS | 🔴 Fundamental |
| Arquitectura de componentes | 🔴 Fundamental |
| Rendimiento y accesibilidad | 🔴 Fundamental |
| Vitest y Playwright | 🔴 Fundamental |
| TanStack Query | 🟠 Alta |
| Zustand | 🟠 Alta |
| React Hook Form + Zod | 🟠 Alta |

Tellos, Profound y FinStrat · Construí el selector de GIRA en React y TypeScript. Simulá dos cambios de cantidad en rápida sucesión. Si la respuesta más vieja llega última, el total debe seguir mostrando la selección más reciente. Guardá una prueba que reproduzca el error y otra que valide la corrección.

### B. UX/UI y Design Engineering

Pairs, LA NACION y Xometry · Armá una ficha que conecte cada variable de Figma con su token semántico, la propiedad de React y una historia de Storybook. Usá Atomic Design para identificar qué pieza se comparte entre la tarjeta y el carrito. Compará el comportamiento con teclado, con zoom y con movimiento reducido.

Darwoft y Chelsea Labs · Agregá una historia para una interpretación dudosa y otra para una sugerencia rechazada. Al corregir la unidad, conservá el producto seleccionado y devolvé el foco al control adecuado. Documentá qué interacción resolviste con Radix o shadcn/ui y qué regla pertenece al producto.

### C. Inteligencia artificial aplicada

| Conocimiento | Prioridad |
|---|---|
| Fundamentos de IA y LLM | 🔴 Fundamental |
| Tokens y ventanas de contexto | 🔴 Fundamental |
| Prompt Engineering | 🔴 Fundamental |
| Context Engineering | 🔴 Fundamental |
| Structured Outputs | 🔴 Fundamental |
| Function Calling / Tool Calling | 🔴 Fundamental |
| Streaming | 🔴 Fundamental |
| Vercel AI SDK | 🟠 Alta |
| Embeddings | 🟠 Alta |
| RAG | 🟠 Alta |
| MCP | 🟠 Alta |
| Arquitectura de agentes | 🟠 Alta |
| Evaluación automatizada | 🟠 Alta |
| Harness Engineering | 🟠 Alta |
| Sistemas multiagente | 🟡 Posterior |
| Fine-tuning | 🟡 Posterior |
| Entrenamiento de modelos | ⚪ Opcional |

🔴 Fundamental · Para una demo orientada a Tellos o JBK, probá tres entradas en GIRA. «Doce unidades» permite calcular una propuesta, «doce» exige una aclaración y «cancelar» debe detener la operación. Mostrá la salida estructurada, la herramienta invocada y el estado final del carrito. Interrumpí también la respuesta mientras llega por streaming.

🟠 Alta · Para acercarte a 3Y Health y Nubank, construí un asistente que encuentre componentes del sistema de diseño. Compará búsqueda por nombre con embeddings y RAG. Exponé una consulta de solo lectura mediante MCP. Delimitá las herramientas del agente y automatizá la evaluación con preguntas cuya respuesta ya conozcas. Podés usar Vercel AI SDK para la integración y mantener las pruebas independientes del proveedor.

🟡 Posterior · Antes de dividir el trabajo entre agentes, registrá dónde falla uno solo. Antes de probar fine-tuning, compará instrucciones y contexto con los mismos casos. Documentá si el problema persiste y cuánto costaría resolverlo.

⚪ Opcional · Para este perfil alcanza con integrar y evaluar un modelo existente. Reservá el entrenamiento de modelos para una especialización que lo requiera.

### D. Backend para Product Engineers

Techunting y Selenios · Implementá una consulta de stock con Node.js, Express y una API REST. Desde React usá Fetch para distinguir un error HTTP de una interrupción de red. Verificá la identidad del usuario y su permiso sobre el carrito antes de escribir.

Persistí el pedido en PostgreSQL con SQL y, si aporta claridad, Prisma o Drizzle. Compará cómo representarías ese pedido en MongoDB. Simulá un webhook repetido y demostrá que se registra una sola operación. Si la integración requiere trabajo asíncrono, ensayá una cola con Redis y un límite de reintentos.

### E. Cloud y producción

Pomelo y CRAFTLabs · Prepará un flujo de CI/CD en GitHub Actions que ejecute pruebas antes de publicar. Elegí un destino de despliegue, como Vercel, AWS o GCP. Documentá cuándo te serviría Docker. Simulá una falla del proveedor de IA y comprobá que el selector manual siga funcionando.

Mostrá cómo detectarías el incidente con registros y monitoreo, qué secretos protegés, cuánto cuesta cada propuesta aceptada y cómo volverías a la versión anterior. Para el ejercicio de costos, dividí el gasto total de las consultas por las propuestas aceptadas. Si nadie aceptó, informá el gasto y cero aceptaciones.

### F. Producto y negocio

FX Replay, Zubale y Mercado Libre · Partí de una hipótesis comprobable. Si mostramos las unidades junto a los packs, más personas elegirán la cantidad correcta al primer intento. Compará primero las dos etiquetas y recién después agregá la sugerencia de IA. Así podés separar el efecto del diseño del efecto de la automatización.

Prepará una ficha para entrevista con la hipótesis, el prototipo, el cambio de código, las pruebas y la decisión que tomarías según los resultados. Diferenciá una simulación de una medición con usuarios. Si todavía no tenés resultados, explicitá qué medirías.

## Qué es fundamental en 2027

El objetivo es poder tomar una funcionalidad completa, desde entender el problema hasta medir el uso. El grupo A orienta las postulaciones de hoy. El B indica cómo ampliar tu autonomía técnica. El C aporta criterios de UX para trabajar con IA desde el primer prototipo. El D marca especializaciones que podés postergar.

### Fundamentos de frontend

**JavaScript moderno, TypeScript avanzado, React avanzado y Next.js.** En GIRA, modelá por separado el pedido en borrador y el carrito confirmado. Si el usuario cambia de producto, una respuesta tardía debe conservar la selección más reciente. Explicá qué se ejecuta en el cliente y qué valida el servidor.

**HTML semántico, CSS moderno, Tailwind CSS y arquitectura de componentes.** Armá el selector con botones accesibles. Separá el componente visual de la regla que calcula packs. Reutilizalo en la tarjeta y el carrito sin duplicar el cálculo.

**Rendimiento, accesibilidad, Vitest y Playwright.** Medí la respuesta del selector, probá el cálculo en aislamiento y completá una compra con teclado. Verificá qué escucha quien usa un lector de pantalla al cambiar la cantidad.

### Fundamentos de IA aplicada

**LLM, tokens y ventanas de contexto.** Un modelo de lenguaje procesa fragmentos de texto llamados tokens. Su ventana limita la información que puede considerar en una interacción. Probá qué ocurre si omitís el tamaño del pack. El sistema debe consultar el catálogo o pedir información antes de proponer una cantidad.

**Prompt Engineering y Context Engineering.** El pedido al modelo define la tarea. El contexto aporta datos, reglas y ejemplos. Mantené fija la instrucción «interpretá la cantidad» y cambiá el catálogo de seis a cuatro unidades por pack. Para doce unidades, la propuesta debe pasar de dos a tres packs.

**Structured Outputs, Function Calling y Streaming.** Pedí una salida estructurada con cantidad y unidad, validala en TypeScript y permití que el modelo solicite una consulta al catálogo. Mientras llega la respuesta por partes, mostrale el progreso al usuario. Una respuesta incompleta nunca debe habilitar la confirmación.

### Producto, diseño e integración

**Product Discovery y Product Analytics.** Observá primero cómo interpreta la gente la palabra «pack». Después medí cuántas compras se completan con la cantidad correcta. Registrá también correcciones y abandonos para detectar una mejora aparente en la conversión que oculte errores.

**Design Engineering.** Seguí una variable semántica desde Figma hasta un token en código y una historia en Storybook. Usá Atomic Design para razonar sobre composición. Revisá si Radix o shadcn/ui ya resuelven la interacción, el foco y el movimiento. Explorá Figma API o MCP cuando necesites automatizar esa comparación.

**Backend y producción.** Empezá por HTTP, Fetch, REST, Node.js, Express, autenticación, errores y reintentos. Practicá SQL con PostgreSQL y compará el mismo pedido con MongoDB. Probá un webhook duplicado sin duplicar la compra. Incorporá colas o Redis cuando puedas explicar el problema que resuelven.

### Seis prioridades de UX para IA

**AI UX.** Mostrá qué entendió la IA. Si leyó «doce unidades», dejá esa interpretación visible y editable.

**Agentic UX.** Diferenciá las acciones del asistente. Consultar stock, proponer una cantidad y modificar el carrito requieren mensajes y permisos distintos.

**Generative UI.** Hacé que una respuesta validada seleccione entre componentes conocidos. Ante una unidad ambigua, presentá un selector en lugar de una tarjeta de confirmación.

**Human-in-the-loop.** La persona puede revisar, corregir o cancelar antes de que el sistema ejecute la acción. Probá que cancelar deje el carrito intacto.

**AI Design Systems.** Documentá estados reutilizables para interpretar, pedir aclaraciones, esperar aprobación, ejecutar y recuperar errores. Probá cada estado en Storybook.

**Design to Code.** Compará el prototipo y el componente en React. Verificá tokens, tamaños, foco y comportamiento cuando el texto ocupa dos líneas.

### Cómo pasar de una demo a producción

En el desarrollo asistido por IA (AI-Augmented Engineering), escribí primero una especificación comprobable (Spec-Driven Development). Prepará las herramientas, permisos y pruebas que guían al agente (Harness Engineering). Usá como criterio que «quiero doce» deje el carrito sin cambios hasta aclarar la unidad.

En el producto con IA (AI Product Engineering), repetí los casos de prueba con cada cambio de modelo o contexto (AI Evals). Registrá errores, latencia y costo por operación (AI Observability). Para practicar Production Engineering, automatizá las pruebas en CI/CD, separá los secretos del código y ensayá cómo volver a la versión anterior.

Tu aporte desde AI Design Engineering es convertir esos resultados en decisiones de interfaz. Si el modelo confunde unidades y packs, probá mostrar ambas cantidades y medí si bajan las correcciones.

![GIRA en cinco pasos, desde observar la compra hasta medir los errores de cantidad](../roadmap/norte-2027.svg)

### GIRA · ¿Dos packs o doce unidades?

Imaginá que alguien escribe «quiero doce» y el catálogo ofrece packs de seis. Es un ejemplo de práctica con datos ficticios. Si el pedido se interpreta como doce packs, el carrito termina con 72 unidades. Antes de diseñar los botones, preguntá qué cantidad espera recibir la persona.

### Del boceto a la prueba

**Producto y UX/UI.** Compará dos prototipos con el mismo precio y el mismo producto. En uno mostrá «2 packs» y en el otro «2 packs × 6 = 12 unidades». Pedí que armen una compra de doce unidades y que expliquen qué recibirán. Registrá la primera respuesta antes de dar pistas.

**Design Engineering.** Buscá el botón, el selector y los estilos en Figma y Storybook. Vinculá cada estado con sus componentes de React y sus tokens de diseño. Documentá qué falta. Confirmá con producto qué ocurre al restar el último pack y si se permite una compra parcial.

**Frontend.** Separá la cantidad solicitada de la confirmada por el servidor. Si la persona cambia de producto mientras espera, descartá la respuesta anterior. Probá el selector con teclado y verificá que el lector de pantalla anuncie tanto packs como unidades.

**IA aplicada.** Usá el modelo para interpretar el pedido escrito. El código calcula las equivalencias con datos del catálogo. Si el pedido llega por botones, alcanza con el cálculo. Conservá ese camino manual cuando falle el modelo.

### Tres pruebas antes de publicar

**«Quiero doce unidades».** Con seis unidades por pack, proponé dos packs. Antes de modificar el carrito, mostrá el total, pedí confirmación y revalidá precio y stock en el servidor.

**«Quiero doce».** Preguntá si se refiere a packs o unidades. El carrito debe quedar igual. Una prueba automática debe verificar que todavía no se llamó a la operación de compra.

**«Quiero trece unidades».** Si solo se venden packs cerrados de seis, explicá por qué la cantidad exacta es imposible. Ofrecé doce o dieciocho si hay disponibilidad y dejá que la persona elija.

### Cómo demostrar que mejoró

Medí cuántas personas llegan a la cantidad correcta al primer intento sobre el total que inició la tarea en cada variante. Informá los conteos y las condiciones de la prueba. Si mejora la comprensión con la etiqueta, probá después si interpretar texto aporta algo más. Medí por separado los pedidos ambiguos que la IA convirtió en una propuesta sin consultar.

### GIRA AI · Asistente para el equipo de diseño

Probá también la IA del lado de quien construye el producto. Dale al asistente la tarea «agregá un selector de packs». Pedile que cite la ruta del componente, el token, la historia y la regla comercial que respaldan su propuesta. Si falta la regla del último pack, debe dejarla pendiente y pedir una decisión.

Empezá con archivos seleccionados a mano. Si el sistema crece, compará esa base con recuperación de documentos por nombre y por significado (RAG). Usá MCP para conectar herramientas de consulta cuando necesites reutilizarlas. Evaluá ambas versiones con los mismos pedidos y contá referencias inventadas, componentes duplicados y pruebas fallidas. Revisá la propuesta antes de generar el cambio en React.

### Ruta 2027 · Qué mostrar en cada etapa

**Primer trimestre · Interacción.** Entregá el selector accesible, un prototipo comparativo y las historias de estados. Empezá por el primer ticket de GIRA y usá el plan de 30 días para repasar lo que te falte.

**Segundo trimestre · Producto.** Conectá el carrito al servicio, reproducí un cambio de stock y grabá cómo se recupera la interfaz. Identificá qué datos siguen simulados.

**Tercer trimestre · IA aplicada.** Compará el flujo manual con la entrada por texto. Publicá los casos de prueba, los errores y una decisión razonada sobre mantener o retirar la función.

**Cuarto trimestre · Producción y portfolio.** Mostrá una versión desplegada con pruebas automáticas, seguimiento de errores y una forma de volver a la versión anterior. Contá qué cambiaste después de observar el uso. Si solo hiciste pruebas de prototipo, indicá ese alcance.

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

<a id="auditoria-2027"></a>

## Auditoría 2027 · Tres volúmenes y 70 capítulos

Revisión de contenidos por títulos, apartados y términos técnicos en los 70 capítulos y las [nueve ampliaciones](../ampliaciones/). Los enlaces llevan a las lecturas existentes. Las consignas proponen cómo aplicar lo aprendido a los puestos analizados. La revisión no incluye ejecutar los proyectos ni evaluar los audios.

### Volumen I · Fundamentos

**Computación, reglas y aprendizaje** · [1](../introduccion-a-la-ia/Norte-01.md) · [2](../introduccion-a-la-ia/Norte-02.md) · [3](../introduccion-a-la-ia/Norte-03.md)  
Separá las reglas de compra del problema de interpretar lenguaje. Entrenar un modelo queda como práctica opcional.

**Tokens, embeddings, atención y LLM** · [4](../introduccion-a-la-ia/Norte-04.md) · [5](../introduccion-a-la-ia/Norte-05.md) · [6](../introduccion-a-la-ia/Norte-06.md) · [7](../introduccion-a-la-ia/Norte-07.md)  
Compará el contexto de dos catálogos. Reservá la ampliación 7 sobre fine-tuning para después de evaluar la solución base.

**RAG, herramientas, agentes y diseño** · [8](../introduccion-a-la-ia/Norte-08.md) · [9](../introduccion-a-la-ia/Norte-09.md) · [10](../introduccion-a-la-ia/Norte-10.md) · [11](../introduccion-a-la-ia/Norte-11.md) · [12](../introduccion-a-la-ia/Norte-12.md)  
Mostrá de qué documento salió una recomendación y qué consulta ejecutó el sistema.

### Volumen II · Ingeniería de aplicaciones con IA

**Arquitectura, recuperación y contexto** · [13](../introduccion-a-la-ia/Norte-13.md) · [14](../introduccion-a-la-ia/Norte-14.md) · [15](../introduccion-a-la-ia/Norte-15.md) · [16](../introduccion-a-la-ia/Norte-16.md)  
Comprobá con las ampliaciones 14 y 15 si el asistente encuentra el componente correcto y detecta evidencia insuficiente.

**Agentes, MCP, coordinación y memoria** · [17](../introduccion-a-la-ia/Norte-17.md) · [18](../introduccion-a-la-ia/Norte-18.md) · [19](../introduccion-a-la-ia/Norte-19.md) · [20](../introduccion-a-la-ia/Norte-20.md)  
Probá un agente con límite de intentos usando la ampliación 17. La coordinación del 19 queda para después.

**Automatización, permisos, evaluación y observabilidad** · [21](../introduccion-a-la-ia/Norte-21.md) · [22](../introduccion-a-la-ia/Norte-22.md) · [23](../introduccion-a-la-ia/Norte-23.md) · [24](../introduccion-a-la-ia/Norte-24.md)  
Usá las ampliaciones 21 y 23 para detectar una respuesta correcta que se obtuvo con una acción indebida.

**Diseño, publicación y proyecto Lumbre** · [25](../introduccion-a-la-ia/Norte-25.md) · [26](../introduccion-a-la-ia/Norte-26.md) · [27](../introduccion-a-la-ia/Norte-27.md)  
Presentá la misma decisión en Figma, React y una prueba de aceptación.

### Volumen III · Frontend Product Engineering

**JavaScript, TypeScript, React y Next.js** · [28](../volumen-3/md/28.md) · [29](../volumen-3/md/29.md) · [30](../volumen-3/md/30.md) · [31](../volumen-3/md/31.md) · [32](../volumen-3/md/32.md) · [33](../volumen-3/md/33.md) · [34](../volumen-3/md/34.md)  
El 32 compara TanStack Query y Zustand. Sumá el formulario de abajo para cuidar el borrador cuando cambie el stock.

**Sistema de diseño, tokens, Storybook y accesibilidad** · [35](../volumen-3/md/35.md) · [36](../volumen-3/md/36.md) · [37](../volumen-3/md/37.md) · [38](../volumen-3/md/38.md) · [39](../volumen-3/md/39.md) · [40](../volumen-3/md/40.md) · [41](../volumen-3/md/41.md) · [42](../volumen-3/md/42.md)  
Relacioná una variable de Figma con una historia de error accesible y la ficha del componente para agentes.

**Autonomía, prompts, contexto y especificaciones** · [43](../volumen-3/md/43.md) · [44](../volumen-3/md/44.md) · [45](../volumen-3/md/45.md) · [46](../volumen-3/md/46.md) · [47](../volumen-3/md/47.md)  
Reutilizá las ampliaciones 44, 46 y 47 para optimizar instrucciones, configurar el entorno del agente y verificar el cambio.

**Skills, MCP, orquestación y portabilidad** · [48](../volumen-3/md/48.md) · [49](../volumen-3/md/49.md) · [50](../volumen-3/md/50.md) · [51](../volumen-3/md/51.md)  
Repetí un pedido con otro asistente. Compará el resultado contra las mismas reglas antes de sumar agentes.

**Contrato, streaming, Generative UI y UX de IA** · [52](../volumen-3/md/52.md) · [53](../volumen-3/md/53.md) · [54](../volumen-3/md/54.md) · [55](../volumen-3/md/55.md)  
El 53 aborda streaming mediante entregas parciales y cancelación. El 54 restringe los componentes. En el 55 probá si el usuario entiende una sugerencia incierta.

**Persistencia, voz, permisos y costos** · [56](../volumen-3/md/56.md) · [57](../volumen-3/md/57.md) · [58](../volumen-3/md/58.md)  
Comprobá que una transcripción errónea se pueda corregir antes de escribir en la base de datos.

**Calidad, pruebas y producción** · [59](../volumen-3/md/59.md) · [60](../volumen-3/md/60.md) · [61](../volumen-3/md/61.md) · [62](../volumen-3/md/62.md) · [63](../volumen-3/md/63.md) · [64](../volumen-3/md/64.md)  
Automatizá el cálculo en el 60 con Vitest y la interacción en el 61 con Playwright. Medí la espera y ensayá la recuperación.

**Discovery, arquitectura, portfolio y entrega** · [65](../volumen-3/md/65.md) · [66](../volumen-3/md/66.md) · [67](../volumen-3/md/67.md) · [68](../volumen-3/md/68.md) · [69](../volumen-3/md/69.md) · [70](../volumen-3/md/70.md)  
Conectá la pregunta del 65 con la demo del 70. Usá los capítulos intermedios para defender la decisión en una entrevista.

### Práctica complementaria · El stock cambió mientras escribías

FinStrat y FX Replay · Aplicá los capítulos 29, 32, 41, 60 y 61 al mismo formulario. En un catálogo ficticio quedan cinco packs. La persona escribe cuatro y, antes de confirmar, el servidor informa que quedan tres. ¿Qué debería conservar la interfaz?

Con React Hook Form conservá el borrador de cuatro packs. Con Zod validá que la cantidad sea un entero positivo. Separá esa regla estable del stock cambiante. Mostrá «Pediste 4 packs y quedan 3. Elegí otra cantidad» junto al campo y asociá el mensaje con aria-describedby. El servidor vuelve a validar la disponibilidad al confirmar.

En Vitest probá cero, decimales y una cantidad válida. En Playwright simulá la actualización de cinco a tres. Comprobá que el campo conserve el cuatro, que el total confirmado no cambie y que corregir a tres permita continuar. Para medir la experiencia, registrá cuántas personas logran corregir el pedido sin reiniciar la compra.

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

### Grupo A · Qué mostrar en cada entrevista

Estos puestos provienen del análisis laboral de diciembre de 2026. Las demostraciones son propuestas de práctica para el portfolio. La vigencia de las vacantes puede cambiar.

| Puesto de referencia | Evidencia sugerida |
|---|---|
| Tellos · Product Design Engineer | Explicá cómo una confusión al comprar cambió el prototipo, el código y la medición. |
| FX Replay · Product Engineer Frontend & Design | Mostrá el flujo completo y una decisión de producto que modificaste después de probarlo. |
| Profound · Design Engineer / Frontend Engineer | Compará Figma y React en móvil, escritorio y navegación por teclado. |
| Pairs · Senior Design Engineer | Mostrá cómo reutilizaste el selector en dos contextos y qué quedó fuera de su API. |
| FinStrat · Senior Software Engineer UI/UX | Reproducí una respuesta tardía y explicá cómo protegiste el estado de la interfaz. |
| JBK · AI-Driven Frontend Engineer | Enseñá el contexto que recibió el asistente y una sugerencia que descartaste con una prueba. |
| Mercado Libre · Technical Leader Frontend | Defendé una decisión de arquitectura, su costo y el plan de adopción para el equipo. |

### Grupo B · Nuestra evolución profesional

Estos roles orientan la segunda etapa de aprendizaje. Usá cada referencia para sumar una capacidad a GIRA y conservar el foco en frontend.

**Techunting · AI Product Engineer.** Conectá una API REST a PostgreSQL, desplegala en la nube y medí el resultado. Explicá qué delegaste en un agente de programación y cómo lo verificaste.

**Zubale · Product Engineer.** Elegí una métrica de negocio y hacete cargo de la funcionalidad completa, desde la hipótesis hasta el seguimiento del uso.

**3Y Health · AI Product Engineer.** Integrá React, Next.js y TypeScript con una herramienta MCP. Compará un agente con instrucciones sueltas y otro con pruebas y permisos definidos. Explorá Python para un servicio separado.

**Pomelo · Ssr IA Engineer.** Automatizá una tarea acotada con un modelo de lenguaje. Definí cuándo el agente debe detenerse, escalar a una persona o recuperarse de un error.

**Selenios · AI Product Engineer.** Diseñá una variante por voz usando Node.js, TypeScript y MongoDB. Antes de desplegar en AWS, probá qué ocurre si se transcribe mal la cantidad.

**Nubank · AI Engineer, Design.** Prototipá un asistente para diseño e investigación que vincule cada recomendación con un componente o una evidencia de usuario.

**Laburen · Full Stack Engineer.** La búsqueda figuraba cerrada en el análisis. Usala como práctica de Next.js, Node, PostgreSQL, Redis, MCP, RAG y streaming. Justificá qué piezas necesita realmente el caso.

### Grupo C · Diseño de producto con ingeniería e IA

**LA NACION · Lead UX Product Designer AI-first.** Convertí un flujo de Figma en un prototipo HTML funcional con IA y verificá que respete el sistema de diseño.

**Xometry · Senior Product Designer.** Pasá del diseño a un componente ejecutable. Mostrá qué corregiste del código generado al probarlo con datos reales o simulados.

**Darwoft · Lead Product Designer AI/UX/UI/Agentic.** Dibujá qué puede hacer el agente por su cuenta y dónde necesita intervención. Mostrá cómo se interrumpe una operación.

**Chelsea Labs · Product Designer.** Diseñá la revisión de una sugerencia incorrecta. Permití corregir la unidad sin perder el producto elegido y explicá cómo se gestionan excepciones.

### Grupo D · Especializaciones para más adelante

Durante los primeros meses de 2027, priorizá entregar una experiencia completa en React. De estas referencias conviene tomar prácticas concretas y reservar la especialización para cuando el producto la justifique.

**Azumo.** Practicá recuperación de documentos (RAG) y evaluación de respuestas con fuentes. Postergá la orquestación de varios agentes hasta medir dónde falla el flujo simple.

**Banco Macro.** Aplicá permisos, trazabilidad y controles desde el inicio. Dejá la arquitectura multiagente en Google Cloud para una etapa posterior.

**BookXchange.** Aprendé SQL para consultar pedidos y medir resultados. Profundizá Python y automatización de datos cuando una tarea del producto lo requiera.

**CRAFTLabs.** Usá integración y despliegue continuos para probar y publicar la aplicación. La infraestructura empresarial de datos y nube puede esperar.

Para cada postulación, elegí la demo que mejor muestre el requisito central del puesto. Distinguí una simulación de una integración real y registrá únicamente resultados medidos.
