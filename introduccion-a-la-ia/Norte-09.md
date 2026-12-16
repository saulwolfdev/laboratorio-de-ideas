# Capítulo IX. ¿Quién ejecuta la consulta?

*APIs, Backend for Frontend, llamadas de función y Model Context Protocol*

## 9.1. La misma pregunta en tres productos

Una persona abre GIRA, busca agua sin gas de medio litro y toca el selector de cantidad hasta llegar a seis. La ficha le informa que quedan cinco unidades. Dos minutos después abre el asistente de la tienda y escribe «¿Me alcanzan para seis del agua chica?». El asistente responde que sí. El operador de atención al cliente abre su propia herramienta, busca el artículo y encuentra ocho. Son las siete de la tarde. Las tres pantallas están conectadas, el sitio carga rápido y el sistema de monitoreo acaba de terminar una ronda de consultas HTTP exitosas. El problema se manifiesta recién cuando alguien intenta cumplir el pedido.

Dejemos abiertas las tres pantallas. Supongamos que podés sentarte un rato con cada equipo y hacerles una sola pregunta antes de mirar el código. Yo les preguntaría qué significa exactamente el número que están mostrando. El primer equipo explica que calculó cuántas botellas puede vender el local que entrega en el domicilio elegido. El segundo cuenta que recuperó una página del catálogo donde se anuncia una promoción de seis botellas. El tercero confirma que consultó cuántas unidades físicas había en el estante al cerrar el último recuento. Hay tres operaciones distintas escondidas detrás de una palabra que todos creíamos entender. Stock.

En este ejemplo ficticio, el local recibió ocho botellas. Hay tres comprometidas en pedidos anteriores que todavía esperan al repartidor. El sitio vende la unidad individual y permite agregar hasta seis al carrito, siempre que estén disponibles. La promoción existe y describe las condiciones comerciales del paquete. Pueden quedar publicados el precio y la fotografía incluso cuando el local carece de la cantidad necesaria. Entonces la pregunta de la persona requiere dos cosas que podemos separar con bastante precisión. Identificar qué producto está nombrando y consultar si el local puede entregar seis unidades en este momento.

En el capítulo anterior aprendiste a encontrar un documento relevante y a comprobar que respalde una afirmación. Si la persona preguntara «¿Qué incluye la promo de agua?», esa arquitectura podría resolver buena parte de la tarea. Ahora imaginá que en este preciso instante otra persona confirma una compra. La guía de promociones permanece igual. Cambió la respuesta correcta a una pregunta sobre disponibilidad. Ese acontecimiento nos obliga a estudiar cómo se comunica un programa con otro durante la ejecución de una tarea.

Hay una manera muy productiva de abordarlo desde React. Pensá en el selector de cantidad como un componente que ya sabe expresar una intención muy específica. La ficha del artículo le proporcionó el identificador. El usuario eligió seis. El sistema conoce la zona de entrega. Cuando se dispara el evento, disponemos de suficiente información para consultar la disponibilidad. Incorporar un modelo de lenguaje en ese punto agregaría una oportunidad de error y un tiempo de espera para reconstruir una decisión que acaba de tomarse delante de nuestros ojos.

En cambio, en el chat aparece «agua chica». Tal vez la persona acaba de abrir una botella en la ficha de producto y todavía tenemos acceso a esa selección. Tal vez escribió desde la portada y existen dos presentaciones que los clientes llaman chicas. Si una tiene gas y la otra no, adivinar cuál quiso decir afecta la compra. Este es un excelente lugar para ensayar una combinación de interpretación del lenguaje, búsqueda en el catálogo y una pregunta visual con dos opciones. El momento en que la intención se vuelve precisa marca un límite que podemos utilizar para organizar el código.

La tercera pantalla nos permite estudiar otra necesidad. El operador tiene un asistente de trabajo distinto del que usa el comprador. Quizás la empresa también quiera consultar inventario desde una herramienta de planificación y desde el entorno de desarrollo donde ensaya productos nuevos. Volver a escribir la descripción de la operación, el formato de los argumentos y la interpretación de los resultados para cada aplicación empieza a resultar costoso. Ahí aparece la posibilidad de compartir una capacidad mediante un protocolo.

### Una prueba antes de programar

Agarrá una hoja y dibujá tres columnas. Arriba de la primera escribí «ficha de producto». Arriba de la segunda, «chat». Arriba de la tercera, «asistente de operaciones». Debajo de cada título anotá qué dato distingue a una botella de otra, cómo se decide desde qué local se entrega y dónde se averigua cuántas unidades están comprometidas. Si estás escuchando, quedate con tres preguntas. Qué artículo, qué local y qué cantidad puede venderse.

Al final de la hoja vamos a hacer que los tres caminos desemboquen en la misma operación del negocio. Las entradas pueden provenir de un gesto, de una frase o de una solicitud enviada por otra aplicación. Hay detalles que deben permanecer constantes. Cuando el producto, el local, los permisos y la versión de inventario son los mismos, la cantidad disponible debe ser la misma. Esta propiedad se puede convertir en una prueba automatizada. Es también una buena respuesta cuando en una entrevista te preguntan cómo comprobarías que una integración con inteligencia artificial respeta el comportamiento del producto anterior.

En estas páginas vamos a construir esa prueba. Primero necesitamos darle un nombre preciso a lo que hasta ahora venimos llamando «la operación».

## 9.2. El contrato que existe antes de la red

API significa *Application Programming Interface*. Una interfaz de programación es la parte de un programa que otro programa puede conocer y utilizar. Incluye las operaciones que ofrece, las entradas que acepta, los resultados que devuelve y las condiciones bajo las cuales tiene sentido utilizarlo. Una API puede vivir enteramente en el mismo archivo que la consume. En cuanto una función tiene un nombre, ciertos argumentos y un comportamiento del que dependen otras partes de la aplicación, empezás a enfrentarte a problemas de diseño de interfaces de programación.

Por ejemplo, cuando decidís que un componente acepta una propiedad llamada cantidad y otra llamada alCambiar, estás diseñando un pequeño contrato. Si el hijo llama a la función cada vez que cambia el texto, el padre tiene una responsabilidad diferente que si la llama únicamente cuando la persona confirma un número válido. El tipo de la propiedad podría ser idéntico en ambas versiones. La diferencia está en la promesa sobre el momento en que sucede algo. En sistemas distribuidos aparecen decisiones parecidas alrededor de la vigencia de un dato, los errores y las consecuencias de repetir una operación.

Veamos una primera firma posible para nuestro negocio.

```ts
type Consulta = {
  sku: string
  cantidad: number
}

type Alcance = {
  local: string
}

type Lectura = {
  fisicas: number
  comprometidas: number
  revision: string
  observadaEn: string
}

type Disponibilidad = {
  sku: string
  solicitadas: number
  disponibles: number
  alcanza: boolean
  revision: string
  observadaEn: string
}
```

Estos tipos forman el primer bloque de un pequeño laboratorio acumulativo. Conservá en orden los bloques de TypeScript de este capítulo que se indiquen como parte del laboratorio. En la última sección vamos a reunirlos y ejecutar pruebas. Los ejemplos de HTTP, Express y React ilustran cómo conectarlo y se presentan aparte.

SKU es una abreviatura que proviene de *stock keeping unit*. En nuestro catálogo identificará una presentación comercial concreta. Dos botellas de la misma marca con distinto contenido tienen códigos distintos. El local llega mediante una estructura separada, a la que llamamos alcance. En este ejercicio el servidor ya resolvió qué local corresponde a la operación a partir de una sesión y una zona de entrega válidas. Situar esa decisión en una capa distinta permite que la persona escriba «buscá seis» sin dejar en manos de un generador de texto la elección de qué datos está autorizada a consultar.

En la lectura del inventario conservamos dos cantidades. El ejemplo supone que todos los compromisos se refieren a unidades físicas de ese mismo local y que se obtuvieron juntos en una lectura consistente. Si el sistema de preparación de pedidos informara una reserva después de que descontamos una botella del recuento físico, podríamos restar dos veces la misma unidad. Antes de correr a corregir una fórmula, verificá cómo se sincronizan las operaciones que producen sus entradas. Una resta sencilla puede depender de un acuerdo bastante sofisticado entre servicios.

La revisión identifica una versión del estado observado. En la historia vamos a usar etiquetas como r17 y r18. No suponemos que ordenar esos textos alfabéticamente determine cuál es más reciente. La hora observada indica cuándo se obtuvo el dato y la representamos como texto con fecha, hora y zona horaria. Mostrar la hora en la zona de la persona es una decisión de presentación. Para comparar hechos ocurridos en varios sistemas necesitamos conservar referencias temporales inequívocas y comprender qué reloj produjo cada marca.

Fijate ahora en la salida. Alguien podría proponer que la función devuelva solamente verdadero o falso. Es tentador porque la pregunta original pedía saber si alcanzaba. ¿Cómo construirías después el control que ofrece cambiar seis por cinco? Habría que volver a consultar o resignarse a mostrar un mensaje genérico. Devolver la cantidad permite resolver una segunda tarea que ya aparecía en las observaciones de uso. También permite probar la relación entre la cantidad solicitada, la cantidad disponible y la afirmación que mostramos.

### Una regla y dos casos frontera

Este es el segundo bloque del laboratorio. Vamos a admitir cantidades enteras entre uno y seis. Elegimos ese límite para el ejercicio. Un negocio real podría definir máximos por artículo, promoción o canal.

```ts
function calcular(q: Consulta, lectura: Lectura): Disponibilidad {
  const { fisicas, comprometidas, revision, observadaEn } = lectura
  if (!Number.isSafeInteger(q.cantidad) ||
      q.cantidad < 1 || q.cantidad > 6) {
    throw new Error('CANTIDAD_INVALIDA')
  }
  if (![fisicas, comprometidas].every(Number.isSafeInteger) ||
      fisicas < 0 || comprometidas < 0 || comprometidas > fisicas) {
    throw new Error('LECTURA_INCONSISTENTE')
  }
  const disponibles = fisicas - comprometidas
  return {
    sku: q.sku, solicitadas: q.cantidad, disponibles,
    alcanza: disponibles >= q.cantidad, revision, observadaEn
  }
}
```

Imaginá que las ocho botellas se encuentran comprometidas. La función devuelve cero disponibles y una respuesta negativa para cualquier cantidad admisible. Ahora imaginá que hay nueve comprometidas y ocho físicas. En nuestro mundo de ejemplo, esa situación viola el acuerdo de lectura. Devolver cero borraría la oportunidad de distinguir falta de mercadería de un problema de datos. La interfaz puede deshabilitar la compra en ambos casos y ofrecer acciones diferentes. En el primero puede sugerir otra presentación. En el segundo puede permitir reintentar y conservar el pedido sin afirmar que el local está agotado.

La prueba más fácil de olvidar es pedir exactamente cinco cuando quedan cinco. El operador mayor o igual tiene un motivo comercial concreto. Un único carácter separa una venta posible de un aviso de falta de inventario. En un equipo que aprovecha herramientas de generación de código, este borde es una buena oportunidad para escribir el ejemplo antes de pedir la implementación.

## 9.3. HTTP, Express y el escritorio que prepara la pantalla

**Figura 49 · La respuesta que necesita la ficha**

![El BFF establece el alcance de la consulta y reúne los datos que React necesita para mostrar la disponibilidad.](graficos/49.svg)

El BFF establece el alcance de la consulta y reúne los datos que React necesita para mostrar la disponibilidad.

Llegó el momento de repartir el trabajo entre dos programas. React se ejecuta en una pestaña del navegador y la información de inventario se encuentra del lado del servidor. Necesitamos acordar cómo viaja una solicitud. HTTP es un protocolo de intercambio de mensajes que nos permite expresar, entre otras cosas, qué recurso queremos consultar, qué operación solicitamos y qué resultado obtuvo el servidor al procesarla.

Una posible representación abreviada del intercambio sería la siguiente. Omitimos las cabeceras de sesión y los detalles de transporte.

```http
GET /api/disponibilidad?sku=AG500&cantidad=6 HTTP/1.1
Host: ejemplo.test
Accept: application/json
```

GET expresa en este caso la lectura de una representación. La ruta identifica el recurso de disponibilidad y los parámetros de consulta indican sobre qué artículo y cantidad estamos preguntando. Accept expresa que el cliente sabe recibir JSON. Un servidor que acepta el pedido puede devolver esta respuesta ilustrativa.

```http
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: private, no-store

{"sku":"AG500","solicitadas":6,"disponibles":5,"alcanza":false,
 "revision":"r17","observadaEn":"2026-12-16T22:00:00Z"}
```

Observá la convivencia de dos resultados. El código de estado HTTP 200 indica que la consulta se procesó con éxito. Dentro del objeto, el valor falso indica que las unidades resultan insuficientes para esa cantidad. Si programás un manejador que trata cualquier resultado negativo del negocio como una caída de infraestructura, vas a terminar ofreciéndole a la persona reintentar una operación que ya se completó correctamente. La diferencia entre «consulté y quedan cinco» y «todavía no pude consultar» merece atravesar todas las capas del sistema.

En este ejemplo elegimos evitar que las cachés HTTP almacenen la respuesta. Es una decisión conservadora para un dato de corta duración que depende de una sesión. Un producto de mayor escala puede mantener cachés por local, variante y versión con políticas de invalidación más elaboradas. En cualquier caso, recordá que una biblioteca de estado remoto en el navegador también puede conservar durante un tiempo el resultado de una consulta. Cambiar una cabecera del servidor por sí solo no rediseña el ciclo de vida de los objetos que tu aplicación ya guardó en memoria.

### ¿Dónde queda el BFF?

Supongamos que el servicio de inventario devuelve una lista de depósitos, cada uno con sus reservas. El servicio de catálogo maneja familias de artículos. El servicio de entregas determina qué local corresponde a cada zona. Para mostrar una sola línea en la ficha de GIRA podrías pedirle al navegador que consulte los tres servicios y reconstruya la respuesta. Pensá qué ocurre cuando agregás otra pantalla que necesita la misma combinación, cuando cambia el identificador del depósito o cuando el teléfono tiene una conexión inestable.

Un *Backend for Frontend*, abreviado BFF, organiza en el servidor operaciones adaptadas a las necesidades de una interfaz o grupo de clientes. La pantalla puede pedir una disponibilidad y recibir una respuesta que ya incorporó los datos permitidos del local. Si mañana otra aplicación necesita una vista operativa de todos los depósitos, tendrá requisitos diferentes. Ambas experiencias pueden compartir la función de cálculo y conservar adaptadores distintos. El BFF se entiende por su responsabilidad. Puede vivir en una aplicación Express, en rutas del servidor de Next.js o en otro entorno que el equipo pueda mantener.

Node.js proporciona un entorno de ejecución para JavaScript. Express ofrece utilidades para registrar rutas y funciones intermedias que procesan solicitudes. Pensemos en una ruta de integración. Este fragmento es un esquema de conexión separado del laboratorio ejecutable. Supone que el proyecto ya configuró Express, la sesión y un manejador de errores, además de las funciones que vamos a desarrollar.

```js
app.get('/api/disponibilidad', requerirSesion, async (req, res, next) => {
  try {
    const alcance = await resolverLocalAutorizado(req)
    const { sku, cantidad } = req.query
    if (typeof cantidad !== 'string' || !/^[1-6]$/.test(cantidad)) {
      return res.status(400).json({ error: 'CANTIDAD_INVALIDA' })
    }
    const consulta = validar({ sku, cantidad: Number(cantidad) })
    const resultado = await consultar(alcance, consulta)
    res.set('Cache-Control', 'private, no-store')
    return res.json(resultado)
  } catch (error) {
    return next(error)
  }
})
```

El navegador envió un seis textual. La ruta espera exactamente un dígito permitido y recién después lo convierte en número. La función de negocio recibe una estructura que ya tiene el tipo esperado. Cuando te preguntes por qué aparece dos veces una comprobación parecida, mirá qué problema resuelve en cada lugar. El adaptador verifica la representación del protocolo. La operación del negocio conserva una regla que también tiene que respetar cualquier otro consumidor.

El manejador de errores del proyecto debería distinguir una solicitud mal formada, un artículo inexistente dentro del catálogo visible y una fuente temporalmente indisponible. Es razonable utilizar, respectivamente, 400, 404 y 503 en este diseño. Un fallo inesperado exige investigar la causa. Devolver la traza interna del servidor al navegador revelaría detalles que no ayudan a quien intenta comprar. Una alternativa es ofrecer una referencia de incidente y dejar los detalles técnicos en los registros correspondientes, con información personal y credenciales excluidas.

## 9.4. Las dos preguntas que llegan en el orden equivocado

Son las siete y un minuto. En el teléfono, la persona toca seis, se arrepiente y toca cuatro. A la segunda consulta le lleva cien milisegundos volver. La primera se demora un segundo. El selector marca cuatro, el mensaje dice que seis superan el stock y el botón para continuar está deshabilitado. Si abrís el panel de red vas a encontrar dos respuestas válidas. El problema está en cómo las combinaste a lo largo del tiempo.

En React tenemos una herramienta conceptual muy útil para resolverlo. Cada renderizado trabaja con una instantánea de sus valores. Una función creada mientras la cantidad era seis puede conservar acceso a ese seis aun después de que la pantalla muestre cuatro. Si esa función termina una operación remota y establece el estado de un componente que sigue montado, puede reemplazar información más reciente. Hacer que un servidor sea más rápido modifica la frecuencia con la que aparece este error. Para corregirlo necesitamos distinguir qué respuesta corresponde a qué selección.

Antes de mirar la interfaz, construyamos la parte del laboratorio que comparten todos los caminos. En este tercer bloque usamos una base de prueba en memoria. La revisión y la fecha quedan fijas a propósito para que el resultado pueda compararse de una ejecución a otra. En una integración real las leeríamos de la fuente responsable.

```ts
function validar(valor: unknown): Consulta {
  if (typeof valor !== 'object' || valor === null || Array.isArray(valor)) {
    throw new Error('SOLICITUD_INVALIDA')
  }
  const obj = valor as Record<string, unknown>
  if (Object.keys(obj).length !== 2 ||
      !Object.hasOwn(obj, 'sku') || !Object.hasOwn(obj, 'cantidad') ||
      typeof obj.sku !== 'string' || !/^[A-Z0-9]{2,12}$/.test(obj.sku) ||
      typeof obj.cantidad !== 'number' || !Number.isSafeInteger(obj.cantidad) ||
      obj.cantidad < 1 || obj.cantidad > 6) {
    throw new Error('SOLICITUD_INVALIDA')
  }
  return { sku: obj.sku, cantidad: obj.cantidad }
}

async function consultar(alcance: Alcance, q: Consulta) {
  if (alcance.local !== 'norte' || q.sku !== 'AG500') {
    throw new Error('SIN_COINCIDENCIA')
  }
  return calcular(q, {
    fisicas: 8, comprometidas: 3, revision: 'r17',
    observadaEn: '2026-12-16T22:00:00Z'
  })
}
```

El tipo unknown nos obliga a comprobar qué recibimos antes de utilizar sus propiedades. El pequeño contrato exige dos atributos propios y descarta atributos adicionales. La existencia del código indicado por la persona se comprueba durante la consulta. Distinguir una secuencia de caracteres admisible de un artículo que realmente existe es una decisión que vamos a repetir cuando la entrada venga de un modelo.

Ahora observá el siguiente fragmento de un hook de React. Es una guía de integración que supone la existencia de una función para validar la respuesta y una función de actualización de estado. La clave de alcance identifica la sesión y selección de entrega en la caché local sin enviar credenciales como parámetros de la URL.

```tsx
useEffect(() => {
  const controlador = new AbortController()
  let vigente = true
  const clave = JSON.stringify([claveDeAlcance, sku, cantidad])
  const parametros = new URLSearchParams({ sku, cantidad: String(cantidad) })
  actualizar({ fase: 'pendiente', clave })

  async function cargar() {
    try {
      const r = await fetch('/api/disponibilidad?' + parametros, {
        signal: controlador.signal
      })
      if (!r.ok) throw new Error(String(r.status))
      const dato = validarRespuesta(await r.json())
      if (vigente) actualizar({ fase: 'lista', clave, dato })
    } catch (error) {
      if (vigente) actualizar({ fase: 'fallida', clave })
    }
  }

  cargar()
  return () => {
    vigente = false
    controlador.abort()
  }
}, [claveDeAlcance, sku, cantidad, actualizar])
```

La función de limpieza marca que esa ejecución dejó de interesarnos y solicita cancelar la espera de red. El servidor puede haber recibido y procesado la solicitud aun cuando el navegador la abandone. Para una lectura resulta suficiente ignorar un resultado obsoleto en la vista. Cuando estudiemos una operación que modifica datos tendremos que analizar qué ocurrió del otro lado antes de volver a intentarla.

Hay otro detalle que conviene conservar. Los efectos se ejecutan después de que React confirma un renderizado. La pantalla podría mostrar durante un instante el dato guardado de la selección anterior. Por eso guardamos la clave junto al resultado. Al renderizar, compará la clave actual con la del estado recibido y mostrá el dato solamente si coinciden. Si actualizar cambia de identidad en cada renderizado, el efecto puede volver a ejecutarse innecesariamente. En un componente concreto podés usar el setter estable de useState o un mecanismo de actualización con identidad controlada.

### Cómo reproducir la falla de manera confiable

Prepará dos respuestas controladas. Enviá primero seis y después cuatro. Liberá la de cuatro y verificá que el botón permita continuar. Liberá la de seis y repetí la comprobación sin tocar el selector. Ahora hacé que la respuesta tardía produzca un error de red. El estado de cuatro debe conservarse en ambos casos. Este último escenario descubre implementaciones que revisan la vigencia en el camino exitoso y se olvidan de hacerlo dentro del manejo del error.

## 9.5. Function Calling y el contrato de una propuesta

**Figura 50 · Ciclo de una llamada de función**

![El modelo propone una operación. El backend valida sus argumentos y conserva la relación entre la llamada y su resultado.](graficos/50.svg)

El modelo propone una operación. El backend valida sus argumentos y conserva la relación entre la llamada y su resultado.

Dejemos el selector y pasemos al chat. La persona acaba de escribir «¿Me alcanzan para seis del agua chica?». Estamos dentro de la ficha de agua sin gas de quinientos mililitros. La aplicación conoce el artículo seleccionado y lo conserva junto al mensaje. Queremos que un modelo de lenguaje pueda decidir si lo que corresponde es explicar una promoción, averiguar una disponibilidad o pedir una aclaración. ¿Cómo le contamos qué sabe hacer nuestro servidor?

Una forma es describir una colección de operaciones con nombres, explicaciones y esquemas de argumentos. Un esquema permite establecer qué forma debe tener un dato para ser aceptado. En JSON Schema, por ejemplo, podemos expresar que el valor esperado es un objeto, que una propiedad debe ser un número entero dentro de ciertos límites y que el objeto tiene que incluir determinados campos. Las plataformas utilizan distintos formatos para envolver esta información y pueden admitir subconjuntos diferentes de las palabras clave del esquema. Este ejemplo representa la descripción conceptual del laboratorio.

```json
{
  "name": "consultar_disponibilidad",
  "description": "Consulta unidades para venta inmediata del SKU elegido. Requiere cantidad explícita. No reserva.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "sku": { "type": "string", "pattern": "^[A-Z0-9]{2,12}$" },
      "cantidad": { "type": "integer", "minimum": 1, "maximum": 6 }
    },
    "required": ["sku", "cantidad"],
    "additionalProperties": false
  }
}
```

Un modelo que recibe esa descripción junto con el artículo activo y la pregunta puede producir una solicitud estructurada. En un protocolo didáctico podríamos recibir el nombre consultar_disponibilidad, los argumentos correspondientes a AG500 y seis unidades, y un identificador de llamada. Al mecanismo que permite producir esta clase de solicitud se lo suele llamar *function calling*. También vas a encontrar *tool calling*, un término que incluye herramientas de diferentes clases y que en muchos contextos se usa de manera intercambiable.

La pregunta decisiva es qué ocurrió en el mundo en el instante en que terminó de llegar esa estructura. Todavía podrías estar desconectado del inventario. Quizás esa operación esté desactivada para la sesión actual. Incluso puede ocurrir que el modelo haya escrito un identificador de artículo que satisface todas las restricciones del esquema y corresponde a otra botella. Tenemos una propuesta sobre qué debería hacer el software. Ahora necesitamos un programa que la interprete en el contexto de la tarea.

### Una decisión de diseño que reduce mucho trabajo

Volvé a mirar el esquema y preguntate por qué le pedimos al modelo el código de producto si la aplicación conoce la ficha elegida. Hay situaciones en las que conviene que la herramienta reciba únicamente la cantidad. El servidor puede conservar el producto de origen mediante una referencia de consulta asociada a la sesión. Al disminuir la cantidad de decisiones que necesita acertar el modelo, reducimos el número de errores posibles y simplificamos la evaluación. La variante con dos argumentos sigue siendo útil cuando el usuario elige entre varios artículos de una lista o habla desde una conversación general.

En el laboratorio conservaremos los dos campos para poder estudiar qué pasa cuando la propuesta difiere de la referencia de pantalla. El cuarto bloque representa un ejecutor local. El identificador de llamada se conserva para asociar la respuesta con su solicitud. Este bloque supone que un adaptador ya comprobó la envoltura externa recibida del proveedor. Los argumentos siguen llegando como desconocidos.

```ts
type Propuesta = { id: string, nombre: string, argumentos: unknown }

async function ejecutar(
  p: Propuesta, alcance: Alcance, skuEnFicha: string
) {
  if (p.nombre !== 'consultar_disponibilidad') {
    throw new Error('OPERACION_DESCONOCIDA')
  }
  const q = validar(p.argumentos)
  if (q.sku !== skuEnFicha) {
    throw new Error('REVISAR_PRODUCTO')
  }
  const resultado = await consultar(alcance, q)
  return { llamada: p.id, resultado }
}
```

Una vez ejecutada la operación tenemos dos caminos razonables. Podemos enviar el resultado al modelo junto con la referencia de la llamada y solicitarle una explicación. También podemos usar un componente de React que ya conoce la diferencia entre disponible y solicitado, presentar el número y ofrecer ajustar la cantidad. La segunda alternativa evita que otra generación vuelva a escribir importes o cantidades que se encuentran perfectamente representados en el objeto de respuesta. Para explicar una excepción de una política comercial, en cambio, podría resultar útil reunir el resultado con evidencia documental y elaborar una explicación en lenguaje cotidiano.

La elección se vuelve más interesante si preguntamos qué necesita leer primero la persona. Un botón que permite aceptar cinco puede aparecer tan pronto como se completó la consulta. Si una explicación más extensa demora unos segundos, podemos reservarle un espacio independiente para evitar que al aparecer desplace el control que el usuario está por tocar. Acabamos de conectar una decisión sobre orquestación del modelo con una decisión de estabilidad visual. Es un ejemplo del tipo de conversación que un profesional de frontend puede enriquecer en un equipo que está incorporando IA.

## 9.6. Argumentos válidos, intención equivocada

Una noche alguien escribe «Somos seis pero dos ya tienen agua, ¿me alcanza con cuatro de las chicas?». La ficha activa corresponde al producto correcto. El modelo solicita seis unidades. El JSON es válido. El nombre de la herramienta existe. El artículo coincide con la ficha y el inventario informa que quedan cinco. La aplicación afirma que no alcanza. Pasaron todas las validaciones del ejecutor anterior y la respuesta final sigue siendo incorrecta para la tarea que una persona intentaba resolver.

A veces un equipo se concentra durante varios días en elegir un formato de salida más estricto cuando la dificultad se encuentra en la interpretación de la frase. En este ejemplo tenemos dos cantidades admisibles y distintos roles semánticos. Seis es la cantidad de personas. Cuatro es la cantidad de unidades que la persona pidió consultar. La palabra cantidad, que parecía tan precisa dentro de un contrato de TypeScript, resultó ambigua cuando la volvimos a colocar dentro del lenguaje cotidiano.

Podríamos llamar al campo unidadesSolicitadas y agregar una descripción que lo distinga explícitamente de la cantidad de integrantes del grupo. También podríamos mostrar la interpretación como un pequeño control editable antes de que el usuario avance. «Agua sin gas de 500 ml · 4 unidades». Si la operación es una consulta rápida, podemos comenzar a consultar mientras el usuario revisa esa selección. Una corrección dispara otra lectura y vuelve a aparecer el problema de las respuestas tardías que acabamos de estudiar. Estas decisiones se pueden evaluar por separado para averiguar cuánto aporta cada una.

### Las pruebas que le faltaban al esquema

Armemos un banco de casos escrito en el lenguaje que podría utilizar una persona en el teléfono. Para cada caso guardamos el contexto que estaba disponible, la acción esperada y la condición que nos permitiría considerar correcta la respuesta. Hay ejemplos en los que esperamos preguntar algo más. Si todos los casos de un examen terminan solicitando una función, estamos entrenando nuestra propia percepción de calidad para celebrar un sistema que ejecuta demasiado.

| Mensaje | Contexto | Resultado esperado |
|---|---|---|
| ¿Quedan seis? | Ficha AG500 | Consultar seis |
| Seis personas, cuatro botellas | Ficha AG500 | Consultar cuatro |
| ¿Te quedan de las chicas? | Dos variantes posibles | Aclarar presentación y cantidad para esta herramienta |
| ¿Cuánto trae la botella? | Ficha AG500 | Consultar detalle de producto |
| De agua dos y de jugo tres | Dos artículos identificados | Separar las dos consultas |
| Cuatro, perdón, mejor cinco | Ficha AG500 | Consultar cinco |
| ¿Qué pasa si mañana compro seis? | Solo stock actual disponible | Aclarar el alcance temporal |

Pensá en el tercer caso. Si la experiencia requiriera mostrar el stock completo sin elegir una cantidad, la herramienta que diseñamos exigiría un argumento que esa pregunta jamás proporcionó. Una solución razonable sería ofrecer otra operación de lectura que devolviera la cantidad disponible de una presentación. Inventar por defecto una unidad nos permitiría salir del paso, aunque después el sistema podría responder que alcanza sin saber para cuántas botellas. Hemos descubierto una limitación de la API a través de un caso lingüístico.

El último ejemplo nos da una prueba todavía más interesante. La persona preguntó por mañana y nuestro servicio conoce únicamente el presente. La respuesta útil podría explicar qué hay ahora y cuándo se vuelve a comprobar la disponibilidad. Un modelo capaz de formular una promesa sobre mañana seguiría careciendo de una fuente que la respalde. Para incorporar una capacidad de reserva futura haría falta definir una operación diferente, con consecuencias propias y un contrato que describa cuándo queda comprometido el inventario.

### Cuándo una salida estructurada alcanza

Supongamos que queremos reducir el alcance de la primera versión del asistente. Podemos pedirle al modelo que seleccione una intención entre disponibilidad, detalle de producto, explicación y aclaración. Si eligió disponibilidad, le pedimos además los datos que pudo identificar, conservando la posibilidad de indicar que falta una cantidad. El servidor recibe esa estructura y aplica una política explícita para decidir si puede consultar. Este patrón suele resultar útil cuando hay una secuencia estable de negocio y la variabilidad se concentra en cómo las personas expresan su intención.

En cambio, una conversación sobre varias alternativas de compra podría requerir consultar el inventario, observar el resultado, elegir una segunda herramienta para encontrar productos equivalentes y decidir si todavía vale la pena preguntar por el precio. En esa experiencia el resultado de una acción aporta información necesaria para elegir la siguiente. La posibilidad de presentar herramientas y devolver observaciones al modelo nos da un mecanismo flexible para explorar ese recorrido. Tendremos que limitar cuántas vueltas puede dar, cuánto tiempo puede demorar y qué decisiones quedan reservadas para la persona. Esas preguntas pertenecen al próximo capítulo.

Antes de avanzar, imaginá que tu aplicación recibe dos propuestas simultáneas. Una pregunta por agua y otra por jugo. El jugo responde primero. Si conservás los resultados en el orden de llegada y los enlazás con las propuestas por posición, podés terminar ofreciendo la cantidad del jugo como si fuera agua. El identificador de llamada que guardamos en el ejecutor permite relacionar cada resultado con su operación. El servidor debería comprobar también que ese identificador pertenece al turno activo y que sabe cómo tratar repeticiones. El problema de selección de React acaba de reaparecer en una escala distinta de la arquitectura.

## 9.7. MCP y el problema de compartir una capacidad

GIRA consiguió que el chat consulte la disponibilidad. Una semana después, otra persona del equipo pide utilizar la misma operación desde el asistente de atención al cliente. Los diseñadores también quieren verificar el contrato desde una herramienta que inspecciona componentes. El equipo encargado del catálogo propone un asistente interno para comprobar si pueden activar una campaña. Cada aplicación utiliza una biblioteca diferente para hablar con un modelo y cada una necesita conocer qué operaciones existen, qué argumentos aceptan y cómo obtener resultados.

Podríamos escribir un adaptador para cada combinación. En un equipo pequeño con dos operaciones estables puede ser la decisión más económica. A medida que aparecen más aplicaciones y más herramientas, se vuelve interesante compartir una convención sobre cómo descubrir e invocar esas capacidades. MCP son las iniciales de *Model Context Protocol*. Es un protocolo que define acuerdos de comunicación entre programas, con mecanismos para exponer herramientas, recursos y plantillas de prompts, entre otras capacidades.

Vamos a identificar a sus participantes porque en una primera lectura es fácil imaginar que el modelo se conecta directamente a todo. La aplicación anfitriona, o *host*, organiza la experiencia. Decide qué conexiones administrar, qué capacidades pueden utilizarse en el contexto actual y qué resultados conviene mostrar o incorporar a otra interacción. Un cliente MCP es un componente que participa en la comunicación con un servidor determinado. El servidor MCP ofrece capacidades mediante el protocolo y puede utilizar funciones locales, bases, catálogos o APIs para implementarlas. Una aplicación puede administrar distintos clientes para comunicarse con servidores de diseño, documentación e inventario.

Si nuestro producto tiene una interfaz en React y un BFF en Express, una distribución posible es ubicar en el backend el código que administra el cliente de inventario y las llamadas al modelo. El navegador conserva el borrador, presenta los resultados y transmite intenciones mediante HTTP. En una aplicación de escritorio destinada al equipo de desarrollo, el propio programa puede organizar las conexiones a herramientas locales. La separación conceptual entre anfitrión, cliente y servidor sigue siendo útil aunque cambie la máquina física en la que vive cada pieza.

### Qué se puede compartir

Una herramienta es una operación invocable. Consultar la disponibilidad de AG500 es un ejemplo. Un recurso puede identificar contenido que un cliente está en condiciones de solicitar, como una guía del significado de cada columna del inventario. Una plantilla de prompt puede ayudar a preparar una tarea recurrente, por ejemplo revisar diferencias entre el catálogo y la ficha que consume React. La aplicación puede incorporar estas capacidades de maneras diferentes. Puede abrir un recurso cuando la persona elige verlo, ofrecer una plantilla en un menú o describir ciertas herramientas a un modelo. Un servidor que solo ofrece herramientas también puede ser perfectamente útil.

Hay una consecuencia interesante para tu formación. Podés aprender el protocolo con una aplicación que jamás llama a un modelo. Un cliente de prueba puede listar las herramientas, mostrar sus esquemas en una pantalla, permitir que completes un formulario y ejecutar una llamada. Esa experiencia se parece bastante a construir una interfaz de inspección de APIs. Recién cuando verificaste que el programa puede ejecutar correctamente una consulta conviene incorporar la pregunta en lenguaje natural y estudiar si el modelo eligió bien.

Para seguir los mensajes de las próximas páginas vamos a fijar una referencia reproducible, la edición 2025-11-25 de la especificación de MCP. Las revisiones pueden cambiar el ciclo de vida y los detalles de transporte. En un proyecto concreto conviene consultar la edición que implementan el servidor y el cliente elegidos. En esta edición, al comenzar el intercambio se negocian la versión y las capacidades mediante una fase de inicialización. Si el cliente y el servidor acuerdan un funcionamiento compatible, el cliente indica que terminó de inicializarse. Luego puede realizar operaciones ordinarias según las capacidades que correspondan.

El transporte describe por dónde viajan los mensajes. En una integración local mediante entrada y salida estándar, habitualmente llamada stdio, el cliente puede iniciar un proceso y comunicarse con él a través de sus canales de texto. Si el servidor escribe un saludo de diagnóstico en el mismo canal reservado para los mensajes del protocolo, el cliente puede intentar interpretarlo como una respuesta y fallar. Por eso el registro de diagnóstico tiene un canal separado. En una configuración remota mediante Streamable HTTP, el intercambio utiliza HTTP y puede incluir transmisión de eventos. Las decisiones sobre el ciclo de vida del servidor, los permisos, la conectividad y el comportamiento ante una desconexión pasan a ser especialmente visibles.

### La primera observación del cliente

Cuando una persona abre la herramienta de operaciones, el cliente puede descubrir qué capacidades están disponibles para esa conexión. Un servidor podría devolver un catálogo extenso en varias páginas. El cliente necesita seguir el cursor que identifica la página siguiente cuando la respuesta lo proporciona, hasta completar la búsqueda necesaria. Si un servidor que admite notificaciones de cambio modifica su catálogo, la aplicación puede necesitar volver a consultarlo. Una interfaz que guarda una lista indefinidamente podría seguir ofreciendo una operación retirada durante una actualización.

Imaginá que el selector de herramientas aparece vacío. Antes de tocar el prompt del asistente, averiguá si se pudo iniciar la conexión, si ambas partes llegaron a un acuerdo de versión, si el servidor anunció herramientas y si el usuario actual tiene acceso a ellas. Si el cliente todavía no consiguió listar una herramienta, el modelo difícilmente pueda elegirla a través de ese camino. Esta secuencia ordenada de diagnóstico te ayuda a localizar dónde empezar a leer el código.

## 9.8. Seguir una llamada MCP y compararla con la API directa

**Figura 51 · La misma consulta por dos caminos**

![El cliente MCP y la API directa pueden reutilizar la misma función de dominio.](graficos/51.svg)

El cliente MCP y la API directa pueden reutilizar la misma función de dominio.

Después de la inicialización, supongamos que el cliente quiere descubrir las herramientas disponibles. MCP utiliza mensajes basados en JSON-RPC. Las últimas tres letras significan llamada a procedimiento remoto. En vez de expresar el pedido como una lectura del recurso disponibilidad, el cliente identifica un método del protocolo y adjunta sus parámetros. Que hablemos de una llamada remota no exige dos computadoras separadas. Podemos tener dos procesos en un mismo equipo.

```json
{
  "jsonrpc": "2.0",
  "id": 17,
  "method": "tools/list",
  "params": {}
}
```

El servidor responde con el identificador correspondiente y un resultado que incluye una colección de herramientas. Imaginemos que una de ellas contiene el nombre, la descripción y el esquema que vimos al estudiar Function Calling. El anfitrión puede adaptar esa descripción al formato que admite su proveedor de modelos y elegir presentarla como parte del contexto de la conversación. Si el modelo propone utilizarla y la aplicación acepta esa propuesta, el cliente puede preparar un segundo mensaje.

```json
{
  "jsonrpc": "2.0",
  "id": 18,
  "method": "tools/call",
  "params": {
    "name": "consultar_disponibilidad",
    "arguments": { "sku": "AG500", "cantidad": 6 }
  }
}
```

Leé con atención los dos nombres. El campo method identifica una operación del protocolo. El campo name identifica la herramienta del negocio. Mañana podríamos incorporar una función para consultar las presentaciones de agua utilizando el mismo método de invocación y otro nombre. Esta separación permite que un cliente conozca las reglas generales de comunicación antes de saber qué capacidades empresariales va a encontrar.

El servidor obtiene el alcance asociado al cliente autorizado, verifica los argumentos y ejecuta una operación de inventario. En este ejemplo devuelve un resultado de texto y los mismos datos en una representación estructurada para que puedan consumirlos distintos tipos de clientes.

```json
{
  "jsonrpc": "2.0",
  "id": 18,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "{\"sku\":\"AG500\",\"solicitadas\":6,\"disponibles\":5,\"alcanza\":false,\"revision\":\"r17\",\"observadaEn\":\"2026-12-16T22:00:00Z\"}"
      }
    ],
    "structuredContent": {
      "sku": "AG500",
      "solicitadas": 6,
      "disponibles": 5,
      "alcanza": false,
      "revision": "r17",
      "observadaEn": "2026-12-16T22:00:00Z"
    },
    "isError": false
  }
}
```

El resultado permite observar otra vez la distinción que encontramos en HTTP. La herramienta terminó correctamente y la cantidad disponible resulta insuficiente. Cuando una operación falla durante su ejecución, el protocolo contempla la posibilidad de indicar un error de herramienta en su resultado. Una solicitud con un método inexistente plantea un problema diferente, que puede representarse como un error del protocolo. Si el transporte se corta antes de recibir una respuesta, debemos considerar un tercer escenario. Para una experiencia bien diseñada cada uno merece un comportamiento de recuperación adecuado.

El número dieciocho relaciona una solicitud JSON-RPC con su respuesta. Si el modelo identificó su propuesta como llamada siete, el programa anfitrión puede guardar una asociación entre esos dos identificadores. El usuario quizá abrió una conversación cuyo turno tiene otro identificador distinto. Los tres cumplen funciones separadas. Un turno puede producir varias llamadas, y una sola acción del usuario puede llevar a un intercambio de descubrimiento y a una invocación. Para reconstruir la historia en los registros de una aplicación distribuida resulta muy útil conservar esas relaciones sin registrar innecesariamente la conversación completa.

### Dónde aparece la API que ya teníamos

Pensemos en dos implementaciones del servidor. En la primera, el servidor MCP importa una biblioteca del negocio que contiene la función consultar. En la segunda, el inventario pertenece a otro equipo y el servidor MCP utiliza la API HTTP de ese equipo. El cliente recibe la misma descripción y puede utilizar el mismo mecanismo de invocación. La segunda implementación debe administrar además los errores, los tiempos de espera y las credenciales de la conexión con el servicio de inventario. La interfaz compartida nos ofrece un punto de integración conocido, aunque el trabajo de mantener el servicio siga existiendo.

En la ficha de GIRA podemos continuar utilizando GET y mostrar directamente una tarjeta de disponibilidad. Si el asistente vive en el mismo servidor y solo necesita una función estable, una integración local puede ser suficiente. Si queremos que distintos clientes descubran el catálogo de herramientas de inventario, compartir un servidor MCP se vuelve una alternativa que vale la pena evaluar. El criterio es qué capacidad necesitamos reutilizar, qué contratos mantienen los equipos y qué complejidad de operación están dispuestos a asumir.

Probá ahora explicar qué ocurriría si eliminás el modelo de lenguaje de los tres recorridos. La ficha seguiría funcionando. El chat perdería la interpretación flexible, aunque podríamos reemplazarla por un formulario de selección. El cliente MCP podría continuar invocando la herramienta si una persona elige el producto y la cantidad en el inspector. Encontrar estas diferencias te permite separar una necesidad de razonamiento lingüístico de una necesidad de conectividad entre programas.

## 9.9. El segundo que cambió la respuesta correcta

Volvamos a las tres pantallas de las siete de la tarde. Conseguimos que la ficha, el chat y la herramienta del operador consulten la misma función. Por fin todos ven cinco unidades disponibles. La persona toca «Agregar cinco». En ese preciso instante entra otra compra por dos botellas. Cuando llega el momento de confirmar el carrito quedan tres. ¿Falló nuestra arquitectura?

Para responder, necesitamos definir qué prometía la consulta. El valor cinco era una observación del inventario en la revisión r17. Consultar repetidamente ese valor durante un minuto no concede prioridad sobre nadie más. La otra compra cambió el estado a una revisión posterior. Si la interfaz había escrito «Ya son tuyas», prometió una propiedad que ninguna de las operaciones anteriores estaba preparada para garantizar. Si había escrito «Quedan cinco. Volvemos a verificar al confirmar», la experiencia tiene una manera coherente de explicar el cambio y ofrecer una corrección.

Esta diferencia importa especialmente cuando incorporamos modelos capaces de tomar iniciativas. Una descripción de herramienta debería permitir distinguir consultar, preparar una propuesta, reservar y confirmar una compra. Cada verbo implica consecuencias diferentes. Consultar puede repetirse sin que el pedido cambie por esa causa, aunque el resultado observado varíe con el tiempo. Reservar puede reducir las unidades disponibles para otras personas. Confirmar una compra puede generar obligaciones externas. Agrupar todo bajo el nombre procesarPedido vuelve difícil entender qué podría ocurrir a partir de una solicitud equivocada.

### El botón que se toca dos veces

Supongamos que ahora diseñamos una función de reserva. La persona toca el botón, el servidor recibe la solicitud, actualiza sus registros y la respuesta se pierde mientras el teléfono cambia de red. El frontend agotó su tiempo de espera. En la pantalla aparece «Volvé a intentar». El usuario toca por segunda vez. Si el servidor interpreta esos dos pedidos como acciones independientes, podríamos consumir dos veces la cantidad que quiso reservar.

Para abordar este problema se utiliza, entre otras técnicas, una clave de idempotencia. Imaginá que en el primer intento la aplicación asigna una referencia a la intención de reservar dos botellas y conserva esa misma referencia para los reintentos de esa operación. El servicio vincula la referencia con la identidad y los parámetros de la operación. Si vuelve a recibir la misma solicitud y ya conoce su resultado, puede devolverlo sin repetir el efecto. Si la misma referencia aparece con una cantidad incompatible, debe resolver el conflicto explícitamente. Si llega un segundo intento mientras el primero está en curso, necesita coordinar qué ejecución puede realizar el cambio.

Nada de esto se consigue agregando un campo con un nombre atractivo a un objeto. El servicio necesita conservar y comprobar la referencia de manera consistente con la modificación del inventario, definir cuánto dura esa relación y explicar al cliente cómo consultar el resultado conocido. También necesita una regla para distinguir un reintento de una nueva acción deliberada. La persona podría querer hacer dos pedidos iguales. En ese caso cada intención nueva debería poder adquirir su propia referencia.

En React aparecen estados que un único booleano de carga difícilmente permita expresar. Al comenzar tenemos una propuesta editable. Después existe una operación enviada. Ante un corte de conexión, el resultado puede quedar sin confirmar. La aplicación puede intentar reconciliar el estado consultando la referencia conocida. Finalmente puede obtener una reserva confirmada, un rechazo definitivo o una situación que requiere revisión. El botón disponible en cada estado debería corresponder al conocimiento actual de la aplicación.

### Cómo medir cuánto cuesta el recorrido

Imaginemos mediciones didácticas para una sola interacción. Resolver el alcance lleva cuarenta milisegundos. Consultar inventario lleva noventa. Preparar y enviar la respuesta cuesta veinte. La ruta directa suma ciento cincuenta milisegundos de estas etapas secuenciales. Ahora agregamos una primera generación de setecientos milisegundos para interpretar el pedido y una segunda de ochocientos para redactar una explicación. El total de las etapas consideradas asciende a mil seiscientos cincuenta milisegundos. Si además hay una invocación remota que agrega ochenta milisegundos al recorrido, llegamos a mil setecientos treinta. Estos números sirven para aprender a calcular un presupuesto y no describen el rendimiento de un proveedor particular.

La mirada interesante desde diseño es averiguar en qué momento la persona puede realizar la siguiente acción. Si mostramos la tarjeta apenas llega el inventario por la ruta conversacional local, podría actuar después de unos ochocientos cincuenta milisegundos según este presupuesto. La explicación puede completarse más tarde. Si las dos consultas de agua y jugo son independientes, incluso podemos estudiar si conviene ejecutarlas en paralelo. Para dos operaciones concurrentes, el tiempo de espera por ambas está determinado aproximadamente por la más lenta más la coordinación, siempre que no exista otro cuello de botella.

Cuando lleves esta medición a producción, registrá la distribución de los tiempos completos. El percentil noventa y cinco expresa un valor bajo el cual cae aproximadamente el noventa y cinco por ciento de las observaciones según el método de cálculo elegido. Sumar los percentiles de cada etapa por separado no permite reconstruir directamente el percentil de la experiencia total. La operación más lenta de inventario y la generación más lenta podrían haber ocurrido en solicitudes distintas. Usá las marcas de un mismo recorrido y compará la primera respuesta visible, la primera acción útil y el cierre definitivo.

En el portfolio podés mostrar una línea temporal donde se observe cómo la misma disponibilidad llega mediante tres mecanismos. Si elegiste pagar el costo adicional de una generación, acompañá ese dato con la clase de pregunta que el asistente consiguió resolver y que el selector anterior dejaba afuera. Esa relación entre capacidad agregada y costo medido es una señal de criterio de producto.

## 9.10. Laboratorio de Ideas · Tres caminos, una prueba de equivalencia

Vamos a terminar el experimento con una versión ejecutable que podés inspeccionar sin pagar una consulta a un modelo. Reuní en orden los cuatro bloques marcados como TypeScript de las secciones anteriores y agregá los dos de esta sección en un archivo llamado disponibilidad.mts. Utilizá un entorno que admita ejecutar TypeScript con borrado de tipos, como Node.js 24. Desde la carpeta donde guardaste el archivo ejecutá `node disponibilidad.mts`. La ruta de Express y el efecto de React quedan fuera de este programa. Acá aislamos los contratos y el cálculo para saber qué esperamos obtener cuando conectemos los otros procesos.

El primer adaptador recibe una cadena de consulta. El segundo ya lo escribimos y se llama ejecutar. Para el tercero vamos a simular en memoria un mensaje de invocación de herramienta y su resultado. Usaremos JSON.stringify y JSON.parse para que el mensaje cruce una serialización real. La simulación cubre un único caso de tools/call con una forma de respuesta acotada. Una implementación completa de MCP requiere el ciclo de vida, el transporte, los contratos y el tratamiento de errores correspondientes. En el repositorio del Laboratorio de Ideas podés comparar este ejercicio con el proyecto de integración que ya contiene un cliente y un servidor separados.

```ts
async function desdeFicha(alcance: Alcance, query: string) {
  const params = new URLSearchParams(query)
  const cantidad = params.get('cantidad')
  if (params.getAll('sku').length !== 1 ||
      params.getAll('cantidad').length !== 1 ||
      cantidad === null || !/^[1-6]$/.test(cantidad)) {
    throw new Error('PARAMETROS_INVALIDOS')
  }
  return consultar(alcance, validar({
    sku: params.get('sku'), cantidad: Number(cantidad)
  }))
}

type MensajeDemo = {
  jsonrpc: '2.0'
  id: number
  method: 'tools/call'
  params: { name: string, arguments: unknown }
}

async function intercambioDemo(alcance: Alcance, m: MensajeDemo) {
  const recibido: MensajeDemo = JSON.parse(JSON.stringify(m))
  if (recibido.jsonrpc !== '2.0' || recibido.method !== 'tools/call' ||
      recibido.params.name !== 'consultar_disponibilidad') {
    throw new Error('MENSAJE_NO_ADMITIDO')
  }
  const dato = await consultar(alcance, validar(recibido.params.arguments))
  return {
    jsonrpc: '2.0', id: recibido.id,
    result: {
      content: [{ type: 'text', text: JSON.stringify(dato) }],
      structuredContent: dato, isError: false
    }
  }
}
```

Leé el tipo MensajeDemo con atención. Describe los mensajes que construimos nosotros en el ejercicio. En una frontera de red abierta a datos externos habría que comprobar la envoltura antes de acceder a sus propiedades o utilizar una biblioteca que implemente esas comprobaciones. La anotación de TypeScript por sí misma desaparece al ejecutar el programa. En este ejemplo, el objeto de argumentos continúa pasando por la validación del dominio, que es precisamente la parte que queremos comparar.

Ahora vamos a realizar las verificaciones. El primer caso garantiza que las tres rutas produzcan el mismo objeto de negocio. El resto comprueba situaciones que podrían generar errores aunque los tres adaptadores coincidieran entre sí. Es un detalle importante de cualquier prueba de equivalencia. Si los tres caminos llaman a una función equivocada, comparar únicamente sus resultados entre ellos nos daría una sensación engañosa de éxito.

```ts
import assert from 'node:assert/strict'

const acceso = { local: 'norte' }
const pregunta = { sku: 'AG500', cantidad: 6 }
const propuesta = {
  id: 'llamada-7', nombre: 'consultar_disponibilidad',
  argumentos: pregunta
}
const mensaje: MensajeDemo = {
  jsonrpc: '2.0', id: 18, method: 'tools/call',
  params: { name: propuesta.nombre, arguments: pregunta }
}
const ficha = await desdeFicha(acceso, 'sku=AG500&cantidad=6')
const chat = await ejecutar(propuesta, acceso, 'AG500')
const operador = await intercambioDemo(acceso, mensaje)

assert.deepEqual(ficha, chat.resultado)
assert.deepEqual(ficha, operador.result.structuredContent)
assert.equal(ficha.disponibles, 5)
assert.equal(ficha.alcanza, false)
assert.equal(chat.llamada, 'llamada-7')
assert.equal(operador.id, 18)
assert.equal(operador.result.isError, false)
assert.equal((await desdeFicha(acceso, 'sku=AG500&cantidad=5')).alcanza, true)
await assert.rejects(desdeFicha(acceso, 'sku=AG500&cantidad=0'),
  /PARAMETROS_INVALIDOS/)
await assert.rejects(ejecutar(propuesta, acceso, 'OTRA'),
  /REVISAR_PRODUCTO/)
await assert.rejects(ejecutar({
  ...propuesta, argumentos: { ...pregunta, local: 'otro' }
}, acceso, 'AG500'), /SOLICITUD_INVALIDA/)
assert.throws(() => calcular(pregunta, {
  fisicas: 8, comprometidas: 9, revision: 'r18', observadaEn: ficha.observadaEn
}), /LECTURA_INCONSISTENTE/)
console.log('Doce comprobaciones correctas', ficha)
```

Si al ejecutar obtenés cinco disponibles y alcanza en falso, detenete un momento antes de cerrar la terminal. Cambiá el mayor o igual de la función calcular por un mayor estricto. La comparación entre los tres caminos seguirá pasando para seis. La prueba de cinco unidades debería fallar. Volvé a dejar el operador correcto y cambiá el alcance de la primera consulta por un local desconocido. Vas a obtener una falla de coincidencia antes de poder comparar los resultados. Aprendiste que las rutas deben referirse al mismo universo de datos para que la comparación tenga sentido.

### La versión visual que llevaría al portfolio

Construí una página con un selector de artículo y cantidad en la parte superior. Debajo colocá tres pestañas, ficha, asistente y cliente MCP simulado. Conservá el valor seleccionado en el padre y pasalo a las tres vistas. Mostrá primero la respuesta de negocio, con la cantidad disponible y la hora observada. Debajo ofrecé un detalle desplegable que muestre el mensaje utilizado en cada camino. La persona que quiera estudiar programación podrá ver la diferencia entre los parámetros de la URL, los argumentos de la función y el mensaje JSON-RPC. Quien solamente necesite averiguar si puede comprar agua encontrará la misma respuesta en las tres vistas.

Agregá dos controles para experimentar. El primero inyecta una demora en la consulta anterior. El segundo cambia las unidades comprometidas y avanza la revisión de la fuente simulada. Pedile a otra persona que encuentre una situación donde dos tarjetas muestren resultados diferentes y pueda explicar si la causa fue un error de orden temporal o una lectura legítima de una versión distinta. Esa demostración le da sentido práctico a la revisión que guardamos al empezar el capítulo.

Queda una decisión sin resolver. Si faltan botellas, el usuario podría pedir «buscame otra combinación que alcance para todos, conservá el tamaño individual y tratá de no pasarme del presupuesto». La primera consulta ya nos enseñó algo que modifica la próxima acción. Quizá convenga buscar otra presentación, quizá dividir el pedido, quizá pedir un dato que falta. En cuanto la selección de la siguiente operación depende de lo que acabamos de observar, aparece la pregunta que abre el capítulo X. ¿Quién decide el próximo paso y qué evidencia necesita para darlo?

## Lecturas para profundizar

- [Semántica de HTTP, RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html). Revisá los métodos seguros, la idempotencia y los códigos de estado.
- [MDN, uso de Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) y [React, useEffect](https://react.dev/reference/react/useEffect). Contrastá los errores de red con las respuestas HTTP y seguí la limpieza de un efecto.
- [Express, rutas](https://expressjs.com/en/guide/routing/) y [Microsoft, Backends for Frontends](https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends). Revisá qué responsabilidad delegar al servidor que prepara la vista.
- [JSON Schema, objetos](https://json-schema.org/understanding-json-schema/reference/object). Estudiá cómo interactúan las propiedades requeridas y los atributos adicionales.
- [Anthropic, uso de herramientas](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview). Compará la representación del proveedor con el ejecutor didáctico.
- [JSON-RPC 2.0](https://www.jsonrpc.org/specification). Seguí la relación entre una petición, su identificador y los posibles resultados.
- [Arquitectura de MCP](https://modelcontextprotocol.io/docs/learn/architecture). Para reproducir el recorrido con la revisión 2025-11-25, consultá [ciclo de vida](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle), [transportes](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) y [herramientas](https://modelcontextprotocol.io/specification/2025-11-25/server/tools).
