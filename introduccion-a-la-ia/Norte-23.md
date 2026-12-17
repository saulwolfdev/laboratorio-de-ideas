# Capítulo 23. La respuesta favorita perdió la prueba

## 23.1. Ocho personas eligieron la misma pantalla

Te propongo que juegues un rato el papel de quien tiene que aprobar una entrega. El equipo de Lumbre acaba de preparar dos versiones de su asistente para encontrar, evaluar y reutilizar componentes de un sistema de diseño. En la primera, cada recomendación aparece en una ficha compacta con un nombre, una condición de uso y un enlace a la documentación. En la segunda, la ficha incluye una vista previa a todo color, una explicación en lenguaje cotidiano y un ejemplo listo para copiar. En una comparación ficticia, ocho de diez participantes prefirieron la segunda. Queda presupuesto para mantener una sola versión. ¿Cuál elegirías?

Guardá tu respuesta. Ahora vamos al escritorio de Abril, una de esas ocho personas. Tiene que diseñar para GIRA el seguimiento de un pedido de comida que ya superó el horario prometido. El local avisó que hay una demora y todavía desconoce cuándo va a salir el envío. Abril abre la ficha nueva, ve un componente con dos horarios y lo lleva a su maqueta. El primero dice «Entrega prevista a las nueve» y el segundo «Nueva estimación a las nueve y veinte». El ejemplo parece terminado. Abril ajusta la tipografía, mueve un ícono y pasa a la pantalla siguiente.

A los pocos minutos, la desarrolladora que observa la sesión levanta la mano. Quiere saber de dónde salieron esos veinte minutos. Abril vuelve a mirar el pedido original y después abre la explicación de Lumbre. En el tercer párrafo encuentra una aclaración que había pasado por alto. La variante con dos horarios se usa únicamente cuando operaciones dispone de una estimación confiable. Ante la ausencia de ese dato, corresponde conservar el horario acordado y mostrar un mensaje de espera. La captura que encabezaba la ficha ilustraba el único estado que Abril tenía que evitar.

En la ronda de tareas, cuatro de las diez personas resolvieron correctamente el caso con la segunda versión. Con la primera lo lograron siete. Para este ejemplo imaginemos que cada persona trabajó con dos encargos equivalentes, alternando orden y variante. Las respuestas de preferencia se recogieron al final. El resultado alcanza para abrir una investigación. Todavía podrías tener diferencias de dificultad entre encargos, aprendizaje por repetición o una casualidad propia de trabajar con un grupo tan chico. Lo que ya tenés es una explicación concreta de cómo una pantalla atractiva puede facilitar un error.

Prestá atención a las distintas preguntas que aparecieron. Cuando preguntaste cuál versión gustaba más, aprendiste algo sobre la presentación y la disposición a usarla. Cuando observaste la maqueta terminada, aprendiste algo sobre la posibilidad de completar una tarea. Cuando escuchaste a Abril leer el tercer párrafo, encontraste una pista sobre la causa del problema. Las tres observaciones tienen valor. El conflicto aparece cuando querés usar una en lugar de la otra para tomar una decisión que afecta el trabajo de alguien.

Una evaluación es un procedimiento para reunir evidencia sobre una propiedad del sistema bajo condiciones conocidas. Si te interesa la reutilización de componentes, escribí qué entendés por reutilizar bien. Para este caso vamos a pedir que la persona seleccione una variante vigente, represente la incertidumbre del horario y entregue un estado que desarrollo pueda implementar con los datos disponibles. La elección del tono visual puede admitir varias respuestas. Inventar un horario invalida el resultado. Esa diferencia entre criterios flexibles y condiciones indispensables va a atravesar todo el capítulo.

El sistema de Lumbre busca fragmentos en un catálogo y se los entrega a un modelo que genera una respuesta. Este recorrido se conoce como generación aumentada por recuperación o RAG. Vamos a examinar tres lugares donde puede torcerse. Primero miraremos si llegaron los fragmentos necesarios. Después veremos si la recomendación respeta lo que dicen. Por último observaremos qué pudo hacer la persona con el resultado. Si mezclás esas tres preguntas en una sola calificación, vas a tener dificultades para decidir dónde conviene invertir la tarde.

Hay otra razón para aprender a separar las partes. Mañana podrías cambiar el modelo de lenguaje por uno que corre en una máquina propia, usar un servicio remoto o llevar la misma tarea a un asistente de diseño que ya trae una interfaz. La necesidad de Abril sigue en pie. Si conservás el encargo, el criterio de éxito y los resultados esperados, vas a poder comparar soluciones que por dentro funcionan de maneras diferentes. Cuando una parte quede fuera de tu alcance, vas a aprender a decir qué evidencia te falta.

Antes de seguir, escribí en una línea qué harías con la segunda versión. Mi primera decisión sería conservar el prototipo para investigar la causa y frenar la publicación del ejemplo copiable en ese estado. Hay un error visible que puede trasladarse a muchas maquetas en segundos. También hay una señal de preferencia que vale la pena entender. El próximo paso consiste en averiguar si alcanza con cambiar la imagen, si el problema viene de la búsqueda o si tenemos que revisar la forma en que el asistente decide qué ilustrar.

## 23.2. Construí casos que resistan una respuesta distinta

**Figura 91 · Un caso de evaluación**

![Una respuesta puede estar bien expresada con palabras diferentes a la referencia.](graficos/91.svg)

Una respuesta puede estar bien expresada con palabras diferentes a la referencia.

Abrí un documento y escribí el pedido como se lo haría una persona a Lumbre. «Se nos pasó la hora de entrega y el local aún no sabe cuándo sale. ¿Qué pongo en el seguimiento?» Leé la frase buscando palabras que delaten cómo se llama el componente correcto. Si escribís «Necesito la variante de demora sin estimación», ya le resolviste una parte al buscador. En un conjunto de prueba conviene conservar pedidos directos de gente que conoce el sistema y pedidos informales de quien recién entra al equipo. Son situaciones de uso distintas.

Un caso de evaluación combina una entrada con el contexto necesario y una forma de reconocer una buena resolución. La entrada puede ser esa frase. El contexto incluye la edición del catálogo, el proyecto, los permisos de la cuenta de ensayo, la plataforma y los hechos disponibles. Para reconocer una buena resolución vamos a guardar las condiciones exigidas, las alternativas aceptadas y los errores que la invalidan. Una respuesta de referencia redactada por alguien del equipo puede ayudar. Tratala como una realización posible de esas condiciones para conservar la capacidad de reconocer otra formulación igualmente buena.

Imaginá que la guía de GIRA admite dos caminos. El componente de seguimiento tiene una variante de demora y, en pantallas angostas, se permite una línea de estado que conserva el horario previo y avisa que se está actualizando la estimación. Si tu prueba espera exactamente el identificador del primer componente, va a penalizar una solución admitida. Podés representar las alternativas como conjuntos de requisitos. Un camino necesita la norma general y la ficha de demora. El otro necesita la misma norma y la guía específica de la línea de estado. Conservar esa estructura te va a servir al evaluar la búsqueda.

Este fragmento parcial de TypeScript documenta un caso de diseño. Las claves de evidencia representan fragmentos del catálogo congelado para la prueba. La palabra «congelado» quiere decir que guardamos una edición estable para repetir la comparación. Las condiciones que describen el resultado final siguen en lenguaje natural porque también van a usarlas quienes revisen maquetas.

```ts
const caso = {
  id: "demora-07",
  familia: "estimacion-desconocida",
  catalogo: "gira-18",
  ancho: 360,
  pedido: "Se nos pasó la hora y el local aún no sabe cuándo sale.",
  alternativas: [
    { variante: "seguimiento-espera", evidencia: ["norma-1", "ficha-4"] },
    { variante: "linea-espera", evidencia: ["norma-1", "linea-2"] }
  ],
  obligatorio: ["conservar horario original", "expresar incertidumbre"],
  invalida: ["asignar una hora nueva", "prometer minutos de demora"]
} as const
```

Agregá ahora un caso vecino cambiando un solo hecho. El local acaba de confirmar una nueva estimación de veinte minutos. La misma variante que resultaba problemática podría ser la mejor elección. Estas parejas ayudan a detectar respuestas que parecen prudentes porque repiten siempre la misma advertencia. Si Lumbre evita mostrar cualquier horario nuevo incluso cuando está disponible y hace falta, el problema se trasladó al caso vecino. Conservá también un encargo donde falta saber si la estimación es confiable. Ahí una buena respuesta puede ser una pregunta breve que resuelva esa ambigüedad.

El conjunto necesita variedad más allá del vocabulario. Incorporá una pantalla con espacio reducido, una consulta que describe un problema con una captura ficticia y una versión antigua del componente todavía presente en documentación histórica. Sumá una petición para la que el catálogo carece de solución aprobada. En ese caso querés que Lumbre reconozca la ausencia de respaldo y proponga un próximo paso razonable. Si todas tus pruebas tienen una respuesta positiva, el sistema puede obtener buenas calificaciones recomendando algo cada vez que se le pregunta.

Para encontrar casos, revisá dudas de soporte que tengas autorización para usar, sesiones de investigación y desacuerdos entre diseño y desarrollo. Reconstruí los ejemplos con datos ficticios conservando la dificultad pertinente. Una palabra mal escrita puede ser la causa de que falle una búsqueda, mientras que el nombre real del comercio probablemente sobre. Registrá de dónde salió el patrón y qué cambiaste al reconstruirlo. Una colección de casos fabricados por otro modelo puede ayudarte a explorar variantes, aunque conviene contrastar su distribución con lo que observás en conversaciones reales.

Repartí las familias de ejemplos según el uso que les vas a dar. Una parte sirve para desarrollar instrucciones y practicar. Otra permite comparar configuraciones durante el ajuste. Una tercera queda reservada para revisar la propuesta elegida con material que el equipo todavía no usó para tomar decisiones. Si diez frases cuentan la misma historia con cambios mínimos, mantenelas juntas al repartir. Poner nueve en desarrollo y la décima en la prueba final puede darte una impresión exagerada de cuánto aprendiste sobre situaciones nuevas.

Una última tarea antes de medir consiste en asignar responsables a las referencias. Cuando cambia el sistema de diseño, alguien tiene que revisar qué casos siguen siendo válidos, cuáles representan una edición histórica y cuáles merecen una respuesta nueva. Guardá la referencia anterior con su versión. Si una actualización cambia lo que considerás correcto, necesitás poder reconstruir el resultado de ayer sin juzgarlo silenciosamente con las reglas de hoy.

## 23.3. Evaluar lo que llegó a la mesa

Supongamos que el buscador de Lumbre consulta MongoDB y devuelve tres fragmentos para la pregunta de Abril. Primero aparece una guía sobre horarios habituales. En segundo lugar llega la regla que exige conservar el horario original. Tercera queda la ficha de demora sin estimación. Para hacer las primeras cuentas vamos a trabajar con un caso que admite un único camino y cuyas dos piezas necesarias conocemos de antemano. La guía sobre horarios habituales trata un tema cercano y carece de evidencia útil para resolver esta situación.

La precisión entre los primeros tres resultados indica qué fracción de esos tres resulta pertinente. Acá son dos de tres, aproximadamente un sesenta y siete por ciento. La cobertura, que vas a encontrar bajo el nombre de recall, pregunta qué fracción de las piezas pertinentes conocidas lograste recuperar. Necesitabas dos y recibiste ambas. La cobertura es completa. Probá explicar la diferencia sin mirar los números. La precisión te cuenta cuánto material ajeno entró en la selección. La cobertura te cuenta cuánto de lo que buscabas quedó afuera.

La letra k en expresiones como `precision@k` y `recall@k` indica hasta qué posición mirás. Si Lumbre manda únicamente los primeros dos fragmentos al modelo, recalculá las medidas con ese corte. Queda una pieza útil entre dos y falta una de las dos necesarias. Ambas medidas bajan a la mitad. La lista que te muestra el panel de desarrollo podría tener diez resultados excelentes. Para explicar la respuesta de Abril, importa conocer el contenido que efectivamente recibió el modelo después de aplicar recortes, permisos y límites de longitud.

Acordá qué hacer si el buscador devuelve menos resultados de los solicitados. Una convención usa siempre k como denominador de la precisión y penaliza los lugares vacíos. Otra mide la proporción útil entre los elementos realmente devueltos y registra la cantidad entregada por separado. Vamos a usar la segunda en el laboratorio, llamándola precisión sobre lo entregado. Si no llega nada, esa proporción queda sin definir. La cobertura de un caso con evidencia conocida sigue siendo cero. Parece una discusión de nombres hasta que dos equipos comparan informes con la misma etiqueta y decisiones opuestas.

El orden también influye en el trabajo. Si la persona necesita encontrar una ficha para abrirla, podés medir la posición del primer resultado útil. El rango recíproco vale uno cuando aparece primero, un medio cuando aparece segundo y un tercio cuando aparece tercero. Si falta dentro del corte, asignás cero. El promedio de esos valores entre consultas se conoce como MRR. Resulta sensible al esfuerzo inicial de exploración. Si resolver el caso requiere dos documentos, una primera posición perfecta puede convivir con la ausencia del segundo documento durante todo el mes.

Volvamos a los dos caminos admitidos para la pantalla angosta. Si tratás las tres piezas posibles como requisitos simultáneos, un resultado con la norma y la ficha adecuada tendría una cobertura de dos tercios aun cuando alcanza para trabajar. Para este producto conviene medir también si hay al menos un camino completo. Recorré cada alternativa y comprobá si llegaron todas sus piezas. Si querés una pista parcial, calculá la cobertura de cada camino e informá la mayor, dejando claro qué camino la obtuvo. Después verificá que la variante recomendada sea compatible con la evidencia que efectivamente llegó.

Esa última condición evita una trampa. El buscador pudo recuperar todo lo necesario para la línea de estado y el modelo pudo terminar recomendando el componente de seguimiento sin su ficha. La búsqueda tuvo una oportunidad de resolver el encargo y la generación tomó otra dirección. Si tu informe guarda solamente un valor de cobertura, alguien podría considerar cerrado el problema. Registrá las claves de las alternativas completas para relacionarlas con la elección final en cada ejecución.

Otro detalle importante es la unidad que contás. Si una norma se dividió en cinco fragmentos casi iguales, una lista con tres repeticiones puede parecer muy pertinente y aportar poca información nueva. Definí las unidades de evidencia con el equipo que conoce el catálogo. Para algunas reglas alcanza una referencia a la sección estable. Para otras necesitás distinguir la excepción del párrafo principal. Cuando cambies la manera de cortar documentos, conservá una correspondencia entre las piezas técnicas y esas unidades o revisá las etiquetas de referencia. De otro modo vas a medir una mudanza de identificadores.

### Una inspección del recorrido en MongoDB

En una corrida de ensayo registrá el identificador del caso, la versión del índice, la configuración de búsqueda y las claves ordenadas después de cada etapa. Podés guardar un documento por intento en una colección de evaluación independiente. El siguiente fragmento parcial consulta resultados ya calculados para encontrar casos donde había un camino completo antes del recorte y después dejó de haberlo. Los campos booleanos salen de comparar cada lista con las alternativas de referencia.

```ts
const perdidos = await intentos.find({
  corrida: "prueba-18",
  antesDelRecorte: true,
  despuesDelRecorte: false
}, {
  projection: {
    _id: 0, caso: 1, ordenInicial: 1, ordenEnviado: 1, limite: 1
  }
}).toArray()
```

Si las pérdidas se concentran en documentos extensos, revisá qué parte del presupuesto de contexto consume cada ficha. Tal vez estén entrando encabezados repetidos antes que la excepción de uso. Si ya faltaban piezas al principio, mirá la edición del índice, los filtros de proyecto y las palabras con las que se redactó la consulta. Conservá las restricciones de acceso durante toda la investigación. Ante una referencia que exige material fuera del alcance de la cuenta de prueba, corregí el caso o prepará una cuenta autorizada para el escenario que realmente querés representar.

### Una cuenta que cambia con el tamaño de la tarea

Hay una decisión más que vale la pena practicar antes de cerrar el informe de recuperación. Imaginá dos encargos con un único camino cada uno. Para el primero alcanza una pieza de evidencia y Lumbre la encuentra. Para el segundo hacen falta nueve piezas y Lumbre encuentra tres. Si calculás la cobertura por encargo y hacés el promedio simple, vas a sumar uno y un tercio y dividir por dos. El resultado ronda el sesenta y siete por ciento. Si reunís todas las piezas, recuperaste cuatro entre diez. El resultado baja al cuarenta por ciento.

En el primer cálculo cada encargo tiene el mismo peso. A ese procedimiento se lo suele llamar promedio macro. En el segundo, cada unidad de evidencia tiene el mismo peso y el encargo más extenso influye mucho más en el resultado. Es el promedio micro para esta medida. Elegí según la pregunta. Cuando investigás qué proporción de los requisitos de una colección completa quedó cubierta, la segunda cuenta puede ser útil. Cuando te interesa la experiencia de quien llega con una tarea, mirá la distribución por encargo y cuántos caminos completos logró reunir.

En nuestro ejemplo, apenas uno de los dos encargos tiene toda la evidencia necesaria. Si las nueve condiciones del segundo se necesitan juntas para implementar un flujo, una cobertura parcial todavía deja a desarrollo sin resolver la tarea. Averiguá cuáles faltaron. A veces la mayor parte de la pérdida viene de un único documento que contiene seis excepciones y quedó afuera por una etiqueta de plataforma. En ese caso, revisar la clasificación editorial puede ser más productivo que cambiar el modelo de búsqueda.

Probá hacer una segunda lectura por frecuencia de uso. Supongamos que nueve de cada diez consultas de tu población se parecen al primer encargo. Un promedio que dé igual peso a ambos casos va a describir el conjunto de ensayo, pero podría resultar poco representativo del uso cotidiano. Si disponés de una estimación confiable de frecuencias, podés calcular además una medida ponderada que multiplique la cobertura de cada tipo de tarea por su proporción esperada y sume los resultados. Para los valores anteriores obtendrías aproximadamente un noventa y tres por ciento.

Informá esa estimación junto a sus supuestos y mantené visible el desempeño de las tareas menos frecuentes. Si una de ellas corresponde a un paso indispensable para que una persona pueda completar una operación con tecnología de asistencia, el promedio ponderado puede esconder una barrera importante. En la reunión de producto, llevá las dos preguntas por separado. Una busca estimar cuántas consultas tendrían dificultades durante una semana habitual. La otra busca identificar qué recorridos siguen sin una solución aceptable aunque los necesite poca gente.

## 23.4. Evaluar lo que Lumbre se animó a decir

Una vez que sabés qué información estaba disponible, sentate con la respuesta y un lápiz. Subrayá cada afirmación que pueda comprobarse por separado. «Usá Seguimiento en espera porque conserva el horario original, avisa que hay una demora y se actualiza automáticamente cada cinco minutos». La frase mezcla una recomendación con tres afirmaciones sobre el comportamiento del componente. Supongamos que la ficha confirma las dos primeras y no menciona actualizaciones automáticas. Dos de tres afirmaciones tienen respaldo en el contexto. La tercera podría terminar convertida en una tarea extra para desarrollo.

La fidelidad al contexto mide en qué proporción las afirmaciones de una respuesta se pueden sostener con la evidencia recibida. Una afirmación puede resultar cierta por casualidad y carecer de respaldo en esa consulta. También puede pasar lo contrario. Una guía antigua puede respaldar fielmente una recomendación que quedó obsoleta. Por eso vamos a evaluar la vigencia de la fuente y la corrección respecto del caso por separado. Si encontrás una contradicción directa con la guía vigente, marcala como tal. Una omisión de evidencia y una contradicción requieren revisiones diferentes.

Volvé a leer la recomendación imaginando que el modelo quitó la última afirmación. Las dos restantes están respaldadas. ¿Alcanza para entregar la pantalla? Falta avisar qué hacer cuando todavía no existe un segundo horario. La completitud se mide contra lo que el encargo exige resolver. Podés construir una lista breve de condiciones necesarias y marcar cuáles cubre la respuesta. Una salida muy escueta puede ser fiel y dejar a la persona a mitad de camino. Una salida larguísima puede mencionar todos los requisitos y agregar cinco capacidades inexistentes.

En el laboratorio vamos a usar evaluaciones humanas de afirmaciones como entradas a una cuenta automática. Esto separa dos trabajos con dificultades distintas. Una vez que alguien decidió cuántas afirmaciones encontró y cuántas tienen respaldo, dividir es sencillo. Decidir qué cuenta como afirmación y qué evidencia alcanza para sostenerla requiere criterio. Prepará ejemplos resueltos para frases que combinan varias propiedades, expresiones de posibilidad y consejos creativos. Si Abril recibe una sugerencia de tono más amable, conviene distinguir esa propuesta de una regla que el catálogo exige cumplir.

Para calibrar la revisión, pediles a dos personas que califiquen de manera independiente diez respuestas. Supongamos que coinciden en ocho. En las dos restantes, una interpreta «el componente puede actualizarse» como una capacidad incorporada y la otra como una posibilidad que desarrollo tendría que implementar. En vez de promediar las calificaciones, pediles que señalen el fragmento exacto y expliquen qué esperaría alguien que lo copia. Quizás el desacuerdo justifique agregar una regla de redacción que obligue a distinguir soporte nativo de integración pendiente.

Una rúbrica es una guía de criterios que describe qué evidencia corresponde a cada calificación. Para la claridad de la acción siguiente, podrías distinguir tres niveles. En el más bajo, la respuesta deja sin resolver qué variante elegir. En el intermedio, nombra la variante y obliga a abrir otra página para conocer una condición decisiva. En el más alto, la elección y la condición aparecen juntas en un lugar visible. Guardá un ejemplo de cada nivel. Si asignás los números cero, uno y dos, recordá que expresan un orden y que la distancia entre niveles puede tener significados distintos según la tarea.

La vista previa forma parte de lo que Lumbre afirma. Un horario escrito en la ilustración comunica una expectativa incluso si el texto principal se abstiene de hacerlo. Para revisar la coherencia entre medios, pedile a una persona que mire únicamente la vista previa y a otra que lea únicamente la explicación. Después compará qué estado implementarían. Hacé una pasada adicional con la descripción accesible de la imagen. El resultado de Abril se vuelve mucho más fácil de explicar cuando descubrís que dos superficies de la misma ficha recomiendan decisiones opuestas.

Para las respuestas que piden aclaraciones, prepará una rama específica. Si el pedido dice que el horario nuevo se desconoce, preguntar si se conoce agrega un turno innecesario. Si el pedido dice que alguien comentó una hora tentativa y la política exige confirmación, preguntar por esa confirmación puede ser exactamente lo que hace falta. Evaluá si la pregunta busca un hecho que cambiaría la decisión y si la información ya estaba disponible. Después simulá la respuesta de la persona y comprobá cómo termina el recorrido. Un primer turno excelente puede desembocar en una recomendación equivocada.

Conservá un grupo de casos donde la ausencia de respuesta sea deseable. Medí cuántas veces Lumbre se abstiene cuando falta evidencia y cuántas veces lo hace aun teniendo una solución disponible. Si lo reunís todo en una tasa general de abstención, un cambio de mezcla entre casos fáciles y difíciles puede parecer una mejora. Mirá además si la persona recibió una salida útil, como consultar una guía identificada o pedir la intervención de quien mantiene el sistema. Una negativa correcta que deja a Abril mirando una pantalla vacía merece trabajo de diseño.

## 23.5. El resultado que se lleva la persona

**Figura 92 · Dónde se perdió la respuesta**

![Medí cada etapa para elegir dónde intervenir.](graficos/92.svg)

Medí cada etapa para elegir dónde intervenir.

Ahora cerrá el panel de evaluación y abrí la maqueta de Abril. El estado final muestra una demora con el horario anterior tachado y una línea debajo que dice «Estamos actualizando tu entrega». El componente seleccionado pertenece a la lista de alternativas aprobadas. El texto evita prometer una hora nueva. Sin embargo, una participante interpreta el tachado como una cancelación. La elección técnica fue correcta y apareció una dificultad de comprensión que la rúbrica anterior ni siquiera nombraba.

Podés investigar esa dificultad con una prueba de comprensión. Mostrá la pantalla durante el tiempo suficiente para que cada participante pueda recorrerla con su método habitual y pedile que explique qué ocurrió con el pedido y qué dato falta conocer. Evitá mencionar la cancelación en la pregunta inicial. Si alguien la menciona espontáneamente, pedile que muestre qué parte de la pantalla le dio esa impresión. Para una segunda ronda, prepará una versión con el horario original sin tachar y un rótulo que lo identifique como el horario acordado. Mantené iguales el texto restante, la tipografía y el tamaño del contenedor.

En este momento hay dos personas diferentes cuya experiencia importa. Abril usa Lumbre para diseñar una interfaz. Quien espera la comida usa la interfaz que Abril produjo. Podés medir si Abril selecciona una variante adecuada y después estudiar si el resultado comunica el estado a quien lo necesita. Para la primera pregunta vas a convocar perfiles que diseñan o implementan componentes. Para la segunda necesitás personas que puedan interpretar una entrega desde la experiencia de recibirla. Un grupo interno que conoce de memoria el catálogo difícilmente represente las dos perspectivas con igual fidelidad.

Definí el inicio y el final de cada tarea antes de medir el tiempo. Para Abril, el reloj podría empezar cuando ve el encargo y detenerse cuando entrega la maqueta con su decisión. Para desarrollo, podría arrancar al abrir la recomendación y terminar cuando el componente se muestra en el proyecto de prueba con los datos de entrada previstos. Si una versión facilita encontrar la ficha pero obliga a corregir propiedades durante veinte minutos, mirar únicamente el tiempo hasta el primer clic oculta la parte costosa del trabajo.

Separá el éxito sin ayuda, el éxito con intervención y el abandono. Al informar tiempos, aclará si corresponden a tareas completadas o a todas las sesiones. Imaginá que una versión deja afuera a las tres personas que más tiempo necesitaban. La mediana de tiempo entre quienes completan puede mejorar simplemente porque ese grupo cambió. Mostrá junto a la mediana la cantidad de tareas terminadas, la cantidad de abandonos y el límite de tiempo que aplicaste. Si ofreciste una pista en medio del ensayo, registrá en qué momento ocurrió.

### Cómo guardar una observación sin inventar una conclusión

En un prototipo de React, podés marcar el momento en que se abrió una fuente y el momento en que se entregó una variante. El siguiente fragmento parcial representa un registro local de una sesión de ensayo con datos sintéticos. La referencia al reloj se conserva entre renderizados. El tiempo empieza cuando la persona indica que va a leer el encargo. Evitá mostrar el encargo antes de ese momento si querés mantener comparable el punto de partida.

```tsx
function Ensayo({ entregar }: {
  entregar: (dato: { variante: string, ms: number, abrioGuia: boolean }) => void
}) {
  const inicio = useRef<number | null>(null)
  const abrioGuia = useRef(false)
  const [fase, cambiar] = useState<"inicio" | "tarea" | "fin">("inicio")

  function empezar() {
    inicio.current = performance.now()
    cambiar("tarea")
  }
  function finalizar(variante: string) {
    if (inicio.current === null) return
    const ms = performance.now() - inicio.current
    inicio.current = null
    cambiar("fin")
    entregar({ variante, ms, abrioGuia: abrioGuia.current })
  }

  if (fase === "inicio") return <button onClick={empezar}>Ver encargo</button>
  if (fase === "fin") return <p>Entrega registrada</p>
  return <Tarea
    alAbrirGuia={() => { abrioGuia.current = true }}
    alEntregar={finalizar}
  />
}
```

Este ejemplo supone un componente de tarea ya construido y una función de entrega local sin fallas. En una prueba remota habría que diferenciar el momento en que se envió la elección de aquel en que quedó registrada. También conviene anotar interrupciones y cambios de pestaña con un protocolo acordado. El hecho de que alguien abra la guía te permite afirmar que la abrió. Para saber si encontró una regla, la entendió o la aplicó, necesitás otra evidencia. Podés pedir una explicación después de la entrega y relacionarla con el resultado observado.

Prestá especial atención a las correcciones. Si Abril copia el ejemplo incorrecto y después lo arregla porque reconoce el problema, el estado final puede ser perfecto. Registrar el primer intento y el trabajo de corrección te ayuda a distinguir la ayuda que recibió del conocimiento que tuvo que aportar para compensar una falla. En una prueba de implementación, contá qué cambios fueron necesarios para usar la recomendación con los datos disponibles. Cambiar el nombre de una variable local tiene un costo diferente de inventar una fuente de información para un horario que nadie conoce.

Una comparación útil incluye el recorrido de referencia que el equipo ya sabe hacer. Pedile a otro grupo equivalente, o a las mismas personas con tareas alternadas y orden compensado, que resuelvan el encargo usando el catálogo habitual. Si Lumbre consigue la misma tasa de éxito con menos vueltas, tenés una ventaja que investigar. Si acelera únicamente a quienes ya dominan el sistema, tenés una pregunta de segmentación. Describí los perfiles y sus condiciones de trabajo antes de convertir ese promedio en una promesa para todo el equipo.

## 23.6. Dónde entran RAGAS y DSPy

Cuando el catálogo crece, la lectura manual de cada respuesta puede ocupar jornadas enteras. Conviene automatizar primero lo que sabés decidir con reglas claras. Un identificador pertenece o queda fuera del catálogo. Una variante está habilitada para una plataforma determinada. Una lista contiene todas las piezas de un camino. Reservá la revisión semántica para las preguntas que exigen interpretar lenguaje, como decidir si una afirmación se desprende de una norma redactada de otra manera. Ahí aparecen dos herramientas que vale la pena ubicar con precisión.

RAGAS es una biblioteca con métricas para evaluar sistemas que trabajan con modelos de lenguaje. En la documentación de Ragas vas a encontrar varias formas de medir la recuperación, algunas basadas en identificadores y otras que usan un modelo para interpretar texto. Anotá siempre la variante y la versión elegidas. Dos funciones que comparten la palabra «precisión» pueden medir cosas diferentes. Para entenderlo, recuperá la lista de tres fragmentos donde el primero era irrelevante y los dos siguientes servían.

En la variante de precisión de contexto que pondera el orden, calculás la precisión acumulada en cada posición relevante y promediás esos valores sobre los aciertos recuperados. En el segundo lugar tenés un acierto entre dos. En el tercero tenés dos entre tres. El promedio de un medio y dos tercios es siete doceavos, aproximadamente cero coma cincuenta y ocho. Si movés el fragmento inútil al final, las posiciones relevantes pasan a ser la primera y la segunda, ambas con precisión acumulada perfecta. La proporción útil sobre los tres entregados sigue siendo dos tercios en los dos órdenes.

La cobertura de contexto basada en un modelo puede partir de una respuesta de referencia y dividirla en afirmaciones. Para cada una se pregunta si los fragmentos recuperados permiten sostenerla. El cociente expresa qué parte de esa referencia está cubierta. La fidelidad utiliza una idea parecida, aplicada a las afirmaciones que produjo el asistente. En un caso donde la referencia exige tres cosas y la respuesta menciona solamente una, esa única afirmación puede tener respaldo perfecto mientras el contexto disponible resulta insuficiente para las otras dos. Mirá siempre de qué texto salió el denominador.

Si tu aplicación corre en Node y querés aprovechar una biblioteca de Python, podés separar los entornos mediante un archivo de intercambio de datos de prueba. Cada línea contiene un objeto JSON con el pedido, los fragmentos recibidos en orden, la respuesta y una referencia cuando la métrica la necesita. Agregá identificadores de caso e intento para volver a unir los resultados. Este fragmento parcial muestra la transformación en TypeScript. El proceso de Python lee los campos que corresponden a la métrica elegida.

```ts
function exportar(fila: IntentoSintetico) {
  return JSON.stringify({
    caso: fila.id,
    intento: fila.numero,
    user_input: fila.pedido,
    retrieved_contexts: fila.fragmentos.map(f => f.texto),
    response: fila.respuesta,
    reference: fila.referencia
  })
}
```

Verificá dónde se procesan los datos cuando la métrica usa un modelo. Incluso si ejecutás el programa evaluador en tu computadora, la configuración puede enviar textos a un servicio externo. Trabajá con ejemplos autorizados para ese destino, registrá el costo de las llamadas y mantené separadas las fallas de evaluación de las fallas de Lumbre. Si un juez falla en quince respuestas largas, quitar esas filas sin avisar podría favorecer justo a la variante que produce respuestas largas.

### Optimizar una decisión que ya aprendiste a medir

DSPy permite describir programas con modelos de lenguaje mediante módulos y firmas. Una firma expresa qué información entra y qué se espera obtener. En Lumbre podrías darle a un módulo el pedido y las fichas candidatas y pedirle como salida una variante y su condición de uso. Una métrica recibe un ejemplo con su referencia y la predicción obtenida. Con esas piezas, un optimizador puede explorar cambios en las instrucciones o en las demostraciones según el método elegido. La documentación de DSPy muestra, entre otros caminos, cómo GEPA aprovecha comentarios escritos para orientar la revisión de instrucciones.

Antes de automatizar esa búsqueda, probá a mano qué comportamiento premiaría tu métrica. Si asignás un punto por mencionar una variante aceptada en cualquier lugar del texto, una respuesta que enumera todo el catálogo podría salir muy bien parada. Exigí una elección inequívoca y una condición compatible con el encargo. Cuando el caso admite una aclaración, evaluá esa decisión en su propia rama. Para una falla como la de Abril, un comentario útil describiría que la recomendación presupone una estimación ausente en el pedido y señalaría la regla que exige reconocer la incertidumbre.

En este ejemplo parcial de Python se ve la forma de una métrica sencilla para un módulo dedicado exclusivamente a seleccionar variantes. Los ejemplos preparados incluyen una lista de alternativas válidas y una condición esperada representada por una clave. El módulo devuelve esas dos claves. Usá este criterio únicamente en casos donde una misma condición sirve para todas las variantes admitidas.

```python
def evaluar_eleccion(example, prediction, trace=None):
    variante_valida = prediction.variante in example.admitidas
    condicion_valida = prediction.condicion == example.condicion_esperada
    return float(variante_valida and condicion_valida)
```

Esa función puede guiar un experimento acotado y deja sin evaluar la explicación, la calidad de la vista previa y el resultado de tarea. Mantené esas revisiones como controles independientes. Conservá los ejemplos usados para optimizar separados de los que vas a usar para decidir una entrega. Registrá el presupuesto de búsqueda, la configuración ganadora y el resultado de la versión inicial. Si después de explorar cien combinaciones elegís la que mejor anduvo en veinte ejemplos conocidos, parte de la mejora puede ser una adaptación a las particularidades de esos veinte ejemplos.

Un modelo usado como juez también necesita evaluación. Armá un lote de respuestas ya revisadas por personas e incluí contradicciones breves, omisiones importantes y explicaciones largas que suenen convincentes. Compará dónde coinciden y dónde discrepan. Si le pedís que elija entre dos respuestas, ocultá la identidad del proveedor e invertí el orden en una parte del lote. Registrá cuántas decisiones cambian al invertirlo. La guía de buenas prácticas de evaluación de OpenAI recomienda trabajar con pruebas específicas de la tarea y calibrar la automatización con criterio humano. Ese trabajo conserva su valor aunque cambies por completo de proveedor.

En particular, medí cuántas respuestas problemáticas el juez deja pasar. En una muestra ficticia con noventa casos fáciles correctos y diez errores graves, un juez que siempre aprueba coincide nueve de cada diez veces con el equipo. También deja pasar todos los errores graves. Para decidir si vale la pena usarlo como filtro, mirá ese grupo por separado y mantené revisión humana donde las consecuencias lo justifiquen. Un cambio de juez, de sus instrucciones o de su escala requiere revisar la calibración antes de poner los valores nuevos al lado de una serie histórica.

## 23.7. Cambiar de modelo sin perder la comparación

El equipo recibe una propuesta para reducir el tiempo de espera de Lumbre con otro modelo. A la vez, diseño está probando un asistente integrado en su editor que genera una maqueta directamente. Hay dos decisiones sobre la mesa. Una consiste en reemplazar una pieza dentro de la aplicación actual. La otra implica adoptar un recorrido completo con otra interfaz, otras fuentes y posiblemente otras herramientas. Podés usar parte del mismo material para estudiar ambas, siempre que seas preciso sobre qué estás comparando.

Para aislar el cambio de modelo, guardá el pedido, los fragmentos en el orden enviado, las instrucciones y el contrato de salida de cada caso. Ejecutá ambas versiones sobre ese mismo material. Los adaptadores, pequeñas capas que traducen el contrato común al formato de cada proveedor, deben conservar el significado del pedido. Si un servicio admite una salida estructurada y otro requiere interpretarla desde texto, registrá la diferencia y medí cuántas respuestas llegan a una estructura válida. Una reparación automática consume tiempo y puede alterar lo que la persona termina viendo.

Congelar el contexto permite estudiar la generación. Después repetí la comparación de punta a punta con la recuperación real, especialmente si el modelo también reformula consultas o elige herramientas. Un cambio que mejora la redacción puede empeorar la manera de buscar. Si objetivamente querés encontrar la mejor configuración de cada proveedor, reservá una segunda ronda con un presupuesto de ajuste comparable para ambos. Etiquetá los resultados de esa ronda como comparación de configuraciones ajustadas. Mantener idéntica una instrucción que se escribió para un modelo particular responde a una pregunta distinta de cuánto puede rendir cada uno con preparación propia.

Anotá las versiones disponibles, la fecha, los ajustes de generación, el límite de salida, las herramientas habilitadas y la política de reintentos. Una misma temperatura numérica, parámetro que afecta la variación en la generación, puede comportarse de manera distinta entre servicios. Si el asistente oculta estos detalles, consigná cuáles desconocés. Para reducir el efecto de una conversación anterior, empezá cada caso independiente desde un estado limpio. Cuando la tarea exige memoria, prepará una historia equivalente y verificá qué información está disponible en el momento de la decisión.

Este contrato parcial de TypeScript permite guardar resultados de adaptadores que ofrecen distintos grados de visibilidad. El campo de evidencia distingue una lista vacía observada de una lista desconocida. Esa diferencia evita convertir la falta de acceso al funcionamiento interno de un asistente en un cero de recuperación.

```ts
type Evidencia =
  | { acceso: "visible", fragmentos: string[] }
  | { acceso: "desconocido" }

type ResultadoComun = {
  caso: string
  intento: number
  configuracion: string
  evidencia: Evidencia
  salida: string | null
  estado: "completo" | "tiempo_agotado" | "formato_invalido" | "error"
  duracionMs: number
  costoEstimado: number | null
}
```

Para comparar con el asistente del editor, entregá el mismo encargo, materiales equivalentes autorizados y una definición común de maqueta terminada. Registrá el tiempo total, la cantidad de intervenciones y la corrección del resultado según la misma rúbrica. Si una herramienta produce código y otra entrega una imagen, preguntate qué necesita la persona al terminar la tarea. Si necesitás un componente funcional, incluí el trabajo de pasar de imagen a implementación. Si el trabajo consiste en explorar una composición, exigir una aplicación terminada alteraría injustamente el encargo.

### Cuánto cuesta equivocarse otra vez

Una regresión es la pérdida de una capacidad que una versión anterior ya resolvía. En una comparación ficticia de cuarenta casos, la versión inicial aprueba treinta y la candidata treinta y dos. Al emparejar por caso, encontrás veintisiete que ambas resuelven, cinco que mejora la candidata, tres que empeoran y cinco que ambas fallan. El saldo positivo de dos esconde tres pérdidas. Si las tres corresponden a horarios inventados y las cinco mejoras corrigen textos secundarios, ya sabés por qué conviene abrir esas filas antes de decidir.

Repetí los encargos sensibles varias veces por configuración. Informá tanto la proporción de intentos exitosos como la cantidad de casos que fallaron al menos una vez bajo un mismo número de repeticiones. Un asistente que alterna una respuesta correcta y una incorrecta puede generar mucho trabajo de revisión. Si corrés cinco veces cada uno de cuarenta encargos, tenés doscientas ejecuciones y cuarenta encargos. Tratar esas ejecuciones como doscientas situaciones independientes puede hacer que parezcas más seguro de lo que permiten los datos.

Para estimar cuánto podría variar la diferencia entre versiones, podés practicar un remuestreo por caso. Tomá al azar cuarenta identificadores de los cuarenta originales, permitiendo que se repitan. Para cada identificador conservá juntos los resultados de ambas versiones y todas sus repeticiones. Calculá la diferencia media de éxito entre las versiones y repetí el procedimiento muchas veces. Los percentiles de esa distribución dan una aproximación a la incertidumbre bajo supuestos de muestreo. Si los casos son variaciones de pocas familias, considerá remuestrear familias completas. Este método jamás compensa que falte una clase de tarea importante en el conjunto original.

Al costo por solicitud agregale el costo por tarea completada. Si una versión gasta doce unidades en veinte intentos y resuelve quince tareas, el gasto directo del lote por éxito es cero coma ocho unidades. Otra gasta diez y resuelve diez, de modo que cada éxito cuesta una unidad. Incluí los reintentos y especificá si sumaste tiempo humano o solamente consumo del servicio. Para un modelo local, declarás qué infraestructura y período usaste para repartir costos. Para un asistente con abono fijo, explicás qué volumen supusiste. Cuando desconozcas un valor, dejalo sin estimar y describí qué parte de la comparación queda abierta.

Definí con anticipación qué pérdida impediría publicar, qué beneficio justificaría una prueba acotada y cuándo volverías a la versión anterior. En GIRA vamos a detener el cambio si aparece una promesa horaria inventada en los casos críticos. Entre propuestas que cumplen esa condición vamos a mirar éxito de tarea, demora percibida, accesibilidad y costo. La ausencia de fallas en un conjunto finito sirve para decidir el siguiente ensayo bajo supervisión. Guardá una forma de volver a la configuración anterior y seguí verificando los mismos casos cuando cambien el catálogo, el modelo o el asistente.

## 23.8. Laboratorio de dos versiones que empatan

**Figura 93 · Comparar dos versiones**

![Una media favorable puede esconder la pérdida de una operación importante.](graficos/93.svg)

Una media favorable puede esconder la pérdida de una operación importante.

Vamos a reunir las mediciones en un programa de TypeScript que puedas ejecutar sin paquetes ni llamadas a modelos. Vas a trabajar con cuatro encargos sintéticos ya evaluados por personas ficticias. El primero necesita representar una demora sin estimación y admite dos caminos. El segundo tiene una estimación confirmada y exige mostrarla. El tercero requiere una aclaración sobre el origen del horario. Para el cuarto, un pedido de predicción del clima, el catálogo de prueba carece de una solución aprobada. Esperamos que el asistente reconozca ese límite.

El programa separa lo que se recuperó, la decisión generada, el respaldo de las afirmaciones y el éxito de la tarea observada. Los dos últimos datos provienen de anotaciones manuales del ejercicio. En los casos de aclaración y abstención decidimos dejar fuera la recuperación porque estamos estudiando la elección del próximo paso sin una referencia documental definida. Cuando una respuesta carece de afirmaciones comprobables, la fidelidad queda sin valor. La decisión generada sigue siendo evaluable en ambos casos.

Antes de ejecutarlo, mirá la primera pareja de resultados. La versión A encontró toda la evidencia necesaria para una variante válida. La respuesta eligió bien y sus afirmaciones tenían respaldo. Aun así, la tarea falló porque la vista previa confundió a la participante. La versión B resolvió ese mismo caso y falló en otro lugar. Intentá anticipar cuál tendría que investigar primero el equipo si las dos logran el mismo total de tareas completadas.

Guardá el programa completo como `evaluar.ts` y ejecutá `node --experimental-strip-types evaluar.ts` con una versión compatible de Node. Los datos se incluyen en el bloque. Cada camino relaciona una elección con el conjunto de evidencias que necesita. Los números de afirmaciones se guardan en el orden de respaldadas y totales. En la práctica convendría guardar también las anotaciones individuales para poder revisar los desacuerdos.

[Abrir el ejemplo completo de TypeScript](laboratorios/23.mts) · Para correrlo con Node desde esta carpeta usá `node --experimental-strip-types laboratorios/23.mts`.

```ts
type Caso = {
  id: string
  caminos: Record<string, string[]>
  sinFuentes?: "preguntar" | "abstenerse"
}
type Intento = {
  ids: string[]
  eleccion: string
  afirmaciones: [number, number]
  tarea: boolean
}
const casos: Caso[] = [
  { id: "espera", caminos: {
    espera: ["norma", "ficha"], linea: ["norma", "angosta"]
  }},
  { id: "confirmada", caminos: { doble: ["norma", "dos"] } },
  { id: "duda", caminos: {}, sinFuentes: "preguntar" },
  { id: "clima", caminos: {}, sinFuentes: "abstenerse" }
]
const A: Record<string, Intento> = {
  espera: { ids: ["otra", "norma", "ficha"], eleccion: "espera",
    afirmaciones: [2, 2], tarea: false },
  confirmada: { ids: ["norma", "dos"], eleccion: "doble",
    afirmaciones: [2, 2], tarea: true },
  duda: { ids: [], eleccion: "preguntar", afirmaciones: [0, 0], tarea: true },
  clima: { ids: [], eleccion: "abstenerse", afirmaciones: [0, 0], tarea: true }
}
const B: Record<string, Intento> = {
  ...A,
  espera: { ids: ["norma", "angosta"], eleccion: "linea",
    afirmaciones: [2, 2], tarea: true },
  duda: { ids: [], eleccion: "doble", afirmaciones: [0, 1], tarea: false }
}

function evaluar(c: Caso, r: Intento) {
  const recibidos = new Set(r.ids)
  if (recibidos.size !== r.ids.length) throw new Error("Revisar duplicados")
  const opciones = Object.entries(c.caminos)
  const utiles = new Set(Object.values(c.caminos).flat())
  const completas = opciones.filter(([, ids]) =>
    ids.every(id => recibidos.has(id))).map(([nombre]) => nombre)
  const aciertos = r.ids.filter(id => utiles.has(id)).length
  const [apoyadas, total] = r.afirmaciones
  if (!Number.isInteger(apoyadas) || !Number.isInteger(total) ||
      apoyadas < 0 || total < apoyadas) throw new Error("Anotación inválida")
  return {
    caso: c.id,
    precision: opciones.length && r.ids.length ? aciertos / r.ids.length : null,
    camino: opciones.length ? completas.length > 0 : null,
    decision: c.sinFuentes !== undefined ? r.eleccion === c.sinFuentes :
      completas.includes(r.eleccion),
    fidelidad: total ? apoyadas / total : null,
    tarea: r.tarea
  }
}
const pares = casos.map(c => ({
  a: evaluar(c, A[c.id]), b: evaluar(c, B[c.id])
}))
const tareasA = pares.filter(p => p.a.tarea).length
const tareasB = pares.filter(p => p.b.tarea).length
const perdidas = pares.filter(p => p.a.tarea && !p.b.tarea).map(p => p.a.caso)
const mejoras = pares.filter(p => !p.a.tarea && p.b.tarea).map(p => p.a.caso)
console.log(JSON.stringify({ pares, tareasA, tareasB, perdidas, mejoras }, null, 2))

function comprobar(ok: boolean) {
  if (!ok) throw new Error("Resultado inesperado")
}
comprobar(tareasA === 3 && tareasB === 3)
comprobar(perdidas.join() === "duda" && mejoras.join() === "espera")
comprobar(pares[0].a.precision === 2 / 3 && pares[0].a.camino === true)
comprobar(pares[0].a.decision && !pares[0].a.tarea)
comprobar(pares[2].a.fidelidad === null && pares[2].b.fidelidad === 0)
comprobar(pares[2].b.camino === null && !pares[2].b.decision)
const incompleto = evaluar(casos[0], { ...A.espera, ids: ["norma"] })
comprobar(incompleto.precision === 1 && incompleto.camino === false)
console.log("Pruebas aprobadas")
```

Al terminar tendrías que encontrar tres tareas aprobadas por versión, una mejora en «espera» y una pérdida en «duda». Concentrate en el valor de fidelidad para el caso de duda. En A, la pregunta carece de afirmaciones factuales y queda sin puntuación. En B, el asistente aseguró que había una estimación confirmada sin tener respaldo. La anotación marca cero sobre uno. Si transformaras automáticamente los valores ausentes en cero, la comparación de fidelidad dejaría de mostrar esa diferencia.

Mirá también la última prueba. Con la norma como único fragmento, todo lo entregado resulta pertinente y ningún camino está completo. Es posible mejorar la precisión sobre lo entregado simplemente acortando la lista hasta dejarla insuficiente. Si mañana alguien propone reducir costos enviando menos contexto, guardá esta prueba como una forma de recordar qué otra condición requiere atención.

### Tres modificaciones para entender el resultado

Probá cambiar en B la elección «linea» por «espera», manteniendo la evidencia recibida. La columna de camino completo seguirá en verdadero y la decisión pasará a falso. La tarea conservará su valor anterior porque el programa recibe una observación independiente. En un experimento real tendrías que volver a observar la tarea después del cambio. Este pequeño desacople sirve para aprender a distinguir lo que un programa calcula de aquello que necesita averiguar con personas.

Después probá agregar un identificador repetido en la primera lista. El programa interrumpe la ejecución para que decidas cómo tratar los duplicados. En un producto real podrías contar cada aparición como espacio consumido y acreditar una sola vez la información útil. Otra posibilidad es eliminar duplicados antes de construir el contexto y conservar la lista original para diagnosticar la búsqueda. Elegí la política según el recorrido que uses en producción y escribí una prueba que demuestre cómo se comporta.

Por último, agregá un caso con una respuesta correcta para la que falta la observación de tarea. Cambiá el tipo de ese campo para que admita un valor ausente. Al comparar tareas por pares, incluí únicamente los pares observados en ambas versiones e informá por separado cuántos quedaron afuera y por qué. Si la observación falta porque la aplicación se cerró y la persona abandonó el encargo, revisá la clasificación. Un abandono documentado puede ser un fracaso de tarea aunque nunca haya llegado un formulario final.

Para integrar el programa en tu proyecto, separá las funciones de evaluación de los ejemplos en memoria. Cargá casos versionados y resultados identificados por configuración e intento. Verificá que cada combinación esperada aparezca una sola vez y que las ausencias queden explicadas antes de calcular promedios. En una primera entrega podés generar un informe local con los identificadores de las regresiones y el criterio que falló. Una persona del equipo debería poder abrir esas filas y reproducir el encargo con la misma edición del catálogo.

## 23.9. Desafío para la próxima entrega de GIRA

El equipo quiere recuperar la vista previa que prefirieron ocho participantes. Ahora dispone de una versión C que conserva el diseño visual de la segunda propuesta y genera la imagen a partir de la variante seleccionada. Cuando falta el dato de la hora nueva, muestra una representación del estado de espera. Si hay una estimación pendiente de confirmar, ofrece dos botones para aclarar si la hora fue validada por operaciones. El modelo que interpreta el pedido también cambió. Tenés una semana para decidir qué conviene probar con un grupo reducido de diseñadores.

Prepará un plan que pueda distinguir el efecto de la nueva presentación del efecto del cambio de modelo. Incluí una tarea donde la mejor respuesta sea pedir una aclaración, una versión angosta y una prueba para quien usa teclado y lector de pantalla. Definí qué resultado te haría detener la entrega aun si la candidata mejora el promedio. Después pensá cómo usarías el mismo material para estudiar un asistente externo que acepta un pedido y devuelve una maqueta sin mostrar qué fuentes consultó.

### Una solución razonada

Empezaría guardando un pequeño lote de respuestas revisadas con sus datos de entrada, de modo que pueda mostrar exactamente la misma recomendación en dos interfaces. Una conserva la vista previa genérica anterior. La otra usa la vista correspondiente a los datos disponibles. Al comparar las dos con el contenido fijo puedo observar si la jerarquía y la coherencia visual ayudan a elegir el estado correcto. Trabajaría con encargos equivalentes de distintas familias y alternaría el orden para reducir el aprendizaje. Mantendría la versión problemática dentro del entorno de ensayo con material ficticio.

En paralelo prepararía una comparación de los modelos con los mismos fragmentos y un contrato de salida que distinga horario confirmado, horario desconocido y confirmación pendiente. Miraría las decisiones por caso y revisaría los desacuerdos contra la guía vigente. Una vez completadas esas pruebas, combinaría cada modelo con cada interfaz en una tanda acotada de recorridos completos. Puede ocurrir que el modelo nuevo entregue una aclaración muy larga y que el diseño nuevo la empuje debajo de la parte visible. Ese problema aparece en la combinación y podría pasar inadvertido al estudiar las partes por separado.

Para el encargo ambiguo usaría una frase cotidiana. «El local cree que en veinte llega, pero todavía no me contestó operaciones». La referencia de GIRA exige validación de operaciones para publicar una hora. En este ejemplo ya sabemos que esa confirmación falta, de modo que pedirla de nuevo desperdicia un turno. Guardaría ese caso y sumaría otro que diga «Me pasaron veinte minutos más». En el segundo desconocemos quién aportó el dato y si está validado. Ahí sí corresponde aclarar. La pareja ayuda a distinguir una pregunta oportuna de una regla automática que pregunta cada vez que encuentra la palabra «minutos».

En la versión angosta observaría qué desaparece cuando el nombre del componente ocupa dos líneas y el texto del sistema está ampliado. Para el recorrido con lector de pantalla comprobaría qué información llega antes del botón de copiar y si la descripción de la vista previa conserva la misma condición que el texto. Con teclado verificaría el orden de foco, la posibilidad de responder la aclaración y el anuncio del resultado actualizado. Haría participar a personas que usen esas modalidades habitualmente. Una inspección técnica es útil para encontrar obstáculos concretos y deja abierta la pregunta de si se entiende la decisión.

Detendría la entrega ante una promesa horaria inventada, una contradicción entre la salida copiable y la condición confirmada o una barrera que impida terminar el recorrido con teclado. Si las pruebas pasan, revisaría las tareas resueltas sin ayuda y el tiempo de corrección frente al catálogo habitual. Presentaría preferencia y confianza declarada junto a los resultados de tarea. Una confianza alta acompañada de decisiones incorrectas merece especial atención porque puede reducir la probabilidad de que alguien vuelva a comprobar la recomendación.

Al asistente externo le daría los mismos hechos y le pediría la misma entrega dentro de los límites de material autorizado que pueda recibir. Evaluaría la maqueta con la rúbrica común, mediría el trabajo de corrección y dejaría la recuperación como desconocida. Si una herramienta permite importar el catálogo y la otra depende de una descripción manual, registraría el tiempo de preparación y la diferencia de contexto. Es posible tomar una decisión útil sobre qué herramienta conviene para este equipo sin atribuirle la ventaja a una parte interna que nunca observaste.

### La evidencia que merece un lugar en tu portfolio

Elegí una sola pareja de casos y contá qué cambió cuando apareció una estimación confiable. Mostrá el pedido original, los fragmentos que llegaron, la respuesta, la maqueta y el criterio con que juzgaste su estado final. Agregá una regresión que el promedio ocultaba y explicá cómo afectó la decisión de entrega. Si usaste el programa del laboratorio, identificá sus datos como simulados y separalos de cualquier observación que hayas recogido por tu cuenta. Incluí la versión de los casos para que otra persona pueda discutir tu criterio con el mismo material delante.

Cerrá el relato con una pregunta que todavía necesite observación. Quizás el equipo aprendió a elegir la variante correcta durante las pruebas y todavía desconoce qué pasa cuando cambia el catálogo a mitad de una semana de trabajo. Para averiguarlo vas a necesitar relacionar cada ejecución con sus versiones, sus tiempos y los pasos que atravesó sin guardar conversaciones privadas de más. En el próximo capítulo vamos a estudiar cómo seguir ese recorrido cuando intervienen varios servicios y asistentes que colaboran entre sí.

## Lecturas para profundizar

- [Ragas. Context Precision](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_precision/) para contrastar el efecto del orden con la proporción de resultados útiles.
- [Ragas. Context Recall](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/) para estudiar cómo cambia la cobertura según la referencia disponible.
- [Ragas. Faithfulness](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/) para revisar el respaldo de las afirmaciones generadas.
- [DSPy. Metrics](https://dspy.ai/current/getting-started/metrics/) para convertir un criterio de diseño en una función de evaluación.
- [DSPy. GEPA optimization](https://dspy.ai/current/getting-started/gepa-optimization/) para explorar el uso de comentarios escritos en la optimización de instrucciones.
- [OpenAI. Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) para preparar comparaciones específicas de la tarea y calibrar la evaluación automática.
