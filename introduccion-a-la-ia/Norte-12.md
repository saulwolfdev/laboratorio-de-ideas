# Capítulo XII. Del primer clic a una decisión que se puede comprobar

*Arquitectura de producto con React, Next.js, TypeScript y sistemas de inteligencia artificial*

## 12.1. La pantalla que Elena necesitaba abrir

Dejá por un momento la computadora y volvé a la situación con la que empezó el libro. Elena llega al ensayo, tiene una mano ocupada y quiere saber si se resolvió el problema de diciembre. La última vez que abrió Fraternity App encontró una cuota pendiente de treinta y cinco mil pesos. Conserva en el teléfono el comprobante de una transferencia por cincuenta mil. Abre el detalle y encuentra dos filas. La primera dice «Dinero recibido». La segunda dice «Cuota de diciembre pendiente». Mira las dos y vuelve a hacerse la misma pregunta que nos llevó a estudiar computación, lenguaje y aprendizaje. ¿Cómo puede ser que me sigan cobrando si ya pagué?

Te propongo hacer un último dibujo. Trazá un rectángulo del tamaño de una pantalla de teléfono. Arriba escribí «Diciembre». Debajo, «Cuota de $35.000». A continuación dibujá una pequeña tabla con tres renglones. En el primero escribí «Recibimos $50.000». En el segundo, «Se aplicaron $15.000 a noviembre». En el tercero, «Quedan $35.000 por asignar». Antes de agregar un botón preguntate qué relación existe entre los dos importes de treinta y cinco mil. Son iguales. ¿Alcanza esa coincidencia para afirmar que el tercero corresponde al primero? Si tuvieras otra obligación del mismo importe, ¿cómo elegirías cuál cubrir? Acabás de llegar a una decisión que exige conocimiento del negocio y una intervención autorizada.

Ahora dibujá el enlace «Pedir que revisen esta transferencia». Cuando Elena lo toca, la pantalla conserva la referencia del movimiento y le permite indicar a qué concepto quería destinarlo. El equipo recibe una solicitud. Una persona habilitada revisa el caso, confirma la asignación y el servicio registra la operación. Elena ve el resultado cuando vuelve a consultar su cuenta. En este recorrido hay dos mensajes de éxito posibles. «Recibimos tu solicitud de revisión» confirma que una tarea quedó registrada. «Diciembre está cubierto» afirma que cambió el estado de una obligación. El diseño debe conseguir que incluso alguien que lee apurado distinga ambos momentos.

Mirá lo que hicimos. Todavía no elegimos un proveedor de inteligencia artificial y ya tenemos una experiencia que merece implementarse. Es una referencia excelente para el experimento que vamos a realizar. Cuando agreguemos interpretación de lenguaje, podremos comparar personas que reciben exactamente la misma información y disponen de exactamente las mismas operaciones. Una parte llegará desde el detalle de su cuenta. Otra llegará desde una conversación en la que puede escribir «la plata la mandé junto con lo del mes pasado». Lo que queremos averiguar es en qué situaciones la segunda entrada facilita que una persona encuentre y entienda el recorrido que acabamos de dibujar.

En un equipo de producto, la unidad que conviene entregar primero puede ser un recorrido de punta a punta tan pequeño como éste. Un profesional de frontend puede empezar por definir cómo se ve el resultado y descubrir qué datos necesita para construirlo. Quien trabaja con los servicios puede indicar qué información existe y cuál requiere otro registro. Una persona de producto puede aclarar quién acepta una asignación. Quien prueba el sistema puede escribir un escenario antes de que se haya implementado una línea. Si trabajás solo, vas a ocupar sucesivamente esos lugares. La disciplina consiste en dejar evidencia de las decisiones para poder volver sobre ellas cuando una prueba las contradiga.

### La primera prueba cabe en una hoja

Entregale tu dibujo a alguien que desconozca el proyecto. Decile que la semana pasada envió cincuenta mil pesos para resolver sus obligaciones. Dale veinte segundos para observar la pantalla. Retirá el dibujo y pedile que explique cuánto dinero llegó, qué mes está cubierto y qué necesita hacer ahora. Si responde «me faltan treinta y cinco mil, tengo que volver a transferir», el diseño produjo una interpretación peligrosa aunque cada cifra fuera matemáticamente correcta. Mirá dónde estaba ubicado el importe pendiente, cuántas veces aparecía el movimiento y qué palabra utilizaste para decir que todavía faltaba una decisión administrativa.

Probá una segunda composición en la que la transferencia se presenta primero y su distribución aparece inmediatamente debajo. Conservá las cifras, el tamaño de la pantalla y la tarea. Si utilizás la misma persona, recordá que ya aprendió parte de la respuesta en la primera vuelta. Para una comparación más justa conviene alternar el orden entre participantes o preparar casos equivalentes con otros importes. Una observación cualitativa puede detectar un problema con una sola sesión. Para estimar cuántas personas lo experimentarían necesitás un diseño de evaluación y una muestra adecuados.

Este ejercicio introduce una exigencia que va a acompañarnos hasta el cierre. El éxito del producto se observa en lo que la persona entiende y consigue hacer. El modelo puede interpretar perfectamente la oración de Elena y el sistema completo puede inducirla a equivocarse. También puede ocurrir que el modelo tenga dudas sobre la oración y una buena interfaz le permita seleccionar el movimiento en segundos. Vamos a construir la arquitectura para poder observar esas dos posibilidades por separado.

## 12.2. De dónde sale cada afirmación que aparece en la interfaz

**Figura 58 · Del movimiento al saldo de Elena**

![El ingreso y la asignación tienen registros separados. La cuota se cubre cuando el servicio confirma la asignación.](graficos/58.svg)

El ingreso y la asignación tienen registros separados. La cuota se cubre cuando el servicio confirma la asignación.

Cuando un equipo habla de una fuente de verdad se refiere al lugar cuya información se considera autorizada para resolver una pregunta concreta. En una aplicación pequeña ese lugar puede ser una tabla. En una aplicación distribuida suele existir una responsabilidad distinta para cada clase de pregunta. La identidad autenticada procede de la sesión que verificó el servidor. La existencia del movimiento procede del registro de ingresos. La relación entre un movimiento y una cuota se encuentra en las asignaciones. Las condiciones de revisión pertenecen a una política vigente. La intención de Elena, en cambio, puede exigir que ella misma la confirme.

Pensá en una función que recibe el detalle y produce la tarjeta. El nombre que aparece arriba puede venir del perfil de la persona, el período del registro de obligaciones, el importe de una suma de asignaciones y el texto explicativo de una plantilla editorial. Todo termina convertido en elementos del mismo árbol de React. Esa uniformidad visual puede ocultar diferencias fundamentales sobre cómo se obtuvo cada dato. Antes de programar, resulta muy útil escribir una tabla que fuerce al equipo a explicar qué observación justificaría cada frase.

| Afirmación visible | Evidencia mínima en este ejemplo | Si falta evidencia |
|---|---|---|
| Recibimos tu transferencia | Movimiento confirmado y vinculado a la cuenta | Pedir una referencia o informar la indisponibilidad |
| Se aplicaron $15.000 a noviembre | Asignación confirmada al período correspondiente | Omitir la distribución y explicar qué falta consultar |
| Quedan $35.000 por asignar | Movimiento y conjunto completo de asignaciones vigentes | Marcar la distribución como pendiente de actualización |
| Recibimos el pedido de revisión | Solicitud persistida con su identificador | Consultar el estado del envío antes de repetirlo |
| Diciembre está cubierto | Obligación y aplicaciones confirmadas suficientes | Mantener el último estado conocido con su fecha |

Si venís de construir componentes, probablemente te resulte natural pensar en las propiedades que le pasarías a cada fila. Agregá una pregunta a esa costumbre. ¿Qué tendría que haber verificado el programa que construye esas propiedades? Para afirmar que quedan treinta y cinco mil por asignar tenemos que conocer todas las aplicaciones relevantes. Una API que entrega los primeros diez movimientos de una lista paginada podría dejar afuera una asignación anterior. Sumar esos diez registros y mostrar lo que falta como saldo disponible sería un error de arquitectura disfrazado de operación aritmética correcta.

Para nuestro caso elegimos que el servicio de cuenta entregue una vista coherente del movimiento y de sus asignaciones. En una implementación con una base relacional, una consulta diseñada para este propósito puede calcular los totales en el servidor. Cuando una operación requiere varias escrituras relacionadas, una transacción permite que esas escrituras se confirmen como una unidad o se descarten juntas. Aun así tenemos que estudiar qué sucede si dos personas intentan aplicar el mismo dinero al mismo tiempo. Una estrategia posible consiste en bloquear el registro cuyo disponible se va a consumir, leer el valor vigente dentro de la operación y rechazar cualquier intento que exceda ese disponible. La estrategia completa depende del esquema, del aislamiento elegido y de que todos los caminos de escritura respeten las mismas reglas.

### Dos relojes y una tarjeta imposible

Imaginá que el frontend consulta la lista de obligaciones a las dieciocho horas y un segundo. El servidor responde que diciembre está pendiente. Dos segundos después una persona confirma la asignación. A las dieciocho horas y cuatro segundos una segunda consulta devuelve el movimiento ya consumido. Si juntamos las respuestas, la tarjeta podría decir que diciembre continúa pendiente y que ya no queda dinero disponible para revisar. Cada servicio respondió correctamente en su momento. La interfaz construyó una combinación que resulta engañosa para la decisión actual.

Podemos reducir ese problema entregando una vista calculada bajo una lectura coherente y acompañándola de una revisión del estado. Una revisión es un valor que permite reconocer una versión del conjunto observado. En el ejercicio vamos a imaginar un contador que aumenta cada vez que cambia la cuenta. Si el navegador ya mostró la revisión cuarenta y dos y llega una respuesta demorada con la cuarenta y uno para esa misma cuenta, podemos reconocer que quedó atrás. La comparación exige que las dos revisiones pertenezcan al mismo ámbito y que el servidor garantice ese orden. Un número de versión de un documento y uno del servicio de pagos carecen de una escala común.

Donde dos sistemas independientes tengan tiempos de actualización distintos, otro diseño razonable consiste en reconocer la transición explícitamente. «Registramos la distribución. Estamos actualizando el detalle de tu cuota». Esa frase también requiere evidencia. El sistema tiene que conocer que la distribución se confirmó y que existe una actualización posterior pendiente. Inventar un estado intermedio tranquilizador puede perjudicar a la persona tanto como mostrarle un saldo equivocado.

Ahora ubicá las piezas en el mapa de arquitectura. La interfaz conoce la selección y el gesto. El backend orientado a esa interfaz reúne los datos necesarios y arma la respuesta. Un servicio de dominio aplica las reglas que protegen la coherencia del producto. El modelo puede reconocer qué está intentando averiguar Elena. Una búsqueda documental puede localizar la explicación del procedimiento. El código que decide si una cuota está cubierta recibe datos del servicio correspondiente. Cada flecha tiene una responsabilidad que podés verificar con un caso de prueba.

**Ejercicio de escucha.** Elena tiene un movimiento confirmado por cincuenta mil y sabemos que quince mil fueron a noviembre. La consulta de otras asignaciones terminó por tiempo de espera. ¿Cuánto podemos asegurar que queda disponible? Conocemos un máximo de treinta y cinco mil en el ejemplo sin ajustes, pero el disponible exacto sigue abierto. Si el componente exige un número, la estructura de sus propiedades necesita una variante para representar información incompleta. Ese pequeño cambio en TypeScript puede evitar que el diseño obligue al sistema a inventar una respuesta.

## 12.3. El viaje desde un componente de servidor hasta el gesto de la persona

Abrí mentalmente la ruta de diciembre en una aplicación de Next.js que utiliza el App Router. Una parte del árbol de componentes se ejecuta en el servidor. Allí podemos obtener la sesión usando los mecanismos de la aplicación, comprobar que la persona tiene acceso al recurso y pedir al servicio el detalle de la obligación. Esa porción del árbol puede producir la estructura del encabezado, la explicación inicial y el contenido que queremos entregar con la primera respuesta. Una región más pequeña necesita reaccionar a lo que Elena hace con los dedos o con el teclado. Esa región incluirá el formulario de consulta, el borrador y el control que abre la revisión.

La frontera entre componentes de servidor y de cliente obliga a decidir qué información debe cruzar hacia el navegador. Una propiedad que enviamos a un componente de cliente forma parte de lo que la aplicación hace llegar al dispositivo. Un dato interno que el usuario jamás debería recibir tiene que quedar fuera de esa representación desde el origen. Supongamos que el servicio devuelve el movimiento, una nota de tesorería con referencias a otros casos y una lista de identificadores técnicos. El componente únicamente necesita un identificador público autorizado para la consulta, el período y determinados importes. Podemos construir un objeto específico con esos campos y verificar su forma antes de cruzar la frontera.

Cuando se abre la pantalla, la persona puede ver una parte de la interfaz antes de que esté disponible toda su interactividad. En el ecosistema de React vas a escuchar la palabra hidratación para hablar de cómo se conecta el código del cliente con el contenido inicial generado en el servidor. En una aplicación con componentes de servidor se envía además una representación que React utiliza para reconstruir y actualizar el árbol. La consecuencia práctica para el equipo de UX es sencilla de observar. Probá la página con una conexión lenta, mirá cuándo aparece el botón y comprobá en qué instante responde al primer gesto. Una captura con todos los recursos cargados puede ocultar una espera que el usuario experimenta cada vez que abre el producto desde el celular.

### Qué aprende quien dibuja el árbol de componentes

Imaginá una página con cuatro regiones. El título del período depende de la ruta. El resumen de cuenta depende del servidor. El formulario depende del borrador. El panel de ayuda depende de una consulta ocasional. Si el panel de ayuda tarda ocho segundos, ¿qué obligación tiene el título de esperar con él? Podemos entregar el contenido disponible y aislar la espera de una región cuando las dependencias lo permiten. En React, un límite de Suspense puede mostrar un contenido alternativo mientras se resuelven operaciones compatibles con ese mecanismo. Una llamada iniciada desde un manejador de eventos necesita su propio tratamiento de carga si no participa de una integración con Suspense.

Esta separación cambia cómo pensás el espacio de la pantalla. Reservar un rectángulo exagerado para una explicación que quizá nunca llegue desplaza información importante. Dejar que aparezca una tarjeta enorme por encima de un botón en el preciso instante en el que alguien lo va a tocar puede provocar una selección equivocada. Una solución para el ejemplo consiste en mantener estable el encabezado con los importes y permitir que la ayuda se abra debajo de una acción elegida por Elena. Si la respuesta tarda, mantenemos disponible el campo para corregir la pregunta y un control para detener la espera.

Dentro del componente de cliente guardamos el texto que la persona está editando, la identificación de la consulta activa y un resultado asociado con esa consulta. El saldo pertenece a los datos recibidos del servidor. Si lo copiamos a un estado local editable y más adelante llega una actualización, vamos a tener que inventar una política para decidir cuál de las dos versiones gana. A veces es necesario editar una copia, por ejemplo cuando completamos un formulario con valores iniciales. En ese caso llamala borrador y especificá qué ocurre si la versión original cambia mientras la persona está escribiendo.

Una herramienta particularmente interesante es la propiedad key. Si dos instancias de un formulario representan obligaciones distintas y les damos claves diferentes, React puede tratar el cambio como la aparición de otra instancia y reiniciar el estado asociado. Esto resuelve la conservación accidental de un mensaje de noviembre dentro de diciembre. También podría borrar una referencia larga que Elena acaba de escribir. Si la especificación exige conservar el borrador de cada mes, podemos elevar ese estado a un antecesor que sobreviva al cambio y almacenarlo por identificador. Si al cerrar sesión cambia la cuenta, necesitamos descartar o aislar esos borradores. Elegir una clave tiene consecuencias sobre la experiencia que una persona reconoce como continuidad.

### Una respuesta tardía con apariencia de éxito

Registrá esta secuencia en papel. Elena consulta noviembre, cambia a diciembre y consulta diciembre. La segunda petición vuelve primero. La primera vuelve un segundo más tarde. Si cualquier respuesta puede actualizar el mismo estado, el resultado final pertenece a noviembre. Una solución consiste en asociar cada solicitud con un identificador y conservar el identificador activo en el mismo estado que procesa las respuestas. Al llegar un resultado, el reductor comprueba si todavía pertenece a la solicitud vigente. Si llegó tarde, conserva el estado actual.

Podemos intentar cancelar la petición anterior usando un AbortController y entregando su señal a fetch. La cancelación ayuda a liberar trabajo del lado del cliente. La comparación de identificadores sigue siendo útil cuando una operación ya se resolvió, cuando intervienen capas que procesan información después de la solicitud o cuando una cancelación llegó tarde. Si el usuario interrumpió una operación que escribía datos, necesitamos averiguar qué llegó a persistirse en el servidor. En el laboratorio de este capítulo vamos a conservar la interpretación como operación de lectura para poder estudiar esa diferencia con tranquilidad.

## 12.4. Cómo diseñar un BFF que podamos explicar con un contrato

A esta altura ya sabés consumir una API desde React y conocés dos maneras de construir una ruta de servidor. Podrías utilizar un Route Handler dentro de Next.js o una aplicación Express que atienda solicitudes de distintos clientes. Para el ejemplo vamos a diseñar primero el acuerdo que ambas implementaciones deberían respetar. Ese acuerdo permite que una persona escriba una consulta sobre una obligación, reciba una propuesta de intención y conserve la posibilidad de elegir por sí misma qué quiere hacer con esa propuesta.

La operación recibe tres datos de la pantalla. Un identificador de la obligación seleccionada, un identificador de solicitud para correlacionar la respuesta y un texto breve. El servidor resuelve la cuenta desde la sesión verificada y comprueba que esa cuenta puede leer la obligación. Para el ejercicio, el modelo puede proponer tres intenciones conocidas. Consultar el estado, entender el procedimiento de revisión o pedir una aclaración. La función del servidor mantiene por separado la disponibilidad de la información de la cuota y el estado del intérprete de lenguaje.

Imaginá que la vista ya recibió un detalle autorizado y que Elena pregunta «¿dónde puedo avisar que ya transferí?». El intérprete puede elegir el recorrido de revisión. Si la herramienta de interpretación está temporalmente caída, la interfaz puede conservar las opciones «Ver estado» y «Cómo pedir una revisión». Si en cambio el detalle quedó fuera de vigencia, el BFF puede volver a consultar la información antes de incluir una recomendación que dependa de su estado. Separar ambas causas permite evitar un mensaje global de «algo salió mal» que obligaría a repetir incluso lo que ya funciona.

### Un contrato de respuesta que ayuda a tomar decisiones

Pensemos en los nombres de los campos. La palabra saldo suele resultar ambigua fuera de su contexto. Un servicio puede devolver saldo a favor del movimiento y otro puede referirse al importe pendiente de una obligación. Para una aplicación de varios países también necesitamos especificar moneda y unidad. En el laboratorio vamos a usar cantidades enteras expresadas en centavos de peso argentino. Treinta y cinco mil pesos se representan mediante tres millones quinientos mil centavos. Elegimos enteros seguros de JavaScript y comprobamos sus límites. Si las cantidades posibles excedieran esos límites, tendríamos que acordar otra representación y su correspondiente serialización.

Una respuesta concreta podría incluir el período, la revisión de la cuenta, el importe de la obligación, la suma ya aplicada, el identificador de una fuente documental y la intención sugerida. Cada campo debe poder atribuirse a un responsable. El modelo entrega una etiqueta. El servicio de cuenta entrega las cantidades. La biblioteca autorizada entrega la referencia. El BFF deriva los campos que necesita la pantalla. El componente elige una forma de mostrar el resultado. Si un modelo devuelve una cantidad adicional dentro de su propuesta, para nuestro ejercicio trataremos esa forma de respuesta como inválida y ofreceremos los controles manuales.

Definí también qué ocurre cuando falla una dependencia. Una solicitud mal formada debería permitir al cliente corregir un dato. Una solicitud sin sesión vigente necesita recuperar esa sesión. Un servicio temporalmente indisponible requiere una estrategia de espera y reintento que evite multiplicar innecesariamente las llamadas. En una operación que puede devolver información parcial, el contrato debe hacer visible qué partes se pudieron consultar. Un código de éxito a nivel de transporte únicamente permite saber que el servidor respondió de acuerdo con la operación HTTP definida. El componente todavía tiene que interpretar los campos de dominio.

### El tiempo como parte del diseño

Supongamos que verificar la sesión lleva ochenta milisegundos. Después, leer el detalle toma ciento veinte e interpretar una frase, novecientos. Preparar la respuesta ocupa otros veinte. Si hacemos todo en orden, el tiempo del servidor suma mil ciento veinte milisegundos. Si una vez comprobados el acceso y el alcance del dato ambas operaciones son independientes, podemos iniciarlas juntas. El tramo de espera pasa a durar aproximadamente lo que tarde la más lenta. El total idealizado baja a mil milisegundos. El ahorro de ciento veinte milisegundos se puede calcular antes de cambiar una línea de código.

Ahora imaginá que el formulario se abrió desde una pantalla cuyo detalle ya está actualizado y que la única información que realmente falta es la intención. El usuario puede ver los importes mientras espera la interpretación. Si en cambio demoramos la primera representación para construir una frase que contiene exactamente los mismos números, el tiempo percibido hasta comprender la situación puede aumentar casi un segundo. Por eso en una medición de producto distinguiría el instante en que apareció el detalle, el que habilitó una acción útil y el que terminó de llegar la explicación. Un promedio único de duración del endpoint mezcla preguntas que pertenecen a experiencias distintas.

**Ejercicio resuelto.** El modelo necesita una línea de una política que depende del tipo de obligación. Ese tipo se conoce únicamente al consultar el servicio de cuenta. ¿Se puede enviar de inmediato la consulta al modelo en paralelo con la lectura? En el diseño actual hay una dependencia. Podemos cargar material general permitido por adelantado, reutilizar un dato vigente ya verificado o separar la clasificación de intención de la explicación posterior. Antes de introducir concurrencia dibujá qué dato necesita cada paso. Esa costumbre evita que una mejora de rendimiento cambie silenciosamente la información sobre la que se tomó una decisión.

## 12.5. Laboratorio de Ideas · Un intérprete al que podemos desconectar

Vamos a construir una pieza pequeña que podamos ejecutar y estudiar de manera independiente. La sesión y la autorización ya se resolvieron antes de entrar a esta función. El servicio de cuenta devuelve una observación de una obligación con la información necesaria para calcular su pendiente, o informa que en este momento no está disponible. El intérprete entrega un dato desconocido, exactamente como ocurriría si acabáramos de parsear el cuerpo JSON de otro servicio. Queremos que una interpretación inválida deje disponibles las opciones manuales y que la falta de datos actuales jamás produzca un saldo inventado.

Antes de leer el código, escuchá cómo suena la decisión. Si el servicio está indisponible, mostramos el período y ofrecemos volver a consultar. Si la información de ese servicio contiene cantidades imposibles según nuestro contrato, informamos una inconsistencia. Si las cantidades son válidas, calculamos cuánto falta. A continuación intentamos reconocer una de las etiquetas habilitadas. El resultado de esa última operación únicamente influye en la ayuda ofrecida. Incluso si un proveedor inventara una etiqueta llamada «perdonar deuda», el pendiente seguiría calculándose con las mismas entradas.

Para simplificar el ejercicio, la obligación admite únicamente asignaciones hasta su total y no recibe ajustes negativos. Un eventual excedente permanece en el movimiento original. Es una regla de nuestro dominio ficticio. Otro producto podría admitir un saldo a favor explícito y necesitaría una representación diferente. El campo aplicado representa la suma destinada a la cuota que estamos mirando. Los quince mil enviados a noviembre jamás deben aparecer como parte de lo aplicado a diciembre.

Guardá los tres bloques de TypeScript de este apartado, en orden, en un mismo archivo llamado laboratorio-cuenta.ts. El primero define las formas de datos. El segundo construye la respuesta. El tercero pone a prueba las decisiones. Podés ejecutar el ejemplo con Node.js 24 mediante el comando `node laboratorio-cuenta.ts`. Usa declaraciones de tipos que el entorno puede quitar al ejecutar. Para verificar estáticamente el programa, incorporalo a un proyecto TypeScript con comprobación estricta. Son dos verificaciones distintas.

```ts
type Intencion = "estado" | "revision" | "aclarar"
type Ayuda = Intencion | "manual"

type Consulta = {
  solicitud: string
  periodo: string
}

type EstadoCuenta =
  | { tipo: "indisponible" }
  | {
      tipo: "observada"
      periodo: string
      version: number
      cuotaCentavos: number
      aplicadoCentavos: number
    }

type Vista = Consulta & (
  | { fase: "reintentar" }
  | { fase: "inconsistente" }
  | {
      fase: "lista"
      pendienteCentavos: number
      version: number
      ayuda: Ayuda
    }
)
```

La palabra unknown en la función siguiente le indica a TypeScript que todavía tenemos que investigar qué recibimos. Primero comprobamos que exista un objeto. Excluimos las listas y exigimos que haya una sola clave enumerable propia porque para esta práctica acordamos un JSON con un campo. Después leemos la etiqueta y comparamos su contenido con tres cadenas exactas. La implementación supone datos JSON ya deserializados. Con objetos de otros orígenes podrían existir comportamientos adicionales, por ejemplo propiedades calculadas. En una integración real conviene concentrar la validación de cada frontera en un esquema mantenido junto al contrato.

```ts
function leerAyuda(dato: unknown): Ayuda {
  if (
    typeof dato !== "object" || dato === null ||
    Array.isArray(dato) ||
    Object.keys(dato).length !== 1 ||
    !Object.hasOwn(dato, "intencion") ||
    !("intencion" in dato)
  ) return "manual"

  const valor = dato.intencion
  if (valor === "estado" || valor === "revision" || valor === "aclarar") {
    return valor
  }
  return "manual"
}

function cantidadValida(n: number): boolean {
  return Number.isSafeInteger(n) && n >= 0
}

function construirVista(
  consulta: Consulta,
  cuenta: EstadoCuenta,
  propuesta: unknown
): Vista {
  const base = { solicitud: consulta.solicitud, periodo: consulta.periodo }
  if (cuenta.tipo === "indisponible") {
    return { ...base, fase: "reintentar" }
  }

  const { cuotaCentavos, aplicadoCentavos, version } = cuenta
  if (
    cuenta.periodo !== consulta.periodo ||
    !cantidadValida(cuotaCentavos) ||
    !cantidadValida(aplicadoCentavos) ||
    !cantidadValida(version) ||
    aplicadoCentavos > cuotaCentavos
  ) {
    return { ...base, fase: "inconsistente" }
  }

  return {
    ...base,
    fase: "lista",
    pendienteCentavos: cuotaCentavos - aplicadoCentavos,
    version,
    ayuda: leerAyuda(propuesta)
  }
}
```

Observá una decisión modesta con consecuencias importantes para React. En la variante reintentar falta el campo pendienteCentavos. Si escribimos un componente que intenta leerlo sin identificar primero la fase, TypeScript puede señalar el problema antes de iniciar la aplicación. Este tipo de diseño reduce la cantidad de lugares donde debemos recordar una regla. Una persona que mañana se incorpora al proyecto encuentra la distinción en el contrato que está obligada a utilizar.

```ts
const consulta: Consulta = { solicitud: "demo-7", periodo: "2026-12" }
const datos: Extract<EstadoCuenta, { tipo: "observada" }> = {
  tipo: "observada",
  periodo: "2026-12",
  version: 41,
  cuotaCentavos: 3500000,
  aplicadoCentavos: 0
}

function comprobar(ok: boolean, nombre: string) {
  if (!ok) throw new Error(nombre)
}

const opciones: Array<[unknown, Ayuda]> = [
  [{ intencion: "estado" }, "estado"],
  [{ intencion: "revision" }, "revision"],
  [{ intencion: "aclarar" }, "aclarar"],
  [{ intencion: "estado", pendiente: 0 }, "manual"],
  [{ intencion: "cubierta" }, "manual"],
  [null, "manual"],
  ["revision", "manual"],
  [[], "manual"]
]

for (const [propuesta, ayuda] of opciones) {
  const v = construirVista(consulta, datos, propuesta)
  comprobar(v.fase === "lista" && v.ayuda === ayuda &&
    v.pendienteCentavos === 3500000, "La ayuda alteró el saldo")
}

for (const aplicadoCentavos of [-1, 0.5, 3500001, NaN, Infinity]) {
  const v = construirVista(consulta, { ...datos, aplicadoCentavos }, null)
  comprobar(v.fase === "inconsistente", "Importe inválido")
}

const pagada = construirVista(consulta, {
  ...datos, version: 42, aplicadoCentavos: 3500000
}, null)
comprobar(pagada.fase === "lista" && pagada.pendienteCentavos === 0,
  "Cuota cubierta")

const caida = construirVista(consulta, { tipo: "indisponible" }, {
  intencion: "estado"
})
comprobar(caida.fase === "reintentar" &&
  !("pendienteCentavos" in caida), "Indisponibilidad")

const otroMes = construirVista(consulta, {
  ...datos, periodo: "2026-11"
}, null)
comprobar(otroMes.fase === "inconsistente", "Período cruzado")

console.log("16 comprobaciones superadas")
```

La observación más interesante aparece en el primer bucle. Variamos por completo la propuesta y esperamos que una propiedad permanezca inalterada. Una propiedad que tiene que seguir siendo cierta a lo largo de las operaciones permitidas suele llamarse invariante. En esta aplicación, mantener iguales los datos contables debe mantener igual el importe calculado para cualquier propuesta. Probamos ocho entradas representativas. El razonamiento sobre la función aporta algo adicional. La resta se calcula exclusivamente con dos campos del servicio y la propuesta se consulta al construir la ayuda. Podés defender esa separación leyendo el programa incluso antes de ampliar el conjunto de ejemplos.

**Práctica de modificación.** Agregá un caso con un millón de centavos aplicados a diciembre. La respuesta esperada es dos millones quinientos mil centavos, equivalentes a veinticinco mil pesos. Probá después asignar la cadena de texto «1000000» desde un JSON externo. Si tu esquema admite únicamente números, debería rechazar ese cuerpo antes de construir la observación tipada. Una aserción de TypeScript escrita con la palabra as puede convencer al compilador sin transformar el dato recibido. Preguntate en qué línea de tu aplicación se hace la comprobación durante la ejecución.

## 12.6. Del laboratorio al servicio que recibe una petición real

Llegó el momento de ubicar nuestra función en un sistema con red. Pensá en dos adaptadores. Un adaptador es una pieza que traduce entre el contrato de una dependencia y la forma que espera el resto de la aplicación. El primero llama al servicio de cuenta y convierte su respuesta al tipo EstadoCuenta. El segundo utiliza un proveedor de modelos para obtener una propuesta de intención. En las pruebas podemos cambiar cada adaptador por una función que devuelve resultados elegidos por nosotros. La función que acabamos de ejecutar queda en el centro y conserva sus reglas.

En Express podrías organizar el primer tramo en funciones intermedias que obtienen la sesión, comprueban el cuerpo recibido y resuelven la obligación visible para esa persona. En un Route Handler de Next.js se pueden invocar servicios equivalentes desde el manejador de la ruta. Reservá para el servidor las credenciales de las dependencias. Entregale al intérprete únicamente el material necesario para clasificar la pregunta. Para decidir si alguien pide instrucciones de revisión puede alcanzar con el texto y las categorías disponibles. La dirección, el comprobante completo y la lista de movimientos añaden información que esa operación rara vez necesita.

### Lo que una excepción significa para la experiencia

Un servicio de interpretación puede tardar más de lo previsto, devolver una estructura desconocida, rechazar la solicitud o encontrarse temporalmente fuera de línea. En la función del laboratorio, varias de estas situaciones pueden terminar en la misma ayuda manual. Para investigar por qué los controles manuales se volvieron tan frecuentes necesitamos conservar el motivo operativo por separado. Un contador de respuestas que incumplieron el esquema y otro de tiempos de espera permiten reconocer si conviene revisar el contrato o estudiar la latencia. El texto completo de Elena puede quedar fuera de esos registros.

En una primera integración puede resultar tentador rodear todo el manejador con una captura genérica que devuelva estado indisponible. Esa decisión mezcla una sesión vencida, una pregunta fuera de alcance, un error de programación y una caída temporal de la cuenta. Imaginá el resultado. La persona toca «Volver a intentar» seis veces cuando lo único que podría resolver el problema es iniciar sesión nuevamente. Conviene traducir los fallos en el lugar donde todavía conocemos su causa, conservar un identificador de correlación y reservar una salida controlada para los errores inesperados.

Cuando la respuesta llega al navegador, React necesita comprobar dos identidades. La primera indica si el mensaje corresponde a la consulta activa. La segunda permite reconocer si la información pertenece a la misma versión o a una versión más reciente de la cuenta que estamos mostrando. Si el formulario inicia una consulta mientras el panel recibe una confirmación de pago por otro canal, la respuesta del formulario puede pertenecer a la solicitud correcta y contener datos anteriores. Esa combinación pasa inadvertida en pruebas donde únicamente se alterna entre dos meses.

Probemos de oído. A las dieciocho horas el panel muestra la revisión cuarenta y uno. Elena pregunta cómo solicitar una revisión. Mientras el modelo procesa la frase, tesorería confirma la asignación y el panel recibe la revisión cuarenta y dos. Al segundo siguiente vuelve la propuesta «revision» con una copia de la cuenta cuarenta y uno. En este producto descartaría la información contable atrasada, conservaría el borrador y volvería a evaluar si tiene sentido ofrecer una revisión sobre una cuota ya cubierta. Una ayuda concebida para una situación anterior quizá necesite transformarse en «Ver cómo se aplicó el pago».

La arquitectura termina de hacerse visible cuando seguís esta secuencia en la interfaz. El contrato evita que la IA altere el saldo. La revisión evita que una observación pasada reemplace a otra más reciente. La vista decide qué acción sigue siendo útil. Cada garantía cubre una clase diferente de problema y requiere una prueba propia.

## 12.7. Llevar el aprendizaje a GIRA y dejar caer dos servicios a propósito

**Figura 59 · Cuando un servicio falla**

![Si falla la interpretación, quedan los filtros manuales. Si falla el catálogo, evitá prometer disponibilidad.](graficos/59.svg)

Si falla la interpretación, quedan los filtros manuales. Si falla el catálogo, evitá prometer disponibilidad.

Cambiemos de producto. Una persona abre GIRA Delivery y escribe «Necesito bebidas sin alcohol para seis, algo frío, que entre todo en veinte mil y llegue antes de las diez». Si tuvieras que resolverlo como vendedor, probablemente empezarías preguntando en qué zona se encuentra y cuánto calcula que va a consumir cada persona. En el frontend, esas preguntas pueden convertirse en controles que permitan completar una búsqueda. El texto contiene una cantidad de personas, una preferencia de temperatura, una restricción de composición, un presupuesto y una hora límite. Hay una diferencia muy importante entre saber que son seis personas y determinar cuántas botellas hacen falta.

Tomemos un catálogo ficticio con tres presentaciones. Agua fría de medio litro a mil doscientos pesos, gaseosa fría de un litro y medio a tres mil y jugo de un litro a dos mil cuatrocientos. Tenemos seis aguas, tres gaseosas y dos jugos disponibles. El envío al domicilio de ejemplo cuesta dos mil pesos. Para poder practicar el cálculo, la persona confirma que quiere disponer de al menos un litro por invitado, permite combinar productos y pide que el total incluya el envío. El servicio informa que el jugo se vende a temperatura ambiente. De esta manera convertimos varias ambigüedades en condiciones comprobables.

Probemos una combinación. Seis aguas suman tres litros y cuestan siete mil doscientos pesos. Dos gaseosas suman otros tres litros y cuestan seis mil. El pedido contiene seis litros, respeta las cantidades disponibles y el total con envío asciende a quince mil doscientos pesos. Otra alternativa combina tres aguas y tres gaseosas. También suma seis litros. Las aguas cuestan tres mil seiscientos, las gaseosas nueve mil y el envío dos mil. El total es catorce mil seiscientos. La segunda alternativa ahorra seiscientos pesos. La primera permite entregar una botella individual de agua a cada invitado. ¿Cuál debería ocupar la primera posición?

Este ejemplo muestra por qué una recomendación requiere un criterio de orden además de las condiciones que vuelven aceptable una opción. Ambas combinaciones respetan los límites que conocemos. Si la persona prioriza el costo, la segunda tiene ventaja. Si quiere una botella individual por invitado, la primera adquiere una propiedad que vale la pena mostrar. El sistema puede ofrecer ambas alternativas con una explicación breve y dejar que la persona ajuste el criterio. Pedirle al modelo que seleccione «lo mejor» sin identificar para quién y bajo qué criterio termina escondiendo una decisión de diseño dentro de una oración.

### La hora de llegada requiere otro dato

Supongamos que todavía son las nueve y veinte de la noche. El servicio de entregas informa una franja entre las nueve y cuarenta y cinco y las diez y diez. El criterio «antes de las diez» queda parcialmente cubierto por esa franja. Presentar cualquiera de los dos carritos con el texto «Llega antes de las diez» afirmaría más de lo que sabemos. Una interfaz útil puede mostrar «Llegada estimada entre las 21:45 y las 22:10» y señalar que el límite solicitado queda dentro de la ventana. Si la persona confirma que esa hora es imprescindible, hay que consultar alternativas que satisfagan el criterio de entrega acordado o explicar que por el momento carecemos de una opción comprobada.

Ahora desconectá el modelo en el entorno de pruebas. La persona conserva el control para indicar la cantidad de invitados, el presupuesto y los filtros de catálogo. Puede completar manualmente los valores que el intérprete no llegó a extraer. Si el borrador se mantiene visible, puede copiar la información sin volver a reconstruir el pedido. Las combinaciones y los importes pueden calcularse utilizando el mismo procedimiento que en el recorrido asistido. Esta degradación es posible porque el catálogo, las reglas y la búsqueda de candidatos también funcionan mediante una entrada estructurada convencional.

En el segundo ensayo mantené el modelo disponible y desconectá el catálogo. El intérprete puede proponer seis personas, un presupuesto de veinte mil y una preferencia por bebidas frías. La interfaz puede pedir la dirección y confirmar si el presupuesto incluye el envío. Los precios y las existencias actuales permanecen pendientes. Una lista guardada previamente podría servir como referencia si la experiencia identifica claramente su antigüedad y revalida los datos antes de avanzar. Una respuesta verbal muy fluida que anuncia precios inventados termina costando tiempo cuando la persona descubre que el carrito real difiere de lo prometido.

**Ejercicio resuelto.** Al actualizar el inventario quedan únicamente dos gaseosas y cuatro aguas. ¿Existe una combinación de seis litros fríos con esos productos? Las dos gaseosas aportan tres litros y las cuatro aguas otros dos. Llegamos a cinco aun utilizando todo el stock. El jugo está a temperatura ambiente. Podés preguntar si la persona acepta incluir una unidad de jugo o si prefiere cambiar otra condición. El precio bajo jamás compensa una restricción que la persona considera obligatoria a menos que ella misma acepte modificarla.

## 12.8. Probar el modelo, la aplicación y la comprensión de la persona

Una vez que tenemos un recorrido que funciona podemos enfrentarlo a tres preguntas distintas. ¿El cálculo respeta las reglas del negocio? ¿El intérprete consiguió representar lo que escribió la persona? ¿La interacción completa le permitió resolver su problema? El hecho de que estas preguntas compartan una pantalla induce a mezclarlas en un único resultado de aprobación. Te propongo diseñar tres mesas de trabajo y colocar en cada una el instrumento que realmente puede responder esa pregunta.

En la primera mesa ponemos funciones que admiten entradas controladas. El cálculo del carrito recibe cantidades, presentaciones, precios y costo de envío. El resultado tiene que ser reproducible. Una prueba de Vitest puede construir el caso de tres aguas y tres gaseosas, comprobar que el total sea catorce mil seiscientos y verificar que el volumen alcance seis mil mililitros. Si bajamos el inventario de gaseosas a dos, esa misma selección tiene que quedar rechazada. Las unidades forman parte de la prueba. Una función que suma tres botellas de medio litro como si cada una contuviera un litro puede producir una interfaz visualmente impecable y dejar a la mitad del grupo con sed.

En la segunda mesa colocamos una colección de pedidos escritos con diferentes voces. «Que no pase de veinte lucas con el viaje», «tengo veinte para las bebidas, el envío aparte» y «al final nos juntamos cuatro, no seis» obligan al intérprete a resolver diferencias que una lista de palabras clave puede ignorar. Cada caso incluye una interpretación esperada, campos que deben quedar pendientes y, cuando corresponda, más de una respuesta aceptable. Para la última frase nos interesa especialmente la cantidad vigente. Para las dos primeras queremos saber si el envío está incluido. Un único indicador de coincidencia exacta del objeto completo puede ocultar qué campo falla con mayor frecuencia.

Imaginá cuarenta pedidos reservados para una primera evaluación. En treinta y cuatro el sistema extrae correctamente la cantidad de personas y en treinta y seis interpreta el presupuesto. Al mirar cada registro encontramos que en treinta y uno acertó ambos campos. Podemos calcular cuántos casos perdimos al exigir la coincidencia conjunta. Tres pedidos tuvieron la cantidad correcta y el presupuesto equivocado. Cinco tuvieron el presupuesto correcto y la cantidad equivocada. Uno falló en ambas dimensiones. Si el producto exige que ambos campos sean correctos antes de calcular una selección, el resultado útil del intérprete para ese criterio es treinta y uno sobre cuarenta, equivalente a 77,5 por ciento. Todos los números de este experimento son hipotéticos.

### La prueba que realiza un gesto real

En la tercera mesa abrimos un navegador. Playwright permite escribir en el campo del asistente, activar los controles y comprobar los cambios visibles. Podemos interceptar una solicitud en el entorno de prueba y responder con datos preparados. Diseñá un escenario en el que la primera consulta tarda, la segunda llega enseguida y la persona modifica un filtro antes de recibir la respuesta anterior. El punto central consiste en verificar que la selección que hizo de forma explícita siga presente. Una respuesta tardía del modelo podría intentar volver a seis invitados después de que la persona corrigiera manualmente la cantidad a cuatro.

Para que el ensayo sea estable, en lugar de confiar en que la red demorará cierta cantidad de segundos, podés mantener la primera respuesta esperando una señal de la propia prueba. En cuanto la interfaz muestre el resultado de la segunda, liberás la primera y verificás el estado final. Conservá además un ensayo separado contra el servicio de integración real. El entorno controlado permite repetir una carrera difícil de producir a voluntad. El sistema conectado permite descubrir si la forma de las respuestas reales sigue coincidiendo con los ejemplos que preparaste.

Todavía queda la comprensión. Pedile a una persona que complete una compra antes de las diez con un presupuesto total de veinte mil. Cuando aparezca la franja de llegada, preguntale a qué hora espera que reciba el pedido y si existe alguna posibilidad de que llegue más tarde de lo que necesita. Si interpreta la hora temprana como una promesa, revisá la jerarquía visual de los dos extremos de la franja, la palabra «estimada» y la cercanía del mensaje con el botón de confirmación. Podemos automatizar que ambos horarios estén presentes en la página. La conclusión que extrae quien los observa requiere otra forma de estudio.

Este último ensayo también merece hacerse con teclado y con un lector de pantalla. Si una propuesta actualiza varios filtros mientras el foco permanece en el cuadro de texto, una persona puede necesitar un aviso breve sobre el resultado y una manera previsible de llegar a los cambios. Un mensaje de estado como «Actualizamos tres filtros. Revisá el horario de entrega» puede ser más útil que anunciar cada fragmento de texto generado. Medí el orden en que se escucha la información, comprobá que el foco se mantiene en un lugar razonable y verificá que las opciones de corrección siguen disponibles.

## 12.9. Publicar una función que podamos observar, corregir y volver a desplegar

Hay un instante en la construcción de un producto que suele quedar afuera de las demostraciones. El equipo ya publicó el asistente. Durante los primeros días algunos usuarios lo utilizan, otros siguen prefiriendo los filtros y una parte abandona a mitad de camino. El lunes alguien pregunta si valió la pena incorporarlo. Tenemos una animación impecable, una colección de respuestas convincentes y un gráfico que indica cuántas veces se llamó al modelo. Todavía necesitamos reconstruir qué ocurrió con las tareas que la gente intentaba completar.

Volvamos a GIRA. Una unidad de observación razonable podría comenzar cuando alguien inicia una búsqueda con un presupuesto y terminar cuando logra ver una combinación verificada, decide modificar sus restricciones o abandona el recorrido. Si queremos comparar una entrada conversacional con un formulario tenemos que ofrecer una definición equivalente de inicio y de finalización para ambas experiencias. Contar la conversación desde el primer carácter y el formulario recién al enviarlo introduciría una diferencia artificial en el tiempo observado. Dos mediciones con nombres parecidos pueden estar tomando intervalos distintos.

Podemos registrar eventos como inicio de consulta, propuesta disponible, corrección manual, catálogo actualizado, combinación encontrada y ausencia de opciones compatibles. Cada evento requiere un significado preciso. Una combinación encontrada debería corresponder a una selección que cumple las restricciones confirmadas según los datos disponibles en ese momento. Una tarjeta de recomendación que aparece antes de verificar el inventario todavía pertenece a otra etapa. Cuando la capa de datos y la interfaz usan el mismo nombre para hechos diferentes, las métricas dejan de resultar interpretables.

### Reconstruir una solicitud lenta

Imaginá que una persona informa que el asistente tardó doce segundos. Podemos asociar un identificador técnico a la solicitud y observar cuánto tiempo consumió cada tramo. El navegador tardó medio segundo en enviar la petición y recibir el primer dato útil. El servidor esperó tres segundos a un proveedor, alcanzó el límite de tiempo y realizó un segundo intento que utilizó otros tres. A continuación el catálogo respondió en dos segundos y medio. Una animación bloqueó la acción durante tres segundos aun cuando ya se disponía del resultado. Los tiempos de este caso inventado suman doce porque elegimos pasos consecutivos. Si varias operaciones se solapan, la duración total depende de la cadena de dependencias que termina más tarde.

La primera oportunidad de mejora puede estar dentro del propio frontend. Quitamos la espera forzada de la animación y el usuario recupera tres segundos. Después estudiamos si el segundo intento del modelo seguía siendo útil para una persona que tenía filtros manuales disponibles. Una prueba razonable consiste en habilitar esos controles desde el principio y ofrecer la interpretación cuando llegue, conservando las decisiones que la persona tomó entretanto. Esa modificación cambia el significado de la métrica. El tiempo hasta recibir la propuesta puede mantenerse y el tiempo hasta disponer de una acción útil puede disminuir considerablemente.

Hay otra distinción que conviene aprender a explicar. Ordená cien consultas por duración, desde la más rápida hasta la más lenta. En una convención sencilla, la observación que ocupa el lugar noventa y cinco nos da un percentil noventa y cinco de esa muestra. Si dura ocho segundos, aproximadamente el noventa y cinco por ciento de las observaciones quedó en ocho segundos o menos. El detalle de cálculo puede variar entre herramientas. Al mirar esa zona de la distribución quizá descubras que un promedio aceptable escondía un grupo de personas que esperaba demasiado. Separá las mediciones por tipo de recorrido y volumen de datos antes de atribuir el problema a una sola dependencia.

### Una publicación reversible

Para estudiar el cambio podemos desarrollar la asistencia de manera que el formulario siga disponible por sí solo. Un indicador de configuración administrado por el equipo determina si la versión desplegada ofrece la entrada de lenguaje. Si una actualización del modelo comienza a interpretar incorrectamente las cantidades, podemos retirar esa posibilidad y mantener la búsqueda tradicional mientras investigamos. Este mecanismo necesita su propia prueba. Apagá la ayuda en el entorno de ensayo y comprobá que la página conserva el recorrido completo, incluidos los mensajes y los controles a los que una persona puede haber llegado mediante un enlace guardado.

Registrá qué versión de las instrucciones, qué esquema y qué configuración del modelo participaron en la prueba. Si la respuesta depende de documentos, conservá las referencias permitidas a sus revisiones. Para reproducir un fallo, prepará una entrada sintética que exprese la misma dificultad sin copiar información personal. Reducí la conservación de datos al conjunto que el equipo necesita para resolver preguntas definidas y limitá su acceso a quienes corresponda. Estas decisiones forman parte del diseño de la herramienta de observación. Un repositorio público puede mostrar un incidente reproducible con un catálogo inventado y una conversación preparada enteramente para la demostración.

**Pausa para pensar.** Después de agregar la ayuda, más personas corrigen la cantidad de invitados. ¿Empeoró el modelo? Una posibilidad es que haya cometido más errores. Otra es que la nueva interfaz permita detectar y corregir errores que antes pasaban inadvertidos. Mirá ejemplos etiquetados por separado, la frecuencia de correcciones por tipo de pedido y el resultado final. Hasta tener esas observaciones, el aumento de correcciones describe un comportamiento, mientras que su causa sigue abierta.

## 12.10. Una demostración de producto y una entrevista técnica

**Figura 60 · Una demo para una entrevista**

![Mostrá el problema original, una decisión técnica y evidencia que permita verificar el cambio.](graficos/60.svg)

Mostrá el problema original, una decisión técnica y evidencia que permita verificar el cambio.

Imaginá que disponés de doce minutos para presentar tu trabajo ante un equipo que desarrolla aplicaciones con inteligencia artificial. En la computadora tenés el repositorio, una versión de demostración y las notas de tu experimento. Del otro lado hay una persona que quiere entender cómo llegaste a determinadas decisiones, otra que se ocupa de la calidad del software y alguien que conoce el problema de atención al usuario. Podrías empezar enumerando tecnologías. Te propongo abrir directamente la cuenta ficticia de Elena y darles veinte segundos para interpretar lo que ven.

Mostrá la primera composición con una transferencia recibida y una deuda aparentemente contradictoria. Preguntá qué harían si fueran Elena. Después abrí la segunda versión con la distribución del movimiento, la solicitud de revisión y el importe aplicado a diciembre. Explicá por qué el mismo dinero podía aparecer recibido y seguir pendiente de asignación. Ahí hay una decisión de modelado, una decisión de interfaz y una pregunta sobre evidencia que el equipo puede comprender incluso antes de ver el código.

Reservá los minutos siguientes para una interacción que pueda salir mal. Desde la pantalla de diciembre escribí «ya transferí junto con el mes pasado». Mostrá qué recibe la función de interpretación, qué etiqueta devuelve y qué consulta realiza la aplicación para obtener las cantidades. Cambiá el resultado del intérprete por una respuesta con una etiqueta inválida y un saldo inventado. La interfaz debe conservar el cálculo y presentar controles manuales. Enseguida mostrá el fragmento de TypeScript que permite reproducir esa separación. Una demostración en vivo de una falla controlada le da a quien evalúa tu trabajo una forma concreta de discutir la arquitectura.

Para el tramo siguiente mostrales dos observaciones de la misma cuenta. La revisión cuarenta y uno todavía tiene pendiente diciembre y la cuarenta y dos ya lo cubre. Hacé que lleguen fuera de orden y mostrá cuál permanece en pantalla. Explicá por qué identificar el mes no alcanza para resolver ese problema. Si lograste probarlo con Playwright, abrí la prueba y enseñá cómo controlaste la secuencia. Si la prueba todavía existe únicamente como escenario escrito, indicalo y demostrales qué parte sí verificaste. La precisión con la que describís el alcance de tu evidencia también forma parte de la evaluación.

### Tres preguntas que merecen una respuesta pensada

«¿Por qué utilizar un modelo si el formulario ya resuelve la tarea?». Una respuesta defendible empieza por reconocer qué personas podrían beneficiarse. El usuario que abrió el detalle de una cuota y conoce la acción que busca dispone de un camino breve. La persona que envió una transferencia combinada y desconoce qué significa una asignación quizá tenga dificultades para elegir una opción administrativa. La hipótesis es que el lenguaje cotidiano puede acercarla al recorrido correcto. Para decidir si conviene mantener esa funcionalidad compararías la experiencia con un formulario cuyas etiquetas ya hayan sido mejoradas. Podés presentar el diseño del experimento aunque todavía no tengas usuarios suficientes para estimar el efecto.

«¿Qué cambiarías si tuvieras diez veces más consultas?». Empezaría por medir qué recurso crece con cada interacción. Si la mayor parte del tiempo está en el catálogo, revisar el modelo puede dejar intacto el problema. Si se repiten búsquedas documentales sobre la misma política pública, una estrategia de reutilización por versión podría resultar útil. Si el sistema está volviendo a clasificar preguntas cuya intención ya quedó explícita mediante un botón, quitar esa llamada reduce trabajo y elimina una oportunidad de error. Las respuestas sobre cuentas individuales requieren mantener la separación entre usuarios y respetar la vigencia de cada consulta.

«¿Qué parte de este proyecto te gustaría mejorar con otro especialista?». Elegí un límite que hayas podido observar. Quizá el clasificador pierde las correcciones dentro de una frase larga. Podés mostrar tres ejemplos, explicar cómo los incorporaste a la evaluación y proponer trabajar con alguien especializado en lenguaje para investigar el patrón. Quizá el problema está en que las personas interpretan el primer horario de una franja como una promesa. Ahí tiene sentido trabajar con investigación de usuarios y comparar dos composiciones. Una respuesta concreta demuestra que sabés reconocer qué conocimiento falta y cómo incorporarlo a una decisión.

### El documento que queda después de cerrar la reunión

En el repositorio dejá un camino breve para reproducir la demostración. Incluí el problema, los datos de ejemplo, los comandos probados y una descripción de lo que debería observarse. Identificá qué integraciones están simuladas y cuáles requieren servicios externos. Agregá una muestra de los resultados realmente obtenidos y una limitación que todavía esté abierta. Bajo cada gráfico escribí una pregunta que se pueda contestar mirándolo. Quien visite el proyecto durante diez minutos debería poder encontrar una decisión importante, seguirla hasta el código y ejecutar una comprobación.

Para tu propio aprendizaje hacé un ejercicio final. Cerrá el libro y dibujá el recorrido completo de «pero si ya pagué». Señalá dónde se codifica el texto, qué parte puede transformarse en tokens, qué función cumplen los parámetros aprendidos y dónde podría intervenir una búsqueda sobre documentos. Marcá la frontera en la que una propuesta se convierte en una operación autorizada. Identificá qué dato vuelve a React, qué estado conserva el formulario y qué evidencia permite comunicarle a Elena que diciembre está cubierto. Finalmente borrá del dibujo una pieza por vez y explicá cómo cambia la experiencia.

Volvemos así a la pregunta que abrió el primer capítulo. Una máquina puede transformar un símbolo siguiendo reglas, aprender regularidades a partir de ejemplos y utilizar representaciones para seleccionar acciones dentro de un entorno. En una aplicación que alguien usa de verdad, esas capacidades adquieren sentido en una escena mucho más pequeña. Elena mira el teléfono, entiende qué pasó con sus cincuenta mil pesos y sabe si todavía tiene que hacer algo. Guarda el celular y entra al ensayo. Si podés explicar qué decisiones hicieron posible ese momento y mostrar cómo las comprobaste, tenés una historia de ingeniería de producto que vale la pena contar.

## Lecturas para profundizar

- React. [Elegir la estructura del estado](https://react.dev/learn/choosing-the-state-structure) y [conservar o reiniciar el estado](https://react.dev/learn/preserving-and-resetting-state). Aplicá ambos textos al borrador de una consulta que cambia de mes.
- Next.js. [Componentes de servidor y cliente](https://nextjs.org/docs/app/getting-started/server-and-client-components) y [Backend for Frontend](https://nextjs.org/docs/app/guides/backend-for-frontend). Ubicá el límite donde cambia el entorno de ejecución.
- Express. [Referencia del framework](https://expressjs.com/en/5x/api/). Revisá qué propiedades de la petición necesitan validación antes de usarse.
- TypeScript. [Reducción de tipos mediante comprobaciones](https://www.typescriptlang.org/docs/handbook/2/narrowing.html). Estudiá cómo se distingue cada fase de la pantalla.
- PostgreSQL. [Transacciones](https://www.postgresql.org/docs/current/tutorial-transactions.html). Tomá como ejercicio las dos escrituras relacionadas con una asignación.
- MDN. [AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController). Compará la cancelación de una solicitud con el descarte de un resultado tardío.
- [Vitest](https://vitest.dev/guide/) y [Playwright, control de la red](https://playwright.dev/docs/network). Trasladá las comprobaciones del laboratorio a una prueba de función y a otra del recorrido.
- W3C. [Comprender los mensajes de estado](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html). Revisá qué cambios de la interfaz necesitan comunicarse sin mover el foco.
