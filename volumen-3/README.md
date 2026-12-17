# Volumen III · Frontend Product Engineering con IA

[Ir al taller de GIRA](#taller) · [Abrir la práctica en React](https://laboratorio-de-ideas.netlify.app/practica/?tokens) · [Norte Tecnológico](https://laboratorio-de-ideas.netlify.app/norte-tecnologico)

Norte Tecnológico marca tu objetivo profesional y organiza el mes. El volumen I explica los fundamentos. El II enseña cómo conectar modelos, datos y herramientas. En el III vas a tomar una decisión de producto, convertirla en código y reunir evidencia de que funciona. El resultado de cada práctica debería poder mostrarse en una entrevista.

**Primera entrega.** Están disponibles el programa de 43 capítulos y el taller inicial de los bloques II y III. Los títulos numerados son el plan de desarrollo de la obra. La numeración continúa después de Lumbre. Podés empezar por el taller sin volver a estudiar React desde cero.

## Seis bloques y seis entregas

### I · JavaScript y React a partir de problemas reales

28. **JavaScript moderno.** Arrays, objetos, funciones, eventos, closures y promesas. Reproducí dos consultas que llegan en orden inverso.
29. **TypeScript y validación.** Uniones, genéricos y esquemas con Zod. Detectá una respuesta que inventa campos.
30. **Renderizado de React.** Identidad, claves, reconciliación y Fiber. Averiguá por qué un cambio de orden mueve la cantidad al producto equivocado.
31. **Composición.** Props, callbacks y hooks. Separá la tarjeta de las decisiones del carrito.
32. **Estado y datos remotos.** Compará Context, Zustand y TanStack Query al actualizar stock.
33. **Next.js.** Servidor, cliente, hidratación, caché, streaming y acciones. Decidí dónde consultar el catálogo.
34. **Arquitectura por funcionalidades.** Sustituí el proveedor de datos sin reescribir la vista.

Entrega de GIRA: un carrito que conserva la selección correcta bajo cambios de orden y latencia.

### II · Design Engineering y sistemas de diseño

35. **Del signo a la interacción.** Convertí jerarquía, contraste y proximidad en decisiones verificables.
36. **Inventario y gobierno.** Detectá duplicados, definí responsables y decidí cuándo crear una variante.
37. **Design tokens.** Construí primitivas, roles semánticos, alias y temas claro y oscuro.
38. **Tailwind, Radix y shadcn/ui.** Adaptá una primitiva al sistema y verificá el foco al cerrar un diálogo.
39. **Storybook.** Documentá estados extremos y escribí una prueba de interacción.
40. **Figma y código.** Rastreá una variable hasta React, compará Code Connect y MCP y detectá divergencias.
41. **Accesibilidad.** Probá teclado, zoom, contraste, lectura y tamaños de pantalla.
42. **Catálogo para agentes.** Publicá las propiedades permitidas, ejemplos válidos y contraejemplos.

Entrega: una tarjeta reutilizable con dos temas, variantes y evidencia visual.

### III · Dirigir y revisar agentes de desarrollo

43. **Autonomía.** Decidí qué puede leer, editar o ejecutar el asistente.
44. **Prompts eficientes.** Compará encargos con la misma tarea y medí correcciones.
45. **Ingeniería de contexto.** Elegí qué archivos, restricciones y ejemplos aportar.
46. **Repositorio compartido.** Mantené reglas comunes y entradas delgadas para AGENTS.md y CLAUDE.md.
47. **Desarrollo por especificaciones.** Convertí una historia de usuario en casos de aceptación.
48. **Skills.** Empaquetá una revisión de componentes repetible con entradas y criterios de salida.
49. **MCP para desarrollo.** Consultá catálogos y documentación con permisos acotados.
50. **Orquestación.** Distribuí implementación y revisión, ordená dependencias y resolvé conflictos.
51. **Portabilidad.** Compará Codex, Claude Code y Antigravity sobre el mismo cambio cuando tengas acceso.

Entrega: un encargo reproducible, un cambio de código y una revisión independiente de la herramienta.

### IV · Construcción de productos con IA

52. **Arquitectura.** Conectá React y Next.js con un BFF en Node o Express y un adaptador de modelos.
53. **Vercel AI SDK.** Mostrá una respuesta progresiva y probá cancelación y errores.
54. **Generative UI.** Resolvé propuestas estructuradas con un registro cerrado de componentes.
55. **UX de la incertidumbre.** Diseñá revisión, corrección y recuperación ante datos insuficientes.
56. **Persistencia.** Empezá con MongoDB y compará Firebase, Supabase y PostgreSQL según la consulta.
57. **Voz, imágenes y agentes.** Convertí una petición en acciones revisables.
58. **Seguridad y costos.** Limitá permisos, llamadas, datos enviados y gasto por operación.

Entrega de Fraternity App: consultar cuotas ficticias y preparar borradores sin enviar mensajes.

### V · Calidad, infraestructura y entrega

59. **Git y GitHub.** Aislá cambios y defendé una revisión de código.
60. **Vitest y Testing Library.** Probá la regla y el comportamiento observable.
61. **Playwright.** Automatizá el recorrido completo y compará capturas por tema.
62. **Rendimiento.** Medí latencia y renderizados antes de optimizar.
63. **Cloud.** Seguí una petición desde DNS y CDN hasta la función y el almacenamiento.
64. **CI/CD y observabilidad.** Bloqueá una regresión y ensayá la recuperación del despliegue.

Entrega del Laboratorio de Ideas: una prueba que falla ante una regresión real y una versión recuperable.

### VI · Producto y trabajo

65. **Discovery.** Priorizá un problema observado y definí una medida de éxito.
66. **Decisiones de arquitectura.** Documentá costos, alternativas y condiciones para revisar la elección.
67. **Portfolio.** Mostrá el problema, la demo, el fallo y su corrección.
68. **Entrevista.** Explicá el flujo de eventos y defendé dónde usar IA.
69. **Perfil profesional.** Alineá CV, GitHub y LinkedIn con evidencia verificable.
70. **Proyecto integrador.** Entregá una funcionalidad con diseño, código, pruebas y despliegue.

Entrega: un caso de Frontend Product Engineer que puedas defender con el repositorio abierto.

<a id="taller"></a>

## Taller inicial · La tarjeta que el agente no puede inventar

Imaginá que estás revisando GIRA desde el teléfono. Una persona compara varias bebidas y encuentra una limonada que le interesa. La agrega al carrito. Después toca un filtro, cambia el orden del catálogo y encuentra otra vez la misma limonada en una sección de destacados. El botón ahora tiene otro color y le permite agregar tres unidades aunque solo quedaban dos. Al abrir el carrito descubre que la primera unidad desapareció. ¿Cuántos errores hay? Desde el diseño parecen tres inconsistencias visuales. Desde ingeniería hay que investigar tres decisiones diferentes. Quién define el aspecto de la acción, quién conserva la cantidad elegida y quién tiene autoridad para confirmar la existencia del producto.

Este problema sirve para distinguir dos usos de la IA. Durante el desarrollo, un agente puede leer tu repositorio y proponerte un cambio de código. Una vez publicada la aplicación, un modelo podría ayudar a interpretar qué quiere ver la persona. El primero entrega un cambio revisable en Git. El segundo entrega datos mientras alguien usa el producto. Si confundís ambos momentos, terminás dando permiso para producir código donde bastaba con elegir entre dos variantes conocidas. En este taller vas a trabajar en ambos niveles, manteniendo el control del producto.

### Una decisión visual que sobrevive al cambio de tema

Supongamos que tu acción principal es verde lima sobre una superficie casi negra. El primer impulso es decirle al agente que todos los botones importantes sean verde lima. Probá ahora el tema claro. Si el fondo es blanco y conservás el verde brillante, el borde de la acción puede resultar difícil de reconocer. Hay otra decisión escondida dentro de la primera. El texto del botón tiene que poder leerse sobre el relleno que elijas. Cambiar una sola propiedad puede romper una relación que antes funcionaba.

Un token de diseño le pone nombre a una decisión reutilizable. La primitiva guarda una posibilidad de la paleta. Un rol semántico expresa para qué se usa. En el archivo taller.css, lima y bosque son primitivas. Acción y sobre-acción son roles. El primero decide el relleno del botón disponible y el segundo decide el color de lo que aparece encima. La tarjeta consume esos nombres sin preguntar qué tema está activo. Cuando el tema cambia, las variables CSS resuelven otra combinación.

| Rol | Noche | Día |
|---|---|---|
| Superficie | Carbón | Papel |
| Texto | Papel | Carbón |
| Acción | Lima | Bosque |
| Sobre la acción | Carbón | Papel |

¿Y cuándo hace falta un token específico de componente? Imaginá que mañana el equipo quiere conservar la acción general y modificar únicamente el botón de compra. Podés introducir un alias como --compra-fondo que inicialmente apunte a --accion. Ahora existe un lugar para expresar la excepción. Si agregás un alias para cada propiedad antes de necesitarlo, vas a multiplicar los nombres que una persona o un agente tienen que interpretar. Usá la independencia de las decisiones como criterio para crear una capa.

### Cómo escribir el encargo

Probá primero con «Haceme una tarjeta moderna para GIRA». Guardá la respuesta. Si alguien te pregunta qué resultado sería incorrecto, descubrís el problema del pedido. Una tarjeta nueva con buenas sombras podría parecer suficiente, incluso si duplica un componente del catálogo. Ahora abrí el código de la práctica y usá este segundo encargo con un asistente que pueda leer esos archivos.

> Revisá Taller.tsx, taller.css, contrato.ts y contrato.test.mjs. La persona quiere comparar productos en una pantalla de 360 píxeles y conservar la cantidad al cambiar de vista. Antes de editar, identificá quién es dueño del estado y qué tokens resuelven el contraste. Proponé el cambio mínimo para mostrar cuántas unidades todavía puede agregar. Reutilizá Producto y las variantes existentes. Conservá el contrato JSON y evitá dependencias nuevas. Con dos unidades disponibles y una agregada, debe quedar una. Con cero, la acción debe quedar inhabilitada. Verificá ambos temas y el nombre largo. Entregá el cambio, las pruebas que ejecutaste y lo que quedó sin verificar.

El segundo encargo es más largo. Para evaluar eficiencia contá cuántas intervenciones tuyas hicieron falta hasta obtener un cambio aceptable, qué archivos se tocaron y cuántos defectos sobrevivieron. Un prompt breve puede generar una revisión costosa. También puede ocurrir lo contrario. Si el repositorio ya explica los tokens, duplicar toda la paleta en el pedido abre la puerta a versiones contradictorias. En ese caso alcanza con indicar la fuente y describir la tarea nueva.

### Seguí el recorrido de una interacción

[Abrí la práctica interactiva](https://laboratorio-de-ideas.netlify.app/practica/?tokens). Elegí Catálogo, agregá una unidad y pasá a Destacado. El título ocupa otra línea y la cantidad se mantiene. Cambiá el tema de la tarjeta. La acción cambia de aspecto y sigue quedando una unidad disponible. Ahora elegí Stock inventado. La propuesta pierde la vista previa. Volvé a Catálogo y comprobá si se conservó la unidad.

El array llamado casos guarda ejemplos. Cada objeto tiene un nombre destinado a la persona y un texto que representa la propuesta. La función map recorre ese array para construir los botones. Cuando hacés clic en uno, React ejecuta la función asociada a ese evento. La función actualiza el texto y el nuevo render intenta validarlo. Acabás de usar arrays, objetos, funciones y eventos para resolver una tarea concreta. Si algo falla, podés seguir ese recorrido en el depurador en lugar de volver a estudiar toda la sintaxis en abstracto.

Esta es una propuesta válida para una lista densa.

~~~json
{"componente":"Producto","variante":"compacta"}
~~~

Y esta otra es deliberadamente inválida.

~~~json
{"componente":"Producto","variante":"compacta","stock":99}
~~~

Las dos son JSON válido. La diferencia aparece cuando el código compara las claves recibidas con las admitidas. El método filter devuelve las que sobran. Rechazarlas permite detectar enseguida que el agente está tomando una decisión ajena. Si alguien pega un texto incompleto, el error aparece antes, durante la lectura del JSON. Son dos fallas distintas que merecen mensajes distintos.

Hay una tercera clase de error más interesante. Pedí una lista para comparar veinte productos y pegá la variante amplia. El contrato la acepta. La variante existe y los datos son correctos. Aun así puede ser una mala decisión de diseño. Para investigarlo, compará cuántos productos se alcanzan a identificar en una pantalla y cuánto tarda una persona en localizar uno entre alternativas. El validador comprueba estructura. Tu criterio de producto define si esa estructura resuelve la tarea.

### Dónde vive el estado

El padre conserva cantidad y stock. La tarjeta recibe valores y una función para pedir el cambio. Al presionar Agregar, el padre calcula el siguiente valor usando la cantidad previa. Una actualización funcional permite que varias solicitudes pendientes se apliquen en orden sobre el valor más reciente. La función agregar también comprueba el límite. Si mañana otra interacción invoca esa función cuando ya se alcanzó el máximo, la regla sigue en pie.

Hay una prueba reveladora. Al introducir una propuesta inválida, React retira la tarjeta del árbol. Si la cantidad viviera dentro de la tarjeta, al volver a montarla habría perdido su estado local. Acá sigue en el padre, que permaneció montado. Probá mover el estado a la tarjeta en una rama de experimentación y repetí el recorrido. Esa pérdida visible explica mejor la identidad de un componente que un diagrama aislado.

La demo usa una sola bebida y dos unidades ficticias. Cambiar el escenario de inventario reinicia el carrito para poder repetir la prueba. En un catálogo real, guardá cantidades por identificador estable y verificá las existencias en el servidor al confirmar. Dos compradores pueden ver la última unidad disponible al mismo tiempo. Deshabilitar un botón en un teléfono no reserva esa unidad para nadie.

### El primer ejercicio de orquestación

Hacé tres pasadas sobre el mismo cambio. En la primera pedile al agente un plan y marcá qué archivos puede tocar. En la segunda entregale únicamente el plan revisado y los criterios de aceptación. En la tercera abrí una conversación limpia, compartí el cambio y pedile que busque un caso que lo contradiga. Podés hacerlo con un solo asistente. Lo importante es saber qué información pasa de una etapa a la siguiente y qué resultado te permite avanzar.

Para revisar el cambio, preguntá qué sucede al agregar la segunda unidad, al alternar el tema o al recibir una variante inexistente. Pedí que quede registrado qué se observó en un navegador y qué se dedujo leyendo el código. Si la respuesta afirma que la interfaz es accesible porque el botón tiene un nombre, todavía faltan comprobaciones de foco, contraste, teclado y anuncios de cambios. Una revisión útil identifica una acción reproducible y su resultado esperado.

Probá también la decisión más económica. Si la regla de producto siempre exige la variante compacta en una lista y la amplia en destacados, resolvela directamente en React. Reservá el modelo para una entrada ambigua, como «quiero comparar rápido todo lo que me alcanza para compartir entre cuatro». Ahí puede ayudar a interpretar la petición. El catálogo sigue verificando productos y precios. Este límite es una decisión de arquitectura que vale la pena explicar en una entrevista.

### Comprobación en tu equipo

Desde la carpeta 02-conceptos-locales, con Node 22.6 o posterior de la rama 22 y las dependencias instaladas, ejecutá estos comandos. Abrí la dirección local que imprima Vite y agregale /?tokens.

~~~sh
node --experimental-strip-types contrato.test.mjs
npm run build
npm run dev
~~~

[Ver el componente](https://github.com/saulwolfdev/laboratorio-de-ideas/blob/main/02-conceptos-locales/src/Taller.tsx) · [Revisar las reglas](https://github.com/saulwolfdev/laboratorio-de-ideas/blob/main/02-conceptos-locales/src/contrato.ts) · [Inspeccionar los tokens](https://github.com/saulwolfdev/laboratorio-de-ideas/blob/main/02-conceptos-locales/src/taller.css)

### Tres proyectos y una rutina viable

En GIRA guardá capturas de las dos variantes y el cambio que muestra las unidades restantes. En Fraternity App repetí el razonamiento con un comprobante pendiente de asignación. El modelo puede proponer una categoría de consulta. El estado del pago lo determina el registro autorizado. En Laboratorio de Ideas guardá los dos encargos, una respuesta rechazada y el test que reproduce el problema. Usá datos ficticios en todo lo que publiques.

Si tenés dos horas, reservá treinta minutos para seguir el código, treinta para experimentar con el agente, treinta para aplicar el cambio en un proyecto y treinta para documentarlo o postularte. Si disponés de cuatro horas, duplicá cada tramo. Mientras manejás podés escuchar los fundamentos de los volúmenes anteriores. Dejá la revisión visual y el código para cuando estés frente a la computadora.

Para cerrar, grabá una demostración breve. Mostrá una propuesta que funciona, una que intenta cambiar el stock y una que el sistema acepta aunque perjudique la comparación. Si podés explicar las tres sin mencionar la marca del asistente, ya tenés una primera evidencia de criterio propio.
