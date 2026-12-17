# Capítulo 18. Un catálogo que podés consultar desde otra aplicación

## 18.1. Dos buscadores para el mismo equipo

El lunes a la mañana, Ana prepara el historial de pagos de Fraternity App. Quiere que los socios del club puedan recuperar un comprobante desde el teléfono. En Lumbre encuentra un componente llamado `ReceiptDetail` y abre la revisión tres de su ficha. Ahí se muestran el período, el importe y el identificador de la operación. Un rato después, Federico abre el asistente de su editor para preparar la implementación en React. La búsqueda integrada en el editor le recomienda `ReceiptPanel`, que el equipo conserva para pantallas de escritorio. Los dos creen estar mirando el catálogo oficial.

Cuando se juntan a revisar el prototipo aparece la diferencia. El editor tiene una copia de las descripciones que se exportó antes de la migración a la nueva versión móvil. Lumbre consulta un índice actualizado en MongoDB. Hay además un tercer consumidor, una herramienta interna que revisa los nombres de componentes usados en presentaciones. Cada integración aprendió una manera distinta de buscar, interpretar la vigencia y mostrar la referencia. Corregir el documento de origen resuelve una parte del problema. También hay que conseguir que los tres caminos lleguen a una fuente adecuada y respeten el alcance de quien consulta.

En este capítulo vamos a construir un servicio de consulta que vive en un proceso independiente. Otro programa lo va a iniciar, va a averiguar qué operaciones ofrece y va a pedirle información sobre componentes. Para que puedas seguir el intercambio sin cuentas externas, usaremos un catálogo ficticio en memoria y las herramientas que trae Node. El cliente y el servidor van a hablar MCP, sigla de Model Context Protocol, un protocolo que define cómo intercambiar información y solicitar capacidades entre aplicaciones. Al final vas a poder desconectar el servicio y comprobar qué hace el cliente cuando se queda sin respuesta.

Empecemos por una pregunta que vale tiempo de desarrollo. ¿Cuándo te conviene usar un protocolo de este tipo? Si una única aplicación controla el catálogo, la interfaz y el código que resuelve las consultas, una función dentro del servidor puede resultar suficiente. Si ya tenés una API que todos tus productos consumen cómodamente, conservá la lógica de esa API y evaluá exponer una parte mediante MCP cuando un cliente compatible necesite descubrir las operaciones. El beneficio potencial aparece en el encuentro entre programas que se desarrollan por separado y comparten una forma de presentar herramientas y resultados.

MCP te permite acordar cómo se anuncia una operación, cómo se piden sus argumentos y cómo viaja la respuesta. Todavía necesitás definir qué significa «recuperable», qué revisión está vigente y quién puede consultar cada colección. Imaginá dos servidores que ofrecen una herramienta llamada buscar. Uno busca nombres de componentes y el otro busca pedidos de clientes. El protocolo permite inspeccionar sus descripciones y esquemas. Tu aplicación tiene que elegir el servidor previsto y comprobar que la operación corresponde al trabajo autorizado. Compartir un nombre o una sintaxis aporta poca evidencia sobre el significado de una capacidad.

Para el ejercicio vamos a mantener dos operaciones concretas. La primera recibe una categoría, recibos o historial, y devuelve identificadores visibles. La segunda abre una ficha descubierta y devuelve sus condiciones de uso. El cliente va a exigir una revisión vigente, compatibilidad móvil y capacidad de volver al comprobante. La decisión final se toma en el programa anfitrión. Primero usaremos un recorrido fijo para entender el intercambio. Después vas a poder conectar la misma interfaz a un agente que decida qué categoría explorar según lo que encuentre.

La necesidad de producto sigue siendo bien concreta. Una persona que pagó su cuota quiere recuperar el número de operación después de cerrar la confirmación. Una ficha que sirva para mostrar el pago una sola vez sería insuficiente. Cuando veas pasar los campos `movil` y `recuperable` por la conexión, acordate de la diferencia entre abrir un mensaje temporal y volver al historial una semana después. Esta distinción te va a servir para decidir qué información hace falta transportar y qué detalles pertenecen exclusivamente al diseño de la pantalla.

Podés evaluar la integración con un ensayo de coordinación. Entregá el mismo encargo a una diseñadora que usa Lumbre y a una persona que implementa componentes desde el editor. Pediles que anoten el identificador y la revisión que consultarían, el estado que puede representar la variante y qué prueba harían antes de usarla. Medí cuántos pares llegan a evidencia compatible con los permisos que comparten. Si una de las personas trabaja en una colección restringida, esperá diferencias justificadas de visibilidad. El objetivo es que cada quien pueda reconocer qué fuente está usando y qué conclusiones admite.

El capítulo usa una revisión explícita del protocolo, la del 18 de junio de 2025, identificada en los mensajes como `2025-06-18`. La elegimos para poder contrastar el código con una especificación fechada. Construimos un subconjunto local de herramientas por entrada y salida estándar. Un cliente que necesite otra revisión, transporte HTTP, autenticación remota o capacidades adicionales requiere adaptación y ensayos propios. Mantener visibles estas decisiones es parte del aprendizaje. Cuando cambies de biblioteca o de proveedor, vas a saber contra qué comportamiento comprobar la nueva integración.

## 18.2. Qué papel cumple cada programa

**Figura 76 · Quién participa en MCP**

![Un servidor puede ofrecer acceso al catálogo sin conocer el diseño de la pantalla.](graficos/76.svg)

Un servidor puede ofrecer acceso al catálogo sin conocer el diseño de la pantalla.

El anfitrión es la aplicación donde trabaja la persona. Puede ser Lumbre, un editor, un entorno de diseño o una herramienta de consola. Maneja la experiencia, decide qué servidores están autorizados y prepara el contexto para el modelo si usa uno. Dentro del anfitrión, el cliente MCP mantiene una conexión con un servidor determinado. El servidor expone capacidades y atiende las solicitudes que recibe. Si el anfitrión trabaja con varios servidores, puede mantener clientes separados y presentar las capacidades relevantes para cada tarea. En nuestro laboratorio, un solo archivo va a reunir el anfitrión de consola y su cliente.

La palabra servidor puede hacerte imaginar una máquina prendida en un centro de datos. Acá va a ser otro proceso que corre en tu computadora. Un proceso es una instancia de un programa en ejecución con su propia memoria y canales de comunicación. El cliente inicia un proceso hijo de Node y le pasa el nombre del archivo que implementa el catálogo. Después escribe en la entrada del hijo y lee lo que el hijo escribe en su salida. Este transporte se llama `stdio` por los canales estándar de entrada y salida que usan los programas de consola.

El servidor tiene un tercer canal, la salida de diagnóstico, conocida como `stderr`. En una aplicación de consola ordinaria quizá uses `console.log` para averiguar si el programa arrancó. En un servidor MCP que habla por estos canales, ese saludo saldría por el mismo lugar donde el cliente espera mensajes del protocolo. Si dice «Catálogo listo», el cliente va a intentar interpretar esas palabras como un mensaje JSON y puede interrumpir la conexión. Usá la salida de diagnóstico con cuidado y reservá la salida estándar exclusivamente para mensajes válidos. Revisá también las dependencias que escriben al iniciarse.

MCP contempla distintas maneras de ofrecer información. Una herramienta representa una operación invocable con argumentos. Un recurso permite identificar y leer contenido mediante una dirección. Una plantilla de prompt puede ofrecer una interacción preparada para el usuario. En un catálogo de diseño podrías exponer una guía de tipografía como recurso, una revisión de contraste como herramienta y un modelo de encargo como plantilla. Para mantener el ejercicio acotado elegimos herramientas de consulta. El servidor va a anunciar exclusivamente esa capacidad y el cliente se limitará a trabajar con ella.

¿Cómo interviene el modelo? El programa anfitrión puede entregarle una descripción de las operaciones aprobadas y pedirle que sugiera una acción. Si la propuesta supera las validaciones, el cliente la convierte en una solicitud MCP. El servidor recibe un mensaje que describe qué tiene que hacer. La respuesta vuelve al anfitrión, que puede presentarla directamente o resumirla para la siguiente decisión. En nuestro recorrido de consola las operaciones están escritas en el código. Podés verificar así que la comunicación funciona sin mezclar los problemas de interpretación del lenguaje con los de transporte.

La especificación de transportes explica que los mensajes de este canal se codifican en UTF-8 y se separan mediante saltos de línea. UTF-8 es una manera de representar texto como bytes que permite incluir tildes y otros caracteres. Al serializar un objeto con `JSON.stringify` sin indentación, los saltos de línea que contiene una cadena se representan mediante secuencias de escape. Agregamos un único salto real al final del mensaje. Quien lee puede recuperar cada objeto completo por línea aunque el sistema operativo entregue varias líneas juntas o una línea en varios fragmentos.

Este detalle importa si venís de frontend. El evento que entrega datos de un canal puede dispararse cuando hay media respuesta disponible. Si intentás interpretar cada fragmento como un objeto completo, el ejemplo puede funcionar con fichas cortas y romperse cuando alguien agrega una descripción más extensa. Vamos a usar el módulo `readline` de Node para leer líneas completas. En un servicio expuesto a contenidos de origen diverso conviene además limitar el tamaño admisible antes de acumular una línea entera y controlar cuántas solicitudes pueden quedar pendientes al mismo tiempo.

El otro detalle importante son los permisos del proceso hijo. Cuando iniciás un programa local le asignás capacidades reales del sistema operativo. Una herramienta que se anuncia como lectura de catálogo podría tener técnicamente acceso a otros recursos del entorno. En el laboratorio vamos a lanzar un archivo que vos mismo podés inspeccionar, con una ruta conocida, sin construir comandos a partir del brief y con un entorno de variables reducido. Para integrar un servidor ajeno, revisá su procedencia, qué ejecuta y a qué datos puede llegar. Un descriptor de herramienta por sí solo aporta información declarativa.

Probá explicar la arquitectura sin vocabulario técnico a alguien del equipo. La diseñadora trabaja en una aplicación. Esa aplicación tiene un interlocutor que puede preguntarle al catálogo qué sabe hacer y pedirle una ficha. El catálogo revisa si puede entregar esa ficha. La aplicación decide si la evidencia alcanza para recomendarla. Cuando alguien pregunte dónde se revisa el permiso de lectura, señalá el catálogo. Cuando pregunte quién decide si se puede insertar un componente en el diseño, señalá la aplicación y el flujo de aprobación de esa acción. Mantener separadas esas responsabilidades te va a ahorrar varios problemas de integración.

## 18.3. La primera conversación entre el cliente y el servidor

Antes de pedir una ficha, los dos programas tienen que acordar cómo van a hablar. MCP usa mensajes basados en JSON-RPC 2.0, una convención para pedir la ejecución de un método e identificar la respuesta correspondiente. Un método tiene un nombre como `tools/list` y puede recibir parámetros. Cada solicitud lleva un identificador que el otro lado devuelve en la respuesta. Si el cliente pidió dos cosas y obtuvo primero la segunda, puede asociar cada resultado con la operación que lo originó. Dentro de una sesión vamos a usar enteros crecientes y a evitar reutilizarlos.

Mirá este primer intercambio en tres líneas. Cada línea representa un mensaje independiente. El cliente envía la primera, el servidor responde con la segunda y el cliente termina la inicialización con la tercera. El valor dos punto cero describe la convención JSON-RPC. La fecha identifica la versión de MCP. La versión uno punto cero punto cero identifica cada programa de ejemplo. Son tres decisiones de compatibilidad que pueden cambiar en momentos diferentes.

```jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"lumbre","version":"1.0.0"}}}
{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":"2025-06-18","capabilities":{"tools":{}},"serverInfo":{"name":"catalogo","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
```

La primera solicitud propone una versión del protocolo que el cliente entiende y describe sus capacidades. El objeto vacío indica que este cliente carece de capacidades opcionales para ofrecer al servidor. La respuesta anuncia que el catálogo admite herramientas. De acuerdo con la especificación del ciclo de vida, si el servidor admite la versión solicitada debe devolver esa misma versión. Si necesita proponer otra que soporte, el cliente evalúa si la entiende. En nuestro ejercicio el cliente conoce una sola revisión y cierra la conexión ante cualquier otra. De esa forma el recorrido se mantiene dentro del contrato que ensayamos.

Mirá la última línea. Le falta el identificador porque se trata de una notificación, un mensaje que informa un acontecimiento y para el cual el protocolo no espera respuesta. Si escribís una función que espera un resultado después de mandar esa línea, tu programa se puede quedar inmóvil aunque el servidor esté funcionando bien. Vale la pena representar las solicitudes y las notificaciones con funciones distintas para hacer visible esa diferencia. La primera devuelve una promesa que se resolverá con un resultado. La segunda escribe el mensaje y continúa.

Una vez inicializada la conexión, el cliente pide la lista de herramientas. Para cada una recibe un nombre, una descripción y un esquema de entrada. El esquema usa JSON Schema para representar el objeto de argumentos admitido. La lista puede venir paginada, es decir, dividida en grupos sucesivos identificados por un cursor. Nuestro servidor ofrece solo dos herramientas y devuelve la lista completa. El cliente de práctica va a rechazar una lista paginada antes de suponer que ya vio todo. Si adaptás el código a otro catálogo, implementá la lectura de páginas con un límite y revisá las capacidades relacionadas con cambios de lista.

Después viene la invocación. El método `tools/call` recibe el nombre de la herramienta y sus argumentos. El resultado puede traer bloques de contenido y, en la revisión que elegimos, un objeto con datos estructurados. El catálogo va a devolver ambas representaciones para que una implementación que lea texto también pueda interpretar la respuesta. En nuestro cliente vamos a verificar los campos del objeto estructurado antes de usarlos. Una ficha que declare su propiedad móvil como la cadena «false» podría parecer verdadera en una condición de JavaScript si la aceptaras sin comprobar el tipo.

Hay dos niveles de error que conviene reconocer desde ahora. Si el cliente solicita un método inexistente, el servidor puede responder con un error de JSON-RPC. Si invoca correctamente una herramienta que intenta abrir una ficha y la operación resulta imposible, el servidor puede devolver un resultado de herramienta con la marca `isError`. En el segundo caso la comunicación funcionó y la tarea de dominio encontró un obstáculo. A estos dos niveles se suma el problema de perder el canal antes de recibir una respuesta. El cliente tiene que reconocer esa ausencia y resolver las promesas que quedaron pendientes con un error de conexión.

Para cerrar la primera sesión, jugá una conversación con dos hojas de papel. En una anotá los mensajes enviados y en la otra las respuestas recibidas. Agregá una petición para listar, dos lecturas y una notificación. Intercambiá el orden de llegada de las lecturas y tachá una respuesta. Identificá qué solicitud quedó pendiente y por qué la notificación puede quedar sin pareja. Si sumás a cada solicitud la hora en que salió, también podés decidir en qué momento debería vencer. Este ejercicio anticipa la estructura que vamos a usar para construir el cliente real.

## 18.4. El contrato que vamos a compartir

[Abrir los tres archivos del ejercicio MCP en GitHub](https://github.com/saulwolfdev/laboratorio-de-ideas/tree/main/introduccion-a-la-ia/laboratorios/mcp/)

Creá una carpeta de práctica con tres archivos llamados `contrato.mts`, `servidor.mts` y `cliente.mts`. La extensión identifica módulos de TypeScript que usan importaciones y exportaciones. Usá Node 24 con soporte para quitar anotaciones de tipos al ejecutar y comprobá la versión con `node --version`. Trabajaremos con módulos incorporados a Node y sintaxis de TypeScript que se puede borrar sin transformar la lógica. Cada uno de los tres bloques principales corresponde al archivo completo que indica el texto. Mantené los tres en el mismo directorio para que las importaciones relativas y la ruta del proceso hijo funcionen.

El primer módulo es el contrato del equipo de producto. Describe dos operaciones con nombres estables, permite validar sus argumentos y verifica los datos que llegan al cliente. Los nombres tienen un sufijo que identifica la primera versión de nuestra interfaz de catálogo. Si mañana cambiás la categoría por un nuevo sistema de filtros incompatible, podés ofrecer una segunda versión durante la transición. La fecha con la que se inicializó MCP puede seguir siendo la misma. Separar esas versiones te permite conversar con precisión cuando un editor acepta el protocolo pero todavía espera otro formato de ficha.

Fijate en una decisión de implementación. Vamos a exigir que los identificadores contengan letras de un alfabeto reducido y tengan una longitud acotada porque los nombres ficticios del catálogo cumplen ese convenio. Los textos visibles pueden usar caracteres de cualquier idioma. Cuando trabajes con identificadores de MongoDB o rutas que incluyan guiones, definí el formato correcto para tu dominio y actualizá en conjunto el esquema y las pruebas. Este límite de laboratorio tiene sentido únicamente dentro de la colección que vamos a consultar.

El bloque de `contrato.mts` se puede ejecutar solo con `node --experimental-strip-types contrato.mts`. Sus comprobaciones están al final y lanzan un error si algo falla. Una ejecución correcta termina en silencio. Esa decisión nos permite importar el módulo también desde el servidor sin escribir texto accidental en su salida estándar. Cuando el proyecto crezca, mové los ensayos a un archivo de pruebas para que las importaciones de producción se limiten a cargar las funciones y constantes.

[Abrir el ejemplo completo de TypeScript](laboratorios/18.mts) · Para correrlo con Node desde esta carpeta usá `node --experimental-strip-types laboratorios/18.mts`.

```ts
export const version = "2025-06-18"
export const buscar = "buscar_componentes_v1"
export const abrir = "abrir_componente_v1"
export const patron = "^[A-Za-z]{1,48}$"
export type Objeto = Record<string, unknown>
export type Categoria = "recibos" | "historial"
export type Ficha = {
  id: string; revision: number; vigente: boolean
  movil: boolean; recuperable: boolean; nota: string
}
export function objeto(x: unknown): x is Objeto {
  return typeof x === "object" && x !== null && !Array.isArray(x)
}
export function exacto(x: Objeto, ...claves: string[]) {
  return Object.keys(x).length === claves.length &&
    claves.every(k => Object.hasOwn(x, k))
}
export function nombre(x: unknown): x is string {
  return typeof x === "string" && new RegExp(patron).test(x)
}
export function categoria(x: unknown): x is Categoria {
  return x === "recibos" || x === "historial"
}
export const herramientas = [
  {
    name: buscar, description: "Lista identificadores visibles por categoría.",
    inputSchema: { type: "object", required: ["categoria"],
      properties: { categoria: { type: "string", enum: ["recibos", "historial"] } },
      additionalProperties: false }
  },
  {
    name: abrir, description: "Lee una ficha visible encontrada en esta sesión.",
    inputSchema: { type: "object", required: ["id"],
      properties: { id: { type: "string", pattern: patron } },
      additionalProperties: false }
  }
]
export function ids(x: unknown): string[] {
  if (!objeto(x) || !exacto(x, "ids") || !Array.isArray(x.ids)
      || x.ids.length > 50 || !x.ids.every(nombre) ||
      new Set(x.ids).size !== x.ids.length) throw new Error("lista_invalida")
  return x.ids
}
export function leer(x: unknown, pedido: string): Ficha {
  if (!objeto(x) || !exacto(x, "id", "revision", "vigente",
      "movil", "recuperable", "nota") ||
      !nombre(x.id) || x.id !== pedido || typeof x.revision !== "number" ||
      !Number.isSafeInteger(x.revision) || x.revision < 1 ||
      typeof x.vigente !== "boolean" || typeof x.movil !== "boolean" ||
      typeof x.recuperable !== "boolean" || typeof x.nota !== "string" ||
      x.nota.length > 500) throw new Error("ficha_invalida")
  return { id: x.id, revision: x.revision, vigente: x.vigente,
    movil: x.movil, recuperable: x.recuperable, nota: x.nota }
}
export function apta(f: Ficha) {
  return f.vigente && f.movil && f.recuperable
}

const muestra = { id: "Detalle", revision: 3, vigente: true,
  movil: true, recuperable: true, nota: "Desde historial" }
if (!apta(leer(muestra, "Detalle")) || apta({ ...muestra, vigente: false })) {
  throw new Error("vigencia")
}
for (const prueba of [
  () => leer({ ...muestra, movil: "false" }, "Detalle"),
  () => leer(muestra, "OtraFicha"),
  () => ids({ ids: ["Duplicada", "Duplicada"] })
]) {
  let rechazada = false
  try { prueba() } catch { rechazada = true }
  if (!rechazada) throw new Error("entrada aceptada por error")
}
```

Leé la función que abre una ficha como si fueras la persona que revisa una entrega. Primero exige la forma exacta del objeto. Después confirma que el identificador sea el que se pidió. Revisa que la revisión sea un entero positivo que JavaScript pueda representar con seguridad y que las tres propiedades de estado sean booleanas. Finalmente limita la extensión de la nota. Recién entonces construye un objeto nuevo con los campos esperados. La función de elegibilidad decide si ese objeto satisface el encargo de Fraternity App.

Separar ambas comprobaciones permite explicar dos situaciones que se ven muy parecidas cuando el botón de seleccionar queda deshabilitado. Una ficha de escritorio puede estar perfectamente formada y describir con precisión su alcance. La interfaz puede mostrarla como alternativa descartada con el motivo correspondiente. Una respuesta que mezcla el identificador solicitado con datos de otro componente carece de integridad para esta operación. En ese caso conviene indicar que hubo un problema al interpretar la respuesta y evitar presentar sus campos como evidencia confiable.

El límite de cincuenta resultados también es parte de nuestro acuerdo local. Cuando una categoría supera ese tamaño, necesitás una estrategia explícita, por ejemplo páginas de resultados con cursores. La paginación de resultados de una herramienta que consulta componentes es independiente de la paginación de la lista de herramientas ofrecidas por el servidor. En la primera recorremos documentos del dominio. En la segunda recorremos operaciones disponibles. Esta distinción aparece con frecuencia cuando el equipo empieza a integrar catálogos de mayor tamaño.

En un repositorio real, escribí junto al contrato un ejemplo de ficha apta y otro de ficha válida que se debe descartar. Agregá una nota sobre qué información se considera pública dentro de la organización y qué propiedades quedan reservadas. Si la persona responsable del sistema de diseño cambia la definición de recuperable, revisá los datos existentes antes de actualizar la función de elegibilidad. Una etiqueta que antes significaba «puede abrirse de nuevo en la misma sesión» quizá quede corta cuando el producto exige recuperar un comprobante al mes siguiente desde otro dispositivo.

## 18.5. Construir el servidor del catálogo

**Figura 77 · Consultar un componente**

![La interfaz puede conservar su contrato aunque cambie el servicio.](graficos/77.svg)

La interfaz puede conservar su contrato aunque cambie el servicio.

Ahora vamos a escribir `servidor.mts`. Este programa tiene dos responsabilidades fáciles de separar cuando lees el código. Una parte reconoce el método del protocolo, controla la inicialización y arma respuestas de JSON-RPC. Otra se ocupa de las categorías, los documentos visibles y las fichas que ya se descubrieron en la sesión. Conviene distinguirlas desde el comienzo. El día que muevas el catálogo a MongoDB, vas a cambiar cómo conseguís los documentos y conservar gran parte de la lógica de comunicación.

En el arreglo hay tres registros. Dos pertenecen a recibos y uno a historial. El panel de escritorio admite reapertura, el aviso temporal funciona en móvil y el detalle reúne ambas propiedades. Vamos a poder iniciar el proceso con una opción de prueba que oculta el historial. Ese interruptor es un doble de prueba de los permisos. En un servicio compartido, la identidad y las colecciones autorizadas tienen que venir de un mecanismo de confianza del servidor. Una opción de línea de comandos elegida por el cliente sirve para reproducir la variación del catálogo local.

Observá también cómo se maneja el estado de la conexión. El servidor empieza esperando la inicialización, después espera la notificación del cliente y finalmente acepta operaciones de catálogo. El conjunto de identificadores descubiertos vive dentro de este proceso porque en el laboratorio cada proceso atiende una única sesión. Si decidieras compartir una instancia entre varias personas, necesitarías aislar la información de cada sesión. Un conjunto global de identificadores podría permitir que una búsqueda de una persona habilitara lecturas para otra.

Este es el archivo completo. Al final encontrarás el lector de líneas. Cada objeto válido llega al despachador, la función que elige qué parte del programa debe atenderlo. Los mensajes de prueba usan datos conocidos, una lista sin páginas y operaciones sincrónicas en memoria. El código cubre ese intercambio local y algunas fallas deliberadas. Para atender clientes arbitrarios te conviene usar una implementación mantenida del protocolo y conservar las validaciones de tu dominio.

```ts
import { createInterface } from "node:readline"
import { version, herramientas, objeto, exacto, categoria, nombre,
  abrir, buscar, type Categoria, type Ficha } from "./contrato.mts"

const datos: { grupo: Categoria; ficha: Ficha }[] = [
  { grupo: "recibos", ficha: { id: "ReceiptPanel", revision: 6,
    vigente: true, movil: false, recuperable: true,
    nota: "Para móvil consultá historial." } },
  { grupo: "recibos", ficha: { id: "ReceiptToast", revision: 4,
    vigente: true, movil: true, recuperable: false,
    nota: "Aviso temporal al registrar el pago." } },
  { grupo: "historial", ficha: { id: "ReceiptDetail", revision: 3,
    vigente: true, movil: true, recuperable: true,
    nota: "Reapertura desde historial con período y número." } }
]
const ocultar = process.argv.includes("--sin-historial")
const visible = (grupo: Categoria) => !(ocultar && grupo === "historial")
const encontrados = new Set<string>()
let fase: "inicio" | "espera" | "lista" = "inicio"
type Id = string | number
function enviar(m: unknown) {
  process.stdout.write(JSON.stringify(m) + "\n")
}
function error(id: Id | null, code: number, message: string) {
  enviar({ jsonrpc: "2.0", id, error: { code, message } })
}
function responder(id: Id, result: unknown) {
  enviar({ jsonrpc: "2.0", id, result })
}
function resultado(id: Id, valor: object) {
  responder(id, { structuredContent: valor,
    content: [{ type: "text", text: JSON.stringify(valor) }] })
}

function atender(m: unknown) {
  if (!objeto(m) || m.jsonrpc !== "2.0" || typeof m.method !== "string") {
    return error(null, -32600, "Solicitud inválida")
  }
  if (!Object.hasOwn(m, "id")) {
    if (m.method === "notifications/initialized" && fase === "espera") {
      fase = "lista"
    }
    return
  }
  const id = m.id
  if (typeof id !== "string" &&
      !(typeof id === "number" && Number.isSafeInteger(id))) {
    return error(null, -32600, "Identificador inválido")
  }
  const p = m.params
  if (m.method === "ping") return responder(id, {})
  if (m.method === "initialize" && fase === "inicio") {
    if (!objeto(p) || typeof p.protocolVersion !== "string" ||
        !objeto(p.capabilities) || !objeto(p.clientInfo) ||
        typeof p.clientInfo.name !== "string" ||
        typeof p.clientInfo.version !== "string") {
      return error(id, -32602, "Inicialización inválida")
    }
    fase = "espera"
    return responder(id, { protocolVersion: version, capabilities: { tools: {} },
      serverInfo: { name: "catalogo", version: "1.0.0" } })
  }
  if (fase !== "lista") return error(id, -32002, "Falta inicializar")
  if (m.method === "tools/list") return responder(id, { tools: herramientas })
  if (m.method !== "tools/call") return error(id, -32601, "Método desconocido")
  if (!objeto(p) || !objeto(p.arguments)) {
    return error(id, -32602, "Faltan argumentos")
  }
  const a = p.arguments
  if (p.name === buscar && exacto(a, "categoria") && categoria(a.categoria)) {
    const ids = datos.filter(d => d.grupo === a.categoria && visible(d.grupo))
      .map(d => d.ficha.id)
    for (const valor of ids) encontrados.add(valor)
    return resultado(id, { ids })
  }
  if (p.name === abrir && exacto(a, "id") && nombre(a.id)) {
    const fila = datos.find(d => d.ficha.id === a.id && visible(d.grupo))
    if (!fila || !encontrados.has(a.id)) {
      return responder(id, { isError: true,
        content: [{ type: "text", text: "Ficha no disponible en esta sesión." }] })
    }
    return resultado(id, fila.ficha)
  }
  return error(id, -32602, "Herramienta o argumentos inválidos")
}

const lineas = createInterface({ input: process.stdin, crlfDelay: Infinity })
for await (const linea of lineas) {
  let mensaje: unknown
  try { mensaje = JSON.parse(linea) }
  catch { error(null, -32700, "JSON inválido"); continue }
  atender(mensaje)
}
```

Podés probar este archivo sin haber escrito el cliente todavía. Desde la carpeta del proyecto ejecutá `node --experimental-strip-types servidor.mts`. La terminal queda esperando entrada. Copiá únicamente la primera línea del ejemplo de inicialización y presioná Enter. Deberías recibir una respuesta con el mismo identificador y la capacidad de herramientas. Pegá después la tercera línea del ejemplo, que es la notificación de inicialización completa. El silencio en ese punto es la conducta esperada. Si capturás la salida con otra aplicación, acordate de que la terminal puede mostrar además el eco de lo que vos escribiste.

Mandá ahora estas tres líneas de a una. La primera solicita la lista de herramientas. La segunda intenta abrir una ficha que todavía no fue descubierta. La tercera realiza una búsqueda válida. Para terminar, repetí la segunda con un identificador de solicitud nuevo, por ejemplo cinco. Vas a recibir la ficha que antes no estaba disponible porque el conjunto de la sesión cambió.

```jsonl
{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"abrir_componente_v1","arguments":{"id":"ReceiptDetail"}}}
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"buscar_componentes_v1","arguments":{"categoria":"historial"}}}
```

Fijate qué significa la primera apertura fallida. La ficha existe y el formato del identificador es correcto. El resultado de herramienta lleva la marca de error y una explicación genérica porque al cliente le alcanza con saber que esa operación no está disponible en esta sesión. Si mandás un argumento adicional inventado dentro del objeto de búsqueda, el servidor responde con un error de parámetros de JSON-RPC. Podés registrar ambas condiciones por separado para saber si un modelo está intentando saltarse una lectura previa o si el adaptador está enviando mal los argumentos.

Cerrá la entrada del servidor cuando termines la prueba. En una terminal de sistemas tipo Unix podés enviar fin de archivo con Control y D sobre una línea vacía. El lector termina su recorrido cuando se cierra el canal. Después vamos a realizar esta operación desde el cliente para liberar el proceso de catálogo al terminar cada ejecución. Si reiniciás ahora el servidor y volvés a intentar abrir el detalle sin buscar, la información descubierta en la sesión anterior ya no está disponible.

Para llevar la consulta a MongoDB, pensá en una función que reciba una sesión verificada y una categoría validada. Armá el filtro en el servidor a partir de la organización, las colecciones permitidas y la categoría. Seleccioná solo los identificadores necesarios para la búsqueda y aplicá un orden estable. En la apertura repetí la condición de organización y visibilidad junto al identificador del componente. Convertí el documento en el objeto de contrato, excluyendo claves de almacenamiento y atributos privados. Si la consulta falla, devolvé una falla de herramienta identificable. Una lista vacía es una respuesta de dominio distinta.

En el catálogo real puede haber varias revisiones almacenadas del mismo componente. Definí una regla para seleccionar la versión publicada vigente y evitá depender del orden en que MongoDB entregue las coincidencias. Si querés abrir una revisión histórica, agregá una operación diferenciada con su propio contrato de permisos. La interfaz debería saber cuándo está leyendo material de archivo. Para el problema de Ana y Federico hace falta poder distinguir una descripción que explica una decisión anterior de una ficha que hoy se puede usar como base para implementar una pantalla.

## 18.6. Construir el cliente y ejecutar la primera consulta

Llegó el momento de conectar los dos programas. Abrí `cliente.mts` y dejá cerrado el servidor que usaste a mano. El cliente va a iniciar su propia instancia con `spawn`, una función del módulo de procesos hijos de Node. Usamos `process.execPath` para arrancar el mismo ejecutable de Node con el que se inició el cliente. Resolvemos la ubicación del archivo de servidor con relación al módulo actual. Eso evita depender de la carpeta desde la que alguien ejecuta el comando. Pasamos los argumentos como valores separados y usamos una ruta conocida por el proyecto.

El corazón del cliente es una agenda de solicitudes pendientes. Cada vez que pide algo, genera un identificador y guarda dos funciones, una para entregar el resultado y otra para comunicar un error. En JavaScript podés representar ese compromiso futuro con una promesa. Cuando llega una línea, el lector busca el identificador, retira la entrada de la agenda y llama a la función correspondiente. Cada entrada tiene además un temporizador. Si el servidor se cierra, el cliente recorre todo lo que quedó pendiente y rechaza esas promesas para que la interfaz deje de esperar.

En este cliente vamos a comprobar que la lista descubierta coincida con las dos definiciones de herramientas que conocemos. La comparación profunda de objetos que ofrece Node permite verificar los esquemas sin depender del orden de las claves. Este control es conservador. Puede rechazar un esquema equivalente escrito de otra manera o una descripción cuyo texto cambió. Para un laboratorio con dos archivos propios ayuda a detectar desacuerdos. Para un producto que acepte distintos servidores definí compatibilidad de manera explícita, revisá cambios de descripciones y usá un validador de esquemas cuando necesites cubrir más formas.

El archivo completo incluye un modo de desconexión de prueba y otro de acceso limitado. El primer modo cierra la entrada del proceso al recibir la solicitud de búsqueda sin enviar esa solicitud al servidor, dejando una promesa pendiente a propósito. Eso permite ensayar la pérdida real del canal de respuesta con un momento de corte reproducible. El segundo modo inicia el servidor con la opción que oculta el historial. En el camino normal el cliente busca en ambas categorías y elige la primera ficha compatible. El uso de salida estándar para mostrar resultados pertenece acá al anfitrión de consola.

```ts
import { spawn } from "node:child_process"
import { createInterface } from "node:readline"
import { fileURLToPath } from "node:url"
import { isDeepStrictEqual } from "node:util"
import { version, herramientas, buscar, abrir, objeto, ids, leer, apta,
  type Objeto, type Ficha } from "./contrato.mts"

const ruta = fileURLToPath(new URL("./servidor.mts", import.meta.url))
const args = ["--experimental-strip-types", ruta]
if (process.argv.includes("--sin-historial")) args.push("--sin-historial")
const cortar = process.argv.includes("--desconectar")
const hijo = spawn(process.execPath, args, {
  stdio: ["pipe", "pipe", "inherit"], env: {}, shell: false
})
const lector = createInterface({ input: hijo.stdout, crlfDelay: Infinity })
let siguiente = 0
let cerrado = false
type Pendiente = {
  resolver: (dato: unknown) => void
  rechazar: (e: Error) => void
  reloj: ReturnType<typeof setTimeout>
}
const pendientes = new Map<number, Pendiente>()
function detener(causa: string) {
  cerrado = true
  for (const p of pendientes.values()) {
    clearTimeout(p.reloj)
    p.rechazar(new Error(causa))
  }
  pendientes.clear()
  if (!hijo.stdin.writableEnded) hijo.stdin.end()
}
hijo.on("error", () => detener("inicio_fallido"))
hijo.stdin.on("error", () => detener("conexion"))
hijo.stdout.on("error", () => detener("conexion"))
lector.on("close", () => detener("conexion"))
lector.on("line", linea => {
  let m: unknown
  try { m = JSON.parse(linea) } catch { return detener("mensaje_invalido") }
  if (!objeto(m) || m.jsonrpc !== "2.0" || typeof m.id !== "number" ||
      Object.hasOwn(m, "result") === Object.hasOwn(m, "error")) {
    return detener("mensaje_invalido")
  }
  const p = pendientes.get(m.id)
  if (!p) return detener("id_inesperado")
  pendientes.delete(m.id)
  clearTimeout(p.reloj)
  if (Object.hasOwn(m, "error")) p.rechazar(new Error("error_rpc"))
  else p.resolver(m.result)
})
function enviar(m: unknown) {
  hijo.stdin.write(JSON.stringify(m) + "\n")
}
function pedir(method: string, params: Objeto): Promise<unknown> {
  if (cerrado) return Promise.reject(new Error("conexion"))
  const id = ++siguiente
  return new Promise((resolver, rechazar) => {
    const reloj = setTimeout(() => {
      if (method !== "initialize" && !hijo.stdin.writableEnded) {
        enviar({ jsonrpc: "2.0", method: "notifications/cancelled",
          params: { requestId: id, reason: "Tiempo agotado" } })
      }
      detener("tiempo")
    }, 5000)
    pendientes.set(id, { resolver, rechazar, reloj })
    if (cortar && method === "tools/call") {
      hijo.stdin.end()
      return
    }
    enviar({ jsonrpc: "2.0", id, method, params })
  })
}
async function iniciar() {
  const inicio = await pedir("initialize", {
    protocolVersion: version, capabilities: {},
    clientInfo: { name: "lumbre", version: "1.0.0" }
  })
  if (!objeto(inicio) || inicio.protocolVersion !== version ||
      !objeto(inicio.capabilities) || !objeto(inicio.capabilities.tools) ||
      !objeto(inicio.serverInfo) || inicio.serverInfo.name !== "catalogo") {
    throw new Error("incompatible")
  }
  enviar({ jsonrpc: "2.0", method: "notifications/initialized" })
  const lista = await pedir("tools/list", {})
  if (!objeto(lista) || !Array.isArray(lista.tools) ||
      Object.hasOwn(lista, "nextCursor")) throw new Error("lista_incompleta")
  const ofrecidas = lista.tools
  if (ofrecidas.length !== herramientas.length ||
      !herramientas.every(h => ofrecidas.some(t => isDeepStrictEqual(t, h)))) {
    throw new Error("contrato_distinto")
  }
}
async function llamar(name: string, argumentos: Objeto) {
  const r = await pedir("tools/call", { name, arguments: argumentos })
  if (!objeto(r) || !Array.isArray(r.content)) throw new Error("respuesta")
  if (r.isError === true) throw new Error("herramienta")
  if (Object.hasOwn(r, "isError") && r.isError !== false) {
    throw new Error("respuesta")
  }
  return r.structuredContent
}
async function recomendar(): Promise<Ficha | null> {
  for (const categoria of ["recibos", "historial"]) {
    const resultados = ids(await llamar(buscar, { categoria }))
    for (const id of resultados) {
      const f = leer(await llamar(abrir, { id }), id)
      console.log("Lectura", f.id, f.revision)
      if (apta(f)) return f
    }
  }
  return null
}
try {
  await iniciar()
  const f = await recomendar()
  console.log(f ? "Elegido " + f.id + " / " + f.revision : "Sin candidato visible")
} catch (e) {
  console.error("Interrumpido", e instanceof Error ? e.message : "desconocido")
  process.exitCode = 1
} finally {
  detener("fin")
  const limite = setTimeout(() => {
    if (hijo.exitCode === null && hijo.signalCode === null) hijo.kill()
  }, 1000)
  limite.unref()
  hijo.once("close", () => clearTimeout(limite))
}
```

Ejecutá `node --experimental-strip-types cliente.mts`. La primera lectura debería ser la revisión seis del panel de recibos. La segunda muestra la revisión cuatro del aviso temporal. La tercera corresponde a la revisión tres del detalle. La última línea dice «Elegido ReceiptDetail / 3». Podés volver a ejecutarlo desde otra carpeta pasando la ruta al cliente. Cada vez empieza una sesión nueva, el servidor recibe la inicialización, el cliente confirma las capacidades y después realiza sus consultas. Al final, la cláusula `finally` asegura que intentemos liberar la conexión incluso si alguna verificación produjo un error.

Detenete en la diferencia entre el tiempo de cada solicitud y el de todo el recorrido. Usamos cinco segundos por solicitud como criterio de práctica. El camino normal realiza una inicialización, un descubrimiento, dos búsquedas y tres aperturas. Si cada operación consumiera casi los cinco segundos podrías esperar bastante más de lo que sugiere un único temporizador. Para integrar esta rutina en una pantalla calculá además una fecha límite para toda la ejecución. En cada paso usá el menor valor entre el tiempo que queda y el máximo de la solicitud individual.

En el ejemplo, cuando vence un pedido ordinario enviamos una notificación de cancelación y cerramos la entrada del proceso. Las operaciones de memoria del servidor terminan enseguida y el servidor ignora notificaciones que carecen de trabajo pendiente. Para consultas largas necesitás llevar un registro de las operaciones activas y pasarles una señal de cancelación cuando la implementación lo permita. Si el proceso se mantiene abierto tras cerrar la entrada, el cliente de práctica intenta terminarlo con la señal predeterminada de Node. Un supervisor de producción tiene que comprobar el cierre efectivo y manejar un proceso que ignore esa señal.

Hay límites adicionales que conviene conocer para interpretar los resultados. Este lector espera exclusivamente respuestas a sus pedidos numéricos y detiene la conexión ante otros mensajes. Un servidor más general puede emitir notificaciones o solicitudes propias según las capacidades acordadas. Para integrarlo vas a necesitar despacharlas de acuerdo con el protocolo. El cliente también exige dos descriptores conocidos, resultados estructurados y un servidor local que conoce de antemano. Que el nombre declarado coincida con «catalogo» te ayuda a detectar una configuración errónea. La confianza en el proceso viene de cómo lo instalaste, revisaste e iniciaste.

Cerrá la segunda sesión cambiando en el servidor la propiedad móvil del panel de escritorio a verdadera solo para una prueba local. Volvé a ejecutar el cliente y observá que el recorrido termina al abrir la primera ficha. Restaurá el dato original antes de continuar. El ensayo te muestra algo importante sobre el lugar donde vive cada decisión. El protocolo transmitió la información que le dieron y el cliente aplicó el criterio acordado. Si el catálogo publica una propiedad equivocada, los dos programas pueden funcionar exactamente como se especificó y llevarte a una recomendación incorrecta.

## 18.7. Llevar la evidencia a una interfaz de React

Con los programas funcionando, volvamos a la mesa de Ana y Federico. Ahora pueden consultar las mismas herramientas y ver una revisión de catálogo. Todavía hay una posibilidad de que salgan de la reunión con ideas incompatibles. Ana puede haber abierto una ficha ayer y tenerla visible en una pestaña que nunca se actualizó. Federico puede estar mirando una consulta de hace dos minutos. Si la interfaz muestra solamente el nombre técnico del componente, es difícil detectar que están discutiendo revisiones diferentes. Tenemos que llevar algunas propiedades de la conexión hasta la experiencia de trabajo.

Empezá por separar tres preguntas que la persona podría hacerse al abrir Lumbre. ¿Puedo consultar el catálogo en este momento? ¿Qué evidencia consiguió la búsqueda que acabo de hacer? ¿Qué puedo hacer con esa evidencia? La primera pregunta se refiere al servicio. La segunda se refiere a una ejecución concreta. La tercera depende de la vigencia, los permisos y el destino de la acción. Un indicador verde de conexión puede convivir con una búsqueda vacía y con una ficha retirada. Si usás un único indicador para responder las tres, vas a terminar comunicando más de lo que sabés.

En una vista de revisión, pondría el nombre funcional del componente en el título, seguido por el identificador técnico en un tamaño legible y la revisión al lado. Debajo ubicaría la frase que explica qué requisito cumple y un enlace a la documentación que respalda la elección. Cerca de la acción principal mostraría el estado de la última verificación. En una pantalla angosta, conservaría el identificador y la revisión juntos aunque tenga que mover la fecha a la línea siguiente. Cuando una persona copia la referencia para compartirla, incluiría ambos valores. Así Federico puede identificar la variante aunque reciba solo una selección de texto.

¿Dónde corre el cliente que acabamos de escribir? En una aplicación web con React y Next, la creación del proceso hijo debe quedar del lado del servidor, dentro de un entorno de Node que permita iniciar procesos locales y mantenerlos el tiempo requerido. Una pestaña del navegador consume una operación de tu aplicación. Esa operación autentica a la persona, comprueba el alcance del proyecto y usa el cliente autorizado. Si tu infraestructura ejecuta funciones efímeras con límites estrictos o carece de la capacidad de iniciar procesos, necesitás otra disposición. Podés alojar el cliente junto al catálogo en un servicio apropiado y conservar un contrato HTTP propio para la interfaz.

El código de consola arranca y termina al cargar el archivo. Para integrarlo, extraé la construcción del proceso, la agenda de promesas y los controladores de eventos dentro de una función que cree una sesión. Hacé que devuelva métodos para iniciar, buscar, abrir y cerrar. Cada sesión debe conservar su propio conjunto de identificadores y solicitudes pendientes. En una primera versión podés abrir una sesión por operación completa de recomendación y cerrarla al terminar. Medí cuánto cuesta iniciar el proceso antes de decidir si hace falta compartir infraestructura. Si reutilizás conexiones, diseñá explícitamente cómo se conserva el aislamiento entre usuarios.

El siguiente fragmento parcial muestra la respuesta que podría entregar esa operación a React y una vista para presentarla. La aplicación asigna una fecha de consulta cuando recibió una respuesta verificada. Para evitar mezclar permisos de sesiones distintas, solo enviamos al navegador información que la persona todavía puede consultar. El acceso al documento completo requiere otra verificación cuando se abre. La selección llama a una acción del anfitrión que también debe revisar el estado actual antes de aplicarla.

```tsx
type Evidencia = {
  id: string
  revision: number
  fecha: string
}
type Vista =
  | { estado: "consultando" }
  | { estado: "vacia" }
  | { estado: "interrumpida" }
  | { estado: "revisar_acceso" }
  | { estado: "verificada"; dato: Evidencia }

function Resultado({ vista, reintentar, seleccionar }: {
  vista: Vista
  reintentar: () => void
  seleccionar: (dato: Evidencia) => void
}) {
  const mensajes = {
    consultando: "Buscando un comprobante para web móvil.",
    vacia: "Entre las fichas visibles ninguna admite recuperar el comprobante.",
    interrumpida: "Se interrumpió la consulta. Conservamos el encargo.",
    revisar_acceso: "Revisá tu acceso al catálogo para continuar.",
    verificada: "Encontramos una variante que permite volver al comprobante."
  }
  const dato = vista.estado === "verificada" ? vista.dato : null
  return <section aria-label="Recomendación de catálogo">
    <p role="status">{mensajes[vista.estado]}</p>
    {vista.estado === "interrumpida" &&
      <button onClick={reintentar}>Reintentar consulta</button>}
    {dato && <>
      <h3>Detalle del comprobante</h3>
      <p>{dato.id} · Revisión {dato.revision}</p>
      <p>Consulta del <time dateTime={dato.fecha}>
        {new Date(dato.fecha).toLocaleString("es-AR")}
      </time></p>
      <button onClick={() => seleccionar(dato)}>Usar esta revisión</button>
    </>}
  </section>
}
```

La distinción entre consulta vacía e interrumpida sale del programa que acabamos de probar. El estado de revisión de acceso necesita información adicional del sistema de autorización del anfitrión. Recordá que, en el servidor del laboratorio, una categoría restringida devuelve la misma lista vacía que una categoría sin documentos. El cliente carece de evidencia para afirmar que hubo una denegación. Solo mostrale a la persona ese estado específico cuando una comprobación autorizada te permita comunicarlo. En algunos productos revelar que una colección existe ya sería divulgar un dato reservado.

Para probar la interfaz, prepará un recorrido con teclado. Iniciá la consulta, desplazá el foco hacia una nota del brief y simulá una desconexión. Escuchá qué anuncia el lector de pantalla y comprobá si podés llegar al botón de reintento siguiendo el orden natural. Después provocá una respuesta exitosa y verificá que la revisión se pueda copiar junto con el nombre. Por último repetí el ensayo con dos ventanas que traigan revisiones distintas. Observá si las personas detectan la discrepancia antes de seleccionar una variante.

Hay una prueba visual especialmente útil para este caso. Hacé una captura de la zona de resultados, recortá la barra superior de la aplicación y mandásela a una compañera dentro del ejercicio con datos inventados. Pedile que te diga de qué catálogo viene la ficha, qué revisión está viendo y cuándo se consultó. Si en el recorte perdés todo el contexto, tal vez haya que acercar la procedencia a la evidencia. Incluir ese dato junto al resultado también ayuda cuando una persona exporta la decisión a una presentación y otra vuelve a leerla semanas después.

## 18.8. Cambiar de herramienta sin cambiar el significado

**Figura 78 · Cuando falta la conexión**

![Si no hay datos verificables, hacé visible qué decisión queda pendiente.](graficos/78.svg)

Si no hay datos verificables, hacé visible qué decisión queda pendiente.

El martes, el equipo del editor anuncia que va a sustituir su integración. Durante varias semanas la nueva versión solo va a poder consultar la API interna de catálogo. Al mismo tiempo, Lumbre está evaluando un modelo local que devuelve propuestas en texto en lugar de llamadas a herramientas. Hay tres cambios posibles mezclados en esa conversación. Uno afecta el medio por el que consultamos documentos. Otro afecta cómo obtenemos una propuesta. El tercero podría afectar la definición de qué componente sirve para la tarea. Vamos a mantener fija esta última definición para evaluar los otros dos cambios por separado.

Extraé un contrato pequeño de la aplicación. Quien busca recibe una categoría y una lista de identificadores visibles. Quien abre recibe una ficha con identificador, revisión y las propiedades que ya verificamos. Ambas operaciones pueden fallar y la aplicación necesita distinguir una interrupción de una incompatibilidad de formato. La sesión ya tiene asociado el alcance de la persona autenticada. Cuando el medio de transporte es MCP, los métodos usan las herramientas descubiertas. Cuando es una API de la organización, los métodos hablan con rutas configuradas de antemano y convierten la respuesta a los mismos datos del dominio.

Este fragmento parcial muestra cómo envolver la función de invocación de nuestro cliente. El conjunto de identificadores evita proponer una apertura que la sesión todavía no descubrió. En el servidor se mantiene la comprobación correspondiente. La función que crea el adaptador se invoca para cada sesión y recibe una función de llamada ligada a esa conexión. En un adaptador de API tendrías que conservar la misma regla de descubrimiento y comprobar que el servicio respete los permisos actuales en cada lectura.

```ts
import type { Categoria } from "./contrato.mts"

type Catalogo = {
  buscar(grupo: Categoria): Promise<string[]>
  abrir(id: string): Promise<Ficha>
}
function porMCP(invocar: typeof llamar): Catalogo {
  const conocidos = new Set<string>()
  return {
    async buscar(grupo) {
      const lista = ids(await invocar(buscar, { categoria: grupo }))
      for (const id of lista) conocidos.add(id)
      return lista
    },
    async abrir(id) {
      if (!conocidos.has(id)) throw new Error("fuera_de_sesion")
      return leer(await invocar(abrir, { id }), id)
    }
  }
}
```

Supongamos que la API alternativa devuelve un atributo llamado `disponible`. La documentación dice que significa «puede descargarse desde el repositorio». Nuestro campo `vigente` expresa «está aprobado para usarse en nuevos diseños». Si el adaptador copia un nombre en el otro porque ambos son booleanos, todos los ensayos de formato pueden pasar y aun así ofreceríamos un componente retirado. Escribí la definición en palabras y pedí una fuente que permita identificar la aprobación. Si falta, devolvé una incompatibilidad de datos para esa integración. Mantené deshabilitada la selección que exige vigencia hasta conseguir evidencia equivalente.

Ahora considerá el modelo local. Podés darle un objetivo y una lista de acciones pequeñas expresadas con los nombres que entiende tu aplicación. La respuesta puede ser una cadena JSON que represente una búsqueda o una apertura. Interpretala, comprobá las claves y los tipos, validá que el identificador pertenezca a la sesión y recién entonces llamá al método del catálogo. El modelo que antes proponía invocaciones mediante un mecanismo propio pasa por las mismas condiciones. Al cambiar de proveedor conservá el presupuesto total de acciones, el conjunto de requisitos y las reglas para decidir cuándo falta información.

La migración también puede cambiar qué datos está permitido transmitir. Una integración aprobada para ejecutar búsquedas internas puede devolver material que el segundo proveedor de generación carece de autorización para procesar. Filtrá las colecciones y los campos antes de armar la entrada al modelo. Si el nuevo destino solo puede recibir identificadores públicos, podés optar por un recorrido programado que aplique el criterio de elegibilidad en tu servidor. Avisá al usuario qué parte de la comparación quedó disponible. Un camino degradado que conserva la búsqueda puede ser suficiente para que la diseñadora continúe trabajando.

Probá el intercambio en dos direcciones. Primero mantené fijo el agente o el recorrido de consola y ejecutá los mismos encargos contra dos implementaciones de catálogo con datos de prueba equivalentes. Compará identificadores, revisiones, restricciones de acceso y clasificación de errores. Después fijá el catálogo y cambiá el proveedor que sugiere acciones. Comprobá que cada elección esté respaldada por una lectura de la sesión y que la cantidad de operaciones respete el límite acordado. Si cambia todo al mismo tiempo, una diferencia en el resultado te va a obligar a investigar varias capas antes de encontrar la causa.

Pensá qué hacés con una búsqueda en curso cuando la conexión se corta. Los identificadores descubiertos pertenecían a la sesión anterior. Al iniciar una conexión nueva, repetí la inicialización, verificá los descriptores y volvé a buscar dentro del alcance vigente. Podés conservar la intención de abrir el detalle como una preferencia pendiente. Recién cuando el nuevo catálogo devuelva el identificador estará habilitada la apertura. Guardá también el tiempo consumido y la cantidad de intentos. Volver a conectarse indefinidamente puede mantener ocupados procesos y hacerle creer a la persona que una tarea sin salida sigue avanzando.

La experiencia de recuperación merece una prueba con diseño de contenido. Imaginá una nota que diga «MCP no disponible». Puede servirle a quien está depurando la conexión y dejar sin orientación a quien está armando un prototipo. Probá primero una explicación de la consecuencia, «No pudimos comprobar qué versión del componente está vigente». Después ofrecé reintentar, conservar el encargo o abrir el catálogo manual autorizado si existe. En una sección de diagnóstico incluí el nombre de la integración, la hora y un código que soporte pueda investigar sin copiar el brief completo. Es la misma falla contada con el nivel de detalle que necesita cada persona.

## 18.9. Laboratorio de desconexión y entrega

Este laboratorio empieza con una decisión que podés escribir antes de abrir la terminal. Cuando el catálogo responda y haya una ficha apta, esperás una recomendación con su revisión. Si el catálogo responde y ninguna ficha visible cumple los requisitos, esperás una búsqueda completada sin candidato. Cuando perdés conexión, esperás una interrupción identificable y la posibilidad de recuperar la tarea. Dibujá esas tres salidas en papel. Para cada una, anotá qué afirmación harías frente a la diseñadora y qué dato te falta para habilitar la próxima acción.

Revisá que los tres archivos completos de las secciones anteriores estén guardados con la extensión correcta. Dejá afuera el fragmento opcional del adaptador y la interfaz de React para que el ensayo se concentre en los programas de consola. Ejecutá primero el contrato y después las tres variantes del cliente. Corré cada comando por separado para poder mirar el mensaje final y reconocer cuándo el proceso terminó con un error deliberado. Si usás un entorno que detiene una tarea al primer error, dejá el ensayo de desconexión para el final.

```bash
node --experimental-strip-types contrato.mts
node --experimental-strip-types cliente.mts
node --experimental-strip-types cliente.mts --sin-historial
node --experimental-strip-types cliente.mts --desconectar
```

En la primera ejecución el contrato termina en silencio. En la segunda, el cliente abre el panel, el aviso y el detalle. Elegí una de las lecturas descartadas y explicá qué propiedad impidió usarla. En la tercera ejecución el servidor oculta el historial. Siguen apareciendo dos lecturas válidas y la salida final dice «Sin candidato visible». El código de salida es cero porque la comparación pudo completarse. Este matiz te permite construir una interfaz que ofrezca revisar las categorías o conservar una búsqueda vacía como evidencia sin afirmar que se cayó el servicio.

En la cuarta ejecución vas a ver «Interrumpido conexion» y un código de salida uno. El cliente alcanzó a inicializar la sesión y consultar las herramientas. Después creó una entrada pendiente para la primera llamada y cerró la entrada del proceso hijo antes de transmitirla. Cuando el servidor termina de leer, sale y se cierra el canal que el cliente estaba escuchando. La función de cierre rechaza la promesa y se ejecuta el manejo de errores. Este ensayo demuestra que la espera se resuelve al perder el canal. Todavía falta probar qué ocurre si una operación se corta después de que el servidor la haya recibido.

Para probar esa segunda situación, abrí una copia del servidor en la carpeta de práctica y ubicá la rama que atiende la búsqueda. Agregá esta línea al comienzo de esa rama dentro del archivo que ejecuta el cliente. La condición afecta solamente a la categoría historial y termina el proceso antes de escribir la respuesta. Reservá este cambio para el laboratorio local. Volvé a ejecutar el cliente común y dejá de lado la opción de desconexión anterior para que llegue a hacer el pedido.

```ts
if (a.categoria === "historial") process.exit(2)
```

Deberías recibir las primeras dos lecturas, seguidas por la interrupción. El servidor ya atendió pedidos y el cliente sabe que ninguna de las dos fichas iniciales reúne todos los requisitos. Del historial solo conoce que intentó consultarlo. Si tu interfaz muestra «No hay una variante móvil» después del corte, está generalizando a partir de una parte del catálogo. Cambiá el mensaje para que distinga los dos componentes revisados de la categoría que quedó pendiente. Retirá la línea de prueba y comprobá que el recorrido completo vuelve a producir la revisión tres del detalle.

El siguiente ensayo se ocupa del formato. Modificá temporalmente la función que devuelve la ficha para que, solo en el detalle, el valor de la propiedad móvil sea una cadena en lugar de un booleano. Podés sustituir la línea que retorna el resultado de apertura por el fragmento que sigue. El objetivo es verificar si una conexión saludable puede transmitir un documento que la aplicación tiene que rechazar. Anotá qué mensaje aparece y comparalo con el de la desconexión real.

```ts
const salida = fila.ficha.id === "ReceiptDetail"
  ? { ...fila.ficha, movil: "true" }
  : fila.ficha
return resultado(id, salida)
```

La función de lectura del contrato debería producir el error `ficha_invalida`. Como el cliente valida antes de mostrar la lectura, el detalle queda afuera de los resultados que presenta. Un reintento inmediato probablemente volvería a traer el mismo objeto defectuoso. En este caso conviene conservar el encargo y ofrecer reportar el problema de integración con un identificador de diagnóstico. Restaurá el servidor y repetí los cuatro comandos iniciales. Guardá los resultados esperados junto a los observados para evitar que una modificación quede activa y altere el ejercicio siguiente.

Si querés automatizar la práctica, podés guardar este bloque adicional como `comprobar.mts` en la misma carpeta. Inicia tres clientes de forma secuencial y verifica el código de salida, el mensaje final y la ausencia de una recomendación en los caminos donde corresponde abstenerse. Cada uno de esos clientes inicia su propio servidor. Usamos una llamada sincrónica para mantener simple la prueba de consola. En una aplicación interactiva, bloquear el proceso mientras esperás un comando puede demorar otras tareas, por eso el cliente principal trabaja con eventos.

```ts
import { spawnSync } from "node:child_process"
import { fileURLToPath } from "node:url"

const cliente = fileURLToPath(new URL("./cliente.mts", import.meta.url))
for (const [opcion, codigo, mensaje] of [
  ["", 0, "Elegido ReceiptDetail / 3"],
  ["--sin-historial", 0, "Sin candidato visible"],
  ["--desconectar", 1, "Interrumpido conexion"]
] as const) {
  const r = spawnSync(process.execPath,
    ["--experimental-strip-types", cliente, ...opcion ? [opcion] : []],
    { encoding: "utf8", timeout: 12000 })
  const canal = codigo === 0 ? r.stdout : r.stderr
  if (r.error || r.status !== codigo || !canal.trimEnd().endsWith(mensaje) ||
      (opcion && r.stdout.includes("Elegido "))) {
    throw new Error("Falló el escenario " + (opcion || "normal"))
  }
}
console.log("Tres escenarios de integración comprobados")
```

Ejecutá el archivo con `node --experimental-strip-types comprobar.mts` y comprobá que aparezca el mensaje de los tres escenarios. Para interpretar bien esa señal, revisá qué observó el ensayo desde afuera. Conoce el código con el que terminó cada cliente y el texto que llegó a los canales de salida. Todavía desconoce si una primera lectura de escritorio se hizo dos veces, si una consulta tardó más de lo aceptable para la persona o si el servidor liberó todos los recursos que usó. Para responder esas preguntas necesitás ampliar el registro del cliente y observar el proceso.

Podés sumar una comprobación de costo sin tocar el protocolo. Contá las líneas de salida que empiezan con la palabra «Lectura» y compará ese valor con las tres aperturas esperadas del recorrido normal. La consulta con historial oculto debería producir dos y la interrupción inicial ninguna. Ahora imaginá que el catálogo agrega otro panel de escritorio antes del detalle. La prueba de funcionamiento puede seguir pasando mientras la de costo detecta una lectura adicional. Antes de ajustar el número esperado, averiguá si el cambio representa evidencia nueva necesaria o si conviene mejorar el orden de las alternativas. Anotá esa explicación junto al cambio de prueba para quien revise la integración en el futuro.

### Desafío de dos revisiones correctas

El equipo de catálogo publica la revisión cuatro de `ReceiptDetail` mientras Ana prepara la pantalla. La revisión tres sigue visible como documento histórico y permite recuperar comprobantes. La cuatro sigue vigente pero, durante una migración, la variante web móvil todavía carece de reapertura desde el historial. Federico abre el editor después de la publicación. La integración anterior se cae y el editor puede consultar únicamente una copia con la revisión tres. Diseñá la decisión que debería tomar cada aplicación, incluida la frase que mostrarías al intentar insertar la variante. Después pensá qué dato necesitarías para permitir la acción con confianza.

Un camino razonable empieza por guardar la decisión anterior de Ana con su revisión y el momento de consulta. Si tiene permiso para leer documentación histórica, puede volver a verla con esa condición visible. Para insertar una variante en un trabajo nuevo necesitás comprobar qué revisión está habilitada hoy y si conserva la capacidad de reapertura. La revisión cuatro falla en el requisito funcional y la tres perdió vigencia para usos nuevos. Si no hay otra ficha apta entre las alternativas verificadas, corresponde dejar pendiente la selección y explicar qué capacidad falta.

En el editor de Federico, la copia local carece de información actual para resolver esa misma pregunta. Si la política de acceso permite abrirla como documento de archivo, podés mostrar «Esta copia describe la revisión tres. Falta comprobar qué versión podés usar hoy». Si tampoco podés confirmar el permiso, restringí la vista al encargo y a las acciones de recuperación. Una opción de respaldo útil sería consultar una fuente autorizada de versiones publicadas y después abrir la ficha correspondiente con las mismas validaciones. Guardá qué fuente respondió para poder explicar el recorrido.

Para convertir la solución en pruebas, prepará una ficha de revisión tres con vigencia falsa y una de revisión cuatro con recuperación falsa. Ambas deberían pasar el control de estructura y fallar el criterio de elegibilidad. Construí después una revisión cinco donde las dos propiedades vuelven a ser verdaderas y se mantiene la compatibilidad móvil. Esa ficha debería habilitar una propuesta nueva cuando el catálogo la entregue dentro de una sesión autorizada. Probá además recibir el identificador de la revisión cinco después de una búsqueda hecha por otra persona. El servidor debe exigir que la sesión actual la descubra dentro de su propio alcance.

### Qué mostrar en una entrevista

Armá una demostración de dos minutos. Empezá con las dos recomendaciones contradictorias que recibieron Ana y Federico. Mostrá una captura del intercambio de inicialización con datos inventados, una ejecución que termina en la revisión tres y otra que se interrumpe antes de consultar el historial. En el prototipo enseñá cómo cambia la acción principal en cada caso. Incluí el resultado del archivo de comprobaciones y una nota que identifique los límites de la implementación local, en especial la simulación de permisos, las dos herramientas conocidas y el transporte entre procesos de Node.

Para evaluar si el proyecto resolvió el problema original, repetí la tarea de coordinación con personas de diseño y desarrollo. Registrá si identifican la misma revisión cuando comparten alcance, si detectan material histórico y si pueden explicar por qué una interrupción requiere otra consulta. Después llevá el componente a un prototipo de Fraternity App y pedí recuperar un comprobante de un período específico. Una integración consistente mejora las condiciones para colaborar. La prueba con quienes usan la aplicación te permite saber si esa colaboración produjo un recorrido comprensible.

En el próximo capítulo vamos a trabajar con varios agentes que participan de una misma decisión. Uno puede reunir alternativas de catálogo y otro revisar cómo se aplican a un encargo. Conservá de esta experiencia la relación entre una ficha, su revisión, el permiso y el momento de consulta. Cuando dos participantes automáticos intercambian hallazgos, es fácil que una observación parcial termine convertida en una certeza al pasar de uno al otro. La posibilidad de abrir la evidencia y reconocer qué quedó pendiente va a ser tan importante como el mecanismo que les permite comunicarse.

## Lecturas para profundizar

- [MCP. Lifecycle](https://modelcontextprotocol.io/specification/2025-06-18/basic/lifecycle). Revisá la negociación de versión, los tiempos de espera y el cierre.
- [MCP. Transports](https://modelcontextprotocol.io/specification/2025-06-18/basic/transports). Compará la comunicación por líneas con el transporte HTTP de esta revisión.
- [MCP. Tools](https://modelcontextprotocol.io/specification/2025-06-18/server/tools). Consultá cómo declarar herramientas, invocarlas y distinguir errores.
- [JSON-RPC 2.0 Specification](https://www.jsonrpc.org/specification). Repasá la diferencia entre solicitudes, respuestas y notificaciones.
- [Node.js. Child process](https://nodejs.org/api/child_process.html). Explorá cómo iniciar procesos hijos y manejar sus canales y eventos.
- [Node.js. Readline](https://nodejs.org/api/readline.html). Revisá el recorrido asíncrono de líneas y las condiciones de cierre.
