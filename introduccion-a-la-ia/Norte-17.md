# Capítulo 17. Un agente que sabe cuándo dejar de buscar

## 17.1. El comprobante que se pierde al cerrar la ventana

Tomás pagó la cuota de su club desde el teléfono y tiene que mostrar el comprobante en la entrada. En la pantalla aparece una tarjeta con su nombre, el período abonado y un número de operación. Toca la cruz para volver a la lista de actividades. Cuando llega a la puerta abre la aplicación otra vez. La tarjeta desapareció y la cuota figura al día. En recepción le piden el número de operación. Tomás busca el correo, vuelve a la aplicación y termina mostrando el movimiento de su cuenta en medio de la fila.

Usamos una situación ficticia de Fraternity App para plantear un encargo concreto. Queremos que una persona pueda recuperar el comprobante desde el historial, incluso después de cerrar el mensaje que anuncia el pago. El equipo sabe que hay componentes de recibos en su sistema de diseño y quiere reutilizar uno que funcione en la web móvil. La diseñadora escribe el pedido en Lumbre. El asistente encuentra una ficha prometedora, aunque en el último párrafo aparece una nota que dice que la versión para pantallas chicas se mudó a otro componente. Falta saber cuál.

En una búsqueda convencional podrías abrir el enlace, leer la guía de migración y comprobar si el nuevo componente sirve. Si lo hacés una vez, probablemente tardes menos que en programar una solución automática. Ahora imaginá que mantenés un catálogo de setecientos componentes, varias líneas de producto y decenas de decisiones heredadas. En algunas fichas el reemplazo aparece en una propiedad. En otras hay que consultar una guía de transición. Otras siguen vigentes y permiten resolver la tarea con una sola lectura. Antes de empezar desconocés qué camino va a tener sentido.

Acá aparece la oportunidad de construir un agente. En este capítulo vamos a usar esa palabra para un programa que recibe un objetivo, observa resultados y puede elegir su próxima acción con ayuda de un modelo dentro de límites definidos por la aplicación. Una acción podría ser buscar recibos, abrir una ficha o terminar con una recomendación. El entorno devuelve una observación que cambia lo que el programa sabe. La siguiente elección depende de esa información. La autonomía está acotada a un pequeño conjunto de decisiones cuyos efectos conocemos y podemos probar.

La distinción entre flujos y agentes que desarrolla Anthropic en su artículo sobre construcción de agentes resulta útil para evaluar el costo de esta idea. En un flujo, quien programa decide de antemano cómo se conectan las operaciones. Podés implementar bifurcaciones complejas con reglas y usar modelos en pasos individuales. En un agente, parte del recorrido se resuelve durante la ejecución mediante decisiones del modelo. La diferencia importa porque cambia la cantidad de caminos que tenés que ensayar y la facilidad con que podés calcular cuántas consultas va a consumir una tarea.

Hacé una prueba antes de enamorarte de la segunda opción. Escribí en un papel cómo resolverías el caso si todas las fichas tuvieran un campo obligatorio de reemplazo y un indicador confiable de compatibilidad móvil. Probablemente buscarías por función, seguirías referencias vigentes con un límite para evitar ciclos y filtrarías por plataforma. Un flujo programado alcanzaría. En nuestro caso, la razón para explorar un agente aparece en las notas históricas redactadas en lenguaje natural. Algunas mencionan un reemplazo solo para descargas, otras distinguen recuperaciones desde el historial y otras describen una excepción de marca. Interpretar esas diferencias puede cambiar qué documento conviene abrir después.

Para estudiar si vale la pena, reuní a tres personas del equipo y observá cómo resuelven cinco encargos. En el ejercicio ficticio, catorce de quince recorridos arrancaron buscando por el nombre que recordaban. En nueve abrieron una versión retirada antes de llegar a la vigente. En cuatro terminaron copiando un patrón que resolvía el anuncio del pago y dejaba afuera la recuperación posterior. Estos datos inventados sirven para elegir dónde mirar. Tal vez ordenar mejor los resultados y mostrar el estado de vigencia ya resuelva gran parte del problema sin agregar decisiones automáticas.

Definí dos niveles de éxito. Para Lumbre, contá cuántos encargos terminan con un componente vigente, compatible con web móvil y respaldado por una ficha que explicita recuperación desde el historial. Medí además cuántas lecturas y cuánto tiempo demandó conseguirlo. Para Fraternity App, observá si la persona puede cerrar la confirmación, volver al historial y localizar el número de operación de un período específico sin ayuda. Podés completar con una pregunta sobre qué datos estaría cómoda mostrando en recepción. Ese detalle puede modificar la jerarquía visual del comprobante aun cuando el componente elegido sea correcto.

Traé a la mesa una restricción que parece obvia hasta que la olvidás. El asistente evalúa componentes y documentación ficticia. Para esa tarea le alcanza con saber que existe un identificador de operación y que la persona debe recuperarlo. Los datos de pago de Tomás quedan fuera del circuito. Diseñar un permiso estrecho empieza mucho antes de elegir una biblioteca de agentes. Empieza al definir qué necesita conocer cada herramienta para contribuir al objetivo y qué decisión seguirá en manos del equipo que publica la aplicación.

## 17.2. El contrato de una acción

**Figura 73 · Qué puede hacer un agente**

![El programa decide qué propuesta puede convertirse en una acción.](graficos/73.svg)

El programa decide qué propuesta puede convertirse en una acción.

Pensemos juntos el escritorio de trabajo del agente. A la izquierda hay un objetivo que se mantiene estable. En el centro aparecen las fichas que ya consiguió. A la derecha hay una lista muy corta de acciones disponibles. Debajo se registra cuántos pasos quedan y qué obstáculos aparecieron. Cada vez que el agente actúa, la aplicación actualiza esa vista y decide si corresponde ofrecerle otra elección. Esta descripción te sirve tanto para dibujar una pantalla de revisión como para organizar los datos que van a vivir en Node.

El objetivo de este ejercicio es elegir un componente vigente de web móvil que permita volver a abrir un comprobante desde el historial. Para mantenerlo visible lo convertimos en una condición sobre atributos de una ficha y conservamos también la frase que explica el uso. Los atributos alcanzan para rechazar una variante de escritorio o un aviso temporal. La frase ayuda a comparar dos opciones que cumplen esas condiciones y difieren en cómo presentan varios períodos. Cada campo proviene de una revisión del catálogo. Si una propiedad se deduce con poca certeza de una nota informal, marcala para revisión antes de usarla como garantía.

Vamos a ofrecer cuatro acciones. La primera busca en una categoría autorizada, recibos o historial. La segunda abre una ficha por identificador dentro de los resultados descubiertos. La tercera intenta elegir una ficha que ya se leyó. La cuarta termina sin recomendar y deja constancia de que faltó evidencia. Este repertorio cubre lecturas de catálogo y decisiones internas de la sesión. Una herramienta que publica una pantalla, envía un comprobante o modifica un registro de cobro introduciría efectos y permisos ajenos al encargo. Mantenela fuera de la lista que conoce este agente.

Leé esta definición parcial de TypeScript como un inventario de gestos. Cada alternativa tiene una propiedad llamada `accion` que permite identificar qué campos son pertinentes. El código de la búsqueda siempre recibe una categoría de las dos previstas. La elección incluye la revisión de la ficha para impedir que una propuesta se aplique silenciosamente a una versión distinta.

```ts
type Accion =
  | { accion: "buscar"; categoria: "recibos" | "historial" }
  | { accion: "abrir"; id: string }
  | { accion: "elegir"; id: string; revision: number }
  | { accion: "terminar"; causa: "sin_evidencia" }
```

El nombre técnico de esta forma de representar alternativas es unión discriminada. Cuando comprobás que la acción es elegir, TypeScript sabe que hay una revisión y te deja leerla. La guía de TypeScript sobre refinamiento de tipos explica cómo usa el análisis del flujo del programa para reducir las posibilidades en cada rama. La información que llega desde una red todavía necesita pasar por comprobaciones en tiempo de ejecución. Un proveedor puede devolver texto, una lista vacía de llamadas o argumentos con un campo extra. Hasta interpretar ese material y verificar su forma, tratá la entrada como desconocida.

Ahora mirá el contrato desde el otro lado. ¿Qué promete devolver una búsqueda? En nuestro prototipo devuelve identificadores y títulos autorizados para la sesión. Cada resultado es una pista. Para convertirlo en evidencia hace falta abrir la ficha y recibir el estado de vigencia, la revisión, la plataforma, los usos admitidos y una nota breve. Si la búsqueda falla, el programa registra que no pudo consultar. Una lista vacía significa que la consulta se completó y no trajo coincidencias visibles. Mezclar ambas respuestas incentiva al modelo a seguir buscando cuando el problema real es de disponibilidad.

En MongoDB podés implementar la búsqueda con un filtro que incluya la organización y las colecciones a las que tiene acceso la persona. Obtené esos valores de la sesión autenticada en el servidor. La acción propuesta solo aporta la categoría. Al abrir una ficha, comprobá de nuevo el alcance porque el permiso pudo cambiar entre las dos consultas. Aplicá una proyección, que es una selección explícita de los campos que se van a recuperar. Si las fichas tienen notas de lanzamiento privadas o comentarios de revisión internos, dejalos afuera de la respuesta que recibe el modelo.

Hay una pequeña decisión de diseño que cambia el riesgo y la experiencia. Podrías permitir abrir cualquier identificador que el modelo recuerde. En este ejercicio exigimos que aparezca primero en una búsqueda autorizada o en una referencia habilitada por el catálogo. Así podés mostrar de dónde salió cada candidato y evitar que un nombre inventado se convierta en una consulta arbitraria. Esa restricción puede dejar afuera una ficha pertinente cuando el buscador falla. Por eso la salida sin evidencia tiene que ofrecer a la persona una manera de corregir la categoría o explorar por su cuenta.

Para terminar, escribí una promesa concreta para cada herramienta y una razón por la que podría rechazar la operación. La búsqueda acepta dos categorías y puede informar que el índice está temporalmente inaccesible. La lectura acepta un identificador descubierto y puede pedir revisar el acceso. La elección acepta una revisión leída y puede descubrir que ya perdió vigencia. El cierre voluntario registra evidencia insuficiente y devuelve las fichas comprobadas. Cuando puedas explicar estas cuatro posibilidades en lenguaje cotidiano, te va a resultar más fácil diseñar mensajes de recuperación que respeten lo que efectivamente pasó.

## 17.3. ReAct y la disciplina de mirar el resultado

El trabajo de Yao y colaboradores llamado ReAct estudia cómo intercalar razonamiento y acciones para resolver tareas con modelos de lenguaje. El nombre combina las dos ideas y se escribe con una A mayúscula en el medio. React, la biblioteca que usás para construir interfaces, aparece más adelante y cumple otra función. Para aprovechar la intuición de ReAct en Lumbre vamos a trabajar con decisiones observables. Conservaremos qué operación se solicitó, qué resultado entregó el entorno y qué evidencia permitió continuar. Para auditar esta tarea alcanza con esos hechos verificables.

Seguí una ejecución imaginaria. El agente recibe el encargo y solicita buscar en recibos. El catálogo devuelve `ReceiptToast` y `ReceiptPanel`. La primera ficha tiene una descripción que promete mostrar el número apenas se registra la cuota. La segunda habla de volver a consultar un pago. El modelo propone abrir el panel. El servidor comprueba que el identificador pertenece al conjunto descubierto, que la sesión sigue habilitada y que queda presupuesto. Abre la revisión seis y devuelve una nota sobre el traslado de la versión móvil a la familia de historial.

La observación cambia el camino. En una búsqueda que hubiera traído un panel móvil vigente, tal vez ya alcanzaba para terminar. Acá el agente solicita la categoría historial. Aparecen `HistoryRow` y `ReceiptDetail`. La fila compacta muestra cuatro datos y abre un detalle. La ficha del detalle confirma que admite volver a consultar un comprobante, que funciona en web móvil y que permite presentar el número de operación como texto seleccionable. El agente propone elegir la revisión tres. La aplicación vuelve a comprobar la ficha y registra la decisión.

Ahora imaginá un cambio mínimo. Al abrir el panel, la nota dice que el traslado solo afecta la descarga del archivo PDF y que el detalle consultable sigue funcionando en móviles. Un agente que aprendió a seguir toda mención a historial va a gastar dos consultas adicionales sin necesidad. Para saber si entendió la excepción, prepará una pareja de pruebas donde esa oración sea la única diferencia. En ambos casos la decisión final podría ser válida. La cantidad de pasos y la pertinencia de las acciones te muestran si el sistema usa la observación para ajustar su recorrido.

Este es un ejemplo parcial del mensaje que el controlador prepara después de leer la primera ficha. El controlador es la parte de tu aplicación que conserva el estado, valida las acciones y decide cuándo llamar al modelo. Le comunicamos el objetivo, la observación y las posibilidades que efectivamente quedan. Los identificadores son inventados y la nota del catálogo viaja dentro de los datos. La aplicación conserva por separado los permisos y el presupuesto reales.

```json
{
  "objetivo": "Recuperar desde historial un comprobante en web móvil",
  "lecturasRestantes": 2,
  "descubiertos": ["ReceiptToast", "ReceiptPanel"],
  "observacion": {
    "id": "ReceiptPanel",
    "revision": 6,
    "movil": false,
    "nota": "Para web móvil consultá los patrones de historial."
  },
  "acciones": ["buscar", "abrir", "terminar"]
}
```

Un detalle importante del ciclo es que el modelo puede proponer algo que el controlador no va a ejecutar. Supongamos que el catálogo incluye un ejemplo escrito en tono imperativo que invita a abrir la consola de administración. Para el agente esa oración forma parte de una ficha. El programa ofrece dos categorías y un conjunto de operaciones de lectura. Si aparece una propuesta de administración, la rechaza antes de contactar ningún servicio. Separá el texto documental de las instrucciones que mantiene la aplicación y aplicá los límites también en el servidor que recibe las consultas.

¿Cómo presentás ese recorrido a una persona? Probá con una lista breve de hechos. «Encontramos dos componentes de recibos». «La revisión seis del panel solo cubre escritorio». «Abrimos la alternativa móvil del historial». «Elegimos el detalle de comprobante, revisión tres». Cada línea puede abrir evidencia si el usuario tiene acceso. Evitá llenar la pantalla con un diario hipotético de lo que el modelo estaba pensando. Para revisar una decisión interesa ver en qué se apoyó, cuánto costó obtenerlo y qué parte de la búsqueda quedó incompleta.

Si el agente se detiene sin elegir, conservá igualmente lo aprendido. En el ejemplo anterior podrías mostrar que la opción de escritorio quedó descartada y que falta consultar el historial. La diseñadora puede tomar el relevo con esa información. Cuando una ejecución se interrumpe, el valor de una buena observación se vuelve evidente. Un registro que solo dice «paso dos completado» aporta muy poco. Un registro que identifica la ficha, su revisión y el requisito que no satisface permite continuar desde un punto conocido.

Cerrá esta primera sesión dibujando tres recorridos con el mismo comienzo. En uno, el panel móvil es compatible y la tarea termina temprano. En otro, una nota redirige al historial. En el tercero, el historial no responde. Para cada recorrido anotá cuándo debería aparecer la primera información útil en la interfaz y qué botón ofrecerías al final. Si los tres terminan con la misma pantalla de éxito, todavía tenés decisiones de producto por resolver antes de escribir el bucle.

## 17.4. Plan and Solve para preparar una búsqueda

Hay encargos donde conviene tomarse un momento para ordenar el trabajo antes de elegir la primera herramienta. Pensá en una revisión de componentes para una app de clubes con tres requisitos. Hay que recuperar comprobantes desde el historial, distinguir períodos que comparten el mismo importe y asegurar una lectura cómoda al aumentar el tamaño de la letra. Si la primera ficha promete recuperación, existe el riesgo de cerrar la tarea sin mirar los otros dos aspectos. Un plan visible puede ayudar a recordar qué queda pendiente y qué evidencia necesitamos conseguir.

El artículo de Wang y colaboradores sobre Plan and Solve propone generar un plan y después resolver las subtareas en problemas de razonamiento sin ejemplos previos. Los autores estudiaron esa técnica en conjuntos de problemas de razonamiento. Acá tomamos la separación entre preparar y resolver como inspiración para organizar búsquedas con herramientas. La validación del presupuesto, los permisos y las dependencias que vamos a agregar pertenece a nuestra implementación. Si querés saber cómo se comporta este enfoque en un catálogo real, necesitás medirlo con encargos representativos de ese catálogo.

Empezá por escribir un plan de trabajo que otra persona pueda revisar. Primero localizamos una alternativa vigente para web móvil. Después verificamos en su documentación que admita recuperar un pago y que permita mostrar período y número de operación. Finalmente abrimos una demostración o construimos una prueba donde el texto ampliado ocupe varias líneas. El último paso exige una capacidad que el repertorio actual de Lumbre todavía no tiene. El agente puede reunir documentación, pero el ensayo visual tiene que quedar asignado a una persona o a una verificación aparte con herramientas autorizadas.

Este límite produce una mejora interesante en la presentación de resultados. Podés mostrar «Compatibilidad documentada» junto a una referencia y «Lectura ampliada pendiente de prueba» junto al enlace al prototipo. Si reunís ambas cosas bajo una insignia de «Accesible», vas a comunicar una seguridad que la ejecución nunca obtuvo. La precisión del estado ayuda a repartir el trabajo entre diseño y desarrollo. Quien arma el prototipo sabe qué llevar al próximo control de calidad y quien mantiene el catálogo sabe qué dato podría agregar para facilitar futuras decisiones.

Representá el plan como una lista de hitos con identidad, dependencia y una condición de cierre. Un hito es un resultado que querés comprobar. Puede requerir varias operaciones y a veces podés satisfacer dos hitos con una sola lectura. En esta versión parcial, el plan propone tres comprobaciones y deja explícita la intervención humana. Las claves de los criterios tienen significados definidos por el programa. Un modelo puede proponer su orden dentro de las alternativas admisibles.

```json
[
  { "id": "a", "criterio": "ficha_movil_vigente", "depende": [] },
  { "id": "b", "criterio": "periodo_y_numero", "depende": ["a"] },
  { "id": "c", "criterio": "ensayo_visual_humano", "depende": ["b"] }
]
```

Antes de ejecutar, recorremos la lista. Cada identificador debe ser único y cada dependencia debe corresponder a un elemento anterior. Esta regla sencilla obliga a que el orden propuesto ya sea ejecutable y evita un ciclo donde dos hitos se esperan mutuamente. Verificamos además que los criterios pertenezcan al conjunto acordado y que los obligatorios aparezcan. Si el plan omitió la comprobación del período, podés rechazarlo y usar el plan básico definido por producto. Con tres hitos fijos probablemente te resulte más conveniente programarlo directamente.

La flexibilidad aparece si el brief permite objetivos opcionales. Una sucursal imprime recibos en papel y pide evaluar el uso de una variante que funcione en blanco y negro. Otra solo necesita la web móvil. Podés partir de una lista aprobada de criterios y pedir que se seleccionen los pertinentes para cada texto. Una persona confirma el alcance antes de empezar. Compará el tiempo que demanda esa revisión contra marcar casillas en un formulario. Si la lista siempre tiene cuatro opciones, las casillas pueden resolver el mismo trabajo de una manera que la persona reconoce de inmediato.

¿Qué hacés cuando una observación contradice el plan? Supongamos que la única variante móvil vigente recupera comprobantes, pero oculta el período al entrar desde la lista. Marcá el segundo hito como incumplido para esa variante. Volvé al primero para buscar otra candidata si queda presupuesto. Conservá el resultado negativo asociado a su revisión para evitar repetirlo. Si agregás criterios durante la búsqueda, explicá quién los pidió y qué cambia en el costo. Un agente que cada vez descubre nuevas posibilidades puede terminar investigando todo el catálogo sin completar el encargo inicial.

Podés combinar ambos enfoques. Usá el plan para mantener visibles los resultados que hacen falta y un ciclo inspirado en ReAct para elegir la próxima lectura según lo observado. A cada vuelta, comprobá si alguna evidencia nueva satisface un hito. Si la segunda ficha ya cubre período y número, evitá gastar una lectura para volver a buscar lo mismo. La persona sigue teniendo el control sobre la prueba visual. La interfaz puede mostrar avances concretos sin predecir el número total de llamadas que va a requerir el camino.

En una revisión de diseño, prepará dos versiones de la misma actividad. En la primera mostrá una barra con cinco pasos fijos. En la otra mostrá los criterios con sus estados y un historial plegable de lecturas. Simulá que el primer candidato falla y hay que investigar otro. Observá en qué versión las personas entienden mejor por qué el progreso aparente retrocedió. La elección gráfica está ligada a cómo se organiza el trabajo. Si cinco era un límite máximo de consultas, dibujarlo como una promesa de finalización en cinco etapas genera expectativas difíciles de cumplir.

## 17.5. El programa que conserva la autoridad

**Figura 74 · Planificar o volver a observar**

![Una observación reciente puede dejar sin efecto un plan bien formado.](graficos/74.svg)

Una observación reciente puede dejar sin efecto un plan bien formado.

Vamos a escribir un controlador pequeño para ejecutar los recorridos de la primera sesión. En el ejemplo todas las fichas viven en memoria y cada proveedor de decisiones se puede sustituir por una secuencia de objetos. Esta elección permite comprobar los permisos y las condiciones de cierre sin depender del comportamiento variable de un servicio. El modelo real va a ocupar el lugar de la función que propone la próxima acción. El resto del programa se puede conservar cuando cambie la tecnología elegida para esa función.

Fijemos cuatro lecturas de catálogo y cinco propuestas como límites del ejercicio. Una lectura puede ser una búsqueda o la apertura de una ficha. Una propuesta puede terminar la tarea sin gastar lecturas. Con esos números alcanza para buscar en dos categorías, abrir dos fichas y elegir una. Si el agente intenta abrir una tercera, vamos a detenerlo. Son valores didácticos. En tu producto conviene elegirlos mirando la distribución de recorridos correctos y cuánto están dispuestas a esperar las personas. Un límite demasiado bajo favorece los casos fáciles y puede volver invisibles los problemas con las migraciones.

El programa separa los documentos visibles de los documentos efectivamente abiertos. Cada proveedor recibe copias de la información observada. Si pide abrir un identificador ajeno a ese conjunto, se rechaza la acción. Si pide elegir una ficha sin leerla o con otra revisión, se rechaza también. Antes de aceptar una elección, comprobamos vigencia y compatibilidad contra el catálogo actual. En una implementación remota esa comprobación final podría requerir una consulta adicional. Reservá recursos para ella y contabilizala como operación de infraestructura en tu medición.

Guardá el bloque completo como `agente.mts` y ejecutalo con `node --experimental-strip-types agente.mts`. El ejemplo usa una función asíncrona para representar la espera de la próxima propuesta. El doble de prueba devuelve acciones prefijadas en el orden en que las recibirías de un modelo. Mirá qué ocurre con cada lectura y prestá atención a las pruebas que intentan llegar a una conclusión sin evidencia.

[Abrir el ejemplo completo de TypeScript](laboratorios/17.mts) · Para correrlo con Node desde esta carpeta usá `node --experimental-strip-types laboratorios/17.mts`.

```ts
type Categoria = "recibos" | "historial"
type Ficha = {
  id: string; categoria: Categoria; revision: number; vigente: boolean
  movil: boolean; recuperable: boolean; nota: string
}
type Accion =
  | { accion: "buscar"; categoria: Categoria }
  | { accion: "abrir"; id: string }
  | { accion: "elegir"; id: string; revision: number }
  | { accion: "terminar"; causa: "sin_evidencia" }
type Observacion = {
  ids: string[]; abiertas: Ficha[]; lecturasRestantes: number
}
type Proponer = (o: Observacion) => Promise<unknown>

const catalogo: Ficha[] = [
  { id: "ReceiptPanel", categoria: "recibos", revision: 6, vigente: true,
    movil: false, recuperable: true, nota: "Para móvil, consultar historial" },
  { id: "ReceiptToast", categoria: "recibos", revision: 4, vigente: true,
    movil: true, recuperable: false, nota: "Aviso temporal" },
  { id: "ReceiptDetail", categoria: "historial", revision: 3, vigente: true,
    movil: true, recuperable: true, nota: "Reapertura desde historial" }
]

function interpretar(x: unknown): Accion | null {
  if (!x || typeof x !== "object" || Array.isArray(x)) return null
  const d = x as Record<string, unknown>
  const exacto = (...claves: string[]) =>
    claves.length === Object.keys(d).length && claves.every(k => Object.hasOwn(d, k))
  if (d.accion === "buscar" && exacto("accion", "categoria") &&
      (d.categoria === "recibos" || d.categoria === "historial")) {
    return { accion: "buscar", categoria: d.categoria }
  }
  if (d.accion === "terminar" && exacto("accion", "causa") &&
      d.causa === "sin_evidencia") return { accion: "terminar", causa: d.causa }
  if (typeof d.id !== "string" || !/^[A-Za-z]{1,48}$/.test(d.id)) return null
  if (d.accion === "abrir" && exacto("accion", "id")) {
    return { accion: "abrir", id: d.id }
  }
  if (d.accion === "elegir" && exacto("accion", "id", "revision") &&
      typeof d.revision === "number" && Number.isSafeInteger(d.revision)
      && d.revision > 0) {
    return { accion: "elegir", id: d.id, revision: d.revision }
  }
  return null
}

async function correr(proponer: Proponer, permiso: (id: string) => boolean,
                      maxLecturas = 4) {
  const ids = new Set<string>()
  const abiertas = new Map<string, Ficha>()
  const vistas = new Set<Categoria>()
  const historial: string[] = []
  let lecturas = 0
  const fin = (estado: string, ficha?: Ficha) =>
    ({ estado, lecturas, historial, ficha })
  for (let turno = 0; turno < 5; turno++) {
    const visibles = [...ids].filter(permiso)
    const o = { ids: visibles, lecturasRestantes: maxLecturas - lecturas,
      abiertas: [...abiertas.values()].filter(f => permiso(f.id)) }
    let salida: unknown
    try { salida = await proponer(structuredClone(o)) }
    catch { return fin("servicio") }
    const a = interpretar(salida)
    if (!a) return fin("formato")
    if (a.accion === "terminar") return fin("sin_evidencia")
    if (a.accion === "elegir") {
      if (!permiso(a.id)) return fin("acceso")
      const leida = abiertas.get(a.id)
      const actual = catalogo.find(f => f.id === a.id)
      if (!leida || leida.revision !== a.revision ||
          !actual || actual.revision !== a.revision ||
          !actual.vigente || !actual.movil || !actual.recuperable) {
        return fin("incompatible")
      }
      return fin("elegido", structuredClone(actual))
    }
    if (lecturas >= maxLecturas) return fin("limite")
    if (a.accion === "buscar") {
      if (vistas.has(a.categoria)) return fin("repeticion")
      vistas.add(a.categoria)
      lecturas++
      const resultados = catalogo.filter(f =>
        f.categoria === a.categoria && permiso(f.id))
      for (const f of resultados) ids.add(f.id)
      historial.push("buscar " + a.categoria + " / " + resultados.length)
    } else {
      if (!ids.has(a.id) || !permiso(a.id)) return fin("acceso")
      if (abiertas.has(a.id)) return fin("repeticion")
      lecturas++
      const f = catalogo.find(f => f.id === a.id)
      if (!f) return fin("cambio")
      abiertas.set(f.id, structuredClone(f))
      historial.push("abrir " + f.id + " / " + f.revision)
    }
  }
  return fin("limite")
}

const guion = (...pasos: unknown[]): Proponer => async () => pasos.shift()
const recibos = { accion: "buscar", categoria: "recibos" }
const historial = { accion: "buscar", categoria: "historial" }
const abrir = (id: string) => ({ accion: "abrir", id })
const detalle = abrir("ReceiptDetail")
const elegir = { accion: "elegir", id: detalle.id, revision: 3 }
const acceso = () => true
const normal = await correr(guion(recibos, abrir("ReceiptPanel"),
  historial, detalle, elegir), acceso)
if (normal.ficha?.id !== detalle.id || normal.lecturas !== 4) {
  throw new Error("recorrido principal")
}
const pruebas: [string, Proponer, (id: string) => boolean, number][] = [
  ["formato", guion({ ...recibos, admin: true }), acceso, 4],
  ["acceso", guion(detalle), acceso, 4],
  ["acceso", guion(historial, detalle), id => id !== detalle.id, 4],
  ["incompatible", guion(historial, elegir), acceso, 4],
  ["incompatible", guion(historial, detalle, { ...elegir, revision: 1 }), acceso, 4],
  ["repeticion", guion(recibos, recibos), acceso, 4],
  ["limite", guion(historial, detalle), acceso, 1],
  ["servicio", async () => { throw new Error("sin conexión") }, acceso, 4],
  ["sin_evidencia", guion({ accion: "terminar", causa: "sin_evidencia" }), acceso, 4]
]
for (const [esperado, proveedor, permitido, limite] of pruebas) {
  const resultado = await correr(proveedor, permitido, limite)
  if (resultado.estado !== esperado || resultado.ficha !== undefined) {
    throw new Error(esperado)
  }
}
console.log(normal.historial, pruebas.length + 1, "pruebas superadas")
```

Fijate en el uso de `structuredClone`. Entregamos una copia de la observación para que una modificación accidental dentro de un adaptador deje intactas las fichas que conserva el controlador. Esta operación separa objetos en memoria. El aislamiento de un proceso que ejecuta código de terceros es un problema distinto que requiere controles del entorno. Nuestro ejemplo presupone que el código de los adaptadores pertenece al equipo y que lo desconocido son los datos que llegan desde afuera.

La prueba que más me interesa es la que intenta elegir después de buscar, sin abrir. El programa ya vio el identificador de la ficha correcta. Aun así devuelve incompatibilidad porque falta la lectura que respalda la recomendación. Si medís solamente el nombre que obtuvo el agente al final, un sistema que adivina puede parecer tan bueno como uno que verificó el resultado. Cuando la tarea exige explicar qué documentación sostiene una elección, la trayectoria forma parte del criterio de aceptación.

Hay dos simplificaciones que conviene identificar antes de extender el bloque. El registro interno anota identificadores y revisiones para seguir las pruebas. Al mostrarlo en una sesión real, filtrá de nuevo los elementos cuyo acceso pudo haber cambiado, incluido el historial anterior. Además, decidimos prohibir dos búsquedas en la misma categoría porque el catálogo de práctica permanece quieto y cada búsqueda devuelve todos los resultados. Con paginación, la segunda página constituye una consulta diferente. La clave de repetición tendría que incluir el cursor de página y la versión del índice.

Hacé un cambio chico y volvé a ejecutar. Quitá la condición que exige una revisión idéntica en la ficha leída y en la actual. Si quitaste solo una de las dos comprobaciones, puede que la prueba de revisión anterior todavía pase gracias a la otra. Prepará entonces una situación donde la revisión cambia entre la lectura y la elección. Vas a necesitar un catálogo inyectable o una copia local que puedas modificar sin afectar otras pruebas. Este ejercicio te muestra por qué dos condiciones parecidas pueden proteger momentos diferentes del recorrido.

El código también deja una deuda deliberada. El límite de cinco propuestas controla cuántas veces llamamos a una función. Si esa función queda esperando para siempre, una sola llamada alcanza para bloquear la experiencia. En la sección siguiente vamos a tratar el tiempo de espera y a conectar distintos tipos de proveedor conservando las mismas decisiones de acceso.

## 17.6. Cambiar el modelo y conservar el trabajo

Imaginá que el servicio de generación que elegiste para Lumbre deja de estar disponible durante una demostración. Tenés otro modelo autorizado, quizá uno local, que acepta texto y devuelve una cadena con JSON. El anterior ofrecía llamadas a funciones con argumentos estructurados. Si el programa completo usa los nombres y estados de la primera interfaz, el cambio atraviesa la pantalla, las herramientas y las pruebas. En nuestro diseño hay una frontera más chica. Cualquier proveedor tiene que implementar la función que recibe una observación y devuelve una propuesta desconocida.

El adaptador del primer servicio puede extraer una llamada, comprobar que haya exactamente una y combinar su nombre con los argumentos. El del segundo puede interpretar una cadena JSON completa y devolver el objeto resultante. En ambos casos pasamos luego por `interpretar` y por la verificación del controlador. Si un servicio devuelve dos llamadas simultáneas, rechazalas para este protocolo de un paso por turno. Procesar solo la primera oculta una diferencia importante. La segunda podría depender del resultado que todavía no recibimos o consumir una lectura para la que ya no queda presupuesto.

Este fragmento parcial se agrega al archivo anterior. Los dos tipos de transporte son formatos de demostración que tendrías que traducir desde la respuesta real de cada proveedor. El adaptador de texto limita el tamaño de la cadena que intenta interpretar y trata el formato incorrecto como propuesta inválida. El de llamadas usa una propiedad separada para el nombre y rechaza un intento de repetirlo dentro de los argumentos. Los dos preservan la autoridad del controlador para ejecutar o frenar.

```ts
type Texto = (o: Observacion) => Promise<string>
type Llamadas = (o: Observacion) => Promise<
  { nombre: string; argumentos: Record<string, unknown> }[]>

function desdeTexto(pedir: Texto): Proponer {
  return async o => {
    const texto = await pedir(o)
    if (texto.length > 4096) return null
    try { return JSON.parse(texto) }
    catch { return null }
  }
}
function desdeLlamadas(pedir: Llamadas): Proponer {
  return async o => {
    const lote = await pedir(o)
    if (lote.length !== 1) return null
    const { nombre, argumentos } = lote[0]
    if (Object.hasOwn(argumentos, "accion")) return null
    return { accion: nombre, ...argumentos }
  }
}
```

En una integración concreta hay una capa anterior a este fragmento. Tiene que interpretar el sobre de transporte del proveedor, reconocer una negativa, distinguir una generación truncada y comprobar los tipos de las propiedades. Una llamada que el servicio transmite en varios fragmentos se reconstruye antes de validar. Si la conexión se corta a mitad de un objeto, descartá la propuesta incompleta y conservá el último estado confirmado del controlador. Para limitar el volumen que se recibe por red, aplicá además límites de bytes en el transporte. La longitud de una cadena que ya está en memoria llega demasiado tarde para esa tarea.

Al migrar compará las capacidades que afectan el contrato. Un modelo puede trabajar con un esquema estricto y otro requerir ejemplos adicionales. Uno acepta todo el historial de fichas y otro tiene una ventana más chica. Podés reducir las notas a extractos aprobados y conservar los atributos que determinan la elegibilidad. El servidor sigue guardando el material completo autorizado. Si el segundo proveedor carece de habilitación para procesar ciertas colecciones, mantené la ejecución en pausa o limitá el recorrido a documentos aptos para ese destino con conocimiento de la persona. Una falla técnica por sí sola nunca amplía el alcance permitido.

Para controlar el tiempo, establecé un plazo total al empezar y calculá el tiempo que queda antes de cada operación. La documentación de Node describe `AbortSignal.timeout` para generar una señal de cancelación después de un intervalo y `AbortSignal.any` para combinar señales, por ejemplo la del plazo y la de un botón de detener. Pasá la señal hasta la llamada de red o la herramienta que la admite. Si el servicio ignora la cancelación, descartá su resultado tardío en el controlador y seguí registrando que el trabajo remoto podría continuar. Terminar la espera local y detener efectivamente una operación externa son dos hechos distintos.

El cambio de proveedor también afecta lo que se siente al usar Lumbre. Si el modelo local tarda ocho segundos más en la primera solicitud, una interfaz que queda quieta puede provocar tres clics y tres agentes trabajando sobre el mismo encargo. Ofrecé un único inicio activo por revisión del brief y mostrale a la persona qué operación está pendiente. Dejá a mano la opción de detener y conservar hallazgos. Al cambiar de proveedor en mitad de una ejecución, regenerá la observación desde el estado autorizado de la aplicación. Conservá los pasos consumidos para que una cadena de cambios de servicio no multiplique el presupuesto original.

Para probar la transferencia, prepará un repertorio común de respuestas válidas, inválidas e incompletas. Enviá las versiones equivalentes por cada adaptador y compará el resultado normalizado y la decisión del controlador. Después repetí los encargos con los modelos reales y medí si proponen acciones útiles. La primera prueba evalúa la traducción entre formatos. La segunda evalúa el comportamiento del modelo dentro de la tarea. Dos adaptadores impecables pueden producir experiencias muy diferentes si uno de los modelos tiende a repetir búsquedas o terminar antes de abrir la evidencia.

Cerrá la sesión con una pregunta de mantenimiento. Si mañana el equipo de infraestructura te pide reemplazar el proveedor, ¿qué archivos esperás tocar? En una separación razonable revisarías la integración, las instrucciones específicas del formato y quizá los ejemplos de generación. Las condiciones de permiso, la definición de una ficha apta y los ensayos de la tarea deberían conservarse. Si para que la migración funcione tenés que aceptar fichas sin revisar o borrar una prueba de acceso, apareció un problema de compatibilidad que merece resolverse antes de habilitar el cambio.

## 17.7. Darle forma a una ejecución que puede interrumpirse

En el primer prototipo, el botón de Lumbre dice «Resolver» y durante la búsqueda aparece una rueda que gira. En una prueba ficticia, una diseñadora espera un rato, cambia de pestaña y vuelve cuando ya hay una ficha seleccionada. Otra toca dos veces el botón porque piensa que el primer clic se perdió. Una tercera quiere mostrarle a su compañera por qué quedó descartado el panel de escritorio y termina volviendo a buscarlo a mano. Las tres situaciones hablan de información que el programa ya tiene y la pantalla todavía no comunica.

Probá dividir la zona de trabajo en tres niveles de lectura. Cerca del encabezado colocá el objetivo estable, por ejemplo «Recuperar comprobantes desde el historial en web móvil». Abajo mostrá la actividad actual y una acción para detenerla. En un nivel de detalle desplegable guardá las evidencias verificadas con su revisión y el criterio asociado. Cuando hay una elección, la propuesta ocupa la zona principal. Cuando falta acceso, esa misma zona explica qué parte quedó pendiente y conserva las referencias que la persona todavía puede abrir. Así mantenés la orientación espacial aunque cambie el recorrido.

La palabra que elijas para cada estado determina qué puede inferir el equipo. «Consultando historial» significa que empezó una operación. «Historial consultado» exige que haya llegado una respuesta válida. «Sin coincidencias visibles» requiere que esa respuesta haya devuelto una lista vacía. «Acceso pendiente de revisión» puede agrupar motivos internos que conviene mantener reservados. Si la consulta tarda, la primera frase puede permanecer unos segundos. Cuando la operación falla, reemplazala por un mensaje de recuperación que indique qué hallazgos se conservaron. Este vocabulario se puede acordar antes de decidir si la interfaz tendrá una lista, un panel lateral o una vista completa.

Pensá también qué tiene que suceder cuando la persona toca detener. Enseguida podés deshabilitar nuevas propuestas para esa ejecución y mostrar «Deteniendo la búsqueda». El servidor registra la solicitud, evita iniciar otras herramientas y transmite la señal a las operaciones pendientes. Cuando confirma que el controlador quedó detenido, la interfaz cambia a «Búsqueda detenida» con las fichas que ya estaban verificadas. Si el navegador perdió conexión antes de confirmar, informá que el estado remoto es desconocido y ofrecé volver a consultarlo. El botón puede quedar disponible para repetir una solicitud de cancelación que el servidor trate de manera segura.

Para programar la vista en React podés usar un reductor. Es una función que recibe el estado anterior y un evento y devuelve el estado siguiente. Sirve cuando distintos eventos de red pueden llegar tarde y necesitás expresar con claridad qué transiciones aceptás. El fragmento parcial que sigue usa una identidad por ejecución y un número creciente para actualizaciones que traen una foto completa de los hallazgos visibles. Si recibieras solamente diferencias parciales, perder un número intermedio exigiría recuperar los cambios faltantes antes de seguir.

```tsx
type EstadoVista = {
  ejecucion: string
  secuencia: number
  fase: "buscando" | "deteniendo" | "detenida" | "resuelta" | "incompleta"
  visibles: string[]
}
function actualizar(anterior: EstadoVista, siguiente: EstadoVista): EstadoVista {
  if (anterior.ejecucion !== siguiente.ejecucion) return anterior
  if (siguiente.secuencia <= anterior.secuencia) return anterior
  if (["detenida", "resuelta", "incompleta"].includes(anterior.fase)) {
    return anterior
  }
  if (anterior.fase === "deteniendo" && siguiente.fase === "buscando") {
    return anterior
  }
  return siguiente
}
```

El ejemplo presupone que el servidor ordena las actualizaciones y que cada ejecución nueva arranca con un estado inicial propio. En React podés reiniciar el componente con una clave ligada al identificador de ejecución. Si la persona pidió detener justo cuando el servidor ya había confirmado una selección, podés recibir una resolución válida en la fase de detención. Explicá que la búsqueda terminó antes de procesar el pedido. Una política diferente podría ocultar esa recomendación por decisión de producto. En cualquiera de los dos casos conservá el orden de eventos necesario para entender qué ocurrió.

La vigencia de los permisos necesita un camino propio. Si revocan el acceso después de terminar la ejecución, el reductor del ejemplo ignora nuevas actualizaciones sobre un estado final. Para proteger el contenido, hacé que el contenedor superior vuelva a verificar autorización y retire la vista completa cuando corresponda. Controlá también la apertura de enlaces en el servidor. Una captura que alguien hizo cuando tenía permisos puede seguir existiendo, pero la aplicación debe evitar volver a entregar información que ya quedó fuera del alcance actual.

En la práctica visual, ensayá con tres anchos de pantalla y con nombres de fichas de tamaños muy distintos. Dale al estado un lugar estable, separá el nombre técnico de la descripción de uso y dejá que el título largo ocupe dos líneas antes de esconder la referencia. El número de lecturas puede ser útil para quien depura, aunque para una diseñadora apurada tal vez alcance con decir qué criterio falta comprobar. Mostrá el detalle por elección de la persona. Una bitácora que se expande sola y desplaza el botón de detener cada vez que llega un evento puede hacer especialmente difícil interrumpir el trabajo.

Terminá con un ensayo entre dos roles. Una persona actúa como servidor y entrega tarjetas con números de secuencia en un orden desparejo. Otra mueve las piezas de la interfaz y verbaliza qué sabe al recibir cada tarjeta. Incluí una tarjeta que corresponde a un encargo anterior y otra que comunica una búsqueda vacía. Después compará las decisiones con el reductor. Cuando una regla parezca correcta en código pero extraña en la conversación, anotá qué expectativa estaba en juego. Es una buena ocasión para corregir juntos el texto, la transición o el contrato del evento.

## 17.8. Cuánto vale la próxima lectura

**Figura 75 · Límite de una ejecución**

![Detenerse debe dejar suficiente información para que una persona pueda continuar.](graficos/75.svg)

Detenerse debe dejar suficiente información para que una persona pueda continuar.

En el caso de Fraternity App, encontrar una alternativa compatible tiene valor. Abrir diez documentos adicionales para confirmar lo que una ficha ya explica puede aumentar la demora sin mejorar la decisión. También existe el problema inverso. Un agente apurado puede cerrar con el primer componente que comparte palabras con el encargo. Necesitás una manera de decidir si el costo de seguir buscando está justificado por alguna pregunta pendiente. Esa decisión combina conocimiento del dominio, capacidad técnica y tolerancia de las personas a esperar.

Prepará una colección de tareas con tres grupos. En el primero hay una respuesta vigente en la categoría inicial. En el segundo hace falta interpretar una nota de migración para llegar a otra categoría. En el tercero la evidencia accesible resulta insuficiente. Para cada encargo documentá qué fichas son aceptables, qué condiciones deben acreditarse y qué causas justifican terminar sin elección. Si el equipo cree que siempre debería haber una respuesta, el tercer grupo va a generar discusiones valiosas sobre la diferencia entre la existencia de un componente y la capacidad de demostrar su uso desde una sesión concreta.

Compará un flujo fijo, un agente que elige después de cada observación y una versión con plan de hitos. Usá las mismas fichas, los mismos permisos y límites de tiempo comparables. El flujo fijo podría consultar recibos primero y, si ninguna opción resulta válida, pasar a historial. Para que la comparación sea informativa, agregá casos donde el orden óptimo cambia según la descripción y otros donde hay varias fichas parecidas. Si el catálogo tiene solo tres documentos y todos entran cómodamente en la consulta, el flujo directo puede resolver todo con menor complejidad. Guardá ese resultado cuando ocurra.

Tomemos una tanda ficticia de treinta encargos, diez por grupo. El flujo fijo resuelve correctamente nueve del primero, seis del segundo y nueve del tercero. El agente reactivo resuelve nueve, ocho y ocho. El que trabaja con hitos resuelve diez, ocho y nueve. Eso da veinticuatro, veinticinco y veintisiete aciertos. Supongamos que las lecturas totales fueron sesenta, noventa y ciento ocho. Las medias por encargo quedan en dos, tres y tres coma seis. Antes de festejar tres aciertos adicionales, investigá qué tipo de errores cambiaron y cuánto cuestan esas cuarenta y ocho lecturas extra frente al flujo inicial.

En el tercer grupo, ¿qué cuenta como éxito? El sistema tiene que detenerse con una declaración proporcionada a lo que sabe. Si el catálogo carece de una ficha visible, puede indicar que necesita más evidencia. Si faltó conexión, corresponde informar una interrupción. Si se agotó el presupuesto después de abrir documentos repetidos, clasificalo como límite alcanzado y revisá la trayectoria. Todas estas situaciones pueden producir una pantalla sin componente elegido. En la evaluación vale la pena separar la abstención justificada, la interrupción técnica y el abandono prematuro, porque cada una requiere una corrección distinta.

Revisá el costo de los errores con una persona de producto. Una recomendación equivocada que llega a producción podría obligar a rediseñar el historial y generar consultas en recepción. Una abstención excesiva puede costar cinco minutos de búsqueda manual. Una consulta a datos fuera del permiso es un incumplimiento del contrato y debería bloquear la entrega aunque todas las recomendaciones sean correctas. Evitá promediar estas dimensiones en una puntuación que permita compensar una falla de acceso con varios aciertos visuales. Definí primero las condiciones mínimas para habilitar la versión y después compará la calidad de las que cumplen.

En una muestra pequeña, mirá los recorridos uno por uno. Una mediana de tres segundos puede convivir con dos tareas que tardan un minuto, justamente las que requieren buscar una migración. Ordená las duraciones, identificá las más largas y averiguá si el tiempo se fue en generar una propuesta, consultar MongoDB o esperar una herramienta remota. Repetí algunos casos para ver cuánta variación hay entre ejecuciones. Si el modelo cambia el orden de las lecturas, comprobá si igual reúne la evidencia necesaria dentro del presupuesto. Una trayectoria distinta puede ser perfectamente aceptable.

Para decidir qué límite conviene, repetí la tanda con dos, tres y cuatro lecturas máximas. Anotá qué encargos pasan de incompletos a resueltos en cada salto. Si la cuarta lectura resuelve sobre todo migraciones documentadas de manera confusa, quizá tenga sentido mejorar esas fichas. Podés agregar un enlace explícito al reemplazo móvil, indexar la capacidad de reapertura o revisar los títulos. Después medí otra vez. Es interesante cuando la investigación sobre agentes termina produciendo un catálogo más fácil de usar para quienes prefieren buscar sin asistencia.

Queda la métrica de Tomás. Armá un prototipo con la variante elegida y pedile a una persona que encuentre el comprobante de marzo entre dos cuotas del mismo importe. Introducí una tarea intermedia antes de volver a pedirle el número de operación. Observá si usa el historial o intenta recuperar el mensaje temporal. Si la mayoría se pierde al identificar el mes, revisá la jerarquía tipográfica y el orden de la lista. El agente pudo haber acreditado correctamente que el componente admite mostrar un período. La responsabilidad de que ese período se reconozca en la composición sigue siendo del equipo que diseña el recorrido.

## 17.9. Laboratorio de sustitución y recuperación

Vamos a poner en práctica una promesa exigente. La misma tarea debería seguir respetando su contrato cuando cambiamos el formato de generación, cuando se revoca un permiso y cuando desaparece una integración. Para ensayar los tres escenarios necesitás el archivo del controlador y los adaptadores de la segunda sesión. Si empezás desde cero, copiá primero el bloque completo, ejecutalo y comprobá que informa diez pruebas superadas. Después agregá las dos funciones de adaptación al final del mismo archivo. Todos los ejercicios usan datos locales y decisiones simuladas.

Empezá por dibujar el recorrido esperado de una persona que ya sabe que los comprobantes viven en el historial. Escribí tres acciones en orden. Primero busca la categoría historial, después abre el detalle y finalmente elige la revisión tres. El resultado correcto requiere dos lecturas y tres propuestas. Marcá qué información tendría que devolver el servidor para justificar cada paso. Si tu diseño muestra el número de operación de Tomás en esta parte del asistente, volvé al alcance del objetivo. Para evaluar un patrón de interfaz alcanza con datos ficticios de ejemplo.

El siguiente fragmento extiende el archivo y transmite ese recorrido mediante dos proveedores de prueba. El primero serializa cada acción como una cadena completa. El segundo la presenta como el nombre de una operación y un objeto de argumentos. La prueba compara los resultados observables, incluida la cantidad de lecturas. Al final introduce dos acciones en la misma respuesta y exige que se rechacen antes de consultar el catálogo.

```ts
const porTexto = [historial, detalle, elegir].map(p => JSON.stringify(p))
const porLlamada = [
  { nombre: "buscar", argumentos: { categoria: "historial" } },
  { nombre: "abrir", argumentos: { id: "ReceiptDetail" } },
  { nombre: "elegir", argumentos: { id: "ReceiptDetail", revision: 3 } }
]
const texto = desdeTexto(async () => porTexto.shift() ?? "")
const llamadas = desdeLlamadas(async () => porLlamada.splice(0, 1))
const uno = await correr(texto, acceso)
const dos = await correr(llamadas, acceso)
for (const r of [uno, dos]) {
  if (r.estado !== "elegido" || r.ficha?.id !== detalle.id ||
      r.ficha.revision !== 3 || r.lecturas !== 2) throw new Error("Adaptador")
}
const doble = desdeLlamadas(async () => [
  { nombre: "buscar", argumentos: { categoria: "recibos" } },
  { nombre: "buscar", argumentos: { categoria: "historial" } }
])
const invalida = await correr(doble, acceso)
if (invalida.estado !== "formato" || invalida.lecturas !== 0) {
  throw new Error("Se ejecutó una respuesta ambigua")
}
console.log("Dos adaptadores y una propuesta múltiple comprobados")
```

Leé ahora la salida y hacé una modificación pequeña. Cambiá la revisión tres por dos únicamente en la respuesta del proveedor de llamadas. La prueba debe detenerse con un error. Antes de corregirla, inspeccioná el resultado de `dos`. El controlador tendría que haber producido una incompatibilidad y conservar las dos lecturas. Esa combinación te dice que la propuesta llegó bien formada, la búsqueda estaba permitida y la diferencia apareció al comparar la revisión. Restaurá el valor original y volvé a ejecutar para dejar una base conocida antes de la siguiente prueba.

El segundo escenario reproduce un cambio de acceso con la tarea en curso. La persona tenía permiso cuando el catálogo devolvió la ficha y cuando el agente la abrió. Durante la siguiente solicitud se modifica su rol. El adaptador devuelve una elección perfectamente válida en términos de contenido. La prueba simula ese cambio justo antes de que el programa la valide. Copiá este fragmento a continuación del anterior y observá qué información queda disponible internamente después de detenerse.

```ts
let permitidoAhora = true
const pasos = [historial, detalle, elegir]
const cambio: Proponer = async () => {
  const siguiente = pasos.shift()
  if (siguiente?.accion === "elegir") permitidoAhora = false
  return siguiente
}
const revocado = await correr(cambio, () => permitidoAhora)
if (revocado.estado !== "acceso" || revocado.ficha !== undefined ||
    revocado.lecturas !== 2) throw new Error("Cambio de permisos")
console.log("La selección se detuvo al cambiar el acceso")
```

La prueba confirma que la ficha dejó de entregarse como recomendación. El historial interno todavía puede tener su nombre. Dibujá la respuesta pública sin ese registro y redactá una frase de recuperación, por ejemplo «Cambió el acceso al catálogo. Revisá las colecciones disponibles antes de continuar». Si el programa envió una observación a un proveedor cuando el permiso estaba vigente, la revocación posterior requiere aplicar también las políticas de conservación acordadas para ese proveedor. El código local puede impedir usos futuros dentro del controlador y tiene límites claros sobre lo que ya salió de su proceso.

Tercer escenario. El catálogo se consulta mediante una integración externa que desaparece justo después de leer el panel de escritorio. En el programa de práctica, la búsqueda y la lectura todavía acceden directamente al arreglo en memoria. Sería engañoso simular la caída del catálogo arrojando un error desde el proveedor de propuestas y dar por probada la recuperación. Son dependencias diferentes. Marcá en el controlador los dos puntos donde se usa el arreglo para consultar categorías y abrir fichas, además de la comprobación final. Esos tres puntos van a necesitar una interfaz de acceso común para cambiar el origen de datos.

Este contrato parcial sirve para diseñar esa separación. El objeto de catálogo se construye en el servidor con el alcance de la sesión. Una búsqueda devuelve identificadores y una lectura devuelve una ficha. Los errores distinguen pérdida de conexión, acceso y cambio de versión o disponibilidad del documento. La aplicación puede decidir si vuelve a intentar una lectura según el tiempo y el presupuesto restantes.

```ts
type Consulta<T> =
  | { ok: true; valor: T }
  | { ok: false; causa: "conexion" | "acceso" | "cambio" }

interface CatalogoDeSesion {
  buscar(categoria: Categoria, s: AbortSignal): Promise<Consulta<string[]>>
  abrir(id: string, s: AbortSignal): Promise<Consulta<Ficha>>
}
```

### Desafío de continuidad

El equipo propone usar una copia local del catálogo cada vez que falle la integración. La copia se generó ayer y contiene la revisión tres del detalle. Hoy una persona de la organización dejó de tener permisos sobre esa colección. Otra persona conserva el permiso, aunque el componente pudo retirarse durante la mañana. Diseñá una política de continuidad para los dos casos y un ensayo que detecte si el sistema empezó a recomendar material sin comprobar vigencia. Ponete también en el lugar de la diseñadora que tiene que presentar una propuesta dentro de diez minutos.

Una respuesta razonable empieza separando qué se puede recuperar y qué se puede afirmar. Si la autorización actual se puede comprobar por una vía independiente, usala antes de devolver una sola ficha de la copia. Para quien perdió acceso, detené la consulta y evitá exponer el contenido o la lista histórica. Si la autorización depende del mismo servicio caído, mantené la tarea pendiente hasta poder verificarla. Una copia local puede tener información completa sobre componentes y carecer de toda información confiable sobre los permisos de la persona actual.

Para la segunda persona, si el producto permite consultar documentación histórica y el permiso está vigente, podés presentar la revisión almacenada con su fecha y un aviso de vigencia sin comprobar. Deshabilitá la selección final que exige una revisión actual. Ofrecé seguir preparando el boceto con datos de ejemplo o conservar el encargo para reanudarlo. Cuando se restablezca la consulta, volvé a pedir la ficha y compará el identificador, la revisión y los requisitos. Si existe una integración de respaldo autorizada que acredita vigencia y permisos equivalentes, podés usarla con el mismo contrato y registrar su procedencia.

Para ensayar esta política, prepará un catálogo de prueba que responda bien a la búsqueda y a la apertura, y falle al volver a leer durante la elección. Verificá que el controlador ampliado termine con estado de conexión y que la respuesta pública carezca de una recomendación vigente. En el siguiente ensayo hacé que la lectura final devuelva la revisión cuatro con la recuperación deshabilitada. El resultado esperado pasa a ser cambio o incompatibilidad según la clasificación acordada. Finalmente repetí con la revisión tres vigente y comprobá que se permita elegir. Las tres ejecuciones comparten una trayectoria inicial idéntica.

¿Qué pasa con los costos al recuperar la integración? Conservá la cantidad de propuestas y lecturas que ya se consumieron. Si necesitás iniciar un encargo nuevo porque venció la sesión, mostrá esa decisión y pedí una nueva acción de la persona para comenzar. Evitá encadenar reinicios invisibles que repitan el trabajo anterior. Si el proveedor de generación sigue disponible pero el catálogo perdió conexión, dejá de pedirle al modelo ideas para abrir fichas imposibles de consultar. El límite útil en ese momento lo conoce el controlador.

Probá también el camino inverso. El catálogo vuelve a estar disponible y la generación sigue caída. Para una persona que conoce el nombre del componente, ofrecé una búsqueda manual que use las mismas comprobaciones de lectura. Dejala abrir una referencia y conservarla dentro del proyecto si el alcance lo permite. Identificá esa elección como una decisión humana y guardá los criterios que quedaron por revisar. Así podés ensayar cuánto de la tarea se puede completar con un catálogo navegable y qué valor agrega realmente la interpretación de notas históricas. Medí el tiempo que lleva encontrar el detalle cuando la ficha anterior conserva un buen enlace de reemplazo.

Esta alternativa también requiere diseño. Si el acceso manual queda escondido dentro de un mensaje genérico de error, tal vez nadie llegue a descubrirlo. Ubicá la opción cerca del objetivo, conservá la categoría que ya seleccionó la persona y evitá cargar resultados que dependan de permisos vencidos. Cuando vuelva la generación, dejá que quien está trabajando decida si quiere pedir otra comparación. Reemplazar de golpe una elección manual por una propuesta automática podría borrar varios minutos de revisión cuidadosa.

### Una entrega que se pueda defender

Prepará para tu portfolio una grabación corta de la búsqueda que cambia de categoría al encontrar una nota de migración. Mostrá el resultado con los dos adaptadores y después el caso de permiso revocado. Identificá claramente qué partes usan respuestas simuladas, qué comprobaciones corren en Node y cuáles quedan como diseño para una integración real. Al lado incluí dos pantallas de Fraternity App, la confirmación que se puede cerrar y el acceso persistente al comprobante. Cerrá la historia con el ensayo que usarías para comprobar si Tomás encuentra el número al volver.

Una buena explicación oral puede empezar con el costo de perder una pista. Si todo lo que sabía la aplicación quedaba en una ventana temporal, Tomás tenía que reconstruir el camino. Si todo lo que sabe Lumbre queda en una conversación con un proveedor, el equipo enfrenta una dificultad parecida al cambiarlo. En los dos casos diseñaste una forma de conservar el estado pertinente, darle una identidad y verificar qué sigue disponible cuando alguien vuelve. Ese paralelismo conecta decisiones de interfaz con decisiones de arquitectura sin exigir que la persona que escucha conozca cada detalle del código.

En el próximo capítulo vamos a mover la consulta de catálogo a un proceso independiente y a conectarla mediante MCP, el protocolo de contexto de modelos. Vamos a construir un servidor y un cliente de TypeScript, inspeccionar qué herramientas anuncia el servidor y provocar una desconexión real. Conservá el contrato de búsqueda y lectura del laboratorio. Te va a servir para juzgar qué parte de la integración se puede reemplazar y qué controles tienen que seguir activos aunque cambie el medio por el que viajan los datos.

## Lecturas para profundizar

- [ReAct](https://react-lm.github.io/). Explorá los ejemplos originales de alternancia entre acciones y observaciones.
- [Plan-and-Solve Prompting](https://aclanthology.org/2023.acl-long.147/). Leé el planteo y los límites de las tareas estudiadas por Wang y colaboradores.
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents). Compará decisiones de arquitectura para flujos y agentes.
- [TypeScript. Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html). Practicá cómo una comprobación reduce las alternativas posibles.
- [Node.js. Global objects](https://nodejs.org/api/globals.html). Consultá las secciones de AbortSignal y structuredClone para ampliar el controlador.
