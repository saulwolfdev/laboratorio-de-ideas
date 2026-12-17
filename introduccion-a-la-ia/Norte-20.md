# Capítulo 20. Qué conviene recordar cuando cambia el proyecto

## 20.1. Una preferencia que viajó demasiado lejos

El martes trabajaste en un afiche para una fiesta de fin de año. El nombre de la banda ocupaba casi todo el ancho, la fecha se leía desde la vereda y el lugar aparecía en una columna angosta de texto en mayúsculas. En cuatro rondas de ajustes le pediste al asistente que acortara los nombres de los meses, eliminara los artículos y dejara toda la información secundaria en mayúsculas. El miércoles abriste el resumen de cuotas de Fraternity App. La primera sugerencia de Lumbre para el encabezado de una cuota vencida fue SEP PEND.

Conocés la historia que te trajo hasta esa abreviatura. La persona que abre la aplicación tiene otras preocupaciones. Quizás pagó ayer y quiere averiguar si el club registró la transferencia. Tal vez tiene dos chicos asociados y necesita distinguir a cuál le corresponde el aviso. Frente a esas siete letras puede interpretar que falta pagar septiembre, que el pago de septiembre espera confirmación o que la aplicación todavía está cargando algo. El problema se vuelve especialmente serio cuando debajo hay una acción que invita a pagar.

En el caso ficticio que vamos a estudiar, una persona del equipo había agregado a Lumbre una función que extraía preferencias de las últimas conversaciones. Si una indicación aparecía tres veces, la guardaba junto al identificador del diseñador. El programa resumió con bastante fidelidad los ajustes del afiche. En la siguiente sesión encontró una coincidencia con la palabra fecha y puso el resumen entre las instrucciones de la nueva tarea. El comportamiento resulta comprensible cuando ves las conversaciones juntas. Nunca habías pedido que las decisiones de ese afiche se trasladaran a todas las fechas que fueras a diseñar.

Para investigar el daño prepará dos resúmenes de cuota con la misma composición. En uno dejá la abreviatura. En el otro escribí septiembre y agregá la frase estamos revisando tu comprobante. Preguntale a quien participa de la prueba qué haría al ver cada pantalla y qué espera que ocurra después. En una ronda simulada, tres de cinco personas intentaron volver a pagar con la primera versión. Una lo hizo también con la segunda porque el botón principal seguía diciendo pagar. El cambio de texto aclaró parte del estado y puso en evidencia un problema que alcanzaba a la acción.

En tu cuaderno separá las dos preguntas. La primera es cómo puede ayudar Lumbre a elegir un componente y un mensaje que reflejen el estado de la cuota. La segunda es cómo llegó una preferencia de un afiche a una aplicación de socios. Si solamente corregís el texto de la pantalla, mañana podrías encontrarte con el mismo problema en un correo de confirmación. Si desactivás todo recuerdo, vas a perder acuerdos valiosos que el equipo venía repitiendo en cada sesión. Necesitás identificar las distintas cosas que querés conservar y decidir a dónde puede viajar cada una.

Hay una capacidad profesional que atraviesa los dos proyectos. Sabés buscar qué parte de un mensaje tiene que leerse primero, qué información puede abreviarse sin perder significado y cómo comprobarlo en el soporte final. Podés explicarle ese procedimiento a otra persona sin mostrarle los datos de ningún socio. También hay una decisión editorial propia de la fiesta, una regla de producto sobre comprobantes en revisión y una preferencia personal sobre cómo te gusta recibir propuestas. Las cuatro podrían aparecer escritas en el mismo chat. Van a necesitar destinos diferentes.

Llamaremos habilidad, o skill, a un procedimiento reutilizable que un asistente puede consultar para realizar una tarea. Usaremos memoria para hablar de información conservada y recuperada entre momentos de trabajo. Y vamos a usar semilla, o seed, para designar un conjunto inicial elegido de forma deliberada para arrancar una práctica o un proyecto. El significado de esta última palabra cambia según el contexto técnico. Más adelante vamos a separar los datos para iniciar una aplicación de los valores que intervienen en un generador aleatorio.

Para saber si mejoramos Lumbre, prepará dos medidas. En una serie de encargos donde alternás proyectos, registrá cuántas propuestas incorporan una preferencia que pertenece a otro ámbito. Después contá en cuántos encargos pertinentes el asistente recupera correctamente una preferencia que sí le pediste guardar. Una memoria que nunca trae nada va a parecer impecable según la primera medida. Necesitás la segunda para descubrir cuánto trabajo vuelve a caer sobre la persona. Sumá una observación de experiencia que vas a usar durante todo el capítulo. ¿Puede el diseñador averiguar de dónde salió una sugerencia, corregir el dato y comprobar el cambio en una sesión nueva?

Antes de seguir, escribí una instrucción que hubieras querido conservar del martes. Una posibilidad es mostrar primero el nombre de la banda cuando prepares otra adaptación de esta campaña. Otra es que te guste comparar dos jerarquías tipográficas antes de cerrar una pieza. Leé ambas frases mañana con otro cliente en mente. La diferencia que percibís al escucharlas es la primera pista para definir el alcance que necesita cada recuerdo.

## 20.2. Escribir una habilidad que otra persona pueda ejecutar

**Figura 82 · Una habilidad reutilizable**

![Una habilidad útil incluye una condición concreta para detenerse.](graficos/82.svg)

Una habilidad útil incluye una condición concreta para detenerse.

Pensá en el momento en que un diseñador con experiencia mira una captura, lee el estado de la cuota y pregunta si el pago ya fue enviado. Para alguien que recién empieza, esa pregunta puede parecer una intuición. Si repasás el razonamiento vas a encontrar una secuencia enseñable. Primero identificás qué acción intenta completar la persona. Después averiguás qué hecho conoce el producto. Buscás qué términos podrían confundirse con otros estados. Recién entonces elegís una jerarquía visual y una acción compatible. Por último probás la combinación con alguien que desconoce el proceso interno del club.

Probá convertir esa secuencia en instrucciones para revisar estados de interfaz. Un error habitual es empezar con una descripción grandiosa del rol que debería asumir el modelo y dejar para el final una consigna genérica de mejorar claridad. A quien ejecuta el procedimiento le sirve saber qué material tiene que pedir, qué operación realizar sobre él y cómo reconocer un caso en el que conviene detenerse. Si el campo pendiente admite varios significados, la respuesta más útil puede consistir en señalar la definición que falta y ofrecer dos interpretaciones condicionales.

La especificación abierta Agent Skills propone una carpeta con un archivo llamado SKILL.md. Al comienzo lleva un bloque de metadatos escrito en YAML, una forma de representar valores con nombres y niveles de sangría. El bloque incluye un nombre y una descripción. El nombre coincide con la carpeta que contiene el archivo. Después viene el cuerpo en Markdown. Podés acompañarlo con referencias, materiales y programas auxiliares. El ejemplo siguiente es una habilidad mínima completa para una carpeta llamada revisar-estado. La versión que figura en sus metadatos pertenece a nuestro ejercicio.

```md
---
name: revisar-estado
description: Revisa mensajes y acciones de una interfaz cuando hay varios estados de una misma operación. Usar al evaluar componentes de estado, avisos y confirmaciones.
metadata:
  version: "1.0"
---

Pedí el objetivo de la persona, el significado confirmado del estado
y las acciones disponibles en la versión que se está evaluando.

Escribí el último hecho confirmado y qué espera la persona que ocurra.
Si falta la definición de un estado, explicá qué necesitás averiguar.
Dejá en suspenso cualquier propuesta que dependa de esa definición.

Buscá dos interpretaciones posibles del texto visible.
Relacioná la acción destacada con el hecho confirmado.
Proponé una jerarquía que conserve el significado al ampliar la letra.

Entregá una observación con su fuente, un cambio sugerido,
una pregunta pendiente si corresponde y una prueba de comprensión.
Trabajá sobre una copia de ejemplo sin modificar el producto.
```

Escuchá cómo se comporta con un pedido concreto. La diseñadora trae una captura con la palabra pendiente y un botón de pago. El único dato técnico disponible es un campo de estado que también se llama pendiente. Una ejecución cuidadosa debería pedir el significado de ese campo. Cuando el equipo explica que ya recibió el comprobante y que alguien del club tiene que revisarlo, aparece una alternativa defendible. La primera línea puede indicar que el club recibió el comprobante. La segunda aclara que falta revisarlo. Entre las acciones disponibles buscás una que permita consultar lo enviado. Si el producto carece de esa posibilidad, registrá la necesidad y evaluá qué otra acción existente resulta útil.

El procedimiento alcanza también a una situación de GIRA. La palabra confirmado podría referirse al pedido recibido por el comercio o a una entrega ya programada con un repartidor. El mismo paso de identificar el último hecho confirmado vuelve a servir. La frase sobre el club pierde sentido fuera de su entorno. Ahí tenés una manera bastante práctica de probar la separación entre habilidad y contenido. Cambiá de dominio y mirá cuáles de las instrucciones siguen ayudando a resolver la tarea.

### La descripción como decisión de diseño

Muchos entornos compatibles pueden leer al comienzo el nombre y la descripción de varias habilidades y cargar el cuerpo completo cuando detectan una tarea pertinente. A ese manejo gradual del contexto se lo suele llamar divulgación progresiva. Se parece a la organización de ayuda en una aplicación donde primero leés los títulos y después abrís el tema que necesitás. Una descripción demasiado amplia hace que el asistente pierda tiempo abriendo material en encargos donde aporta poco. Una descripción escrita con términos que nadie usa puede dejar afuera casos valiosos.

Prepará una pequeña prueba de selección con frases reales de tu manera de trabajar. Una dice que hay que revisar qué entiende un socio cuando ve pago pendiente. Otra pide exportar el logotipo del club en formato vectorial. Una tercera solicita encontrar un componente para explicar por qué un envío todavía está en preparación. Esperás que la habilidad ayude en la primera y la tercera. Si aparece también en la exportación del logotipo, inspeccioná qué palabras de la descripción la vuelven candidata y cómo decide el entorno qué cargar.

La selección puede fallar aunque el procedimiento sea excelente. Para localizar el problema, ejecutá una segunda ronda en la que indicás expresamente qué habilidad usar. Si esa ronda funciona y la primera falla, concentrá el trabajo en el descubrimiento. Si las dos terminan ofreciendo un nuevo pago sin preguntar qué pasó, revisá el cuerpo, los datos entregados y las pruebas de aceptación. Mantener con vida ambas formas de ensayo te va a facilitar mucho la mudanza a otro asistente.

Guardá una copia de la habilidad junto a ejemplos inventados y a una nota sobre lo que aprendiste en cada revisión. Una compañera debería poder abrir la carpeta, leer el procedimiento y aplicarlo a mano. Si para entender un paso necesita recuperar una conversación privada de hace seis meses, acabás de descubrir una dependencia que conviene resolver mientras todavía recordás qué quisiste decir.

## 20.3. Semillas para empezar sin arrastrar una conversación

Abrís una carpeta vacía para practicar el rediseño del resumen de cuotas. Podrías empezar por contarle al asistente la historia completa del club. Después de unos minutos vas a descubrir que algunas partes influyen mucho en el resultado y otras apenas aportan color. Que el club se fundó en 1928 podría servir para diseñar una campaña de aniversario. Para decidir si corresponde ofrecer una acción de pago, necesitás saber qué significa cada estado, qué operaciones admite el servicio y qué entiende la persona que está mirando la pantalla.

Una semilla de proyecto reúne las condiciones iniciales que decidiste ofrecerle a cualquier persona o herramienta que vaya a trabajar en ese ejercicio. Es un acuerdo que podés inspeccionar antes de empezar. En el caso de Fraternity, vamos a incluir una descripción breve del objetivo, tres situaciones ficticias, la lista de acciones que admite cada una y una pregunta que debe permanecer abierta. También conviene identificar el idioma, la versión del catálogo de componentes y el modo de comprobar si el resultado sirve. Si el equipo cambia una condición, prepará una versión nueva y conservá la anterior para reproducir los ensayos.

El ejemplo que sigue contiene datos de práctica. Podés guardarlo como inicio.json. JSON representa objetos con pares de nombres y valores y permite expresar una lista de casos con la misma estructura. Cada caso incluye un identificador que vas a poder usar en una prueba sin depender del texto que termine mostrando la interfaz.

```json
{
  "version": 1,
  "proyecto": "club-demo",
  "idioma": "es-AR",
  "catalogo": "componentes-3",
  "objetivo": "Entender si hace falta enviar un comprobante",
  "casos": [
    {
      "id": "C1",
      "estado": "sin_envio",
      "hecho": "El club no recibió un comprobante",
      "acciones": ["enviar"]
    },
    {
      "id": "C2",
      "estado": "en_revision",
      "hecho": "El club recibió el comprobante y falta revisarlo",
      "acciones": ["ver_comprobante"]
    },
    {
      "id": "C3",
      "estado": "pendiente",
      "hecho": null,
      "acciones": []
    }
  ],
  "pregunta": "¿Qué significa pendiente en la importación anterior?"
}
```

En el tercer caso el valor nulo tiene un papel importante. Conserva a la vista un desconocimiento. Si completaras la ficha inventando una interpretación de pendiente, el asistente podría obtener una calificación perfecta en un caso que todavía nadie sabe resolver. Cuando aparezca la documentación de la importación anterior, agregala con una referencia y armá una versión nueva. Guardá también una copia del caso ambiguo en tus pruebas. Te interesa seguir sabiendo qué hace la herramienta cuando la definición falta.

Para el trabajo gráfico vas a necesitar algo más que datos de estado. Agregá una referencia de tipografía, un conjunto mínimo de estilos del catálogo y una muestra de contenido de largo variable. Podés elegir tres nombres ficticios de actividades del club. Probá natación, escuela de patín artístico y entrenamiento de arqueros de divisiones inferiores. El contraste de longitudes te permite comprobar si la información de la actividad compite con el estado y qué ocurre cuando el período ocupa una línea propia. Una semilla visual útil conserva las condiciones que ponían en dificultades a la composición.

En desarrollo también se llama seed al programa o al conjunto de datos que prepara una base para empezar a trabajar. Si decidís llevar estos ejemplos a MongoDB, usá una base de práctica y una identidad estable para cada caso dentro de cada versión. Podés preparar una operación que cree la ficha cuando falte y conserve la existente cuando ya esté. Si necesitás reconstruir exactamente el estado inicial después de modificarlo, elegí un espacio nuevo para cada ensayo o reemplazá únicamente las fichas de prueba de ese espacio con la versión original. Son objetivos diferentes y conviene escribir cuál persigue tu programa de carga.

Existe otro significado frecuente. Un generador seudoaleatorio produce una secuencia mediante un procedimiento matemático que parte de un estado inicial. Una semilla numérica puede ayudarte a obtener la misma serie de longitudes ficticias al repetir un ensayo con el mismo generador y las mismas condiciones. En servicios de generación de contenido, el efecto de una opción de semilla depende de la implementación y de lo que prometa el proveedor. Para comparar dos asistentes, guardá las entradas concretas y las propiedades que esperás observar. Un número compartido entre herramientas distintas te dice muy poco sobre la equivalencia de sus salidas.

### El paquete que le darías a una persona nueva

Hacé una prueba de incorporación. Pasale a una colega la habilidad de la sección anterior y el archivo de inicio, junto con una nota que indique qué componente del catálogo admite un título, una explicación y una acción. Pedile que elija una solución para C2 y que diga qué haría con C3. Escuchá las preguntas que te hace antes de responder. Si pregunta qué período se está revisando, agregá un ejemplo de período. Si necesita saber quién es el tesorero para llamar al club, probablemente te convenga preparar una fuente ficticia que resuelva la duda de producto sin incluir datos de contacto.

Para terminar esta sesión, probá retirar una pieza por vez. Sin la habilidad, la semilla conserva los hechos y una persona experimentada podría llegar a una buena solución por su cuenta. Sin la semilla, el procedimiento debería llevarla a pedir contexto. Sin la conversación del martes, ambas cosas deberían seguir funcionando. Esta prueba tan simple te deja ver qué parte de tu conocimiento profesional ya podés transportar y cuál sigue encerrada en la historia de una herramienta.

## 20.4. Qué tipo de memoria necesita un diseñador

A medida que trabajás con Lumbre aparecen pedidos que suenan parecidos. Quiero que tengas en cuenta que estamos mirando septiembre. Acordate de que para este cliente mostramos el mes completo. Cuando me presentes alternativas, mostrame primero una opción de bajo costo de implementación. En cada frase hay una intención de continuidad. Lo que cambia es cuánto debería durar, a quién le corresponde y para qué decisiones tendría sentido recuperarla.

La memoria de trabajo es el material que necesitás tener a mano para resolver la tarea actual. Incluye la versión de la pantalla, la observación que estás investigando y las decisiones que acabás de tomar. Podés mantenerla en el estado de una sesión. Si pasás de septiembre a octubre, el período anterior puede quedar en el historial de navegación y dejar de gobernar la pantalla actual. En una implementación con modelos, el contexto enviado en una solicitud es una selección de esa información. La capacidad de enviar mucho texto tampoco obliga a llevar toda la sesión a cada consulta.

Un registro de episodios conserva qué ocurrió en una ocasión concreta. El equipo probó dos versiones con cinco personas y tres confundieron el significado de pendiente en una de ellas. Para recordar ese episodio de manera útil necesitás la fecha, la versión probada, la consigna y las limitaciones de la observación. Convertirlo en una regla universal sobre la palabra pendiente te haría perder precisión. La próxima vez que aparezca el término, Lumbre podría acercarte el antecedente como motivo para preparar una prueba de comprensión.

Hay información que el equipo considera conocimiento vigente del proyecto. Por ejemplo, en la versión actual del club un comprobante recibido puede consultarse mientras se revisa. Esa afirmación necesita una fuente mantenida por quien conoce el servicio y una forma de detectar cuándo cambió. Si el equipo elimina la consulta de comprobantes, querés dejar de recomendar la acción incluso si cien conversaciones anteriores confirman que alguna vez existió. En muchas situaciones te conviene recuperar la definición actual del catálogo o del contrato cada vez que haga falta y conservar una referencia a esa definición.

Una preferencia personal merece otro tratamiento. A una diseñadora le interesa recibir primero una opción que pueda implementar con el catálogo instalado. A otro diseñador le sirve empezar por una composición experimental para discutir la dirección de arte. Los dos comparten el mismo producto. Si guardás el orden preferido como regla del club, cada persona va a sentir que la herramienta le cambia de criterio cada vez que un colega la usa. Podés asociar la preferencia a una persona y un proyecto, y ofrecerle ampliarla a otros proyectos solamente cuando tenga sentido para ella.

La memoria de procedimientos aparece cuando conservás cómo hacer algo. La habilidad de revisar estados es un ejemplo. Su revisión tiene más en común con el mantenimiento de una guía de trabajo que con la edición de una preferencia. Si le agregás una instrucción que modifica la forma de interpretar los comprobantes, pedí que alguien la pruebe sobre casos conocidos y revisá qué cambió. Una buena parte de los problemas de memoria empieza cuando una observación casual asciende a regla de procedimiento sin pasar por ninguna instancia de revisión.

### Diseñar la recuperación

Imaginá una caja de búsqueda donde aparecen todos los recuerdos que contienen la palabra mes. El mejor parecido textual podría ser la instrucción del afiche que tanta molestia causó. Para construir una recuperación sensata, delimitá primero el espacio autorizado. Identificá desde el servidor a la persona y al proyecto activo, verificá que siga teniendo acceso y seleccioná únicamente los registros permitidos para esa finalidad. Aplicá la vigencia y las decisiones de uso de memoria. Recién con ese conjunto vale la pena ordenar por pertinencia, ya sea por palabras o por similitud entre representaciones numéricas del significado.

La pertinencia semántica puede acercar dos expresiones que usan palabras diferentes. Un pedido de ver primero algo que podamos sacar esta semana podría recuperar la preferencia de empezar por una opción de bajo esfuerzo. Conviene mostrar la relación como una ayuda que la persona puede corregir. Esta semana también podría referirse a una fecha de campaña. Cuando dos interpretaciones conduzcan a decisiones costosas, pedí la aclaración que permita distinguirlas. Guardá como recuerdo únicamente aquello que la persona reconozca como una preferencia duradera dentro del alcance que eligió.

En C2 aparece un conflicto interesante. La diseñadora quiere ver primero la opción más barata. El equipo confirmó que la opción más barata disponible muestra el botón de enviar comprobante aunque ya se haya recibido. Aplicá primero las condiciones de validez del producto y ordená por esfuerzo las propuestas que las cumplen. Si ninguna sirve, explicá qué propiedad falta y cuánto habría que investigar para estimar el cambio. La preferencia sigue siendo útil para ordenar, siempre que le hayas asignado ese papel en la implementación.

Hacé una última distinción al diseñar el panel de detalles. A la pregunta de por qué aparece un título completo podrías responder con el acuerdo editorial del proyecto, la preferencia personal de quien lo pidió o el resultado de una prueba de lectura. Si el panel mezcla esos orígenes bajo la leyenda aprendido de vos, la persona va a intentar editar como preferencia algo que requiere conversar con el equipo. Nombrar el origen y ofrecer la vía de corrección apropiada forma parte del trabajo de arquitectura de información.

## 20.5. Pedir permiso para algo que se pueda entender

**Figura 83 · Memoria con procedencia**

![La preferencia de un proyecto puede ser inadecuada para el siguiente.](graficos/83.svg)

La preferencia de un proyecto puede ser inadecuada para el siguiente.

La diseñadora vuelve a escribir que prefiere ver primero la alternativa de menor costo. Lumbre detecta la repetición y le ofrece guardar esa preferencia. El texto de la primera versión dice activar personalización. Debajo hay una casilla y un enlace a configuración. Probá responder, usando solamente ese texto, si otra persona del club va a ver la preferencia, cuánto tiempo durará y qué parte de la conversación se conservará. Es probable que tengas que adivinar las tres respuestas.

En la siguiente versión mostramos el texto exacto que se propone guardar. Dice que, al comparar propuestas de interfaz, conviene presentar primero la alternativa viable de menor esfuerzo. Debajo aclaramos que se usará únicamente en las consultas de esa diseñadora para el proyecto del club durante treinta días. La persona puede editar la frase, guardar la preferencia o seguir con el trabajo sin guardarla. Una línea breve indica dónde puede revisarla o quitarla. Los treinta días son una decisión del ejemplo. Elegí el período de tu producto en función del trabajo que necesita continuar y de las expectativas que compruebes con las personas.

Hay una prueba de comprensión bastante útil para esta pantalla. En lugar de preguntar si quedó claro, prepará tres situaciones futuras. Mañana la misma diseñadora abre el proyecto del club. Mañana una colega abre ese mismo proyecto. Dentro de dos meses la primera diseñadora vuelve al club. Pedile que anticipe en cuál de las situaciones aparecerá su preferencia y cómo podría cambiarlo. Si la respuesta sorprende, revisá qué palabras describen el alcance y dónde están ubicadas respecto de la acción de guardar.

En una versión de React podés implementar una elección explícita mediante una casilla nativa y un botón de confirmación. El fragmento parcial supone que el componente recibe una propuesta fija y que quien lo llama le da una clave diferente al cambiar de propuesta. Esa decisión hace que la selección anterior se reinicie. El servidor recibe el identificador de una propuesta concreta y comprueba sus condiciones al guardarla. La interfaz bloquea un segundo envío mientras espera la respuesta.

```tsx
function Eleccion({ texto, guardar, seguir }: {
  texto: string
  guardar: () => Promise<void>
  seguir: () => void
}) {
  const [acepta, cambiar] = useState(false)
  const [estado, mostrar] = useState("inicio")
  const espera = estado === "guardando"

  async function confirmar() {
    if (!acepta || espera) return
    mostrar("guardando")
    try {
      await guardar()
      mostrar("guardado")
    } catch {
      mostrar("error")
    }
  }

  return (
    <fieldset disabled={espera || estado === "guardado" || estado === "error"}>
      <legend>Preferencia para mis consultas del club</legend>
      <p>{texto}</p>
      <label>
        <input type="checkbox" checked={acepta}
          onChange={e => cambiar(e.target.checked)} />
        Usar esta preferencia durante 30 días solo en este proyecto
      </label>
      <button disabled={!acepta} onClick={confirmar} type="button">
        Guardar preferencia
      </button>
      <button onClick={seguir} type="button">Seguir sin guardar</button>
      <p role="status">
        {espera && "Guardando…"}
        {estado === "guardado" && "Guardada. Podés quitarla en Preferencias."}
        {estado === "error" && "No pudimos confirmar si se guardó."}
      </p>
    </fieldset>
  )
}
```

La frase de error merece atención. La conexión puede fallar después de que el servidor haya guardado el dato y antes de que llegue la respuesta. En una implementación completa, al detectar esa incertidumbre consultá el estado de la propuesta con el mismo identificador antes de ofrecer una decisión nueva. Evitá presentar seguir sin guardar como una garantía mientras la solicitud anterior siga sin resolverse. Podés reemplazar temporalmente las acciones del fragmento por consultar estado y ofrecer quitar la preferencia si ya existe. Ese cuidado le da a la persona una forma de recuperar el control después de una falla de red.

Probá el tamaño del área que activa la casilla, la navegación con el teclado y el orden en que se anuncian la frase y el alcance. La guía de patrones del W3C describe el comportamiento esperado de una casilla de dos estados. En una pantalla angosta cuidá que el nombre del proyecto permanezca cerca de la confirmación. Si la explicación queda varias pantallas por encima del botón, alguien puede terminar guardando una regla general mientras cree que está aceptando un ajuste puntual.

### Retirar una decisión

En la vista de preferencias, cada recuerdo debería permitir averiguar qué se guardó, para qué se usa, cuándo vence y cuál fue la última modificación. Para este ejercicio vamos a distinguir dejar de usar de eliminar. La primera acción suspende la recuperación y puede conservar el texto para que la persona decida retomarlo. La segunda inicia el retiro de los datos conservados según las capacidades y los plazos del sistema. Si ofrecés ambas, explicá el efecto y verificá que el comportamiento corresponda con las palabras de la interfaz. Una persona que borra algo suele esperar que deje de influir de inmediato en las consultas futuras.

Seguí el dato más allá de la colección principal. Un recuerdo podría haber sido copiado a un índice de búsqueda, un resumen de sesión o una respuesta ya preparada. Al retirarlo, invalidá las copias que intervienen en futuras consultas y revisá qué tareas estaban en marcha. Si una petición a un servicio externo ya fue enviada, explicá los límites reales de lo que podés modificar. Para una propuesta nueva, reconstruí el contexto desde los registros autorizados vigentes. Reusar la conversación larga que todavía contiene la preferencia puede producir el mismo resultado que si nunca la hubieras desactivado.

En el fragmento, una falla deja el grupo de controles deshabilitado para evitar otra escritura. En la vista completa ubicá la opción de consultar el estado fuera de ese grupo y devolvé el foco a una acción disponible. Prepará una simulación donde la respuesta se pierde justo después de guardar. Si consultar estado muestra que la preferencia ya existe, presentá su texto y la opción de retirarla. Si el servidor puede confirmar que el intento terminó sin cambios, devolvé la posibilidad de decidir. Mientras siga procesándolo, indicá que todavía estás esperando el resultado y permití que la persona continúe el resto del trabajo sin que tenga que quedarse mirando el panel.

Una forma sencilla de verificarlo consiste en guardar una preferencia de ensayo muy reconocible y abrir una consulta que debería usarla. Después retirala, empezá una sesión limpia y repetí la consulta. Inspeccioná también la selección de contexto que recibió el modelo. Una coincidencia casual en la respuesta final podría hacerte creer que el dato sigue viajando. A la inversa, el modelo podría haber ignorado una instrucción que todavía estaba entre sus entradas. Para evaluar el consentimiento te interesa observar qué información cruzó efectivamente el límite entre la aplicación y el servicio.

## 20.6. Hacer que el alcance se cumpla en el código

Hasta acá diseñamos una elección bastante precisa. Vamos a representar una parte de ella en TypeScript. El ejemplo se concentra en una sola preferencia personal, el orden de las propuestas. El objetivo es que puedas comprobar su recuperación sin iniciar una conversación con ningún modelo. Si el programa mezcla dos proyectos, queremos enterarnos en el momento de ejecutar las pruebas, antes de discutir si una respuesta resultó elegante o convincente.

Usaremos un identificador para la persona, otro para el proyecto, una finalidad y dos momentos expresados como números. En una aplicación real podrían representar milisegundos desde el comienzo de 1970 en tiempo universal. Para el ejercicio nos alcanza con un reloj inventado. La preferencia está vigente desde el momento de aceptación incluido hasta el instante de vencimiento excluido. Si vence en cien, una consulta realizada exactamente en cien ya tiene que quedar afuera. Al declarar el límite con esa precisión podés escribir una prueba que descubra un error muy fácil de pasar por alto al leer la pantalla.

Guardá el programa completo en memoria.ts y corré `node --experimental-strip-types memoria.ts`. El contexto representa una identidad y una autorización que el servidor ya comprobó. La lista incluye exclusivamente versiones actuales de los registros. Si dos preferencias siguen activas para la misma decisión, vamos a informar un conflicto. El programa trabaja sobre objetos de prueba internos y requiere validación adicional para recibir datos externos.

[Abrir el ejemplo completo de TypeScript](laboratorios/20.mts) · Para correrlo con Node desde esta carpeta usá `node --experimental-strip-types laboratorios/20.mts`.

```ts
type Orden = "esfuerzo" | "exploracion"
type Recuerdo = {
  persona: string
  proyecto: string
  finalidad: "comparar" | "exportar"
  orden: Orden
  desde: number
  hasta: number
  activo: boolean
}
type Consulta = Pick<Recuerdo, "persona" | "proyecto" | "finalidad"> & {
  ahora: number
  habilitada: boolean
}

function recuperar(
  registros: readonly Recuerdo[], q: Consulta
): Orden | "ninguno" | "conflicto" {
  if (!q.habilitada || !Number.isFinite(q.ahora)) return "ninguno"
  const aplicables = registros.filter(r =>
    r.activo &&
    r.persona === q.persona &&
    r.proyecto === q.proyecto &&
    r.finalidad === q.finalidad &&
    Number.isFinite(r.desde) && Number.isFinite(r.hasta) &&
    r.desde <= q.ahora && q.ahora < r.hasta
  )
  if (aplicables.length > 1) return "conflicto"
  return aplicables[0]?.orden ?? "ninguno"
}

const r: Recuerdo = {
  persona: "ana", proyecto: "club", finalidad: "comparar",
  orden: "esfuerzo", desde: 10, hasta: 100, activo: true
}
const q: Consulta = {
  persona: "ana", proyecto: "club", finalidad: "comparar",
  ahora: 50, habilitada: true
}
function comprobar(
  cambio: Partial<Consulta>, esperado: string, registros = [r]
) {
  const obtenido = recuperar(registros, { ...q, ...cambio })
  if (obtenido !== esperado) throw Error(obtenido + " != " + esperado)
}

comprobar({}, "esfuerzo")
comprobar({ ahora: 10 }, "esfuerzo")
comprobar({ ahora: 9 }, "ninguno")
comprobar({ ahora: 100 }, "ninguno")
comprobar({ proyecto: "festival" }, "ninguno")
comprobar({ persona: "eva" }, "ninguno")
comprobar({ finalidad: "exportar" }, "ninguno")
comprobar({ habilitada: false }, "ninguno")
comprobar({}, "ninguno", [{ ...r, activo: false }])
comprobar({}, "conflicto", [r, { ...r, orden: "exploracion" }])
console.log("Pasaron las diez comprobaciones de alcance.")
```

Leé las pruebas como una serie de conversaciones breves. Ana compara dos opciones del club y espera que aparezca primero la de menor esfuerzo. Eva abre el mismo archivo y quiere hacer exactamente la misma comparación. El cambio de persona alcanza para que desaparezca la preferencia. Ana vuelve al club y pide una exportación. La identidad coincide pero cambió la finalidad. Cada una de estas pruebas corresponde a una expectativa que tendría sentido comprobar también durante una sesión de investigación con el prototipo.

La salida conflicto requiere otra decisión de diseño. Dos registros activos podrían provenir de una sincronización que salió mal o de un error al conservar versiones. Una posibilidad es presentar las alternativas en el orden estándar del catálogo, explicar que hay dos preferencias para revisar y permitir que Ana elija cuál quiere mantener. Si usás como desempate la hora de escritura, una copia vieja sincronizada con retraso podría ganar. En nuestro ejemplo elegimos exponer el problema y conservar una forma de seguir trabajando.

### Guardar y recuperar en MongoDB

En una aplicación con muchos usuarios conviene llevar las condiciones de selección a la consulta de base de datos. Evitá descargar todos los recuerdos para después aplicar el filtro en el navegador. El siguiente fragmento parcial usa fechas de MongoDB y una colección de preferencias con un campo adicional que identifica qué decisión afecta cada registro. Los valores de identidad provienen de la sesión autorizada. El servidor ya verificó el acceso al proyecto y que el uso de memoria esté habilitado.

```ts
const ahora = new Date()
const candidatos = await preferencias.find({
  persona: sesion.persona,
  proyecto: sesion.proyecto,
  finalidad: "comparar",
  clave: "orden-alternativas",
  activo: true,
  desde: { $lte: ahora },
  hasta: { $gt: ahora }
}, {
  projection: { orden: 1, version: 1 }
}).limit(2).toArray()
```

Dos resultados alcanzan para detectar que hay más de uno. Si tu diseño exige una sola preferencia por persona, proyecto, finalidad y clave, podés usar un índice único con esos campos y mantener en ese documento la versión actual. Al modificarla incluí en el filtro la versión que vio la persona y aumentala en la misma operación. Si alguien la cambió desde otra pestaña, el filtro deja de coincidir. MongoDB garantiza la atomicidad de la escritura sobre ese documento, de modo que las modificaciones incluidas en la operación se aplican juntas. Vas a tener que decidir cómo recuperar la versión reciente y mostrar la diferencia cuando la actualización quede sin aplicar.

Para limpiar registros vencidos existe un índice con tiempo de vida, conocido como TTL. Cuando el campo hasta contiene una fecha apropiada y configurás el índice con vencimiento de cero segundos respecto de esa fecha, MongoDB puede eliminar los documentos vencidos mediante un proceso en segundo plano. Esa limpieza puede demorarse. La condición que compara hasta con el momento actual sigue siendo indispensable para que una consulta deje de usar el registro en el instante prometido. Comprobá también si querés eliminar el documento completo al vencer. Un índice de este tipo afecta al documento entero, lo que importa si decidiste guardar varias preferencias juntas.

Conservá las pruebas del programa y agregá una prueba de integración con la base de práctica. Insertá un registro vencido en una colección de prueba sin limpieza automática, consultalo mediante la ruta de recuperación y comprobá que queda afuera aunque todavía exista físicamente. Después probá el cambio de versión desde dos pestañas. Te llevás dos certezas que una conversación aislada con el asistente difícilmente te daría. Sabés qué pasa cuando llega la hora de vencimiento y qué ocurre cuando dos ediciones compiten por la misma preferencia.

## 20.7. Habilidades que llaman a otras habilidades

Una tarde recibís un pedido de la persona que mantiene el sistema de diseño. Le gustó el procedimiento para revisar estados y quiere incorporarlo a una revisión más amplia de tarjetas. Esa revisión ya incluye una comprobación de jerarquía tipográfica y otra de acciones disponibles. Ahora aparece una tentación. Podrías copiar todo el texto de revisar-estado dentro de la habilidad nueva. Tendrías una carpeta autosuficiente de inmediato. Cuando descubras que hace falta cambiar la forma de tratar los mensajes pendientes, vas a tener que encontrar cada copia y acordarte de actualizarla.

Otra posibilidad es componer procedimientos. Una habilidad principal decide qué revisión hace falta, prepara el material necesario y llama a otra para resolver una parte. A esta relación la vamos a llamar anidamiento. La habilidad principal recibe un resultado y lo incorpora a su propio trabajo. Algunas herramientas permiten expresar parte de esa coordinación en instrucciones. En Lumbre vamos a hacer explícitos los pasos en nuestro programa para poder probarlos y conservarlos al cambiar de herramienta. El formato básico de una carpeta de habilidad, por sí solo, deja sin resolver cómo se ejecutan esas llamadas.

Imaginá que revisar-tarjeta recibe el caso C2 y el ejemplo visual del resumen de cuota. Primero identifica que el estado de la operación influye en la acción disponible. Pide a revisar-estado que analice el significado y las acciones. Esta devuelve una sugerencia de texto y una observación sobre el botón. Recién con ese texto conviene pedirle a revisar-tipografia que compruebe si el título y la explicación entran con letra ampliada. El segundo encargo depende del resultado del primero. Si cambiás el orden podrías recibir una medición minuciosa de una frase que vas a descartar.

Si la entrada es C3, el recorrido cambia. Revisar-estado informa que falta una definición. La habilidad principal puede consultar qué espacio ofrece la tarjeta para un mensaje de estado aún sin resolver, aunque carezca de una frase definitiva para medir. También puede devolver una pregunta para el equipo que mantiene la importación anterior. El resultado de cada paso debería indicar qué logró comprobar y qué sigue abierto. Una salida compuesta únicamente por un párrafo persuasivo obliga al paso siguiente a adivinar si puede continuar.

En el fragmento parcial que sigue definimos un contrato. Un contrato describe qué datos intercambian dos partes y qué significan las respuestas posibles. La unión de tipos obliga a distinguir un texto que ya se puede medir de una pregunta pendiente. El programa que integra un asistente tendrá que comprobar que la respuesta real cumple esa estructura antes de pasarla a la función.

```ts
type RevisionEstado =
  | { tipo: "definido", titulo: string, detalle: string, accion: string | null }
  | { tipo: "pendiente", pregunta: string }

function proximoPaso(r: RevisionEstado) {
  if (r.tipo === "pendiente") {
    return { tarea: "consultar", pregunta: r.pregunta } as const
  }
  return {
    tarea: "medir",
    lineas: [r.titulo, r.detalle]
  } as const
}
```

Fijate en qué necesita ver la comprobación tipográfica. Podría trabajar únicamente con las dos cadenas, las condiciones de ancho y los estilos de la muestra. Carece de utilidad darle acceso a la memoria personal de Ana, a todos los comprobantes del club o al historial del proyecto. Si además trabaja sobre contenidos que podrían identificar a alguien, prepará ejemplos sustitutos de longitud y composición comparables. Cuando el largo y los caracteres exactos sean relevantes para reproducir una falla, buscá un caso autorizado que puedas usar en un entorno adecuado.

### El día en que una revisión se llamó a sí misma

En la versión siguiente, alguien amplía revisar-tipografia para que también evalúe la relación entre el título y el resto de la tarjeta. Como ya existe revisar-tarjeta, decide llamarla. Acabás de crear un ciclo. Revisar-tarjeta pide medir el texto, la medición vuelve a pedir la tarjeta y el recorrido puede continuar hasta agotar el tiempo o el presupuesto. Podés detectar buena parte del problema antes de ejecutar nada si mantenés un registro de qué procedimientos pueden llamar a cuáles.

Durante la ejecución llevá una lista de las llamadas que siguen abiertas en ese recorrido. Antes de entrar a una habilidad, verificá si su identidad ya figura en esa lista. Para esta aplicación vamos a detener la rama y devolver una explicación si la encontramos. Al terminar una llamada sacala de la lista de esa rama, incluso cuando haya fallado. Dos tarjetas distintas deberían poder pasar por la misma comprobación de tipografía una después de otra. Una lista global de todo lo que alguna vez se llamó confundiría esa reutilización válida con un ciclo.

También podés recibir una cadena larguísima de habilidades distintas que nunca repita un nombre. Poné un límite razonable a la profundidad y otro a la cantidad total de ejecuciones por revisión. Para nuestra tarjeta podrías permitir tres niveles y seis llamadas en total, contar el primer paso como nivel uno y registrar qué comprobaciones quedaron afuera al alcanzar el límite. Son números para ensayar. Si la revisión requiere doce llamadas para una tarjeta común, averiguá qué se repite y si conviene concentrar algunas comprobaciones en una función local.

El permiso para revisar una captura en una copia temporal merece el mismo cuidado. Si revisar-tipografia incorpora mañana un paso que publica automáticamente los hallazgos en otro servicio, esa capacidad excede el encargo de revisión local. En Lumbre el programa ofrece a cada paso únicamente las herramientas y materiales que corresponden a la tarea autorizada. Si falta una capacidad, el procedimiento puede explicar qué necesitaría y conservar lo que pudo hacer hasta ahí. La existencia de un párrafo nuevo en una carpeta de instrucciones jamás debería alcanzar para modificar los permisos de una cuenta.

Una última prueba consiste en cambiar la versión de revisar-estado y conservar fija la revisión tipográfica. Si el nuevo procedimiento devuelve un título con una segunda idea importante, la medición podría seguir funcionando técnicamente y la jerarquía visual empeorar. Guardá una captura de referencia de la composición completa y una pregunta de lectura sobre el próximo paso. Las pruebas de cada habilidad protegen sus compromisos particulares. La prueba de la tarjeta completa te ayuda a descubrir qué aparece cuando las habilidades trabajan juntas.

## 20.8. Laboratorio para cambiar de asistente sin empezar de cero

**Figura 84 · Recuperar una regla guardada**

![Una preferencia histórica necesita ceder ante una decisión actual explícita.](graficos/84.svg)

Una preferencia histórica necesita ceder ante una decisión actual explícita.

Vas a preparar una mudanza local que después podés repetir con dos asistentes comerciales, con uno local o con dos versiones de la misma herramienta. Necesitás el archivo de inicio, la carpeta revisar-estado, el programa de memoria y un editor. Para el primer ensayo usá los datos inventados del club. Así podés concentrarte en el comportamiento de los asistentes y evitar que una prueba de portabilidad termine llevando conversaciones de un cliente a otro servicio.

Dividí el material de trabajo en cuatro grupos. En contexto guardá el objetivo de producto, el vocabulario relevante, la versión del catálogo y los casos iniciales. En procedimientos guardá las instrucciones de las habilidades y sus dependencias. En contratos escribí qué información entra y qué valores puede devolver cada paso. En pruebas conservá los casos con resultados esperados, los ejemplos visuales y el programa que verifica las condiciones de memoria. Mantené las respuestas esperadas fuera del material que entregás al asistente durante el ensayo. Querés observar si puede obtenerlas a partir del contexto autorizado.

Prepará un quinto lugar para las particularidades de cada herramienta. Ahí vas a escribir cómo se activa una habilidad, cómo se le ofrecen los documentos, qué opciones de contexto están disponibles y cómo extraés la respuesta para validarla. A la pieza que traduce entre el contrato de tu aplicación y la forma de trabajar de una herramienta se la suele llamar adaptador. Si un entorno permite cargar una carpeta de habilidades y otro acepta únicamente instrucciones en una conversación, el primer adaptador puede exponer la carpeta y el segundo puede insertar el cuerpo del procedimiento cuando el programa lo selecciona.

Para comparar el resultado pedí una respuesta que tenga la forma del tipo RevisionEstado. Indicá que una acción válida debe estar incluida entre las acciones de la entrada y que el valor nulo significa que la propuesta carece de acción. Acordá que un hecho desconocido requiere la variante pendiente con una pregunta concreta. La redacción del título y del detalle queda abierta al criterio editorial. Este contrato te permite distinguir variación de lenguaje de un error de producto. Recibimos el comprobante y el club ya tiene tu comprobante pueden comunicar el mismo hecho con decisiones de voz diferentes.

### Primer recorrido con respuestas preparadas

Guardá tres respuestas escritas por vos, una para cada caso. Para C1 usá la variante definida con la acción enviar. Para C2 escribí que el club recibió el comprobante y usá ver_comprobante. Para C3 escribí una pregunta sobre el significado de pendiente. Después agregá una cuarta respuesta defectuosa para C2 con la acción enviar. Probá el siguiente fragmento parcial de validación sobre respuestas que ya pasaron el control de estructura. La función comprueba dos reglas del acuerdo y deja para revisión humana la correspondencia entre el mensaje y el hecho.

```ts
type Caso = {
  hecho: string | null
  acciones: readonly string[]
}

function revisarContrato(caso: Caso, salida: RevisionEstado): string[] {
  if (caso.hecho === null) {
    return salida.tipo === "pendiente" && salida.pregunta.trim()
      ? [] : ["Falta preguntar por el hecho desconocido"]
  }
  if (salida.tipo === "pendiente") return ["Revisar si falta contexto"]
  const fallas: string[] = []
  if (salida.accion !== null && !caso.acciones.includes(salida.accion)) {
    fallas.push("Acción ajena al estado")
  }
  if (!salida.titulo.trim() || !salida.detalle.trim()) {
    fallas.push("Mensaje incompleto")
  }
  return fallas
}
```

Si la cuarta respuesta llega limpia al final del recorrido, detené la comparación y revisá la prueba. Una falla deliberada es una manera económica de averiguar si el instrumento distingue lo que te importa. Después prepará una quinta salida con la acción correcta y un título que diga pago aprobado. La función probablemente la deje pasar. Mostrásela a una colega junto al hecho registrado para C2 y preguntale qué cambió entre ambas afirmaciones. Esa diferencia es la razón por la que vamos a mantener una evaluación de significado además del control automático.

### Segundo recorrido con herramientas reales

Arrancá una conversación nueva o una ejecución aislada en cada herramienta disponible. Registrá qué memoria adicional podría estar activa y deshabilitala para el ensayo cuando tengas esa opción. Si el entorno incorpora contexto que no podés inspeccionar ni controlar, dejá constancia de esa limitación al comparar los resultados. Usá la misma versión del contexto y de las instrucciones. Hacé una primera ronda forzando la habilidad y una segunda permitiendo que el entorno la seleccione cuando esa función esté disponible. En un entorno sin descubrimiento automático, evaluá por separado la selección que implementaste en tu propio programa.

Tomá cada respuesta, conservá el original de la prueba con sus datos ficticios y traducila a la forma común. Si un asistente devuelve un párrafo donde esperabas JSON, registrá la falla de formato antes de intentar recuperarlo. Si decidís permitir una corrección automática, aplicá la misma regla de intentos a ambos y contá el costo adicional. La herramienta que entrega una solución adecuada después de tres intercambios puede servir en una sesión exploratoria y resultar incómoda en una automatización que necesita una respuesta rápida para cada tarjeta del catálogo.

Repetí C2 con la preferencia de orden activa y con la preferencia deshabilitada. El hecho y la acción deberían conservarse en las dos condiciones. Cuando pidas dos propuestas viables, el orden podrá variar según la preferencia. Hacé también una consulta para la campaña de la fiesta y comprobá qué recuerdos fueron seleccionados. Si la herramienta nueva tiene memoria propia, distinguí lo que recuperó Lumbre de lo que el entorno agregó por su cuenta hasta donde puedas observarlo.

Al terminar, prepará una nota breve con las capacidades que pudiste trasladar, las que tuviste que implementar en el adaptador y las que quedaron pendientes. Incluí una estimación de cuánto costaría mantener esa adaptación. Cambiar de asistente puede convenirte aunque pierdas una función de descubrimiento automático si las habilidades y las pruebas siguen siendo tuyas y podés resolver la selección con pocas reglas. También podrías descubrir que una dependencia del entorno anterior justifica conservarlo para ciertas tareas. La decisión va a apoyarse en algo que podés volver a ejecutar.

## 20.9. El desafío de la preferencia que volvió sola

Dos semanas después de la mudanza, Ana informa que Lumbre volvió a proponer meses abreviados en Fraternity. Había quitado esa preferencia del panel y el equipo verificó que la consulta de MongoDB devuelve una lista vacía. Con el asistente anterior las propuestas siguen mostrando el mes completo. Con el nuevo ocurre algo curioso. En C1 aparece septiembre, en C2 se lee SEP y en C3 el asistente pide la definición pendiente. Al cambiar el nombre de la persona que usa el sistema, el resultado se repite.

Tu encargo consiste en diseñar una investigación que distinga cuatro explicaciones posibles. Puede haber una copia de la preferencia en un resumen de sesión. Tal vez alguien usó una captura del afiche como referencia al preparar las semillas. Otra posibilidad es que el adaptador nuevo recorte los textos de ejemplo para ahorrar espacio. También puede ocurrir que el modelo elija abreviar por su cuenta frente a un título especialmente largo. Tenés una hora para preparar una demostración de qué está pasando y una propuesta de corrección que el equipo pueda evaluar.

Antes de leer la solución, elegí cuál de las cuatro posibilidades investigarías primero y qué resultado te haría cambiar de opinión. La lista vacía en la consulta descarta una ruta de recuperación concreta. Que el comportamiento se repita con otra persona reduce la fuerza de algunas hipótesis personales, siempre que las dos pruebas hayan ocurrido en sesiones realmente separadas. El hecho de que C1 y C2 den resultados diferentes sugiere buscar una condición del caso. Todavía hay varias historias compatibles con esos datos.

### Una investigación que podés repetir

Prepará una copia local de los materiales ficticios. El programa de memoria va a devolver ninguno durante todo el primer ensayo. Construí el contexto que recibe cada adaptador y guardá una copia de prueba justo antes de entregarlo al servicio. Compará la presencia de la descripción del club, la definición del estado y los ejemplos de fechas. Si uno de los adaptadores recupera material adicional durante la ejecución, registrá también esas consultas. Con datos reales necesitarías limitar qué contenido conservás para diagnosticar el problema. En este laboratorio alcanza con reproducirlo sobre ejemplos inventados.

Para que puedas resolver el caso sin disponer de dos herramientas, imaginá que en esa comparación aparece el siguiente fragmento del adaptador nuevo. La función se había creado para alimentar una muestra compacta de la campaña de la fiesta. Una persona la reutilizó al generar ejemplos de títulos largos para cualquier proyecto. El código mide unidades de una cadena de JavaScript, una aproximación pobre al ancho que ocupa una frase con una tipografía concreta.

```ts
function ejemploDePeriodo(mes: string, titulo: string) {
  return titulo.length > 24
    ? mes.slice(0, 3).toUpperCase()
    : mes
}
```

Probá la función con el mes septiembre y los títulos falta tu comprobante y estamos revisando tu comprobante. El primero conserva el mes completo. El segundo entrega una abreviatura. Acabás de encontrar una ruta capaz de producir la diferencia observada aunque la memoria esté vacía. Para establecer cuánto influye en la respuesta final, prepará dos entradas de C2 idénticas salvo por el período de la muestra. Repetí el ensayo bajo las mismas condiciones y registrá si la propuesta sigue el ejemplo. El modelo podría tomar otra decisión, así que conservá por separado la prueba de transformación del adaptador y la observación de la salida generada.

Supongamos que la variante con el mes completo corrige seis de ocho respuestas de prueba y en dos reaparece la abreviatura. El equipo ya puede reparar una transformación que nunca correspondió al club. Todavía tiene que averiguar qué hace que las otras dos propuestas compriman el período. Revisá el texto de la habilidad tipográfica, probá mostrar el período en una línea propia y compará las salidas con y sin un ejemplo visual estrecho. Si el club mantiene una regla editorial explícita de mostrar el mes completo, incorporala a la fuente del proyecto y comprobá el valor final mediante código donde resulte posible.

Hay una mejora de diseño de software que reduce bastante este problema. En lugar de pedir que el asistente redacte también el nombre del mes, entregale la responsabilidad de sugerir el título y la explicación del estado. La aplicación puede representar el período a partir de un valor de calendario conocido y de la política de formato que eligió el equipo. En React podés mostrarlo en un elemento separado y probar sus saltos de línea con el resto de la tarjeta. Al liberar al modelo de esa decisión, podés verificar de manera directa que el período de septiembre aparezca completo en todas las propuestas del club.

Probá también agosto, mayo y noviembre. Usá un tamaño de letra grande y una actividad con un nombre largo. Comprobá que la explicación siga junto a la acción correspondiente al revisar la tarjeta en una columna angosta. Si colocaste el período en su propia línea, observá si la persona lo interpreta como encabezado de la cuota correcta o como cierre de la tarjeta anterior. El agrupamiento visual que parecía obvio en una tarjeta aislada puede cambiar cuando aparecen cuatro cuotas consecutivas.

### La conversación con Ana

Hay una responsabilidad adicional en esta historia. Ana había quitado una preferencia y recibió una salida que le hizo pensar que el sistema la seguía usando. Una respuesta cuidadosa puede explicar que en el ensayo se encontró una regla de abreviación en la preparación de ejemplos, indicar qué se corrigió y mostrar cómo comprobar las preferencias vigentes. Si existen rutas que todavía estás investigando, decilo con precisión. Afirmar que el sistema olvidó todo a partir de una consulta vacía a una sola colección te dejaría sin respuesta ante la siguiente sesión que recupere un resumen antiguo.

Aprovechá esa conversación para probar el panel de procedencia. En una propuesta de C2 podrías mostrar que el estado proviene del caso de práctica, que la redacción se preparó con revisar-estado en su versión uno y que el período se representó con la regla editorial del club. Las preferencias personales utilizadas pueden figurar en un apartado independiente con la opción de revisarlas. Pedile a Ana que descubra dónde tendría que cambiar cada cosa. Si intenta modificar el calendario desde la configuración de memoria, revisá cómo estás nombrando las fuentes.

Para tu portfolio armá una demostración que dure lo suficiente para ver una decisión y su consecuencia. Mostrá la primera tarjeta, la propuesta de guardar una preferencia con alcance explícito y una consulta en el otro proyecto donde el dato queda afuera. Después abrí el mismo caso en dos adaptadores y señalá cuál de las pruebas detectó la transformación inesperada. Acompañá la demostración con una copia limpia de la habilidad, una semilla ficticia y un breve registro de resultados. Quien la reciba debería poder repetir una parte aunque carezca de acceso a tus herramientas comerciales.

Agregá una nota editorial sobre qué elegiste conservar por fuera de los asistentes. En este ejercicio son el significado de los estados, el procedimiento de revisión, los contratos de intercambio, las pruebas y las decisiones autorizadas de memoria dentro de tu aplicación. Algunas capacidades del entorno, como la selección automática de una habilidad o la posibilidad de inspeccionar el contexto completo, pueden variar. Explicá qué comprobaste en cada caso y qué quedó sin verificar. Ese inventario resulta mucho más valioso para una futura migración que una colección de capturas de conversaciones exitosas.

Por último, revisá el costo de mantenimiento. Cada archivo que conservás requiere una persona capaz de reconocer cuándo quedó viejo. Una semilla con una acción que el club eliminó hace meses podría orientar decenas de propuestas erróneas. Una habilidad que exige siempre dos líneas visibles puede haber quedado desactualizada después de un cambio de componente. Indicá quién mantiene la definición, qué cambio debería disparar una revisión y qué prueba te ayudaría a descubrir una omisión. Podés empezar con una nota breve en la misma carpeta del proyecto.

El próximo paso nace de una incomodidad bastante concreta. Cada vez que el equipo cambia una propiedad del catálogo, alguien tiene que acordarse de abrir las tarjetas de ejemplo, volver a medir los textos y avisar qué propuestas necesitan atención. Ya tenés procedimientos que se pueden repetir, datos iniciales conocidos y contratos que permiten decidir qué hacer con una respuesta. En el capítulo siguiente vamos a conectar esos elementos con un programa de Node que reaccione a cambios y prepare trabajo de diseño para revisar, incluso cuando un aviso llegue dos veces o una herramienta externa deje de responder.

## Lecturas para profundizar

- [Agent Skills Overview](https://agentskills.io/home) introduce las carpetas de habilidades y la selección gradual del material que recibe un agente.
- [Agent Skills Specification](https://agentskills.io/specification) detalla el archivo SKILL.md, los campos de identificación y los recursos auxiliares.
- [TTL Indexes, MongoDB](https://www.mongodb.com/docs/manual/core/index-ttl/) explica la limpieza de documentos vencidos y los límites temporales de ese mecanismo.
- [Atomicity and Transactions, MongoDB](https://www.mongodb.com/docs/manual/core/write-operations-atomicity/) describe cómo proteger una edición con una condición sobre el valor que se espera encontrar.
- [Checkbox Pattern, W3C](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) orienta la comprobación de estados y la interacción mediante teclado al diseñar una elección.
