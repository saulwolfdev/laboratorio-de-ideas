# Capítulo 21. Del cambio en una pantalla a una revisión automática

## 21.1. Los ocho píxeles que nadie volvió a mirar

La biblioteca de componentes de GIRA acaba de estrenar un nuevo tratamiento para las promociones. La diseñadora ajustó el espacio interior de la etiqueta para que los números respiren mejor. Cuatro píxeles de cada lado alcanzaron para separar el porcentaje del borde redondeado y mejorar el equilibrio con el resto de la tarjeta. En la página de componentes el cambio se ve impecable. En la pantalla del restaurante también. En el listado de favoritos, cuando el teléfono es angosto y el local tiene una promoción bancaria, el precio empieza a perder los últimos dígitos.

La primera noticia llega por una captura de soporte. En la imagen se lee un signo de pesos, tres cifras y unos puntos suspensivos. El equipo reconstruye el problema y descubre algo incómodo. La combinación que falló ya existía entre sus ejemplos de prueba. Se había creado justamente después de otra promoción extensa, seis meses atrás. Durante la revisión del cambio nadie se acordó de volver a abrirla. El archivo tenía una página llamada casos especiales, el proyecto de frontend tenía una historia de ejemplo y Lumbre mantenía una referencia a las dos. Para encontrar la falla alcanzaba con saber qué revisar y cuándo hacerlo.

Te propongo que te hagas cargo de una automatización pequeña. Cuando alguien marque una versión del archivo de diseño para revisión, un programa va a identificar los componentes relevantes, consultar sus ejemplos vinculados y preparar una propuesta de comprobaciones. Si dispone de una implementación candidata, podrá ejecutar las pruebas sobre ella y adjuntar resultados. Cuando falte esa implementación, va a decirlo. La persona que diseña podrá ver qué cambió, qué combinaciones necesitan atención y cuáles de las comprobaciones ya se hicieron. La decisión de aceptar el cambio seguirá en manos del equipo.

Antes de programar observá cómo se hace hoy la revisión. Una diseñadora abre el archivo, compara dos versiones, escribe en un canal interno qué cree que cambió y busca a quien mantiene el componente de React. Esa persona pregunta qué variantes están afectadas, prepara un ejemplo local y manda tres capturas. Cuando llega la cuarta, la diseñadora ya hizo otro ajuste. Nadie sabe con certeza a qué versión corresponde cada captura. Contá cuántas veces se vuelve a pedir una referencia que ya existía y en qué momentos una persona espera a que otra encuentre un dato. Ahí tenés candidatos concretos para automatizar.

En una muestra inventada de doce cambios recientes, nueve llegaron con al menos una captura. Solamente cuatro permitían identificar juntos la versión de diseño, la versión de código y el caso que se había probado. Para siete cambios existían ejemplos de tamaño angosto, pero el historial mostraba que se habían ejecutado en dos. Con esos datos podrías definir un objetivo inicial bastante más útil que producir muchas capturas. Queremos que cada caso exigido para un cambio aparezca con evidencia verificable o con un motivo explícito por el que sigue pendiente.

Definí dos medidas para que el objetivo conserve sentido. La cobertura de ejecución cuenta cuántos casos exigidos llegaron a ejecutarse sobre la implementación correspondiente. La trazabilidad cuenta cuántos resultados permiten reconstruir la combinación de diseño, código, datos y entorno. Una revisión con diez casos y diez explicaciones de por qué faltan las pruebas puede tener un excelente registro de pendientes y una cobertura de ejecución de cero. Si las personas dejan de abrir los informes por exceso de avisos irrelevantes, agregá una observación sobre qué hallazgos produjeron una decisión o una pregunta útil.

También te conviene medir el tiempo que transcurre desde que alguien marca una versión hasta que otra persona puede entender qué necesita revisar. En un equipo chico, una lista breve de combinaciones afectadas podría llegar mucho antes que todas las capturas. Dejá que la persona empiece a trabajar con esa lista. Cuando aparezcan los resultados posteriores, vinculalos a la revisión existente. Evitá generar una nueva conversación por cada tamaño de pantalla. Una buena parte del valor de esta automatización va a depender de cómo administra la atención de quienes la usan.

La tarea involucra tres maneras de mirar el mismo cambio. Como diseñador gráfico vas a juzgar espacio, peso visual y legibilidad de cifras. Como diseñador de producto vas a decidir qué necesita saber alguien para comparar ofertas y en qué situaciones un precio incompleto invalida la propuesta. Como desarrollador vas a localizar la propiedad que determina el ancho y el contenedor que recorta el texto. La automatización puede reunir las condiciones para que esas tres miradas trabajen sobre el mismo ejemplo. Todavía hay que enseñar al programa dónde encontrarlo.

Para arrancar usá una tarjeta, una promoción y dos anchos. Elegí una pantalla donde el precio comparte fila con la etiqueta y otra donde aparece debajo. Esa segunda composición va a servirte para comprobar si el programa distingue un uso que merece atención de otro que puede quedar como referencia. A medida que avances, conservá una pregunta sencilla. Si volvieras a cambiar esos ocho píxeles mañana, ¿qué tendría que pasar para que te enteraras del riesgo antes de que llegara otra captura de soporte?

## 21.2. La diferencia entre consultar un dato y recibir un aviso

**Figura 85 · Del evento a la aplicación**

![Registrar qué evento llegó permite explicar el trabajo que se disparó.](graficos/85.svg)

Registrar qué evento llegó permite explicar el trabajo que se disparó.

Supongamos que querés enterarte de cada versión que el equipo prepara para revisar. Podrías abrir el historial a las nueve de la mañana, al mediodía y antes de terminar la jornada. Un programa también puede hacerlo. A esa estrategia de consultar a intervalos se la conoce como sondeo, o polling. Tenés control sobre la frecuencia y podés aprovechar cada visita para recuperar novedades que se acumularon mientras el sistema estuvo apagado. A cambio, hacés consultas aunque nadie haya trabajado en el archivo y las novedades esperan hasta la próxima visita.

Otra opción consiste en dejar una dirección preparada para recibir un aviso cuando suceda algo. Un webhook es una forma de conectar aplicaciones mediante una solicitud enviada a una dirección acordada al producirse un evento. En nuestro ejemplo el servicio de diseño hace una solicitud HTTP al programa de Lumbre cuando alguien crea una versión con nombre. HTTP es el protocolo con el que cliente y servidor intercambian solicitudes y respuestas en la web. El aviso incluye datos que permiten saber qué ocurrió. Después Lumbre puede usar esos datos para consultar la versión correspondiente.

Una API es una interfaz que especifica qué operaciones ofrece un sistema, qué información espera recibir y cómo devuelve los resultados. En la API de archivos de Figma, por ejemplo, se pueden consultar nodos concretos de un archivo. Un nodo puede representar un marco, un componente o una capa de texto dentro de la estructura del documento. Si sabés qué archivo, qué versión y qué nodos te interesan, podés pedir ese subconjunto y preparar una comparación. El webhook te ayuda a enterarte del acontecimiento y la consulta a la API te permite investigar sus consecuencias.

En la documentación de eventos de Figma vas a encontrar FILE_VERSION_UPDATE. Se produce al crear una versión con nombre en el historial. Entre los campos del aviso figuran la clave del archivo, el identificador de la versión y la etiqueta que eligió la persona. Para nuestro ejercicio el equipo acuerda iniciar el nombre de las candidatas con la palabra Revisar seguida de un espacio. Una versión llamada Exploración de verano puede quedar en el historial sin iniciar las pruebas. Este acuerdo editorial pertenece a GIRA. Otro equipo podría preferir una selección manual en Lumbre que permita elegir una versión ya existente.

El siguiente ejemplo representa únicamente los campos de interés de un aviso ficticio. La solicitud real incluye más información. En particular, evitamos copiar valores de verificación y datos personales a los ejemplos, los registros de diagnóstico y las conversaciones con modelos.

```json
{
  "event_type": "FILE_VERSION_UPDATE",
  "file_key": "archivoDemo",
  "version_id": "72",
  "label": "Revisar etiqueta de promoción",
  "webhook_id": "9"
}
```

Hay dos identidades que vale la pena escuchar con cuidado. El identificador del webhook permite reconocer la suscripción que originó el aviso. Una misma suscripción puede informar muchas versiones distintas. Si lo usás como clave única para decidir qué trabajo ya hiciste, después de la primera versión podrías descartar todas las siguientes. En la aplicación vamos a identificar una revisión con el proyecto, la fuente, el archivo, la versión y el procedimiento que queremos ejecutar. Más adelante vamos a distinguir esa revisión de cada ensayo sobre una versión específica de código.

### Elegir cuándo empezar

Probá imaginar el volumen de trabajo si cada ajuste de un espacio iniciara dos navegadores, diez capturas y una conversación con un asistente. Durante una sesión de exploración podés modificar el mismo borde decenas de veces. En el caso de GIRA interesa el momento en que una persona decide mostrar una combinación al resto del equipo. Usar una versión con nombre como disparador acerca la automatización a ese hábito. También deja una referencia a la que podés volver aunque la persona siga editando el archivo.

Hay otro camino de entrada igualmente importante. Una diseñadora abre Lumbre, elige el archivo y pide revisar la versión 72 porque se dio cuenta de que había olvidado incluir una pantalla. El programa debería poder recibir ese pedido manual y aplicar los mismos criterios de selección y seguimiento. Si la revisión ya existe, puede abrirla y ofrecer agregar el nuevo caso o iniciar otro ensayo según corresponda. El día que un aviso se pierda, vas a agradecer haber conservado esta posibilidad.

Para decidir si necesitás además una comprobación periódica, evaluá el costo de perder un cambio. Si el equipo revisa dos versiones por semana y siempre abre Lumbre antes de entregar, una lista manual de candidatas pendientes podría alcanzar. Si diez equipos publican versiones durante todo el día, quizás convenga consultar a intervalos el historial autorizado y compararlo con las revisiones registradas. Esta operación de reconciliación busca diferencias entre lo que ocurrió en la fuente y lo que tu programa llegó a procesar. Cuando detecta una ausencia, puede preparar el mismo trabajo que hubiera creado el aviso original.

Conservá el historial de decisiones sobre el disparador. Un nombre de versión es cómodo, aunque una falta de ortografía puede dejar una candidata afuera. Mostrá ejemplos del nombre esperado en el lugar donde el equipo prepara la entrega y permití consultar versiones que quedaron sin revisar. La interfaz de una automatización empieza bastante antes del panel de resultados. Empieza cuando alguien necesita saber qué acción va a poner el proceso en marcha.

## 21.3. Construir el recorrido desde el archivo hasta React

En el archivo de diseño la pieza se llama Promoción bancaria. En el catálogo de Lumbre aparece bajo el nombre Descuento con medio de pago. En React se importa como OfferBadge. En la documentación de favoritos, la persona que armó el ejemplo la llamó promo larga. Si escribís un programa que busque coincidencias exactas por nombre, las cuatro referencias van a parecer piezas distintas. Si buscás por parecido de palabras, podrías terminar incluyendo una insignia de envío gratis con restricciones de composición diferentes.

La primera inversión que haría en este proyecto consiste en mantener una relación explícita entre esas referencias. Elegí una identidad interna que se mantenga mientras siga tratándose del mismo componente de producto. En nuestro caso será promo-banco. Asociá la clave del archivo y el identificador del nodo de referencia, el módulo de React que implementa la pieza y los ejemplos que interesa volver a ejecutar cuando cambie. Una persona del equipo tiene que poder revisar esa relación, corregirla y comprobar qué casos agrega al recorrido.

El siguiente fragmento representa una entrada parcial de un catálogo interno. Los nombres de archivos, identificadores y casos son ficticios. Fijate en que cada uso tiene una composición explícita. Eso va a permitirte ordenar las pruebas sin pedirle a un modelo que adivine dónde se muestra el precio.

```ts
const ficha = {
  id: "promo-banco",
  archivo: "archivoDemo",
  nodo: "31:8",
  modulo: "ui/OfferBadge.tsx",
  versionMapa: "mapa-4",
  usos: [
    { caso: "favoritos-angosto", precio: "misma-fila", ancho: 320 },
    { caso: "favoritos-amplio", precio: "misma-fila", ancho: 430 },
    { caso: "detalle-angosto", precio: "otra-fila", ancho: 320 }
  ]
} as const
```

La relación entre la insignia y favoritos puede mantenerse de varias maneras. En una biblioteca chica alcanza con agregar los usos al registrar ejemplos. En un proyecto más grande podés analizar qué módulos importan el componente y contrastar el resultado con un inventario de ejemplos. Una importación indica una relación de código, pero podría pertenecer a una variante que nunca se muestra en la pantalla que estás probando. A la inversa, una tarjeta intermedia puede importar la etiqueta y aparecer en diez pantallas que jamás mencionan OfferBadge directamente.

Para descubrir esas relaciones dibujá en papel el recorrido que hace el componente. La pantalla de favoritos renderiza una lista. Cada fila de la lista contiene una tarjeta de comercio. La tarjeta recibe información sobre una oferta y elige qué insignia incluir. En el detalle del restaurante hay otro recorrido que comparte la insignia pero usa un contenedor distinto. Si cambia el espacio interior de la insignia, te interesa inspeccionar ambos usos. Si el cambio pertenece exclusivamente al contenedor de favoritos, quizá puedas concentrarte en los dos ejemplos de esa pantalla.

Una aplicación puede representar ese recorrido como un grafo, un conjunto de elementos conectados por relaciones. En este caso interesa recorrerlo en dirección inversa a la composición. Empezás por la pieza que cambió y buscás quién la usa, después quién usa a esos componentes y así hasta llegar a los ejemplos de pantalla. Llevá una cuenta de los elementos ya visitados para evitar recorridos repetidos o circulares. Si el mismo ejemplo aparece por dos caminos, ejecutalo una sola vez y conservá ambos motivos en el informe.

### Qué pasa cuando falta una relación

Imaginá que otra diseñadora duplicó el componente en una página de experimentación y terminó reemplazando el original por la copia. Visualmente son idénticos, pero el catálogo sigue apuntando al nodo anterior. Al consultar la versión candidata podrías obtener un valor nulo para ese identificador. La documentación de la API de archivos de Figma contempla esa posibilidad. El programa debería informar que perdió la referencia y pedir que se revise la correspondencia. Concluir que hubo cero cambios dejaría una zona entera del producto sin inspección.

En ese punto Lumbre puede aportar una ayuda muy concreta. Puede buscar otros componentes del catálogo con descripciones parecidas, comparar nombres de propiedades y presentar dos o tres candidatos con las razones de la coincidencia. Dejá que una persona confirme cuál corresponde antes de modificar el mapa compartido. El mismo aspecto visual podría pertenecer a una copia que el equipo decidió mantener separada por motivos de negocio. Conservá quién validó la relación y desde qué versión resulta aplicable para que una revisión histórica pueda seguir usando su propio mapa.

La selección de ejemplos también tiene una parte editorial. Dos anchos de pantalla son un buen comienzo, aunque una tarjeta puede romperse en un ancho intermedio justo antes de que cambie la distribución de columnas. Agregá casos cerca de los puntos donde el diseño cambia de comportamiento. Conservá un precio de muchas cifras, una promoción extensa y un ejemplo sin oferta. El caso sin oferta permite detectar una reparación que deje espacio reservado para una etiqueta ausente y termine desplazando el precio en todos los comercios.

Para cerrar esta sesión prepará una ficha de correspondencia para un componente de tu propio trabajo. Elegí uno que aparezca en dos pantallas con propósitos distintos. Escribí qué relación estás seguro de conocer y qué vínculo todavía tendrías que comprobar. Esa distinción te va a permitir interpretar una lista vacía de resultados. A veces significa que el cambio quedó fuera del alcance acordado. Otras veces significa que el programa todavía carece de información para encontrar a quién afecta.

## 21.4. Un programa de Node que decide qué revisar

Vamos a construir el centro de la automatización sin conectarnos a ninguna cuenta. Node es un entorno que permite ejecutar JavaScript fuera del navegador. En este ejercicio lo vamos a usar para correr TypeScript retirando sus anotaciones de tipos. El programa toma una revisión conocida, dos mediciones del espacio interior y un mapa pequeño de ejemplos. Devuelve un plan de trabajo que después podrías guardar en MongoDB, mostrar en una interfaz o entregar a otro proceso.

Para que la prueba tenga una conclusión precisa, limitá el alcance del comparador. Solamente estudia el espacio horizontal interno de una etiqueta que conserva el mismo contenido, tipografía, borde y modalidad de ajuste al contenido. Bajo esas condiciones, pasar de ocho píxeles a doce en cada lado aumenta en ocho píxeles el ancho que necesita la pieza. Con un ancho fijo, el mismo cambio puede reducir el espacio interior disponible para el texto. Necesitarías otra comprobación para ese modo de composición. Un programa cuidadoso explicita qué propiedad comparó y deja las demás fuera de sus conclusiones.

El plan incluye una clave estable para el trabajo, una situación y una lista de casos. Si falta alguna medición, vamos a pedir que se revise la referencia. Si ambas coinciden, el mensaje se limita a la propiedad medida. Si hay un cambio y el mapa carece de casos, queda pendiente completar la cobertura. Para simplificar el programa los datos ya llegan normalizados y las medidas son números finitos y válidos. El identificador de archivo y las versiones son cadenas opacas. Podés compararlas por igualdad sin atribuirle a su escritura un orden cronológico.

Guardá el programa completo como plan.ts y ejecutalo con `node --experimental-strip-types plan.ts`. La simulación final entrega dos veces la misma entrada y después cambia la versión del mapa. Queremos obtener una sola revisión para el primer par y otra cuando cambian las reglas de selección.

[Abrir el ejemplo completo de TypeScript](laboratorios/21.mts) · Para correrlo con Node desde esta carpeta usá `node --experimental-strip-types laboratorios/21.mts`.

```ts
type Medida = { izquierda: number, derecha: number }
type Entrada = {
  proyecto: string
  archivo: string
  base: string
  candidata: string
  mapa: string
  antes: Medida | null
  despues: Medida | null
  casos: string[]
}

function preparar(e: Entrada) {
  const clave = JSON.stringify([
    e.proyecto, "figma", e.archivo, e.base, e.candidata,
    e.mapa, "promo-banco", "espacio-horizontal-v1"
  ])
  if (!e.antes || !e.despues) {
    return { clave, estado: "referencia-pendiente", casos: [] }
  }
  const izq = e.despues.izquierda - e.antes.izquierda
  const der = e.despues.derecha - e.antes.derecha
  if (izq === 0 && der === 0) {
    return { clave, estado: "mismo-espacio-horizontal", casos: [] }
  }
  const casos = [...new Set(e.casos)].sort()
  return {
    clave,
    estado: casos.length ? "probar" : "faltan-ejemplos",
    casos,
    delta: izq + der
  }
}

const ejemplo: Entrada = {
  proyecto: "gira", archivo: "demo", base: "71", candidata: "72",
  mapa: "4", antes: { izquierda: 8, derecha: 8 },
  despues: { izquierda: 12, derecha: 12 },
  casos: ["favoritos", "detalle", "favoritos"]
}
function exigir(condicion: boolean) {
  if (!condicion) throw Error("Falló una prueba del plan")
}
const plan = preparar(ejemplo)
exigir(plan.estado === "probar" && plan.delta === 8)
exigir(plan.casos.join(",") === "detalle,favoritos")
exigir(preparar({ ...ejemplo, despues: null }).estado === "referencia-pendiente")
exigir(preparar({ ...ejemplo, casos: [] }).estado === "faltan-ejemplos")
exigir(preparar({ ...ejemplo, despues: ejemplo.antes }).estado
  === "mismo-espacio-horizontal")
const asimetria = preparar({
  ...ejemplo, despues: { izquierda: 10, derecha: 6 }
})
exigir(asimetria.estado === "probar" && asimetria.delta === 0)
const cola = new Map<string, ReturnType<typeof preparar>>()
for (const entrada of [ejemplo, ejemplo, { ...ejemplo, mapa: "5" }]) {
  const p = preparar(entrada)
  if (!cola.has(p.clave)) cola.set(p.clave, p)
}
exigir(cola.size === 2)
console.log(plan, cola.size)
```

La prueba de asimetría es especialmente interesante para alguien que trabaja con composición. Un lado gana dos píxeles y el otro pierde dos. El cambio total de ancho es cero. Sin embargo, la posición del texto dentro de la pieza se desplaza y puede cambiar la percepción de centrado. Si hubieras comparado solamente el ancho total, esa modificación se habría escapado. Si querés diferenciar la prioridad de las comprobaciones, podés marcar ese caso para revisar alineación y reservar la prueba de recorte más urgente para los aumentos de ancho.

El programa usa un conjunto para quitar repeticiones de la lista y después la ordena. En esta versión cada nombre de caso representa una combinación completa de condiciones. Si favoritos contiene varios tamaños que querés ejecutar por separado, dales nombres distintos como los de la ficha anterior. Un identificador que omite el ancho puede borrar justamente la diferencia que motivó el ejercicio. Lo mismo ocurre con la clave de revisión. La versión del mapa representa una selección fija de usos. Cada cambio de esa selección necesita una versión nueva o una identidad calculada a partir de su contenido.

En la simulación, la cola es un mapa en la memoria de un único proceso. Si cerrás Node, el mapa desaparece. Si arrancás dos procesos, cada cual tiene su propio mapa y ambos podrían aceptar el mismo trabajo. En la próxima sección vamos a reemplazar esa comodidad de laboratorio por un registro compartido. La ventaja de haber escrito primero una función independiente es que todas las pruebas sobre el espacio interior y la selección de ejemplos siguen sirviendo cuando cambia el mecanismo de almacenamiento.

Prestá atención a qué información todavía falta. El plan sabe qué ejemplos debería investigar y sobre qué diseño. Todavía carece de una versión de React que implemente el cambio. Si corrés el código anterior del producto y las capturas se ven bien, lo único que comprobaste es el comportamiento de ese código anterior. El panel debería poder distinguir un plan listo para asignar de una revisión con pruebas ejecutadas. Es una diferencia pequeña de redacción que puede evitar una aprobación equivocada.

## 21.5. Recibir el aviso, consultar la versión y sobrevivir a una interrupción

**Figura 86 · El mismo aviso dos veces**

![La entrega repetida de una notificación debería conservar un solo efecto.](graficos/86.svg)

La entrega repetida de una notificación debería conservar un solo efecto.

El primer prototipo conectado suele hacer todo dentro de la solicitud que recibe el aviso. Consulta el archivo, le pide a un modelo que lo resuma, inicia un navegador, saca las capturas y recién entonces responde. El recorrido funciona durante la demostración con un archivo chico. Cuando aparecen varias pantallas o la consulta tarda, el emisor puede dejar de esperar. A esa altura quizás ya guardaste dos capturas y empezaste una tercera. Si el aviso vuelve a llegar, necesitás saber qué parte del trabajo habías hecho.

Separá la recepción del procesamiento. Al recibir la solicitud, el servidor comprueba la procedencia según el mecanismo documentado para esa integración, limita el tamaño, valida la estructura y comprueba que la suscripción corresponda al archivo y al proyecto configurados. En el caso de Figma, el aviso incluye el valor de verificación configurado para el webhook. Mantenelo fuera de los registros y de los mensajes que vas a enviar a otras herramientas. La credencial para consultar archivos tiene otra función y el servidor debe administrarla por separado.

Una vez reconocido el evento, guardá una entrada duradera que permita reconstruir el trabajo aunque se apague el proceso. Recién después devolvé una respuesta de recepción exitosa compatible con lo que espera el emisor. Si la escritura falla, conservá esa diferencia en la respuesta y en tus alertas internas. Comprobá qué comportamiento ofrece el servicio frente a una entrega fallida y prepará una forma de recuperar versiones faltantes. El mensaje de recepción significa que Lumbre se hizo cargo de procesar el cambio. El resultado de la comparación va a estar disponible más adelante.

Al primer registro podemos darle una identidad formada por proyecto, fuente, archivo, versión candidata y tipo de evento. El proceso encargado de planificar va a fijar cuál era la versión de referencia acordada y qué mapa de componentes debe usar. Guardá esa elección antes de ejecutar la comparación. Si el proceso se reinicia más tarde, le conviene recuperar la elección guardada en lugar de volver a preguntarse cuál es la referencia actual. Un cambio de referencia deliberado puede producir otro plan para la misma candidata sin necesidad de inventar un aviso nuevo.

El siguiente fragmento parcial muestra la escritura de recepción en MongoDB. La colección usa el identificador del documento como clave única. Los datos provienen de un aviso ya validado y de la configuración del servidor. La operación crea el registro si falta. Cuando ya existe, conserva su estado. En una implementación completa manejá los errores de escritura y comprobá la identidad si dos inserciones simultáneas producen un conflicto de clave.

```ts
const identidad = JSON.stringify([
  proyecto, "figma", aviso.file_key,
  aviso.version_id, aviso.event_type
])

await recepciones.updateOne(
  { _id: identidad },
  { $setOnInsert: {
    estado: "pendiente",
    recibido: new Date(),
    archivo: aviso.file_key,
    candidata: aviso.version_id,
    proyecto
  } },
  { upsert: true }
)
```

Se suele llamar idempotente a una operación cuyo efecto previsto se mantiene al repetirla con la misma entrada. En esta escritura queremos conservar una sola recepción sin reiniciar una que ya terminó. Todavía podrías producir dos avisos externos desde el proceso que trabaja sobre esa recepción. Tenés que estudiar cada efecto por separado. Si guardás el informe final y después lo enviás a otra aplicación, preguntate qué harías si el programa se interrumpe exactamente entre ambas operaciones o inmediatamente después del envío.

### Consultar una versión concreta

El proceso de trabajo toma una recepción pendiente mediante una actualización condicional que reserva la tarea durante un plazo y registra un número de intento. Si deja de renovar la reserva, otra instancia puede recuperarla. Para guardar los resultados exigí que el intento siga siendo el vigente. Después de tomar la tarea, consultá la versión de referencia y la candidata con los identificadores fijados en el plan. Este fragmento parcial de Node usa una credencial OAuth de lectura gestionada por el servidor y consulta un nodo de un archivo autorizado.

```ts
async function leerNodo(
  archivo: string, version: string, nodo: string, token: string
): Promise<unknown> {
  const url = new URL(
    "https://api.figma.com/v1/files/" +
    encodeURIComponent(archivo) + "/nodes"
  )
  url.searchParams.set("ids", nodo)
  url.searchParams.set("version", version)
  const respuesta = await fetch(url, {
    headers: { Authorization: "Bearer " + token },
    signal: AbortSignal.timeout(8000)
  })
  if (!respuesta.ok) throw Error("Consulta de archivo " + respuesta.status)
  return respuesta.json()
}
```

La función devuelve un valor desconocido a propósito. El paso siguiente debe comprobar la estructura, la versión obtenida, la existencia del nodo y que los campos de espacio interior correspondan al tipo de elemento que estás midiendo. Si falta un valor, averiguá si el contrato de esa propiedad define un valor por defecto o si la medición queda pendiente. Convertir cualquier dato faltante en cero puede hacer que una referencia perdida parezca una enorme reducción de espacio.

El tiempo máximo de ocho segundos sirve como ejemplo de una decisión operativa. Para poder distinguir mejor las fallas en producción, conservá el código de estado y las indicaciones de espera que ofrezca el servicio en un error estructurado. Una limitación temporal de consultas puede justificar un nuevo intento después del intervalo indicado. Una credencial sin acceso al archivo necesita otra intervención. Definí un número máximo de intentos, separalos en el tiempo y dejá el trabajo disponible para una revisión manual si se agotan. Cuando varios trabajos comparten una cuenta, coordiná sus consultas para evitar que todos vuelvan a probar al mismo tiempo.

Cerrá esta parte simulando un corte justo después de guardar la recepción. Reiniciá el proceso que consume pendientes y comprobá que encuentra el trabajo, usa la misma candidata y produce un único plan. Repetí el corte después de crear el plan y antes de cerrar la recepción. Si la identidad del plan permanece estable, podés reconocer lo ya creado y completar el cierre. Esa prueba resume una decisión que tiene bastante peso en la experiencia del equipo. Una falla de infraestructura debería dejar un pendiente comprensible y recuperable.

## 21.6. De una propiedad de diseño a una prueba visual

La persona que mantiene OfferBadge acaba de subir una implementación candidata al entorno de prueba. Te pasa una referencia inmutable a la versión de código y una dirección donde se pueden abrir los ejemplos. Antes de sacar capturas, verificá qué versión está sirviendo esa dirección. En muchos equipos la dirección de vista previa permanece igual mientras llegan cambios nuevos. Si el programa guarda la referencia de la primera versión y termina probando la segunda, vas a tener un informe prolijo con evidencia mal atribuida.

Definí la identidad de cada ensayo con el plan, la revisión de código, el caso, la versión de los datos ficticios y el perfil de navegación. Ese perfil puede incluir motor y versión del navegador, sistema, tipografías disponibles, dimensiones, escala y preferencias de movimiento. Las comparaciones visuales son sensibles a diferencias de renderizado. La guía de Playwright sobre capturas de referencia recomienda generar y comparar las imágenes en condiciones consistentes. Si una compañera revisa el resultado desde una computadora diferente, debería poder consultar las capturas generadas en el entorno acordado.

El primer caso de favoritos tiene una fila de precio de doscientos cincuenta píxeles disponibles. En la versión anterior, el precio requería ciento treinta y seis, la separación ocupaba ocho y la promoción necesitaba ciento dos. Sumá las tres medidas y obtenés doscientos cuarenta y seis. Te quedan cuatro píxeles. La candidata agrega ocho al ancho de la promoción y lleva la necesidad total a doscientos cincuenta y cuatro. Ya podés anticipar que algo va a tener que ceder. Qué va a ceder depende de las reglas de distribución del contenedor.

En una fila flexible de CSS, los elementos tienen condiciones de crecimiento, reducción y tamaño mínimo. Si al precio le permitiste reducirse hasta cero y activaste el recorte con puntos suspensivos, es un candidato probable a absorber el faltante. Si decidís que el precio conserve su ancho, el problema puede trasladarse a la promoción o desbordar el contenedor entero. Probá una composición que permita pasar la promoción a otro renglón cuando falte espacio. Volvé a mirar la altura de las tarjetas y la relación entre producto, precio y oferta. Resolver el recorte podría cambiar el ritmo visual de toda la lista.

La prueba siguiente es parcial y requiere Playwright, una aplicación de ejemplo disponible bajo una dirección base configurada y elementos identificados en el HTML. Las cifras y los textos provienen de un caso fijo. La prueba controla el contenido del precio, busca un recorte horizontal en el elemento que lo dibuja y compara la tarjeta con una captura de referencia revisada. Para que la medición tenga sentido, el elemento del precio tiene que generar una caja medible y ser el que aplica el recorte.

```ts
import { test, expect } from "@playwright/test"

test("favoritos conserva el precio completo", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 })
  await page.goto("/ejemplos/favoritos-angosto")
  const tarjeta = page.getByTestId("comercio-demo")
  const precio = tarjeta.getByTestId("precio")
  await expect(precio).toHaveText("$ 128.950")
  await page.evaluate(async () => { await document.fonts.ready })
  const recorte = await precio.evaluate(
    el => el.scrollWidth > el.clientWidth
  )
  expect(recorte).toBe(false)
  await expect(tarjeta).toHaveScreenshot("favoritos-angosto.png", {
    animations: "disabled"
  })
})
```

El texto completo puede seguir presente en el documento mientras la pantalla muestra apenas la mitad. Por eso incluimos la medición. A su vez, el elemento puede tener espacio interno suficiente y quedar tapado por un contenedor superior o por otra capa. Ahí la comparación visual aporta otra posibilidad de descubrir la falla. Si la primera comprobación detiene el ensayo, configurá la captura de evidencia al fallar o separá las comprobaciones en pruebas independientes para poder consultar la imagen del problema. Revisá además que las fuentes esperadas se hayan cargado. Esperar a que se resuelva la carga también puede terminar con una fuente de reemplazo.

### Qué significa una diferencia de imagen

En este caso esperás que la etiqueta se vea distinta. Un programa que compare cada píxel va a señalar una diferencia incluso cuando el cambio sea perfecto. Mostrá la imagen anterior, la candidata y la región que cambió. Separá la diferencia esperada dentro de la etiqueta de las consecuencias sobre el precio y el resto de la tarjeta. Evitá actualizar la imagen de referencia automáticamente cada vez que falla la comparación. La referencia sirve para expresar qué versión visual aceptó el equipo bajo esas condiciones.

Podés pedirle a Lumbre que prepare un resumen de las diferencias medibles y sugiera dónde mirar primero. Entregale el aumento de ocho píxeles, la información de que el precio comparte fila y el resultado de la prueba de recorte. Si además recibe imágenes, usá capturas ficticias autorizadas para ese procesamiento. El resumen podría decir que el precio excede su caja en cuatro píxeles y que conviene comprobar la distribución de la fila. El número tiene que venir de la medición efectiva. La cuenta de anchos del comienzo era una predicción bajo supuestos específicos.

Para resolver la propuesta, compará dos tarjetas con una persona que tenga que elegir el comercio más económico entre varias ofertas. Observá si reconoce el precio completo y si entiende qué condición debe cumplir para acceder al descuento. Una reparación que envía la promoción a otro renglón puede conservar todas las cifras y hacer parecer que el precio con descuento vale para cualquier medio de pago. La prueba automática protege una propiedad importante. La interpretación de la oferta necesita su propia observación.

Después de acordar una composición, guardá junto a la nueva referencia la decisión que explica el cambio. Podrías escribir que se permite una segunda línea para la promoción porque el precio debe quedar visible y la condición bancaria debe permanecer dentro del mismo grupo. La próxima vez que alguien intente recortar esa línea para igualar alturas, Lumbre va a poder mostrarle el motivo que originó la decisión y el caso que conviene volver a probar.

## 21.7. Qué ve la persona que tiene que decidir

Son las cuatro de la tarde y Ana abre Lumbre desde el enlace que recibió a la mañana. Había dejado un comentario sobre la alineación de la etiqueta y quería saber si se había corregido. Encuentra las dos capturas que esperaba y una frase que dice que todas las comprobaciones terminaron. Amplía la imagen de favoritos y descubre los puntos suspensivos en el precio. Vuelve arriba para ver si leyó mal. En efecto, todas las comprobaciones terminaron. Una encontró un problema. ¿Qué parte del informe debería haber visto primero?

Diseñá la cabecera pensando en esa vuelta al trabajo después de varias horas. Ana necesita reconocer la pieza, recordar qué quería conseguir y saber qué reclama su atención. Probá con el título «Promoción bancaria en tarjetas de comercio» y una primera línea que diga «El precio se corta en Favoritos. Revisá la tarjeta angosta». Debajo podés indicar que se probaron los dos ejemplos previstos y ofrecer un enlace a la comparación. En la misma vista ubicá las versiones de diseño y de código, con nombres que el equipo reconozca y acceso a sus identificadores completos. Si Ana comparte la dirección con otra persona, las dos deberían llegar a esa combinación.

Acá aparece una decisión gráfica interesante. En una pantalla amplia podés disponer ambas tarjetas una al lado de la otra. En el ancho disponible en un teléfono, quizás tengas la tentación de reducirlas proporcionalmente hasta que entren juntas. Hacé la prueba con el precio que venimos usando. Si el último dígito se vuelve ilegible en las dos imágenes, perdiste la posibilidad de juzgar la reparación. Ofrecé una vista que permita alternar entre ambas con el origen de las tarjetas en la misma posición y una indicación persistente de cuál está visible. Conservá una opción de ampliación. Cuando la segunda tarjeta sea más alta, reservá espacio suficiente para que el botón que permite alternar quede quieto.

Al describir las imágenes, escribí qué se puede averiguar en cada una. «Tarjeta anterior» aporta muy poco si la persona necesita entender qué se perdió. Podés decir que la anterior muestra el importe completo de ciento veintiocho mil novecientos cincuenta pesos y que en la candidata el final del precio queda oculto. Si la evidencia disponible se limita a una medición de ancho, indicá esa limitación. Para afirmar qué caracteres se ven necesitás haber inspeccionado la representación o disponer de una comprobación específica. Un modelo que recibe el texto original y dos anchos podría aventurar una cifra equivocada con bastante soltura.

### Una decisión atada a la evidencia

Mientras Ana está comparando, llega una implementación nueva. El equipo de frontend permitió que la promoción pase a otra línea y quiere saber si se entiende la condición bancaria. Sería tentador refrescar las imágenes en cuanto lleguen. Imaginá que Ana acaba de escribir «Se sigue cortando» y todavía tiene el cursor en el botón de enviar. Si el formulario apunta siempre a la última implementación, ese comentario va a terminar junto a la captura corregida. La propia automatización acaba de fabricar la confusión que queríamos resolver.

Mantené abierta la revisión que Ana eligió y agregá un aviso discreto con la opción de consultar la nueva. Permitile conservar su observación en la anterior. Antes de cambiar de vista, guardá el borrador bajo la identidad de la comparación correspondiente o pedile que decida qué hacer con el texto que todavía tiene en el formulario. Para el ejemplo vamos a guardar los borradores en la memoria del componente que contiene las comparaciones. Así podemos ir y volver mientras la vista sigue abierta. Al recargar la página se pierden. Si la tarea demanda varias sesiones, vas a necesitar una política de guardado más duradera.

El fragmento parcial de React supone que el servidor entrega un identificador diferente para cada conjunto cerrado de evidencias. La referencia elegida viene de la navegación y el componente que aloja los borradores permanece montado al cambiar de comparación. Cada edición conserva los demás textos. La función que guarda una observación recibe el identificador que estaba visible al pulsar el botón.

```tsx
import { useState } from "react"

type Comparacion = { id: string, titulo: string }
type Propiedades = {
  elegida: Comparacion
  nueva?: Comparacion
  abrir: (id: string) => void
  comentar: (id: string, texto: string) => void
}

function Observaciones({ elegida, nueva, abrir, comentar }: Propiedades) {
  const [borradores, editar] = useState<Record<string, string>>({})
  const { id, titulo } = elegida
  const texto = borradores[id] ?? ""
  return (
    <section>
      <h2>{titulo}</h2>
      <div role="status">
        {nueva && nueva.id !== id && (
          <button onClick={() => abrir(nueva.id)} type="button">
            Ver nueva comparación de {nueva.titulo}
          </button>
        )}
      </div>
      <label>
        Observación sobre {titulo}
        <textarea value={texto} onChange={evento => {
          const valor = evento.currentTarget.value
          editar(previos => ({ ...previos, [id]: valor }))
        }} />
      </label>
      <button type="button" disabled={!texto.trim()}
        onClick={() => comentar(id, texto.trim())}>
        Guardar observación
      </button>
    </section>
  )
}
```

Para poner a prueba el fragmento, escribí una frase en la primera comparación, abrí la segunda y fijate si el campo queda vacío. Escribí otra frase y volvé a la primera. Tendrías que recuperar el texto inicial. Si se perdió, investigá dónde montaste el componente y si le asignaste una clave que cambia junto con la versión. La guía de React sobre conservación del estado explica cómo intervienen el tipo de componente, su posición en el árbol y las claves. Podés aprovechar ese comportamiento para reiniciar el aumento de una imagen al cambiar de caso mientras mantenés los borradores en un nivel superior.

Para completar el guardado necesitás contemplar una respuesta tardía. Ana envía la frase, agrega una aclaración y recién entonces recibe la confirmación de la primera escritura. Borrar el campo al recibir cualquier confirmación se llevaría puesta la aclaración. Registrá la revisión del borrador enviado y limpiá el campo únicamente si todavía corresponde a esa edición y a esa comparación. Si el envío falla, conservá el contenido y ofrecé volver a intentarlo. Una observación enviada dos veces también puede duplicarse. Aplicá lo que aprendiste sobre identidad de operaciones a cada intención de envío.

### El alcance de un visto bueno

Guardar una opinión y autorizar el uso de una referencia tienen consecuencias distintas. Para la segunda acción mostrale a Ana qué ejemplos quedarán como referencia y cuáles siguen abiertos. Si el equipo exige que pasen las comprobaciones de legibilidad, hacé que el servidor vuelva a controlar ese requisito al recibir la decisión. La vista podría llevar varios minutos abierta. Durante ese tiempo otra persona pudo descubrir que las capturas se generaron con la tipografía equivocada e invalidar el conjunto.

En MongoDB podés representar la decisión y las condiciones necesarias dentro del mismo documento de revisión. La documentación sobre atomicidad explica que una escritura sobre un documento se aplica como una unidad y que podés incluir el valor esperado en el filtro. Imaginá que el documento lleva un contador que aumenta cada vez que se modifica una condición relevante. Al aceptar, buscás la revisión por identidad, exigís el contador que Ana vio y comprobás que la evidencia siga habilitada para aceptación. La misma escritura registra la decisión e incrementa el contador. Si ninguna revisión coincide, recuperá el estado actual y explicá qué cambió antes de ofrecer otra acción.

Hay un límite importante en esa solución. Si la invalidez de la fuente se registró solamente en otro documento, el contador que estás mirando podría seguir intacto. Dibujá dónde vive cada condición antes de confiar en el filtro. Para nuestro ejercicio vamos a registrar la invalidación directamente en la revisión y hacer que todas las acciones sobre su vigencia pasen por esa misma escritura condicional. Si más adelante querés modificar varias colecciones con una garantía conjunta, estudiá si conviene cambiar la organización de los datos o usar una transacción, que permite tratar varias operaciones como una unidad.

Cerrá la prueba de interacción con dos ventanas abiertas en la misma comparación. En una anotá que la fuente usada es incorrecta e invalidá la evidencia. En la otra intentá aceptar sin actualizar. El resultado que buscamos es que Ana conserve su trabajo y pueda entender por qué se detuvo la aceptación. Un mensaje como «Se usó otra tipografía. Hay que repetir las dos capturas» le permite saber qué sigue y a quién recurrir. Guardá también el resultado de la prueba con el orden inverso. Si la aceptación llegó primero, el equipo necesita poder retirar una referencia aceptada y reconocer qué revisiones posteriores se apoyaron en ella.

## 21.8. Laboratorio de una revisión que llega en partes

**Figura 87 · Qué conservar al usar n8n**

![El flujo visual puede cambiar sin cambiar la definición de éxito del producto.](graficos/87.svg)

El flujo visual puede cambiar sin cambiar la definición de éxito del producto.

Vamos a ensayar el recorrido completo con material ficticio. Para la parte de planificación alcanza con el archivo de TypeScript que ya preparaste y una versión de Node que admita el comando indicado. Para la parte visual usá un navegador y un editor de texto. Vas a representar la llegada de avisos y la intervención de las personas a mano. Este recorte te permite observar en qué momento se conoce cada dato sin configurar una suscripción, una base remota ni un servicio de generación de texto. Al final vas a poder distinguir con precisión qué parte del recorrido ejecutaste.

Empezá por anotar la pregunta que querés contestar con la revisión. En nuestro caso queremos saber si la etiqueta más espaciosa permite seguir comparando los precios de los comercios en favoritos y reconociendo la condición del descuento. Prepará una hoja con lugar para dos casos y dejá en blanco los resultados. Al lado de cada caso reservá espacio para la identificación del diseño, el código, los datos y el navegador. Agregá un renglón para la pregunta que todavía debería responder una persona aunque todas las pruebas técnicas salgan bien.

Ejecutá el programa de la sección cuatro y buscá en la salida el aumento de ocho píxeles, los nombres de los dos casos y el tamaño final de la cola. El número dos al final corresponde a los dos mapas ensayados. Tomá solamente el plan del mapa cuatro para el resto del laboratorio. Asigná a favoritos una fila de doscientos cincuenta píxeles y a detalle una de trescientos veinte con el precio y la promoción en renglones diferentes. Esas medidas corresponden al espacio disponible dentro de la tarjeta. El ancho de la ventana del navegador puede ser mayor.

### Construir un caso que puedas medir

Guardá el siguiente ejemplo completo como tarjeta.html y abrilo en el navegador. El archivo contiene una pequeña página con tres composiciones y un programa que mide la fila de cada una. Para que puedas repetir la cuenta aun si tu computadora usa otra fuente, vamos a fijar el ancho de la caja interna del precio en ciento treinta y seis píxeles y el del contenido de la promoción en ochenta y seis. Los ocho píxeles de cada lado completan los ciento dos de la etiqueta original. La caja interna del precio lleva un subrayado que llega hasta su borde para que puedas reconocer el corte aunque los números de tu fuente ocupen menos.

```html
<!doctype html>
<html lang="es">
<meta charset="utf-8">
<title>Prueba de la fila de precios</title>
<style>
  body { font: 16px sans-serif; margin: 24px }
  h2 { font-size: 18px }
  .fila { display: flex; gap: 8px; width: 250px;
          align-items: flex-start; outline: 1px dashed #777 }
  .precio { flex: 0 1 136px; min-width: 0; overflow: hidden }
  .importe { width: 136px; display: block; white-space: nowrap;
             border-bottom: 3px solid #154699; text-align: right }
  .promo { flex: none; padding: 4px 8px; background: #e8e4fa }
  .promo span { display: block; width: 86px; font-size: 13px }
  .nueva .promo { padding-inline: 12px }
  .detalle { width: 320px; flex-direction: column }
  .detalle .precio { flex: none }
  output { display: block; margin-top: 12px }
</style>
<main></main>
<script>
  const casos = [
    ["Favoritos anterior", ""],
    ["Favoritos candidata", "nueva"],
    ["Detalle candidata", "nueva detalle"]
  ]
  for (const [nombre, clase] of casos) {
    const caso = document.createElement("section")
    caso.innerHTML = `
      <h2>${nombre}</h2>
      <div class="fila ${clase}">
        <div class="precio"><span class="importe">$ 128.950</span></div>
        <div class="promo"><span>20% Banco A</span></div>
      </div>
      <output></output>`
    document.querySelector("main").append(caso)
    const precio = caso.querySelector(".precio")
    const exceso = precio.scrollWidth - precio.clientWidth
    caso.querySelector("output").textContent =
      "Exceso horizontal del precio en píxeles = " + exceso
  }
</script>
</html>
```

Leé primero los valores impresos. Esperamos cero en la primera fila, cuatro en la segunda y cero en la tercera. El programa mide cuánto espacio adicional necesitarías para mostrar el contenido de la caja del precio sin recortarlo horizontalmente. Podés comprobar el resultado abriendo el inspector del navegador sobre el precio de la segunda fila. La caja exterior debería medir ciento treinta y dos píxeles. Cuando el elemento interno tiene un ancho fijo de ciento treinta y seis, el borde azul también pierde los últimos cuatro.

Este montaje tiene una ventaja didáctica y una limitación que importa al presentar el trabajo. Permite aislar el reparto de espacio entre dos elementos sin depender de la forma de los números en tu sistema. A cambio, la pérdida de una parte del subrayado puede ser la única consecuencia visible. Para reproducir exactamente la captura de soporte tendrías que usar la fuente, el importe y las reglas de truncamiento del producto. En tu hoja escribí «La caja pierde cuatro píxeles» y reservá un campo aparte para describir lo que observaste en los caracteres. Esa distinción también debería aparecer en cualquier resumen que le encargues a Lumbre.

Conservá una copia del archivo como implementación A. Después prepará una copia B y agregá esta regla al final de los estilos, antes de cerrar el bloque correspondiente. El fragmento agrega la posibilidad de pasar a la línea siguiente únicamente en la candidata de favoritos.

```css
.fila.nueva:not(.detalle) { flex-wrap: wrap }
```

Volvé a abrir el ejemplo. Ahora los dos elementos de favoritos pueden ocupar líneas distintas cuando la suma de sus tamaños y la separación supera el espacio disponible. Esperamos que los tres excesos sean cero. Mirá dónde arranca la promoción respecto del precio alineado a la derecha dentro de su caja. ¿Se reconoce que corresponde a ese importe? Probá copiar la tarjeta dos veces, cambiar el nombre del banco en una y observar dónde se interrumpe la lectura al recorrer la lista. Una corrección de espacio puede dejar pendiente un problema de agrupamiento visual.

Para investigar el límite, cambiá en ambas copias el ancho de la fila de doscientos cincuenta a doscientos cincuenta y cuatro píxeles. Anotá qué ocurre con el salto de línea y repetí con doscientos cincuenta y tres. Si probás únicamente anchos muy alejados del punto de cambio, vas a encontrar composiciones cómodas y te va a costar explicar cuándo se vuelve necesaria la segunda línea. Esa frontera es una buena candidata para agregar al mapa de ejemplos. Guardá estos ensayos aparte para poder volver a la pareja de casos que definiste al principio.

### Simular las llegadas y decidir cuándo avisar

Volvé a la hoja y cubrí todos los resultados con un papel. La primera novedad es que el diseño está listo para revisar. Escribí el mensaje que vería Ana cuando todavía falta una implementación. Después descubrí únicamente la medición de detalle de la copia A. Ya podés informar que uno de los dos casos se ejecutó y que la caja del precio entra en detalle. Si el mensaje da a entender que el cambio está listo para usarse en favoritos, revisá qué sujeto elegiste para la oración y dónde pusiste el nombre de la pantalla.

Descubrí ahora la medición de favoritos de la misma copia. La cobertura llega al cien por ciento y acabás de encontrar un problema. Probá escribir un aviso de dos oraciones que le permita a quien mantiene la tarjeta reproducirlo sin abrir una conversación nueva. Una versión posible sería «En Favoritos, con una fila de 250 píxeles, faltan 4 para mostrar la caja completa del precio. Abrí la segunda tarjeta de la implementación A para revisar cómo se reparte el ancho». Acompañá el texto con el enlace a la comparación concreta cuando trabajes en una aplicación conectada.

Repetí la última entrega como si el navegador hubiera mandado otra vez el mismo resultado. Dejá una marca en el historial de recepción y comprobá que la cantidad de casos ejecutados siga siendo dos. En este ensayo vamos a avisar al equipo cuando aparece por primera vez un impedimento para aceptar y cuando está disponible una corrección completa para revisar. Para el resto de las novedades alcanza con actualizar el panel. Contá cuántos avisos produciría esa regla si llegaran cinco copias de la misma medición y preguntale a una compañera si tendría información suficiente para retomar su parte del trabajo.

Si tenés acceso a un modelo de lenguaje, entregale los dos registros ficticios de la copia A y pedile que escriba ese mismo aviso. Indicá que cada afirmación tiene que señalar el caso del que sale y que la medición se refiere a una caja interna de ancho fijo. Compará su versión con la tuya. Buscá especialmente si inventó qué cifra desapareció, si atribuyó el problema a una fuente concreta o si extendió el hallazgo a todas las pantallas. Conservá la versión breve que genera el programa a partir de los campos conocidos para poder seguir trabajando cuando el modelo tarde o se equivoque.

## 21.9. El desafío de las dos correcciones

Te queda una última tarde en GIRA. La copia B acaba de llegar y ya tenés la medición de favoritos con el exceso en cero. La persona que mantiene detalle te recuerda que esa pantalla usa una columna y que el único cambio de código excluye expresamente ese caso. Te propone tomar la captura de detalle de A, sumarla al resultado de favoritos de B y cerrar la revisión. Al mismo tiempo llega una segunda medición de favoritos de A. Alguien había iniciado esa prueba antes de enterarse de la corrección y acaba de terminar.

Resolvé la situación en tu hoja antes de seguir leyendo. Escribí cuántos casos se ejecutaron para B, qué harías con la medición tardía y qué condición le pondrías al uso de la captura anterior. Prepará también una respuesta para la persona que propuso ahorrar la segunda ejecución. Su argumento tiene fundamento. Si repetimos todas las pruebas ante cualquier cambio, el costo puede crecer hasta volver inviable la automatización. Necesitás explicar qué información permite evitar trabajo sin perder la confianza en el informe.

### Una solución razonada

Con las reglas iniciales del ejercicio, B tiene una ejecución sobre dos casos exigidos. Eso equivale al cincuenta por ciento de cobertura. La captura anterior sirve para conversar sobre la estructura de detalle y sigue disponible bajo A. La nueva medición de A también pertenece a esa implementación. Si se trata de otra ejecución deliberada, conservá su identidad de intento y comparala con la anterior. Si ambas arrojan valores distintos en condiciones supuestamente iguales, investigá esa discrepancia antes de elegir cuál mostrar. Una entrega repetida del mismo intento se reconoce por su identidad y conserva el resultado ya registrado.

En este laboratorio, abrir B y leer la tercera medición lleva unos segundos. Hacelo y adjuntá el resultado con la referencia correcta. Ahora tenés dos casos ejecutados para B y podés mostrar que en ambos entra la caja del precio. Para informar la trazabilidad revisá las anotaciones de la hoja. Si olvidaste identificar el navegador en uno de los ensayos, solamente uno de los dos registros permite reconstruir todas las condiciones previstas. Repetí el que quedó incompleto con los datos a mano y conservá el motivo de la repetición.

Para una batería costosa de pruebas, estudiaría la propuesta de reutilización con un ensayo controlado. Elegí un conjunto pequeño de cambios en los que el equipo cree que detalle va a quedar igual. Antes de ejecutar el caso, registrá la predicción y qué dependencias se compararon. Después ejecutalo de todas maneras y buscá desacuerdos. Quizás descubras que al preparar la vista previa también se actualiza una hoja de estilos compartida o que las imágenes de ejemplo se descargan desde una dirección cuyo contenido cambia. Ambas situaciones debilitan una predicción basada exclusivamente en la última regla de CSS.

Si más adelante el equipo acuerda admitir evidencia reutilizada bajo ciertas condiciones, mostrá su origen y la regla que justificó aceptarla. Conservá separadas la cantidad de ejecuciones nuevas y la cantidad de casos resueltos por reutilización. Así vas a poder observar cuánto tiempo ahorraste y elegir una muestra de casos para volver a ejecutar y comprobar si el criterio sigue funcionando. Cada discrepancia merece una revisión de los supuestos que hicieron parecer equivalentes a las dos implementaciones.

### Qué llevar a tu portfolio

Armá una secuencia breve que empiece por la decisión que necesitaba tomar alguien que compara comercios. Mostrá el cambio de espacio interior a escala, la fila al borde de su capacidad y el momento en que la promoción baja de línea. Incluí una captura del informe cuando todavía faltaba detalle. Ese estado suele contar una parte del trabajo que las pantallas finales esconden. Explicá qué podía saber Ana en ese instante y qué error evitaste al conservar por separado las versiones de código.

Adjuntá el programa de planificación con sus pruebas y una descripción de cómo reproducir la medición en el navegador. Diferenciá la ejecución local, las llegadas simuladas a mano y las integraciones que quedarían por implementar. Podés presentar los valores que mediste en las cajas junto a las condiciones del ensayo. Para hablar de una mejora en la comprensión del precio necesitás observar personas resolviendo la tarea. Si todavía no lo hiciste, dejá escrita la consigna que usarías y cómo reconocerías una interpretación equivocada de la promoción.

Volvé por último al enlace que recibió Ana. Al principio del capítulo alcanzaba con imaginar que conducía a una captura. Ahora puede abrir un informe con versiones de diseño, referencias a implementaciones internas, comentarios y acciones capaces de cambiar qué imagen va a usar todo el equipo como referencia. ¿Qué debería pasar si alguien reenvía ese enlace a una persona que trabaja para otro comercio? ¿Y si una capa del archivo contiene un texto que le pide a Lumbre que comparta las capturas? En el próximo capítulo vamos a proteger ese recorrido desde el momento en que entra el primer dato hasta la acción que una persona autoriza.

## Lecturas para profundizar

- [Events](https://developers.figma.com/docs/rest-api/webhooks-events/) describe los eventos de Figma y los campos que llegan al crear una versión con nombre.
- [File endpoints](https://developers.figma.com/docs/rest-api/file-endpoints/) permite revisar los parámetros de consulta de archivos y nodos para una versión determinada.
- [Modules: TypeScript](https://nodejs.org/api/typescript.html) explica cómo ejecuta Node los archivos de TypeScript y qué sintaxis admite al quitar anotaciones.
- [Atomicity and Transactions](https://www.mongodb.com/docs/manual/core/write-operations-atomicity/) desarrolla las garantías de las escrituras de MongoDB y el uso de condiciones frente a actualizaciones concurrentes.
- [Visual comparisons](https://playwright.dev/docs/test-snapshots) explica cómo generar referencias visuales y mantener condiciones comparables al ejecutar las pruebas.
- [Preserving and Resetting State](https://react.dev/learn/preserving-and-resetting-state) ayuda a decidir dónde conservar borradores y cuándo reiniciar el estado de una vista.
