# Capítulo 24. ¿Terminó la revisión o se quedó pensando?

## 24.1. La espera que desapareció de los informes

Dibujá en un papel la pantalla de un pedido de comida que acaba de salir del restaurante. Hay una moto, una hora estimada y un botón para seguir el recorrido. Ahora tapá con la mano la palabra que acompaña a la moto. ¿Qué podés afirmar sobre el pedido? Tal vez salió, tal vez llegue en moto, tal vez estén buscando a alguien que lo lleve. Una ilustración preciosa puede sostener varias interpretaciones incompatibles. Algo parecido le pasó al equipo de GIRA cuando quiso reutilizar esa pieza en un asistente que revisaba diseños.

Lumbre es el asistente de esta historia. Le das una descripción de lo que querés construir y busca en el sistema de diseño componentes que ya resuelven parte del problema. Te deja examinar las fuentes, comparar alternativas y llevarte una recomendación para implementar. En GIRA, un catálogo ficticio de delivery, sumaron una segunda opinión. Un servicio administrado por el equipo de accesibilidad puede revisar ciertas propiedades de la propuesta. Trabaja a su ritmo y a veces necesita una aclaración. La animación de la moto acompaña la espera en un recuadro que dice «Estamos revisando tu selección».

Paula diseña una tarjeta para un local cerrado que acepta pedidos para mañana. Pide una recomendación con dos condiciones. La tarjeta tiene que comunicar el cierre sin depender del color y permitir programar una compra sin abrir la ficha. Lumbre encuentra una tarjeta de comercio y un selector de horario. Paula solicita la revisión, abre la biblioteca de íconos en otra pestaña y vuelve después de una llamada. La moto sigue andando. Actualiza la página. El recuadro desaparece. Vuelve a pedir la revisión y recibe casi enseguida una pregunta sobre el fondo donde va a usar la tarjeta.

En una entrevista, Paula describe el episodio con una precisión que vale oro. «La primera vez pensé que ya había mandado todo. La segunda entendí que me faltaba elegir el tema oscuro». Anotá qué pudo observar y qué dedujo. Vio movimiento, un cambio de pantalla y una pregunta. Infirió que el primer envío había quedado completo. Una persona del equipo técnico consulta los registros y descubre que ambos envíos tuvieron respuesta en menos de cuatro segundos. Las dos versiones de la historia pueden ser ciertas. La palabra respuesta está haciendo demasiado trabajo.

Para investigar, empezá por reconstruir qué compromiso adquirió el producto en cada momento. Al pulsar el botón, Paula expresó una intención. Cuando el servidor guardó la solicitud, asumió la responsabilidad de conservarla. Cuando el otro servicio contestó, dejó disponible una pregunta. Cuando la pantalla mostró esa pregunta, Paula recuperó la posibilidad de avanzar. Finalmente, cuando el sistema recibió el dato y produjo una revisión utilizable, cumplió el encargo. Podés medir cualquiera de estos intervalos. Una mejora en el segundo podría dejar intacto el cuarto, que en esta historia llegó a durar toda una llamada.

Llamamos observabilidad a la capacidad de entender qué está pasando dentro de un sistema a partir de las señales que deja. El valor se aprecia cuando surge una pregunta que nadie previó al construirlo. ¿Cuántas veces siguió indicando actividad una pantalla después de que el servicio pidió información? Para contestar necesitás relacionar lo que sabía el servidor con lo que llegó a representar la interfaz. Tener un tablero con la cantidad de solicitudes exitosas por minuto ayuda poco si esas dos cosas quedan fundidas en una sola categoría.

En diseño ya tenés una herramienta excelente para empezar. Agarrá el recorrido de Paula y escribí una oración por escena con un verbo que puedas comprobar. «El servidor aceptó la revisión», «la revisión requiere una elección», «se presentó la pregunta», «Paula eligió fondo oscuro». Debajo de cada oración anotá quién podría dar fe del hecho. El navegador sabe que recibió datos y que React confirmó un cambio en el árbol de la interfaz. Hasta ahí llega su testimonio. Afirmar que Paula leyó o comprendió el mensaje requiere otra evidencia. Una respuesta correcta aporta una pista. Una sesión observada permite hacer preguntas más ricas.

La distinción cambia hasta el nombre de un evento. Si lo llamás `pregunta_leida` cuando el componente se monta, le estás regalando al equipo de producto una certeza falsa. Elegí `pregunta_montada` y documentá si se registró con la pestaña visible. Conservá por separado la elección posterior. Un día alguien va a querer decidir si conviene acortar el texto, mejorar la jerarquía o reparar la actualización en segundo plano. Le va a servir muchísimo que hayas preservado la diferencia entre disponibilidad, presentación e interacción.

Probá ahora con lápiz una intervención mínima. Reemplazá la moto por dos líneas que podrían sobrevivir a una recarga. «Revisión de tarjeta de comercio» identifica el trabajo. «Elegí el fondo para comprobar el contraste» indica qué lo detiene. Dejá la selección a mano y un acceso para volver al resultado de búsqueda. Para dibujar esas dos líneas acabás de exigirle al servidor que recuerde a qué propuesta pertenece la revisión y cuál es su último estado confirmado. Ese es el punto donde una decisión de composición se convierte en una decisión de arquitectura.

Vamos a seguir el primer envío de Paula hasta encontrar la falla y preparar una forma de detectarla si vuelve a ocurrir. Los tiempos, las mediciones y los nombres del caso son inventados. Podés reproducir el razonamiento con una exportación mínima de eventos sintéticos. Dejá para después el tablero. Primero conviene averiguar cómo distinguir el encargo de Paula de los muchos viajes de red que hicieron falta para atenderlo.

## 24.2. Seguir un encargo entre pestañas y servicios

**Figura 94 · Una tarea entre servicios**

![Una tarea que dura más que una pestaña necesita una identidad recuperable.](graficos/94.svg)

Una tarea que dura más que una pestaña necesita una identidad recuperable.

Imaginá que imprimís un comprobante cada vez que algo cruza la red. El primer comprobante dice que llegó una solicitud para crear una revisión. El segundo registra una consulta al catálogo. El tercero corresponde al envío al agente de accesibilidad. Hay otros cuatro de la pantalla preguntando si ya hay novedades. Si cada comprobante incluye solamente la hora, a las diez de la mañana todos los pedidos del estudio quedan mezclados. Y aunque logres ordenarlos, vas a tener problemas para saber si la segunda consulta fue una repetición automática o una decisión de Paula.

Conviene separar identidades según lo que persiste. La propuesta tiene una versión, por ejemplo la séptima combinación de componentes guardada en el proyecto. La revisión de esa versión recibe un identificador de trabajo, que en nuestros apuntes vamos a abreviar como R41. El agente externo asigna su propio identificador a la tarea que aceptó. Cada intento de comunicación puede tener a su vez un identificador de solicitud. Si abrís otra pestaña, cambia la instancia de la vista y permanece R41. Si corregís el fondo dentro de una aclaración, continúa la revisión. Si cambiás los componentes y pedís revisar el nuevo conjunto, corresponde crear otro trabajo.

Una traza distribuida permite reconstruir operaciones relacionadas aunque atraviesen procesos distintos. En OpenTelemetry, un conjunto de herramientas y convenciones para instrumentar aplicaciones, cada tramo de la traza se llama span. Tiene un comienzo, un final, un nombre y un contexto que permite vincularlo con otros tramos. Imaginá el envío inicial como un tramo padre. Dentro ocurren la lectura de la propuesta y la consulta al servicio remoto. Mirar sus duraciones te permite separar el tiempo que consumió cada dependencia del resto del procesamiento.

Hacé una cuenta con los tiempos del caso. El envío ocupa 900 milisegundos. La lectura del catálogo empieza a los 80 y termina a los 380. En paralelo, una consulta de permisos que empezó a los 100 termina a los 480. Recién entonces se prepara el despacho y se guarda su constancia. Si sumás 300 y 380, ya asignaste 680 milisegundos a dos actividades que juntas ocuparon 400 del reloj de Paula. Si redujeras la primera a la mitad, todavía tendrías que esperar hasta los 480 para avanzar. La ruta crítica es la cadena de dependencias que determina cuándo puede terminar el proceso. Dibujarla te ahorra optimizar una consulta que apenas mueve el tiempo visible.

¿Cómo sabe un servicio que cierta llamada pertenece a una traza iniciada en otro? El emisor inyecta datos de contexto en un soporte que viaja con el pedido y el receptor los extrae. En HTTP es común encontrar la cabecera `traceparent` del estándar W3C. Las bibliotecas de instrumentación pueden ocuparse de esa propagación. Al pasar por una cola, donde queda un mensaje para que otro proceso lo trabaje más tarde, revisá que el contexto llegue en los metadatos admitidos y que el consumidor sepa extraerlo. Una integración que lo descarta corta la continuidad aunque las operaciones hayan funcionado.

En el límite con otra organización hay una decisión adicional. Verificá si corresponde compartir ese contexto y qué datos pueden acompañarlo. Una clave de traza sirve para diagnóstico. Los permisos para consultar R41 se verifican con la sesión y el acceso vigente al proyecto. En Lumbre mantenemos una relación interna entre revisión, tarea remota y trazas asociadas. Cuando el proveedor opera por su cuenta alcanza con su referencia de soporte y los momentos de envío y recepción. El hueco entre ambos es tiempo observado desde nuestro lado. Atribuirlo entero al modelo sería adivinar.

Una espera humana de media hora puede involucrar varias trazas breves. Conservá el vínculo mediante el trabajo y, cuando la instrumentación lo permita, enlaces entre los tramos que guardan una relación causal. Así evitás depender de un único tramo abierto durante toda la tarde. Para medir cuánto tardó una acción local, usá un reloj monotónico, que permite comparar instantes sin saltos por ajustes de la hora del sistema. Para ordenar actualizaciones de distintos equipos preferí una revisión incremental asignada por una autoridad. Los relojes de dos máquinas pueden discrepar incluso sobre cuál de dos eventos cercanos ocurrió primero.

Este fragmento parcial de servidor ilustra la diferencia entre identidad operativa y resumen para diagnóstico. Supone que ya instalaste y configuraste el proveedor de trazas de OpenTelemetry. La función que consulta al agente y valida su respuesta pertenece a la aplicación. El nombre del tramo permanece estable para poder agruparlo.

```ts
import { trace, SpanStatusCode } from "@opentelemetry/api"

const tracer = trace.getTracer("lumbre.revisiones")

async function consultar(tarea: string) {
  return tracer.startActiveSpan("revision.consultar", async span => {
    try {
      const resultado = await obtenerEstadoValidado(tarea)
      span.setAttribute("revision.estado", resultado.estado)
      return resultado
    } catch (error) {
      span.setStatus({ code: SpanStatusCode.ERROR })
      throw error
    } finally {
      span.end()
    }
  })
}
```

Aunque la consulta llegue con una pregunta pendiente, el tramo puede haber tenido éxito. Una aclaración es una salida válida del negocio. En cambio, una respuesta imposible de interpretar exige diagnosticar el intercambio. El bloque final se ejecuta también si hay una excepción. Dentro de un servicio real revisá además qué captura la instrumentación automática. La URL completa podría contener el identificador remoto, y una excepción registrada por otra capa podría incluir el texto original de la respuesta.

Volvamos a R41. La traza inicial termina bien. En otra, tres segundos más tarde, el proceso de sincronización guarda la revisión número dos con una pregunta. Las consultas de la primera pestaña continúan recibiendo respuestas exitosas. Para avanzar en la investigación necesitamos conocer la versión que entregó cada consulta y la versión que finalmente presentó la vista. Guardar esos dos números en eventos vinculables resulta mucho más útil que conservar la descripción completa del local de comida.


## 24.3. Medir la posibilidad de seguir

Antes de abrir un tablero, escribí la promesa que te gustaría poner a prueba. Para GIRA elegimos una bastante modesta. Cuando haya una aclaración disponible y la persona tenga abierta la revisión en primer plano, debería poder encontrar la pregunta enseguida. Para volverla medible, el equipo define enseguida como cinco segundos. Es una hipótesis nacida de observar cuánto esperaban las personas antes de volver a pulsar el botón. Si tu audiencia trabaja en otro ritmo, investigá ese ritmo antes de adoptar el número.

Un indicador de nivel de servicio, abreviado SLI, es una medida concreta de cómo cumplís una promesa. Un objetivo de nivel de servicio, SLO, fija el resultado que querés alcanzar en una ventana de tiempo. Siguiendo el enfoque del libro de trabajo de ingeniería de confiabilidad de Google, vamos a contar situaciones buenas sobre situaciones elegibles. El objetivo ficticio será que al menos el 98 por ciento de las oportunidades elegibles tenga una presentación confirmada dentro de cinco segundos durante veintiocho días. La expresión oportunidad elegible merece casi todo el esfuerzo de diseño.

Si la pregunta llegó mientras Paula miraba íconos, medir desde ese instante castiga al producto por el tiempo que ella decidió pasar en otro lugar. Si empezás a medir recién cuando React recibe la pregunta, una pestaña que nunca se entera queda fuera del cálculo. El equipo conserva en el servidor una indicación reciente de qué vista tiene abierta cada sesión, renovada mientras permanece visible. Cuando registra la pregunta, abre una oportunidad para cada vista activa de ese trabajo. Si la vista reaparece más tarde con una pregunta pendiente, abre la oportunidad al recibir el aviso de regreso. Deduplica las renovaciones para la misma vista, pregunta y período continuo de visibilidad.

La pantalla envía un acuse cuando presenta esa versión con la pestaña visible. El servidor mide hasta la recepción del acuse con su propio reloj y guarda la duración. La cifra incluye el viaje del acuse. Si la conexión se corta justo después de presentar la pregunta, el sistema contará una oportunidad sin confirmar. Si la señal de visibilidad se quedó vieja, puede contar una pestaña que ya no estaba abierta. Documentá estos límites en el tablero y contrastá una muestra con sesiones de prueba. En particular, medí cuántos regresos detectados por la aplicación nunca llegaron al servicio que abre oportunidades. Un indicador que pierde su denominador puede mejorar mientras empeora el producto.

Para cerrar una ventana, dejá madurar todas las oportunidades al menos cinco segundos y admití una demora definida de procesamiento de eventos. Una oportunidad sin acuse a tiempo queda fuera del numerador y dentro del denominador. Si además podés distinguir una pérdida de observación, etiquetala para diagnóstico. Separá también las salidas tempranas. Excluir de oficio a quien se fue a los tres segundos borraría parte de la frustración que querías detectar. Mantené estable esa decisión entre versiones y publicá el recuento de cada grupo.

Probá la definición con datos pequeños. De mil oportunidades maduras, 960 tuvieron acuse dentro del límite, 25 lo tuvieron tarde y 15 quedaron sin acuse. El indicador da 96 por ciento. Con un objetivo de 98 podías perder veinte oportunidades y perdiste cuarenta. Esa cantidad tolerable de incumplimientos se conoce como presupuesto de error. Ya consumiste dos veces el presupuesto para ese volumen. La decisión acordada podría ser frenar la expansión de la nueva pantalla hasta recuperar la presentación de preguntas y verificarla en un grupo acotado. El presupuesto sirve porque alguien acordó de antemano qué decisión cambiaría.

Hay otra lectura tentadora. Ordená las 985 duraciones conocidas de menor a mayor. Con el método del rango más próximo hacia arriba, el percentil 95 corresponde a la posición 936. Ese valor cae dentro de los cinco segundos. El percentil describe un punto de la distribución y puede lucir muy bien cuando tenés pocas demoras extremas y algunas observaciones directamente ausentes. Mostralo junto con el total sin acuse y el indicador de cumplimiento. Para combinar períodos guardá recuentos o distribuciones compatibles. Promediar los percentiles de dos días con volúmenes muy distintos te puede devolver una duración que representa mal a ambos.

En la práctica vas a convivir con tres formas de evidencia. Las métricas condensan cantidades y distribuciones. Los registros de eventos conservan hechos puntuales con sus atributos. Las trazas relacionan operaciones y duraciones. Reservá para las métricas dimensiones con pocos valores conocidos, por ejemplo versión de interfaz activa, tipo de espera y plataforma. Cada combinación distinta puede producir otra serie temporal. Ese número de combinaciones se llama cardinalidad. Usar la identidad de cada revisión como dimensión haría crecer las series con cada pedido y volvería carísimo sostener el tablero.

Para encontrar un episodio individual usá registros protegidos con referencias opacas y un plazo de conservación breve, definido según la necesidad de soporte. Podés muestrear trazas, es decir, conservar el detalle de una parte del tráfico. Si priorizás las lentas para investigar, recordá el sesgo cuando alguien intente estimar frecuencias con ellas. Los contadores del objetivo se alimentan de todas las oportunidades según la definición acordada. Ensayá qué pasa si falla el recolector de telemetría. La revisión debería seguir disponible y el tablero tendría que señalar falta de datos. Un período sin observaciones merece un estado propio en el diseño.

Hasta acá sabemos que hay personas que no reciben a tiempo lo que necesitan. Una pregunta queda abierta. ¿Cómo llega una aclaración producida por otro equipo hasta una pantalla nuestra sin que tengamos que conocer su implementación interna? Ahí entra el protocolo de comunicación entre agentes.

## 24.4. Encargar una revisión mediante A2A

**Figura 95 · Qué observar en A2A**

![Separá el estado del encargo del contenido que devuelve el agente.](graficos/95.svg)

Separá el estado del encargo del contenido que devuelve el agente.

El equipo de accesibilidad comparte su servicio con varias aplicaciones. Mantiene sus propias reglas de revisión, elige herramientas y puede pedir más datos cuando una comprobación quedaría incompleta. Lumbre necesita descubrir qué ofrece, enviarle una tarea, seguir su evolución y recuperar el resultado. Cuando ambas partes quieren acordar esas operaciones con un lenguaje común, A2A, abreviatura de Agent2Agent, ofrece un protocolo para hacerlo. Si dentro de tu propia aplicación alcanza con invocar una función que calcula una relación de contraste, conservá esa función. La independencia operativa de los dos participantes justifica el costo adicional del intercambio en este caso.

Pensá en tres niveles. Primero viene la descripción de lo que el otro agente sabe hacer. Después vienen los objetos que viajan, como mensajes, tareas y resultados. Finalmente está la forma concreta de enviarlos por la red, llamada enlace de protocolo o binding. Vamos a leer el contrato de la familia 1.0 de A2A y usar nombres de su representación JSON. Cuando implementes una integración, fijá la versión compatible en ambos extremos. En materiales de otras versiones vas a encontrar diferencias incluso en la escritura de los estados y las opciones de envío.

La ficha del agente, llamada Agent Card, publica sus capacidades y las interfaces que ofrece. Puede estar disponible en la ruta conocida `/.well-known/agent-card.json` de un dominio acordado. Lumbre parte de una lista de servicios aprobados por el equipo y verifica la ficha antes de seleccionar la interfaz. Busca una habilidad que cubra la revisión, formatos de entrada y salida compatibles, versión del protocolo y mecanismos de autenticación admitidos. La versión del software del agente tiene su propio campo. Dos instalaciones pueden implementar la misma versión del protocolo y aplicar reglas de revisión distintas.

Una ficha que anuncia revisión de accesibilidad deja mucho por resolver. ¿Puede revisar una imagen con texto? ¿Necesita pares de colores ya resueltos? ¿Cómo identifica qué variante evaluó? Los equipos de GIRA acordaron que enviarían el identificador público del componente, su versión y una selección de propiedades visuales, y que el resultado distinguiría las verificaciones realizadas de las pendientes. Si falta el fondo, se solicitará una elección. Esa semántica pertenece al dominio del producto. A2A les ofrece dónde transportar los datos y cómo seguir la tarea. El significado de una revisión suficiente requiere el acuerdo entre las partes.

Este es un cuerpo ilustrativo para la operación de envío de mensaje en JSON. Se omiten la dirección, los encabezados de versión y autenticación y cualquier envoltura específica de otro transporte. El ejemplo usa una parte de texto para que puedas leer el intercambio en voz alta. En la integración del estudio las propiedades que necesitan validación viajan además como datos estructurados según el esquema pactado.

```json
{
  "message": {
    "messageId": "6d840987-05e4-47c2-8f50-7a758eb69f22",
    "role": "ROLE_USER",
    "parts": [
      { "text": "Revisá Comercio v7. Estado cerrado. Falta definir el tema." }
    ]
  },
  "configuration": {
    "returnImmediately": true,
    "historyLength": 0
  }
}
```

El identificador de mensaje distingue ese envío lógico. La opción de retorno inmediato permite obtener la tarea creada mientras el trabajo sigue. Pedir cero mensajes de historial limita lo que solicitás en esa respuesta. La operación también puede devolver un mensaje directo, por ejemplo una contestación que resuelve el pedido en el momento. En ese caso no hay una tarea para consultar después. Tu adaptador, la pequeña capa de código que traduce entre el protocolo y tu aplicación, tiene que distinguir las dos formas antes de guardar una referencia remota.

Si recibís una tarea, conservá su identificador y el del contexto. El contexto permite relacionar intercambios y puede contener varias tareas. Cuando Paula responde a la aclaración, enviás un mensaje nuevo con su propia identidad, referenciando la tarea interrumpida y su contexto. Si más adelante pide otra revisión sobre una propuesta modificada, podés mantener la continuidad del contexto cuando corresponda y abrir otra tarea. Una tarea terminada queda cerrada. Evitá presentar un botón que prometa seguir editando esa ejecución cuando lo que vas a iniciar es otra.

El resultado que querés incorporar suele llegar como un artefacto, una unidad de salida que puede contener distintas partes. Un mensaje puede explicar qué pasó y un artefacto contener las comprobaciones que vas a representar. Tratá ambos como datos externos. Validá los campos esperados, su tamaño, la versión de la propuesta y la lista de comprobaciones admitidas antes de mostrar el sello de revisión. Si el agente devuelve texto libre con la frase «todo aprobado» y faltan los pares de colores, la interfaz conserva las comprobaciones pendientes. El texto recibido tampoco tiene autoridad para cambiar permisos o decidir qué documentos compartir.

Para enterarte de las novedades podés consultar la tarea por su identificador. Si la ficha y la implementación lo admiten, también podés suscribirte a actualizaciones en un flujo o configurar notificaciones que el servicio envía a un destino autorizado. Consultar cada tanto es fácil de ensayar y recupera el estado actual después de una desconexión. Un flujo reduce la demora perceptible durante la actividad. Las notificaciones permiten seguir trabajos largos aunque la persona cierre la aplicación. Cada alternativa trae obligaciones de reconexión, autenticación y manejo de repeticiones. Elegí según el ritmo real de la revisión.

GIRA empieza consultando desde el servidor. Una sola sincronización por tarea alimenta a todas las pestañas que observan el trabajo. Si mañana el proveedor agrega un flujo de actualizaciones, el cambio puede quedar detrás del adaptador. Paula seguirá viendo la misma pregunta y podrá contestarla con la misma acción. Para que esa estabilidad sea cierta necesitamos decidir qué pasa cuando dos respuestas llegan al revés.


## 24.5. Conservar lo que ya sabemos

En la grabación técnica del primer envío de Paula aparecen dos consultas casi simultáneas. Una se disparó por el temporizador que comprueba novedades. La otra, porque la pestaña recuperó el foco. A la primera le tocó una conexión lenta. El servidor la había respondido cuando R41 estaba en su revisión uno, todavía en proceso. La segunda trajo la revisión dos, con la pregunta pendiente, y llegó antes. React dibujó la pregunta durante una fracción de segundo. Después se aplicó la respuesta vieja y volvió la moto. Un tercer problema completó la escena. El temporizador se había detenido al recibir la pregunta y nunca volvió a arrancar.

Una prueba con una sola consulta a la vez jamás habría visto el defecto. Tampoco habría bastado con contar cuántas veces se montó el componente de pregunta. El acuse pudo haber llegado dentro del límite y el estado se perdió un instante después. Sumá a tu diagnóstico un evento de regresión de versión en pantalla y probá la permanencia de la pregunta hasta que haya una transición válida. La observabilidad te acaba de regalar una corrección para tu propio indicador. Una condición necesaria para poder actuar resultó insuficiente.

Vamos a modelar los estados que puede traducir el adaptador. Una tarea recibida queda en espera hasta que empiece el procesamiento. Durante el trabajo puede pedir información o requerir autorización. En el primer caso, Lumbre construye una pregunta a partir del esquema acordado. En el segundo, ofrece el recorrido seguro para recuperar el acceso, sin solicitar credenciales en el diálogo. La tarea puede concluir, fallar, quedar cancelada o ser rechazada. Esos cuatro desenlaces son terminales. Una petición de cancelación que todavía espera confirmación merece una indicación local adicional. El servicio podría haber terminado en el intervalo.

Anotá otra variable al costado del estado. ¿Qué tan reciente es nuestra información? Una pérdida de conexión deja vigente el último hecho confirmado y cambia nuestra capacidad de actualizarlo. Si el fondo ya estaba elegido cuando se cortó la red, conviene mostrar la elección y aclarar si llegó a enviarse. Si una consulta devuelve un valor desconocido para esta versión del cliente, guardá el incidente técnico y ofrecé comprobar el estado de nuevo. Traducir automáticamente lo desconocido como «en proceso» recrearía la espera indefinida que querías resolver.

La versión incremental que usamos pertenece a Lumbre. A2A no te garantiza esa secuencia particular. El proceso de sincronización toma una tarea, consulta su estado y valida si el cambio es admisible según el último dato persistido. En nuestro diseño hay un único consultor activo por tarea y usa una escritura condicional en MongoDB. El siguiente fragmento parcial muestra qué compara al guardar. Suponé que los valores entrantes ya pasaron por el adaptador, que cada adquisición de trabajo renueva el identificador de turno y que la colección usa identificadores de texto.

```ts
const escritura = await trabajos.updateOne(
  {
    _id: trabajo.id,
    proyecto: trabajo.proyecto,
    version: trabajo.version,
    turno: trabajo.turno,
    terminal: false
  },
  {
    $set: {
      estado: siguiente.estado,
      terminal: siguiente.terminal,
      detalle: siguiente.detalle
    },
    $inc: { version: 1 },
    $currentDate: { actualizado: true }
  }
)

if (escritura.matchedCount === 0) {
  await solicitarReconciliacion(trabajo.id)
}
```

Pensá qué pasa si otro proceso tomó el turno después de un reinicio. Aunque el primero se despierte con una respuesta, ya perdió la capacidad de modificar el registro. Si dos operaciones vieron la versión dos y una la convirtió en tres, el filtro de la otra deja de coincidir. Reconciliar significa volver a leer la situación vigente y decidir si hace falta consultar de nuevo a la fuente. Reintentar a ciegas la misma escritura con la versión nueva anularía la protección. Para simplificar el recorte omitimos la adquisición del turno, su vencimiento y la programación duradera de la próxima consulta.

La regla para subir de versión también merece atención. Recibir diez veces el mismo estado con los mismos datos deja la versión estable. Recibir una pregunta distinta mientras seguimos esperando información exige aumentarla. Si solo comparás el nombre del estado, vas a perder la diferencia entre elegir tema y elegir tamaño de texto. Conservá una identidad para la pregunta y exigila al recibir la respuesta. Una pestaña que quedó abierta desde ayer podría estar contestando algo que otra persona ya resolvió. Mostrale la versión actual y explicale qué cambió antes de aceptar otra acción.

Hay una carrera más delicada en el envío inicial. El agente puede haber creado la tarea y la conexión puede haberse cortado antes de recibir su identificador. Guardar una clave de operación por intención en nuestra base permite reunir dobles clics y consultas de recuperación. La especificación de A2A permite que un agente use el identificador de mensaje para reconocer duplicados, pero deja esa decisión a la implementación. Acordá con el proveedor cómo recuperar el resultado de un envío incierto. Cuando carecés de esa garantía y la repetición tiene costo o efectos importantes, mantené el estado de confirmación pendiente y derivá el caso a revisión antes de despachar otra vez.

Probá contarle esto a Paula en una oración. «Guardamos tu pedido y estamos comprobando si llegó al revisor» sirve mientras exista un proceso responsable de esa comprobación. Si ese proceso agotó sus intentos, reemplazá la promesa por una acción posible y una referencia para soporte. El significado de cada texto tiene que sobrevivir a cerrar el navegador. Por eso el acceso a los trabajos recientes se reconstruye desde la cuenta y el proyecto autorizados. La memoria de un componente React dura bastante menos que una tarde de trabajo.

## 24.6. Diseñar el regreso a una tarea

Armá cuatro bocetos del mismo ancho. En el primero, la persona espera con la pantalla abierta. En el segundo vuelve después de una interrupción. En el tercero perdió la conexión. En el cuarto encontró una revisión anterior sobre una propuesta que ya cambió. Usá la misma jerarquía para el nombre de la pieza y la versión en los cuatro. Reservá el lugar más legible después del título para aquello que condiciona el próximo paso. La fecha de la última consulta y la referencia de soporte pueden ocupar un segundo plano. Cuando la red se corta, la antigüedad del dato gana importancia y merece subir en la composición.

Fijate cuánto cambia una decisión gráfica con el contexto. Una miniatura sobre un fondo oscuro podría sugerir que el tema ya está definido. Para una pregunta pendiente, mostrale a Paula las dos alternativas sobre muestras reales y rotuladas, con controles que permitan seleccionar una sola. Si el sistema conoce el tema del proyecto, ofrecelo como sugerencia identificada. La revisión necesita el fondo de destino, que puede diferir del tema con el que Paula usa la herramienta. Heredar sin preguntar la configuración del navegador te daría una respuesta rápida sobre la pieza equivocada.

En una sesión con teclado, observá el recorrido cuando el trabajo termina mientras la persona lee otra recomendación. Moverle el foco automáticamente hasta la pregunta le quita el punto de lectura. Una región de estado presente desde el inicio puede anunciar el cambio de forma cortés y un enlace estable permite ir a la revisión cuando quiera. La orientación del W3C sobre mensajes de estado explica cómo hacer perceptibles estos cambios mediante tecnologías de asistencia sin requerir foco. Cuando la persona abre explícitamente un diálogo para responder, ahí sí diseñá el foco inicial, la navegación interior y el retorno al control que lo abrió.

El siguiente recorte de React muestra una manera de separar la consulta de la presentación. Se monta una instancia por trabajo mediante la propiedad `key` con el identificador como valor. La función `leerVista` valida la respuesta del servidor, comprueba la identidad solicitada y distingue un error transitorio de una sesión sin acceso. El componente del ejemplo delega esa clasificación en una función auxiliar. El servidor mantiene su propio proceso de sincronización con el agente.

```tsx
type Vista = {
  id: string
  version: number
  resumen: string
  terminal: boolean
}

function Seguimiento({ id }: { id: string }) {
  const [vista, mostrar] = useState<Vista | null>(null)
  const [red, indicar] = useState("consultando")

  useEffect(() => {
    const control = new AbortController()
    let reloj: ReturnType<typeof setTimeout> | undefined
    let intervalo = 2000

    async function leer() {
      try {
        const nueva = await leerVista(id, control.signal)
        if (control.signal.aborted) return
        mostrar(prev => prev && prev.version >= nueva.version ? prev : nueva)
        indicar("al día")
        if (nueva.terminal) return
        intervalo = 2000
      } catch (error) {
        if (control.signal.aborted) return
        if (!esTransitorio(error)) {
          mostrar(null)
          indicar("revisá tu acceso o volvé a abrir el trabajo")
          return
        }
        indicar("sin actualización")
        intervalo = Math.min(30000, intervalo * 2)
      }
      reloj = setTimeout(leer, intervalo)
    }

    void leer()
    return () => {
      control.abort()
      clearTimeout(reloj)
    }
  }, [id])

  return (
    <section aria-label="Revisión">
      <p role="status">{vista?.resumen} {red}</p>
      {vista && <Detalle vista={vista} />}
    </section>
  )
}
```

Al escuchar el código, quedate con el orden. Primero se consulta, después se decide qué dato aceptar y recién entonces se agenda otra consulta. Esa secuencia evita solapar las lecturas de un mismo ciclo. La actualización funcional de React compara con el último valor disponible cuando procesa el cambio. La limpieza del efecto cancela el pedido local y libera el temporizador al abandonar el trabajo. La documentación de React propone pensar cada efecto como una sincronización que puede empezar y terminar más de una vez. En desarrollo, el ciclo adicional de comprobación de Strict Mode es una oportunidad para detectar recursos que quedaron abiertos.

Cancelar la lectura local deja intacta la tarea de accesibilidad. Para cancelar el encargo, Paula cuenta con un botón separado que llama al servidor con la identidad del trabajo y espera confirmación. Esta diferencia se vuelve visible cuando cierra el panel y lo vuelve a abrir. Si escribiste «Cerrar» y tu función también interrumpe el procesamiento remoto, acabás de cambiar el significado de una acción aprendida durante años. En una prueba de usabilidad preguntá qué espera encontrar al volver antes de mostrarle el resultado.

Para usar el recorte en producción faltan decisiones concretas. Dale un plazo máximo a cada lectura dentro de `leerVista`, distinguí vencimiento de cancelación local y respetá las indicaciones del servidor cuando pida bajar la frecuencia. Agregá una pequeña variación aleatoria a los intervalos para que cientos de pestañas recuperadas juntas distribuyan sus consultas. Pausá el temporizador oculto y programá una lectura al regresar mediante el mismo coordinador, preservando una sola consulta activa. Después de varios intentos fallidos ofrecé una acción manual y comunicá la última actualización confirmada. Probá que la región de estado no repita avisos idénticos con cada respuesta.

Una pregunta que requiere acción puede quedar abierta durante horas. En ese estado conviene reducir la frecuencia de lectura y refrescar después de una respuesta explícita. Si hay trabajo colaborativo, otra persona podría haberla contestado mientras tanto. Mostrá qué decisión quedó registrada y permití revisar la propuesta resultante. Conservá una marca de versión en el detalle para que una resolución de ayer pueda verse junto a los cambios de hoy con alcance claro. Una comparación visual entre dos miniaturas suele ayudar más que un largo historial técnico.

Hacé una última pasada con movimiento reducido, texto ampliado y el panel angosto. Sacá por completo la animación. Si todavía podés decir qué pieza se está revisando, qué falta y qué ocurrirá si te vas, el sistema gráfico sostiene la explicación. La moto de GIRA puede recuperar su lugar como gesto de marca, con un tratamiento discreto y prescindible. Paula ya tiene la información que vino a buscar.


## 24.7. Qué hace el equipo cuando la señal cambia

El lunes siguiente a la corrección, el tablero de presentación de preguntas vuelve a estar dentro del objetivo. A media mañana soporte recibe tres consultas parecidas. La revisión dice que la tarjeta de comercio está lista y en el tema oscuro se pierde la palabra «cerrado». Es tentador volver a abrir el incidente anterior. Antes de hacerlo, pedí una referencia de trabajo autorizada y reconstruí una de las tres historias. Esta vez la pregunta apareció, Paula eligió el fondo y el resultado se presentó a tiempo. El problema está en lo que el producto permitió concluir a partir de esa respuesta.

La disciplina de operar agentes en uso real suele llamarse AgentOps. Incluye mantener versiones identificables, observar decisiones y resultados, poner límites al trabajo, responder a incidentes y convertir los hallazgos en pruebas para la próxima versión. En una aplicación con modelos podés cambiar el comportamiento sin tocar una línea de React. Una modificación del catálogo, una regla nueva del agente remoto o el reemplazo de una plantilla pueden alterar qué se revisa y qué se comunica. Para investigar necesitás saber qué combinación intervino en cada caso y hasta dónde llega tu conocimiento.

En GIRA guardan con la revisión un pequeño registro de procedencia. Incluye la versión de la propuesta, la publicación del catálogo, la plantilla de instrucciones, la configuración de modelo que usó Lumbre, la versión conocida del servicio remoto y la edición del validador local. Cuando el proveedor informa solamente un alias del modelo, lo registran como alias. Si el equipo desconoce la versión efectiva, lo deja explícito. Intentar repetir una ejecución con esos datos permite comparar comportamientos bajo condiciones parecidas. Las variaciones propias del modelo y los cambios en proveedores pueden impedir reconstruir palabra por palabra una salida.

Seguí la decisión que convirtió una comprobación en un sello. En la versión anterior, el servicio devolvía dos pares de colores, uno para el nombre del local y otro para la disponibilidad. Al agregar una variante con una cinta promocional, el equipo visual movió la disponibilidad a un elemento independiente. El servicio siguió revisando correctamente el texto principal. La salida tenía un único par válido y una indicación de cobertura parcial. El adaptador aceptó el esquema, pero el componente de resumen miró solamente si había alguna comprobación favorable. Con una sola alcanzaba para dibujar un tilde verde al lado de toda la tarjeta.

Probá resolverlo desde el significado de ese tilde. Escribí una lista de verificaciones requeridas por variante antes de consultar al agente. Para dar por cubierto el contraste de los dos textos, cada verificación requerida tiene que estar presente, corresponder al tema y la versión elegidos y tener un resultado favorable. Un conjunto vacío requiere tratamiento explícito. En JavaScript, preguntar con `every` si todos los elementos de una lista vacía cumplen una condición devuelve verdadero. Una lista que el catálogo dejó accidentalmente vacía podría aprobar todas las propuestas si omitís comprobar que hay elementos previstos.

En la nueva composición, cada comprobación tiene su propia descripción. El encabezado resume «Se comprobó uno de dos textos» y el detalle identifica cuál queda pendiente. Si ambas comprobaciones salen bien, el encabezado puede afirmar «Contraste comprobado para los dos textos en tema oscuro». Fijate qué quedó fuera de esa afirmación. El orden de lectura, la navegación con teclado y la claridad del mensaje de cierre siguen necesitando otras pruebas. La precisión del alcance protege a quien va a reutilizar la pieza y a quien tiene que sostener el sistema de diseño.

Diseñá una detección para el incidente. Una regla independiente vuelve a calcular la cobertura a partir del manifiesto de requisitos y el resultado estructurado. La vista comunica qué clase de resumen presentó, usando un catálogo acotado de valores. Al comparar ambos hechos podés contar casos presentados como completos con requisitos pendientes. Una sola discrepancia confirmada justifica retirar el sello global durante la investigación porque su significado guía una decisión de publicación. En cambio, una subida pequeña del tiempo de espera podría ir a revisión semanal si sigue dentro del objetivo. La urgencia responde al daño posible y a la acción disponible para quien recibe la alerta.

Prepará una guía breve para la guardia. Indicá dónde consultar la cantidad y las variantes afectadas, cómo desactivar el resumen con una opción de configuración y cómo verificar que las comprobaciones individuales sigan visibles. Definí quién decide revisar recomendaciones guardadas y cómo comunicar una corrección a las personas afectadas. Si una propuesta ya se exportó, cambiar el estado en la base de Lumbre deja intacta esa copia. Necesitás poder identificar qué versión salió del producto y explicar el alcance de la revisión original. Acordá esa responsabilidad antes de incorporar exportaciones automáticas.

También importa el costo de detectar y reparar. En el escenario inventado, cada consulta de estado consume recursos del servidor y cada revisión nueva consume capacidad del agente. Si baja el tiempo de presentación porque duplicaste la frecuencia de consulta, compará cuántas lecturas adicionales hiciste por pregunta presentada. Si la recuperación crea otro encargo, contá los trabajos remotos por intención de usuario. En una mañana con cien intenciones y ciento treinta tareas externas tenés treinta tareas por explicar, aunque todas hayan terminado bien. Separá las repeticiones deliberadas de los reenvíos técnicos antes de atribuirles una causa.

Cerrá la investigación con una prueba que habría fallado el viernes. Guardá una tarjeta sintética con los dos textos, una respuesta parcial y el encabezado esperado. Sumá la misma prueba para la variante con cinta, para un conjunto de requisitos vacío y para una revisión anterior al cambio de tema. Pedile a alguien que use el prototipo sin conocer la historia y te diga qué daría por comprobado antes de entregar el diseño. Si sigue interpretando aprobación general, la prueba automatizada y la sesión observada te están mostrando dos aspectos diferentes del mismo defecto. Conservá ambas.

## 24.8. Laboratorio de respuestas fuera de orden

**Figura 96 · Eventos que llegan al revés**

![El último mensaje en llegar puede describir un estado viejo.](graficos/96.svg)

El último mensaje en llegar puede describir un estado viejo.

Vamos a reproducir la carrera de Paula sin abrir cuentas ni usar un modelo. Necesitás un editor de texto y una instalación de Node que admita la opción `--experimental-strip-types`, por ejemplo Node 22.18. Guardá el próximo bloque completo en un archivo llamado `seguimiento.mts`. Al ejecutarlo con `node --experimental-strip-types seguimiento.mts`, Node elimina las anotaciones de tipo compatibles y ejecuta la lógica. Usamos únicamente la biblioteca estándar. La comprobación estática de tipos es una tarea aparte que podés hacer en tu proyecto con TypeScript.

Antes de correrlo escribí en un papel tres columnas con el momento de llegada, la versión recibida y lo que esperás ver. Entran seis avisos. El primero anuncia que R41 está trabajando. El segundo pide un dato. El tercero trae de vuelta la versión vieja. El cuarto pertenece a otro trabajo. El quinto repite la pregunta y el sexto confirma la finalización. La respuesta de Paula ocurrió entre los últimos dos avisos, aunque nuestro observador no vio todos los pasos intermedios. Un consumidor de instantáneas tiene que tolerar saltos de versión si consulta cada tanto.

El programa separa una operación pura, que elige qué vista conservar, de otra que calcula el cumplimiento para una muestra cerrada de oportunidades. Cada instantánea representa el estado completo que validó el servidor. Para abreviar, una cadena representa el detalle visible. Una versión repetida con contenido diferente se considera un conflicto. En un producto real conservarías la vista previa y solicitarías una lectura autorizada adicional mientras registrás el incidente. Acá hacemos que la prueba de ese caso espere una excepción para que quede bien visible la violación del contrato.

[Abrir el ejemplo completo de TypeScript](laboratorios/24.mts) · Para correrlo con Node desde esta carpeta usá `node --experimental-strip-types laboratorios/24.mts`.

```ts
import assert from "node:assert/strict"

type Estado = "trabajo" | "pregunta" | "lista" | "cancelada"
type Vista = Readonly<{
  id: string
  version: number
  estado: Estado
  detalle: string
}>
type Motivo = "aceptada" | "ajena" | "vieja" | "repetida" | "cerrada"
type Cambio = { vista: Vista | null, motivo: Motivo }

function integrar(id: string, previa: Vista | null, nueva: Vista): Cambio {
  if (previa && previa.id !== id) throw Error("vista inicial incorrecta")
  if (nueva.id !== id) return { vista: previa, motivo: "ajena" }
  if (!Number.isSafeInteger(nueva.version) || nueva.version < 1)
    throw Error("versión inválida")
  if (previa) {
    if (nueva.version < previa.version)
      return { vista: previa, motivo: "vieja" }
    if (nueva.version === previa.version) {
      if (nueva.estado !== previa.estado || nueva.detalle !== previa.detalle)
        throw Error("conflicto de versión")
      return { vista: previa, motivo: "repetida" }
    }
    if (previa.estado === "lista" || previa.estado === "cancelada")
      return { vista: previa, motivo: "cerrada" }
  }
  return { vista: nueva, motivo: "aceptada" }
}

function cumplimiento(muestra: (number | null)[], limite = 5000) {
  if (!Number.isFinite(limite) || limite < 0) throw Error("límite inválido")
  let buenas = 0
  let ausentes = 0
  for (const ms of muestra) {
    if (ms === null) ausentes++
    else if (!Number.isFinite(ms) || ms < 0) throw Error("duración inválida")
    else if (ms <= limite) buenas++
  }
  const total = muestra.length
  return { total, buenas, ausentes, fraccion: total ? buenas / total : null }
}

const inicio: Vista = {
  id: "R41", version: 1, estado: "trabajo", detalle: "Buscando pares"
}
const duda: Vista = {
  ...inicio, version: 2, estado: "pregunta", detalle: "Elegí el tema"
}
const fin: Vista = {
  ...inicio, version: 4, estado: "lista", detalle: "Un texto pendiente"
}
const entregas = [inicio, duda, inicio, { ...fin, id: "R42" }, duda, fin]
let actual: Vista | null = null
const motivos: Motivo[] = []
const versiones: number[] = []
for (const aviso of entregas) {
  const cambio: Cambio = integrar("R41", actual, aviso)
  actual = cambio.vista
  motivos.push(cambio.motivo)
  versiones.push(actual?.version ?? 0)
}

assert.deepEqual(versiones, [1, 2, 2, 2, 2, 4])
assert.deepEqual(motivos, [
  "aceptada", "aceptada", "vieja", "ajena", "repetida", "aceptada"
])
assert.throws(() => integrar("R41", duda, { ...duda, detalle: "Otro" }),
  /conflicto/)
assert.equal(integrar("R41", fin, { ...inicio, version: 5 }).motivo, "cerrada")
const balance = cumplimiento([0, 5000, 5001, null])
assert.deepEqual(balance, { total: 4, buenas: 2, ausentes: 1, fraccion: 0.5 })
assert.equal(cumplimiento([]).fraccion, null)
assert.throws(() => cumplimiento([-3]), /duración/)
console.log(versiones, motivos, balance)
```

La secuencia conservada tiene un uno, cuatro doses y un cuatro. Mirá especialmente los dos avisos que descarta por motivos diferentes. Una versión uno llega tarde para el trabajo correcto. Una versión cuatro parecería estupenda si miraras solamente el número, pero corresponde a R42. Si la aceptaras por ser más alta, la pantalla de Paula podría mostrar una revisión ajena. El filtro de la interfaz evita mezclar respuestas que llegaron al mismo cliente. La autorización de qué trabajos puede leer esa persona se verifica en cada consulta del servidor.

Ahora provocá la falla en un entorno controlado. Comentá temporalmente las dos líneas que devuelven el motivo `vieja`, incluida su condición. Volvé a ejecutar. La comparación de versiones falla porque la tercera entrega hace retroceder la pantalla. Restaurá las líneas y quitá la comprobación de identidad de la nueva vista. La cuarta entrega se adueña de la pantalla y el cierre impide recuperar la pregunta. Repará la condición, ejecutá otra vez y anotá qué prueba protegió cada comportamiento. Acabás de hacer una pequeña prueba de mutación, una forma de evaluar si tu conjunto de pruebas detecta cambios defectuosos introducidos a propósito.

En la segunda mitad del programa hay cuatro oportunidades maduras. Una se confirmó inmediatamente, otra justo en el límite, otra un milisegundo tarde y la última quedó sin confirmación. El resultado es la mitad. Una lista vacía devuelve una fracción ausente, que la interfaz puede representar como «Todavía no hay observaciones». Un valor negativo interrumpe la prueba porque señalaría un problema en el cálculo de duración. Llevá estas tres situaciones al diseño del tablero. Ver cero de cuatro, ver dos de cuatro y carecer de oportunidades son experiencias diferentes para quien investiga una alerta.

Podés reproducir el volumen de la mañana de GIRA con este añadido opcional al mismo archivo. Las duraciones se concentran en dos valores para que puedas anticipar la cuenta sin calculadora. La prueba compara cantidades enteras y evita convertir la fracción en un porcentaje redondeado antes de decidir si se cumple el objetivo.

```ts
const lote = [
  ...Array<number>(960).fill(1700),
  ...Array<number>(25).fill(6100),
  ...Array<null>(15).fill(null)
]
const dia = cumplimiento(lote)
assert.equal(dia.total, 1000)
assert.equal(dia.ausentes, 15)
assert.equal(dia.buenas * 100 >= dia.total * 98, false)
console.log(dia)
```

Hasta acá ensayaste el orden de los avisos sin demoras reales. Para pasar al prototipo, prepará un servicio simulado que entregue los mismos objetos con latencias elegidas por vos. Hacé que la primera lectura demore ochocientos milisegundos y la segunda, iniciada cien milisegundos después, apenas cincuenta. Verificá que tu coordinador normal impida el solapamiento. Para poner a prueba el filtro aun cuando el coordinador funciona, alimentalo desde dos fuentes, una lectura y una actualización manual simulada. Grabá la secuencia a baja velocidad y comprobá que la pregunta quede disponible para teclado hasta la siguiente actualización legítima.

Como último ensayo, cerrá la vista después de la segunda entrega y abrila de nuevo. La lectura inicial debe poder recibir directamente la versión cuatro si el servidor ya terminó. Hacé también el ejercicio inverso, recuperando la versión dos y contestándola desde otra pestaña. Observá qué informa la primera al intentar responder la pregunta vencida. Anotá el texto que hubieras querido leer en ese momento y comparalo con lo que ofrece el prototipo. Una prueba de ordenamiento en memoria puede garantizar que un número nunca retroceda. Recuperar el hilo de una decisión compartida exige además una buena explicación.


## 24.9. Desafío de entrega y devolución al equipo de diseño

Te toca decidir si habilitás el nuevo panel de seguimiento para el resto del estudio. En una prueba ficticia con dos versiones, la anterior presentó a tiempo 490 preguntas de 500. La nueva presentó 496 de 500. En la anterior hubo doce reenvíos manuales y en la nueva, cuatro. La gente de diseño está contenta porque la composición deja más aire alrededor de las muestras de color. El equipo de soporte acaba de encontrar dos casos en los que la pregunta se vio a tiempo, desapareció y volvió después de actualizar la página. Los dos ocurrieron en la versión nueva con una segunda pestaña abierta.

Antes de leer la solución, tomá una decisión y escribila como si tuvieras que sostenerla en la reunión de mañana. Explicá qué datos aceptarías como evidencia de mejora, qué incertidumbres te preocupan y qué observación te haría cambiar de opinión. Dibujá una escena de recuperación y elegí tres eventos para comprobarla. Tenés permitido pedir un cambio de instrumentación, una modificación de interfaz y una prueba de integración. Esa restricción te obliga a priorizar qué necesitás aprender primero.

Mi decisión sería mantener acotada la prueba y reparar la desaparición antes de ampliar la exposición. La primera versión alcanzó el 98 por ciento y la nueva llegó al 99,2. La diferencia equivale a seis presentaciones más dentro de plazo en esos grupos. Hay ocho reenvíos manuales menos. Son señales favorables, aunque falta saber si las oportunidades pertenecen a personas comparables y si cada persona aportó cantidades similares. Un diseñador que trabaja con cuarenta variantes puede pesar mucho más que otro que evalúa una sola. Dos incidentes observados tampoco permiten estimar la frecuencia entre quienes trabajan en varias pestañas si desconocés cuántos lo hicieron.

El problema más importante para la decisión está en la definición del éxito. Una pregunta que desaparece puede contar como buena. El objetivo de tiempo responde una parte de la promesa y deja abierta la posibilidad de perder el acceso a una elección obligatoria. Si ampliamos el cambio basándonos solo en ese objetivo, podemos premiar una interfaz que confirma muy rápido algo que enseguida retira. Conservaría la serie histórica para vigilar la latencia y agregaría un control de continuidad durante la prueba. Cambiar la definición hacia atrás sin poder reconstruir los hechos volvería engañosa la comparación.

Como modificación de instrumentación elegiría registrar transiciones de la vista con versión anterior, versión siguiente, motivo y una referencia efímera de pestaña. Conservaría además la relación con el trabajo y la identidad de la pregunta durante el período de investigación autorizado. Los tres eventos centrales de la escena serían la presentación de la pregunta, el intento de aplicar otra instantánea y la resolución confirmada por el servidor. En el segundo distinguiría aceptación, descarte y conflicto. Si la pregunta se desmonta porque la persona cerró voluntariamente el panel, esa salida se registra como motivo de transición local. Una navegación deliberada tiene otra interpretación que una respuesta vieja aceptada por error.

Para el diseño elegiría un bloque persistente de decisiones pendientes dentro de la revisión. Mientras el servicio confirma una respuesta, el bloque conserva la muestra elegida y un texto que explica la espera. Si otra pestaña ya resolvió la pregunta, el mismo espacio muestra el tema confirmado y el acceso al resultado. Probá con una diferencia concreta. Paula había elegido oscuro en una pestaña, mientras en la otra había confirmado claro. La frase «Ya se guardó tu respuesta» podría hacerle creer que prevaleció oscuro. «Esta revisión usa el tema claro» junto con la muestra y la opción de iniciar una revisión de otro tema deja comprobable cuál fue la decisión efectiva.

La prueba de integración empieza con dos vistas autorizadas del mismo trabajo. Las dos obtienen la pregunta con versión dos. En la primera se demora artificialmente una respuesta de lectura. En la segunda se confirma el tema claro y el servidor registra la resolución. La primera recibe el dato nuevo y después la lectura demorada. Verificá que conserve el tema claro y que una contestación tardía enviada con la identidad de la pregunta anterior reciba una indicación de que ya quedó resuelta. Revisá también el recuento remoto. Debería existir una sola continuación efectiva de la tarea para esa aclaración.

Hay una variante que vale la pena discutir en la reunión. ¿Qué ocurriría si el otro servicio cambiara de pregunta sin que nadie contestara, porque obtuvo el fondo por una fuente autorizada? Tu control de continuidad tiene que admitir una sustitución legítima registrada por el servidor. Para distinguirla del defecto, la vista necesita entender que cierta pregunta dejó de tener vigencia y qué hecho la reemplazó. Diseñá una frase como «Usamos el fondo del proyecto actualizado» con acceso a la referencia correspondiente. La prueba debe aceptar esa transición y seguir rechazando la vuelta a una versión previa.

Después de corregir, repetiría la sesión con personas que alternan pestañas como parte de su trabajo habitual. Observaría si encuentran la pregunta al regresar, si pueden explicar qué tema quedó confirmado y si se animan a cerrar el panel sin temor a perder el resultado. Revisaría por separado los casos con una sola pestaña, las oportunidades sin acuse y los reenvíos técnicos. La condición para ampliar sería conservar el objetivo temporal, pasar los escenarios de integración y resolver cualquier regresión de estado detectada durante la prueba acotada. Dejaría por escrito el tamaño de esa prueba y los casos que siguen sin explorarse.

Para tu portfolio, construí una pieza que se pueda recorrer en dos minutos y defender durante veinte. Abrí con las dos pantallas de Paula y su explicación de lo que esperaba. Indicá que es un caso simulado. Mostrá la secuencia de versiones recibidas y conservadas junto al detalle visual que cambió. Incluí la definición exacta del indicador, el cálculo con las oportunidades ausentes y la razón por la que sumaste una comprobación de continuidad. Cerrá con una captura de la prueba fallando cuando quitás el filtro y otra después de restaurarlo. Elegí referencias inventadas y mantené fuera de la pieza cualquier conversación real o identificador de soporte.

Si alguien te pregunta dónde está el trabajo de diseño en esa investigación, volvé al papel del comienzo. Una moto admitía por lo menos tres interpretaciones. Ahora podés explicar qué evidencia autoriza cada frase, qué queda pendiente, cuánto puede durar la espera y qué decisión conserva el producto cuando alguien vuelve. También sabés detectar cuándo esa explicación deja de corresponderse con lo que ocurre. Haber escrito una prueba te permite discutir la continuidad de la experiencia con la misma precisión con la que discutirías la alineación de los controles o el contraste de las muestras.

En el próximo capítulo vamos a poner el foco en la práctica de diseñar con inteligencia artificial. Llevate una pregunta de este recorrido. Cuando una herramienta te propone una composición, una variante de texto o una decisión de interacción, ¿qué tendría que mostrarte para que puedas juzgarla y hacerte cargo de usarla? Paula necesitaba saber qué fondo se había revisado. En tu próxima pieza, la evidencia decisiva puede ser una restricción del encargo, una fuente del sistema visual o una reacción que observaste en una prueba. Aprender a pedirla cambia lo que hacés con cada propuesta.

## Lecturas para profundizar

- [A2A Protocol Specification](https://a2a-protocol.org/latest/specification/) Contrastá las operaciones de envío, las tareas interrumpidas y las garantías de idempotencia con la versión que implementes.
- [OpenTelemetry, Traces](https://opentelemetry.io/docs/concepts/signals/traces/) Seguí las relaciones entre tramos, eventos y enlaces para reconstruir un pedido.
- [OpenTelemetry, Context propagation](https://opentelemetry.io/docs/concepts/context-propagation/) Revisá cómo se transporta el contexto al cambiar de proceso y qué precauciones requiere.
- [Google SRE, Implementing SLOs](https://sre.google/workbook/implementing-slos/) Profundizá en la elección de indicadores y las decisiones asociadas al presupuesto de error.
- [React, useEffect](https://react.dev/reference/react/useEffect) Estudiá el ciclo de sincronización y limpieza y los ejemplos de respuestas que llegan fuera de orden.
- [W3C, Understanding Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) Usá los ejemplos para revisar qué cambios de interfaz conviene anunciar sin mover el foco.
