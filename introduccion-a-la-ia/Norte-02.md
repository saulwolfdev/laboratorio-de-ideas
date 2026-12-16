# Norte Tecnológico · Inteligencia artificial para ingeniería de producto

# Capítulo II. ¿Quién escribe la regla?

*De la inteligencia artificial simbólica al aprendizaje automático*

A las seis de la tarde, Elena abre la aplicación y ve por fin el saldo de diciembre en cero. La transferencia de cincuenta mil pesos había llegado. Quince mil se habían aplicado a noviembre, y los treinta y cinco mil que quedaban disponibles ya se habían asignado a diciembre. Podríamos cerrar la computadora. Pero hay una pregunta que a un equipo de producto le conviene hacerse mientras todavía tiene frescos los detalles del incidente. ¿Qué habría tenido que ocurrir para que Elena entendiera su situación sin escribirle a nadie?

El diseñador que revisa el caso encuentra una primera respuesta en la pantalla de movimientos. Hay una fila verde con la palabra «Recibido». Al lado del concepto diciembre aparece una etiqueta roja con la palabra «Pendiente». Las dos descripciones son correctas y juntas parecen una contradicción. La persona que diseñó la primera trabajaba en el ingreso de dinero. La que diseñó la segunda trabajaba en las obligaciones de cada integrante. Elena es la primera persona del equipo, en un sentido muy concreto, que tuvo que usar las dos pantallas para contestar una sola pregunta.

Ahora imaginá que te incorporás como ingeniero de frontend. Tenés acceso a los componentes, a los contratos de la API y a unas conversaciones de soporte que el equipo preparó con datos ficticios. Te encargan «ponerle inteligencia artificial» a la aplicación. Podrías empezar por dibujar un cuadro de texto y elegir un modelo. Te propongo algo más interesante. Durante las próximas páginas vas a construir, con papel y unas pocas funciones, varias máquinas capaces de intervenir en momentos distintos del problema. Al final vas a tener argumentos para elegir cuáles vale la pena implementar y qué trabajo le queda a cada una.

Tomá estas tres entradas del último apartado del capítulo anterior.

> Ya pagué.
>
> Pagar, pagué.
>
> Si hubiera pagado, no estaría preguntando cómo hacerlo.

En la primera hay una afirmación. La segunda suele abrir un contraste y nos deja esperando la otra mitad de la frase. En la tercera, quien escribe sugiere que todavía necesita instrucciones. Para una máquina que cuenta apariciones de la raíz «pag», la segunda tiene el doble de evidencia que la primera y la tercera pertenece al mismo grupo. Para un operador que conoce a Elena, la primera quizás sea la continuación de una conversación de ayer. Para vos, que estás leyendo las tres juntas, la tercera parece un ejemplo elegido a propósito para romper un programa. La interpretación cambia según qué parte del mundo está al alcance de cada observador.

Esa diferencia nos va a servir para recorrer una parte de la historia de la inteligencia artificial. Vamos a ir y volver en el tiempo. Una de las ideas fundamentales de las redes neuronales apareció antes de que el campo recibiera su nombre. Los programas que razonaban con símbolos convivieron con máquinas que aprendían regularidades. Los sistemas que conversaban con aparente soltura existieron décadas antes de los grandes modelos de lenguaje. Para no perder el hilo, seguí siempre tres preguntas. ¿Qué puede observar la máquina? ¿De dónde sale la regla que transforma lo que observa? ¿Cómo nos enteramos de que llegó a una conclusión equivocada?

## 2.1. La apuesta de Dartmouth y el trabajo de convertir una pregunta en un problema

En 1955 John McCarthy, Marvin Minsky, Nathaniel Rochester y Claude Shannon presentaron una propuesta para reunirse durante el verano de 1956 en Dartmouth. En el título figuraba la expresión *artificial intelligence*. La propuesta reunía bajo una misma investigación problemas que hoy podrías encontrar en materias distintas. El uso del lenguaje, la formación de conceptos, las redes de neuronas, la capacidad de mejorar el propio desempeño y la dificultad de encontrar soluciones cuando hay demasiadas posibilidades. La apuesta era que se podía describir con suficiente precisión algún aspecto de una actividad inteligente como para que una máquina lo simulara.

Fijate en la dificultad escondida en «describir con suficiente precisión». Una persona del equipo de tesorería te dice que, para resolver un reclamo, alcanza con mirar el comprobante. Le pedís que te muestre. Abre el comprobante, busca una referencia, cambia de pestaña, revisa el titular, compara el importe, mira el día, abre otro listado, vuelve al primero y te dice que esa persona suele pagar dos conceptos juntos. Acabás de observar una actividad bastante más compleja que mirar una imagen. Buena parte del conocimiento estaba distribuido entre las pestañas, la memoria de la operadora y las decisiones que tomó sin verbalizarlas.

Si alguna vez hiciste una entrevista contextual de UX, conocés la distancia entre lo que una persona cuenta que hace y lo que aparece cuando la acompañás en una tarea real. Acá esa experiencia tiene un valor técnico. De la observación podés extraer qué datos existen, en qué orden se consultan, qué indicios se usan para buscar y qué evidencias se necesitan para actuar. La calidad de esa investigación influye directamente en el programa que vas a poder construir. Un modelo entrenado sobre capturas de comprobantes puede aprender a localizar una referencia en cientos de formatos. Si la relación decisiva está en la segunda pestaña, mejorar el reconocimiento visual tiene un techo.

Hagamos una primera división del encargo. Delante de un mensaje entrante queremos elegir una bandeja de atención. Delante de una cuenta abierta queremos reconstruir cómo se distribuyó un ingreso. Delante de una discrepancia queremos formular una explicación comprensible. Delante de una solicitud de cambio queremos verificar si la operación es admisible. Si juntás estas cuatro tareas en una función llamada `resolverConIA`, una prueba fallida te deja con un problema enorme. Si las separás, podés entregarle a cada función exactamente la información que necesita y observar qué devuelve.

| Trabajo | Qué recibe | Qué entrega | Prueba de calidad |
|---|---|---|---|
| Derivar una consulta | Mensaje y contexto disponible | Bandeja sugerida | Comparación con casos revisados |
| Reconstruir un ingreso | Movimientos y asignaciones | Importes conciliados | La suma coincide con el ingreso |
| Explicar la situación | Hechos ya verificados | Texto y detalle visual | El usuario identifica el próximo paso |
| Aplicar un cambio | Solicitud, identidad y estado vigente | Resultado de la operación | Se cumplen las reglas incluso ante dos pedidos simultáneos |

Si lo escuchás en el auto, quedate con los cuatro verbos. Derivar, reconstruir, explicar y aplicar. Podés derivar mal y reconstruir bien cuando alguien corrige la bandeja. Podés reconstruir perfectamente y explicar tan mal que la persona vuelva a reclamar. Podés explicar bien y que la operación se rechace porque otra persona la completó hace un segundo. Hay cuatro oportunidades diferentes de equivocarse y cuatro formas diferentes de medir el resultado.

La historia que sigue se entiende mejor si pensás en esas diferencias. Algunos investigadores intentaron que el programa pudiera mostrar los pasos que conectaban una serie de hechos con una conclusión. Otros intentaron que pudiera aprender a distinguir casos viendo ejemplos. Otros estudiaron qué recursos del lenguaje permitían sostener una conversación. Frente al encargo de Elena, los tres grupos reconocerían algo que les resulta familiar. Cada uno pediría un conjunto de datos distinto antes de empezar a trabajar.

## 2.2. El mundo de los símbolos y un recibo que existe en tres lugares

Esperá un momento antes de escribir código. Dibujá tres rectángulos. Dentro del primero escribí «Elena». Dentro del segundo, «Movimiento M17». En el tercero, «Cuota de diciembre». Ahora trazá dos líneas. A la primera poné la etiqueta «declaró haber enviado». A la segunda, «se aplicó a». Mirá qué pasa si borrás las etiquetas y dejás solamente las líneas. Seguís teniendo tres objetos y dos relaciones, pero perdiste la posibilidad de contestar casi todas las preguntas interesantes. ¿La persona envió el dinero? ¿Lo declaró? ¿Alguien lo identificó? ¿Se aplicó entero o en parte? Toda esa precisión estaba en los verbos.

Una parte de la inteligencia artificial conocida como **IA simbólica** investiga cómo representar objetos, relaciones y conocimientos de una manera que permita operar sobre ellos mediante reglas explícitas. Un símbolo puede ser algo tan modesto como M17. El programa lo usa para referirse al mismo movimiento en lugares diferentes. Un predicado es una expresión que dice algo de uno o más objetos. Si escribo `recibido(M17)` estoy afirmando algo del movimiento. Si escribo `aplicado(M17, noviembre, 15000)` estoy expresando una relación entre tres valores. La máquina puede relacionar ambas afirmaciones porque el movimiento tiene la misma identidad en las dos.

Ese detalle te va a resultar familiar si en React alguna vez usaste el índice de un array como `key` y, después de ordenar la lista, una fila conservó el estado local de otra. El índice indicaba una posición y vos necesitabas una identidad estable. Algo parecido pasa si dos personas transfieren el mismo importe el mismo día y decidís usar la combinación de fecha e importe como si identificara un único movimiento. El motor de razonamiento puede funcionar impecablemente sobre esa representación y juntar hechos de dos operaciones distintas. Hay errores de identidad que sobreviven a todas las mejoras posteriores del algoritmo.

Vamos a congelar una versión de la cuenta de Elena justo antes de que se completara la asignación de diciembre. Para esta práctica suponemos que los importes están expresados en pesos enteros, que pertenecen a la misma moneda, que todas las asignaciones vigentes se encuentran en el registro y que no hay devoluciones ni reservas. Son condiciones del ejemplo. Si tu producto admite otras operaciones, la definición del saldo disponible tiene que incluirlas.

```ts
const movimiento = {
  id: "M17",
  titularId: "E4",
  recibido: 50_000,
  aplicaciones: [
    { periodo: "2026-11", importe: 15_000 }
  ],
  detalleCompleto: true
};

const cuota = {
  titularId: "E4",
  periodo: "2026-12",
  pendiente: 35_000
};
```

A partir de estos datos podemos producir un hecho nuevo. Sumamos los importes aplicados y se los restamos al recibido. Llegamos a treinta y cinco mil pesos disponibles. Si además coincide la identidad, la cuota está abierta y el disponible alcanza, podemos marcar el movimiento como candidato a revisión. Llamamos **inferencia** al paso desde la información de partida hacia una conclusión siguiendo una regla. La palabra va a volver a aparecer cuando hablemos de modelos entrenados. Acá conviene escuchar su sentido lógico. Dadas estas premisas y esta regla, ¿qué conclusión se sostiene?

Probá ahora una pequeña modificación. La API transforma `aplicaciones` en una lista paginada. El backend devuelve la primera página, que contiene la fila de noviembre. La aplicación conserva el mismo cálculo y el mismo resultado. Sin embargo, una segunda página podría contener una asignación de veinte mil a otro concepto. La resta que hiciste sigue siendo aritméticamente exacta y perdió su valor como descripción del disponible. El dato más importante del objeto de ejemplo era ese modesto `detalleCompleto` junto al corchete de cierre.

Acabás de encontrarte con dos maneras clásicas de razonar cuando falta información. Bajo la **suposición de mundo cerrado**, dentro de un conjunto que aceptamos como completo para cierta pregunta, la ausencia de un hecho puede tomarse como evidencia de que es falso. Si consultás el padrón oficial completo de una actividad y no figura una inscripción, podés afirmar que no figura allí en el momento consultado. En un **mundo abierto** admitís que existen hechos que todavía desconocés. Si solamente leíste la primera página, la ausencia de una inscripción deja la pregunta abierta. Ambos enfoques pueden convivir en una pantalla. El padrón puede ser completo mientras la historia de mensajes que aporta contexto está incompleta.

En una aplicación pequeña, esa distinción cambia el tipo que viaja hasta el componente.

```ts
type Disponible =
  | { estado: "calculado"; importe: number }
  | { estado: "incompleto" }
  | { estado: "inconsistente" };

function calcularDisponible(m: typeof movimiento): Disponible {
  if (!m.detalleCompleto) return { estado: "incompleto" };

  const aplicado = m.aplicaciones.reduce(
    (suma, fila) => suma + fila.importe, 0
  );

  if (aplicado > m.recibido) return { estado: "inconsistente" };
  return { estado: "calculado", importe: m.recibido - aplicado };
}
```

Este fragmento supone que la capa de entrada ya verificó identificadores, moneda, cantidades enteras no negativas dentro del rango seguro y unicidad de los registros. Conservá el hábito de expresar esos supuestos. TypeScript comprueba cómo usás un objeto según el tipo que le diste. Una respuesta HTTP llega al programa en ejecución y tiene que verificarse en ese momento. Si una aplicación define que los importes negativos significan reversión, por ejemplo, necesita otro contrato y otra operación de cálculo.

Al leer el código de oído, pensá en tres sobres. El primero trae un número que puede valer cero. El segundo avisa que falta información. El tercero avisa que la información contradice las condiciones que acordamos. Si el componente recibiera únicamente un número y usara cero en los tres casos, ya no podría recuperar la diferencia. En diseño gráfico solemos hablar de la jerarquía visual de la información. En ingeniería hay una decisión anterior sobre qué distinciones llegan vivas a la capa visual. Esa decisión quedó escrita en el tipo.

## 2.3. Cuando conocer las reglas todavía deja millones de caminos

Durante la década de 1950, Allen Newell, J. C. Shaw y Herbert Simon trabajaron en un programa que suele aparecer con los nombres *Logic Theorist* o *Logic Theory Machine*. El problema consistía en encontrar demostraciones de proposiciones de lógica. Podías poner a disposición de la máquina expresiones de partida y operaciones válidas para transformarlas. Quedaba un trabajo formidable. Entre las operaciones posibles en un momento dado, ¿cuál convenía intentar primero para acercarse a la proposición buscada?

Imaginate que te entrego las piezas de un sistema de diseño. Hay cuatro formas válidas de organizar un encabezado, tres variantes del bloque de saldo, cinco componentes para mostrar movimientos y cuatro lugares donde podrías presentar la acción principal. Si las decisiones fueran independientes, ya tendrías cuatro por tres por cinco por cuatro, es decir, doscientas cuarenta combinaciones. Agregá seis densidades, dos temas, tres anchos de pantalla y tres escenarios de datos. Pasaste a veinticinco mil novecientas veinte combinaciones que podrías querer inspeccionar. Algunas decisiones se excluyen entre sí y varios escenarios son pruebas sobre un mismo diseño. Aun así, el cálculo te permite apreciar cuánto trabajo aparece con unas pocas elecciones.

A este conjunto de posibilidades lo vamos a llamar **espacio de búsqueda**. Un estado representa en qué punto estás. Una acción transforma un estado en otro. El objetivo describe qué propiedades tiene que cumplir una solución. Si querés encontrar la primera pantalla válida, podés recorrer el espacio hasta llegar a una que cumpla. Si querés la más conveniente según un criterio, necesitás además definir cómo comparar las candidatas y cuándo estás en condiciones de dejar de buscar.

Vamos a construir un problema tan pequeño que puedas resolverlo mientras escuchás. Queremos armar la vista móvil de Elena con tres piezas. Para el resumen podemos elegir una tarjeta compacta o un panel expandido. Para el detalle tenemos una tabla ancha o una lista vertical. Para la acción podemos usar un botón que abre una revisión o un botón que solicita ayuda. Hay ocho combinaciones iniciales. Hicimos pruebas con datos ficticios de longitud máxima y en el ancho que estamos estudiando la tabla necesita desplazamiento horizontal. Para esta tarea decidimos que el usuario debe comparar los importes sin desplazar el contenido lateralmente. Eliminamos las cuatro combinaciones con tabla.

Hay otra restricción. La cuenta todavía no tiene una referencia validada, así que la acción disponible para Elena en este ejemplo es solicitar ayuda. Nos quedan dos combinaciones. Una empieza con la tarjeta compacta y otra con el panel expandido. En el panel se ve de inmediato la distribución del dinero. En la tarjeta hay que abrir un detalle. Si el objetivo es reducir los pasos necesarios para reconstruir una transferencia, el panel tiene una ventaja. Si la persona consulta veinte movimientos seguidos buscando uno por fecha, probablemente quieras estudiar también la tarjeta. La palabra «mejor» necesitó una tarea, una población y una forma de observar el resultado.

```mermaid
flowchart TD
  A["Ocho composiciones"] --> B{"¿Los importes se comparan sin desplazamiento lateral?"}
  B -->|No| C["Cuatro salen de esta prueba"]
  B -->|Sí| D{"¿La acción está disponible para Elena?"}
  D -->|No| E["Dos salen de esta prueba"]
  D -->|Sí| F["Tarjeta y lista"]
  D -->|Sí| G["Panel y lista"]
  F --> H["Medir la tarea"]
  G --> H
```

Lo que acabás de hacer tiene dos ingredientes que conviene separar. Descartaste ramas enteras porque violaban una condición del problema. A eso se lo suele llamar **poda**. También elegiste qué alternativa probar antes basándote en una expectativa sobre la tarea. Una **heurística** es una manera informada de orientar la búsqueda cuando explorar todo sería costoso. Puede consistir en empezar por los elementos que parecen más prometedores o en estimar cuánto falta para llegar al objetivo. A veces esa estimación tiene garantías matemáticas para un algoritmo determinado. En nuestro ejemplo es una hipótesis de diseño y tiene que sobrevivir al contacto con personas reales.

Hay un error fácil de cometer cuando automatizás el trabajo con un agente. Le das ejemplos de diez pantallas que te gustan, las diez tienen tarjetas y el agente decide descartar toda alternativa sin tarjeta. Transformó una preferencia observada en una restricción absoluta. Es el mismo error que cometería una persona si confundiera la estética dominante de un portfolio con una norma del producto. Una guía de trabajo más útil distinguiría los requisitos que nunca deben violarse, las preferencias que conviene intentar primero y las mediciones con las que se compararán los resultados.

Probá escribir este encargo en tu cabeza. «Prepará dos variantes con componentes existentes. Ambas tienen que mostrar recibido, aplicado y disponible en el ancho acordado. Usá el panel como primera hipótesis porque estamos estudiando discrepancias. Conservá una variante compacta para comparar. Registrá cuántas acciones requiere encontrar el destino de los quince mil pesos. Si faltan datos, mostrá la situación incompleta». Podés reconocer una especificación de producto dentro del prompt. Las restricciones acotan la búsqueda, la preferencia determina por dónde empezar y la medición permite revisar la elección. Para verificar el ancho real, la herramienta necesita renderizar la interfaz o recibir mediciones de un navegador.

Volvamos al programa de demostración. Una regla válida autoriza una transformación lógica. Una heurística decide dónde invertir el siguiente esfuerzo. En una aplicación contemporánea, un modelo puede sugerir el próximo paso mientras una función ordinaria verifica si ese paso es admisible. Ese reparto de responsabilidades tiene una historia más larga que los asistentes de programación.

## 2.4. Una neurona de papel, trece años antes de Dartmouth

Volvamos a 1943. Warren McCulloch y Walter Pitts publicaron un trabajo que vinculaba la actividad de redes de neuronas idealizadas con expresiones de la lógica. Para entender la maniobra, pensá en lo que hacemos al dibujar el plano de un subte. Elegimos conservar las estaciones, el orden y las combinaciones. Podemos deformar las distancias si eso facilita seguir el recorrido. El plano te sirve para decidir dónde cambiar de línea aunque sea pésimo para calcular cuántos metros vas a caminar por la superficie. Una neurona formal es una elección semejante sobre qué aspectos de un fenómeno interesan para una investigación.

En aquel modelo, las unidades tenían actividad de todo o nada y recibían señales de otras unidades. Había condiciones de umbral y una forma de inhibición que podía impedir la activación. Los detalles biológicos se simplificaban de manera deliberada. Lo que nos interesa rescatar es una idea que podemos reconstruir en una mesa de trabajo. Si las salidas de ciertas unidades se convierten en las entradas de otras, una red de operaciones muy sencillas puede realizar una función que cuesta ver mirando una sola unidad.

Vamos a usar una versión didáctica de umbral con dos entradas. La primera vale uno cuando el mensaje afirma que ya se hizo una transferencia. La segunda vale uno cuando el mensaje indica que el sistema sigue mostrando una obligación abierta. Por ahora, una persona leyó cada frase y completó esos dos casilleros. Dentro de un rato vamos a retirar esa ayuda. La tarea es decidir si conviene sugerir la bandeja de discrepancias. El equipo quiere probar una política muy simple. Cuando ambas señales están presentes, se sugiere esa bandeja. En los demás casos, se conserva el circuito habitual.

Tomá dos monedas. Una representa la afirmación de transferencia y la otra representa la persistencia del pendiente. Si aparece una señal, poné su moneda en un plato. La unidad se activa cuando hay al menos dos monedas. Si leés «¿Cómo hago para pagar?», el plato queda vacío. Si leés «Te transferí recién», queda una moneda. Si leés «Me figura diciembre pendiente», también queda una. Si leés «Ya transferí y diciembre sigue pendiente», quedan las dos y se activa la unidad.

| Mensaje abreviado | Afirma transferencia | Persiste el pendiente | Sugerir revisión |
|---|---|---|---|
| ¿Cómo pago? | 0 | 0 | 0 |
| Te transferí | 1 | 0 | 0 |
| Sigue pendiente | 0 | 1 | 0 |
| Transferí y sigue pendiente | 1 | 1 | 1 |

Esta tabla describe la operación lógica Y, también llamada AND. Si bajás el umbral a una moneda, alcanza con cualquiera de las dos señales. Construiste la operación O, llamada OR. Los dos programas reciben exactamente los mismos datos. Cambiaste un único valor y con él cambiaste a cuántas personas se deriva. Imaginá ahora que la bandeja la atiende una sola persona durante dos horas al día. Una elección aparentemente menor de quien programó la unidad afecta el tiempo de espera de todos los demás.

Podemos darle distinto peso a cada moneda. Si una señal aporta dos puntos y la otra aporta uno, necesitás saber cuál apareció para conocer la suma. Matemáticamente multiplicamos cada entrada por su peso y sumamos los productos. Una entrada ausente vale cero y anula su aporte. Una entrada presente vale uno y deja pasar el peso completo. Cuando el peso es negativo, la presencia de esa señal reduce la puntuación. Esto último corresponde a nuestra unidad moderna simplificada. La inhibición del modelo histórico tenía una formulación propia.

En vez de comparar el total con dos, podemos restarle dos al total y compararlo con cero. Te puede parecer una vuelta innecesaria. Tiene una ventaja práctica. El valor que movía el umbral ahora se incorpora a la cuenta como un número más que podemos ajustar. Lo vamos a llamar **sesgo**, en inglés *bias*. Vas a encontrar la palabra sesgo en discusiones sobre discriminación o problemas de muestreo. Acá tiene el sentido matemático de término independiente. Es lo que el cálculo produce antes de recibir aportes de las entradas.

$$
s = w_1 x_1 + w_2 x_2 + b
$$

Leela así. Para obtener el puntaje, multiplicá el peso de la primera señal por el valor que observaste, hacé lo mismo con la segunda y sumale el sesgo. La letra equis representa una entrada, la doble ve representa su peso y la be representa el sesgo. Con pesos uno y uno y sesgo menos dos, el mensaje que tiene las dos señales produce cero. En este capítulo vamos a decidir que un puntaje igual o mayor que cero activa la unidad. Si escribís un signo mayor estricto en el código, ese ejemplo cambia de clase. Elegir qué pasa en el empate forma parte de especificar el programa.

Hasta acá vos elegiste los números mirando la regla. La pregunta que abre la puerta al aprendizaje es qué pasaría si solamente tuvieras ejemplos de entradas y decisiones de revisores y quisieras encontrar una combinación de números que reprodujera esas decisiones. Quizás resulte fácil hacerlo a mano para dos señales. Probá imaginarlo con dos mil.

## 2.5. Rosenblatt y la experiencia de entrenar una máquina sin instalar una biblioteca

En los años cincuenta Frank Rosenblatt trabajó en una familia de sistemas que llamó perceptrones. El artículo de 1958 y la construcción del Mark I forman parte de esa historia. El aparato físico que conserva el Smithsonian ayuda a corregir una intuición contemporánea. Durante mucho tiempo, investigar una máquina que aprendiera podía implicar construir mecanismos, conectar componentes y observar cómo cambiaban físicamente ciertos ajustes. Cuando hoy guardás una serie de pesos en un archivo, participás de una tradición en la que el cambio de esos valores ya era una parte central del experimento.

Vamos a usar la formulación escolar del **perceptrón binario**, un clasificador que elige entre dos resultados. Es una reducción para estudiar una regla de aprendizaje. El sistema histórico de Rosenblatt tenía una arquitectura más rica. Nuestro artefacto necesita tres valores ajustables, cuatro ejemplos y una instrucción para corregirse cuando comete un error. Todo lo que ocurre se va a poder reconstruir con los dedos.

A cada par de entradas le asociamos una **etiqueta**, el resultado que queremos que el programa produzca para ese par. Esa etiqueta viene del criterio que fijaron los revisores. De ahí el nombre **aprendizaje supervisado**. Durante el entrenamiento hay una respuesta de referencia que permite distinguir un acierto de un error. Cuando llegue un mensaje nuevo al producto, la respuesta de referencia quizás todavía no exista. La máquina deberá producir una predicción usando lo que quedó ajustado.

Empezamos con los dos pesos y el sesgo en cero. Calculamos la salida para el primer ejemplo. Después restamos la predicción a la etiqueta esperada. Si esperábamos uno y obtuvimos cero, la diferencia vale uno. Si esperábamos cero y obtuvimos uno, vale menos uno. Cuando coinciden, vale cero. Vamos a sumar esa diferencia a cada peso cuya entrada estaba activa y también al sesgo. Para que la cuenta se escuche limpia usamos un tamaño de paso de uno. Ese tamaño de paso suele llamarse tasa de aprendizaje.

¿Por qué tocar solamente los pesos de señales activas? Si el primer casillero vale cero, multiplicar su peso por cero va a producir cero independientemente de cuánto lo cambiemos. Corregirlo carece de efecto inmediato sobre este ejemplo. En cambio, aumentar el peso de un casillero activo eleva el puntaje si volvemos a mostrar el mismo ejemplo. El sesgo participa siempre. Podés imaginarlo como el peso de una tercera entrada que está permanentemente encendida. Esa imagen explica por qué recibe una corrección incluso cuando el plato de monedas está vacío.

### Una primera vuelta completa

Arrancamos con «¿Cómo pago?». Las dos entradas están en cero. El puntaje es cero y, por la convención del empate, el programa predice uno. El resultado esperado era cero. Tenemos una diferencia de menos uno. Como ninguna señal estaba activa, los pesos quedan en cero. El sesgo baja a menos uno. La próxima vez que aparezca un plato vacío, la máquina va a producir menos uno y va a elegir la clase cero.

Le mostramos «Te transferí». La primera entrada vale uno, la segunda cero. El primer peso todavía vale cero y el sesgo vale menos uno. El puntaje es menos uno, la predicción es cero y el ejemplo está bien clasificado. Dejamos los parámetros como estaban. Con «Sigue pendiente» ocurre algo equivalente. Esta vez está activa la segunda señal, pero su peso también es cero. Llegamos al cuarto mensaje habiendo hecho una sola corrección.

El cuarto dice «Transferí y sigue pendiente». Las dos entradas valen uno. Los pesos siguen en cero y el sesgo vale menos uno. La máquina predice cero cuando esperábamos uno. Ahora la diferencia es positiva y las dos señales estaban activas. Suben los dos pesos a uno y el sesgo vuelve a cero. Terminamos la primera vuelta con uno, uno y cero. Acabamos de completar una **época**, la palabra que se usa para una pasada por el conjunto de entrenamiento.

Volvé al primer mensaje antes de festejar. Un plato vacío con sesgo cero vuelve a clasificarse como uno. La corrección del último caso desarmó el acierto que habíamos conseguido al principio. Esto puede resultar contraintuitivo si venís de agregar casos a un diccionario de respuestas. Un diccionario guarda una entrada en una posición y puede conservar intactas las demás. En nuestra máquina todos los ejemplos comparten los tres parámetros. Un cambio provocado por una sola observación puede modificar la respuesta para otras que ya habíamos revisado.

### La segunda vuelta y el momento en que la regla empieza a aparecer

El plato vacío vuelve a bajar el sesgo a menos uno. En el segundo ejemplo la primera señal aporta uno y el sesgo resta uno. Hay empate, la salida es uno y esperábamos cero. Bajamos el primer peso a cero y el sesgo a menos dos. En el tercer ejemplo la segunda señal aporta uno. Con el sesgo en menos dos, el total es menos uno y la respuesta es correcta. En el cuarto ejemplo ambas señales juntas aportan un único punto porque el primer peso está en cero. El total es menos uno. Como esperábamos una revisión, subimos los dos pesos y el sesgo. Cerramos la segunda época con uno, dos y menos uno.

Te dejo la ejecución entera resumida por vueltas, siempre con los mensajes en el orden de la tabla anterior. La columna de errores registra lo que ocurrió mientras el programa iba cambiando. El resto de las columnas muestra la fotografía al terminar cada vuelta.

| Época | Errores durante la vuelta | Peso de transferencia | Peso de pendiente | Sesgo |
|---|---|---|---|---|
| 1 | 2 | 1 | 1 | 0 |
| 2 | 3 | 1 | 2 | −1 |
| 3 | 3 | 1 | 2 | −2 |
| 4 | 2 | 2 | 2 | −2 |
| 5 | 1 | 1 | 2 | −3 |
| 6 | 0 | 1 | 2 | −3 |

Con los valores finales, un plato vacío obtiene menos tres. La primera señal sola obtiene menos dos. La segunda sola obtiene menos uno. Juntas llegan a cero y activan la revisión. Si recordás la solución manual, habíamos usado uno, uno y menos dos. Ambas soluciones producen la misma tabla de respuestas. Ya tenés una primera razón para desconfiar de una interpretación demasiado literal de los pesos. El segundo terminó valiendo el doble que el primero incluso cuando la tarea les da un papel simétrico. La trayectoria de entrenamiento y el orden de los ejemplos influyeron en la solución encontrada.

### La ejecución en TypeScript

Leé la función de arriba hacia abajo una vez. Después mirá únicamente dónde cambian los tres números. La entrada de cada iteración contiene dos características y una etiqueta esperada. La función produce un historial para que puedas convertir cada época en una fila de una tabla React.

```ts
type Bit = 0 | 1;
type Ejemplo = readonly [Bit, Bit, Bit];
type Pesos = { a: number; b: number; sesgo: number };

function predecir(p: Pesos, x: Bit, y: Bit): Bit {
  const puntaje = p.a * x + p.b * y + p.sesgo;
  return puntaje >= 0 ? 1 : 0;
}

function entrenar(datos: readonly Ejemplo[], limite = 20) {
  if (datos.length === 0) throw new Error("Faltan ejemplos");
  if (!Number.isInteger(limite) || limite < 1) {
    throw new Error("El límite debe ser un entero positivo");
  }
  const p: Pesos = { a: 0, b: 0, sesgo: 0 };
  const historia: Array<Pesos & { epoca: number; errores: number }> = [];

  for (let epoca = 1; epoca <= limite; epoca++) {
    let errores = 0;
    for (const [x, y, esperado] of datos) {
      const diferencia = esperado - predecir(p, x, y);
      if (diferencia === 0) continue;
      p.a += diferencia * x;
      p.b += diferencia * y;
      p.sesgo += diferencia;
      errores++;
    }
    historia.push({ ...p, epoca, errores });
    if (errores === 0) break;
  }
  return historia;
}

const casos: Ejemplo[] = [
  [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 1]
];

console.table(entrenar(casos));
```

Si estás escuchando, hay un detalle de frontend escondido en la línea que guarda la historia. Copiamos los tres números de la máquina cada vez que termina una vuelta. Si guardáramos siempre la referencia al mismo objeto mutable, al final todas las épocas parecerían tener los pesos finales. Tendríamos un entrenador correcto y un instrumento de observación defectuoso. El mismo cuidado que usás al guardar versiones del estado en React te permite evitar una conclusión falsa sobre cómo aprende un algoritmo.

Ahora merece la pena hacer una objeción. Conocíamos la regla desde el principio. Una expresión con dos booleanos habría dado la misma respuesta con menos esfuerzo. Exactamente. Elegimos una tarea transparente para poder inspeccionar cada ajuste. Cuando el equipo conoce una regla estable y necesita que se cumpla en todos los casos, escribirla directamente es una excelente decisión. La inversión en aprender empieza a tener sentido cuando el patrón resulta difícil de especificar, existen ejemplos representativos y podemos medir los errores que estamos dispuestos a aceptar.

## 2.6. Cuatro esquinas que una recta nunca va a separar

Vamos a cambiar de escritorio para que el siguiente problema se sienta propio de tu perfil. Estás construyendo una herramienta que compara una especificación de Figma con un componente de Storybook. La diseñadora preparó un botón y la persona que lo implementó declara si su versión está deshabilitada. La herramienta lee el estado esperado del diseño y el estado observado de la implementación. Queremos levantar una alerta cuando los dos difieren.

Si ambos dicen habilitado, todo está bien. Si ambos dicen deshabilitado, también. Si uno dice habilitado y el otro deshabilitado, hay que revisar. Ya conocés el código que resuelve esta comparación en JavaScript. Guardalo un momento. Ese problema diminuto permite entender una de las limitaciones más instructivas de un clasificador lineal y, de paso, por qué una capa adicional puede cambiar tanto lo que una red consigue representar.

| Diseño deshabilitado | Implementación deshabilitada | ¿Alerta? |
|---|---|---|
| 0 | 0 | 0 |
| 1 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 1 | 0 |

La lógica de esta tabla se conoce como O exclusiva, o XOR. Dibujá un cuadrado y usá las coordenadas horizontales para diseño y las verticales para implementación. El cero cero cae abajo a la izquierda. El uno uno queda arriba a la derecha. Pintá estos dos vértices del mismo color. Los otros dos, arriba a la izquierda y abajo a la derecha, pertenecen a la clase de alerta. Pintalos del otro color.

| Implementación | Diseño 0 | Diseño 1 |
|---|---|---|
| **1** | 🔴 Revisar | 🟢 Coinciden |
| **0** | 🟢 Coinciden | 🔴 Revisar |

Ahora intentá apoyar una regla sobre el papel de manera que las dos esquinas verdes queden de un lado y las dos rojas del otro. Podés girarla y moverla. Siempre queda alguna esquina mal situada. Al poner las decisiones de un perceptrón en un plano, la frontera entre sus dos respuestas tiene exactamente esa forma de recta. La ecuación que usamos antes, cuando el puntaje es cero, describe las posiciones donde la decisión cambia. Modificar los pesos cambia la orientación y modificar el sesgo desplaza la frontera para pesos fijos. Ninguno de esos movimientos dobla la regla.

Si preferís una demostración que puedas seguir sin dibujar, usemos las cuatro cuentas. Para que el caso cero cero salga sin alerta, el sesgo debe ser negativo. Para que uno cero produzca alerta, el primer peso tiene que compensar por sí solo todo lo que resta el sesgo. Para que cero uno produzca alerta, el segundo peso tiene que hacer lo mismo. Imaginá que el sesgo vale menos tres. Cada peso tiene que valer por lo menos tres. Cuando se encienden las dos entradas, suman por lo menos seis y el sesgo resta tres. Quedan por lo menos tres puntos y aparece una alerta en el caso que debía quedar tranquilo. Si elegís cualquier otra cantidad negativa para el sesgo, el argumento funciona igual.

Probá reemplazar los datos del entrenamiento por estos cuatro casos. El límite de épocas ahora cumple una función importante.

```ts
const diferencias: Ejemplo[] = [
  [0, 0, 0], [1, 0, 1], [0, 1, 1], [1, 1, 0]
];
console.table(entrenar(diferencias, 10));
```

Una época sin errores implicaría que los mismos tres números sirven para los cuatro casos. Acabamos de demostrar que esos números no existen. En conjuntos finitos que admiten una separación lineal estricta, la regla clásica del perceptrón, bajo sus condiciones habituales, encuentra una separación tras un número finito de correcciones al repetir los ejemplos. En este segundo conjunto falta precisamente la condición de separabilidad. Si algún día un entrenamiento agota el tiempo asignado, acordate de otra distinción. La demora por sí sola tampoco demuestra imposibilidad. Acá tenemos una prueba independiente gracias a las cuatro cuentas.

### Cómo se dobla la frontera

Hay una salida ingeniosa. Una primera unidad se especializa en detectar «el diseño está deshabilitado y la implementación sigue habilitada». Una segunda detecta el desacuerdo inverso. Una unidad final pregunta si se activó cualquiera de las dos. La primera resta la segunda entrada a la primera y exige que el resultado llegue a uno. La segunda hace la resta al revés. Al combinar ambas, la capa final recibe una representación mucho más útil para la decisión.

```mermaid
flowchart TD
  D["Diseño"] --> A["Solo diseño deshabilitado"]
  I["Implementación"] --> A
  D --> B["Solo implementación deshabilitada"]
  I --> B
  A --> C["¿Alguna diferencia?"]
  B --> C
  C --> R["Mostrar el resultado"]
```

```ts
function alerta(x: Bit, y: Bit): Bit {
  const soloDiseno = predecir({ a: 1, b: -1, sesgo: -1 }, x, y);
  const soloCodigo = predecir({ a: -1, b: 1, sesgo: -1 }, x, y);
  return predecir({ a: 1, b: 1, sesgo: -1 }, soloDiseno, soloCodigo);
}
```

Con las dos entradas en uno, ambas restas producen cero y las dos unidades intermedias quedan apagadas. Con la primera en uno y la segunda en cero, solamente la primera llega a uno. La última unidad reconoce la presencia de esa diferencia. El salto importante es que introdujimos una **capa oculta**, un conjunto de resultados intermedios que se calculan dentro de la red. Les pusimos nombres porque diseñamos la solución a mano. En una red aprendida, podés disponer de millones de resultados intermedios sin que cada uno tenga una traducción tan limpia al castellano.

También introdujimos una **no linealidad**. Cada unidad toma una suma y la convierte en una decisión de umbral. Si eliminás esa decisión entre capas y te limitás a combinar sumas ponderadas con otras sumas ponderadas, al desarrollar los paréntesis terminás con una sola combinación de las entradas y un término independiente. Podrías apilar cien capas de ese tipo y seguirías con una frontera recta al aplicar un único umbral al final. El capítulo siguiente va a retomar este punto cuando aparezca la dificultad de entrenar todos esos valores internos.

En el Laboratorio de Ideas, implementá la comparación real con `diseno.disabled !== boton.disabled` cuando ambos sean booleanos válidos y comparables. Acabamos de ocupar varias páginas para justificar por qué una línea alcanza en producción y para explicar qué clase de dificultades exige una arquitectura más rica cuando la regla todavía se desconoce. La pregunta interesante en un sistema de diseño aparece antes de esa línea. ¿Cómo encuentra una herramienta cuál de los cientos de componentes de la biblioteca corresponde a un elemento que alguien dibujó y llamó «Frame 237»?

## 2.7. ELIZA y el instante en que el usuario completa la máquina

En 1966 Joseph Weizenbaum publicó un artículo sobre ELIZA, un programa que procesaba intercambios en lenguaje natural mediante guiones. Uno de los más conocidos, DOCTOR, simulaba ciertos recursos conversacionales asociados a una entrevista terapéutica. La elección tenía una propiedad de diseño extraordinaria. En ese contexto podía resultar natural devolver una pregunta, retomar una expresión del interlocutor o invitarlo a ampliar una idea. El usuario aportaba buena parte del material que hacía coherente el diálogo.

ELIZA podía buscar palabras clave, aplicar prioridades, descomponer una expresión en partes y volver a ensamblar algunas dentro de una respuesta. Sus guiones admitían alternativas y mecanismos para recuperar material anterior. Para entender el efecto, vamos a construir un pariente lejano mucho más pequeño. Las frases que siguen son nuestras y el programa está reducido al mínimo para observar una decisión de interfaz.

> **Elena** — Me preocupa que diciembre siga pendiente.
>
> **Asistente** — ¿Desde cuándo te preocupa que diciembre siga pendiente?
>
> **Elena** — Desde que me llegó el recibo.
>
> **Asistente** — ¿Qué información aparece en el recibo?

Un observador podría pensar que el sistema entendió que existe un recibo y que necesita investigarlo. Mirá una manera de producir ese intercambio.

```ts
function responder(mensaje: string): string {
  const texto = mensaje.trim().replace(/[.!?]+$/u, "");
  const partes = /^me preocupa (.+)$/iu.exec(texto);
  if (partes) return `¿Desde cuándo te preocupa ${partes[1]}?`;
  if (/\brecibo\b/iu.test(texto)) {
    return "¿Qué información aparece en el recibo?";
  }
  return "¿Podés contarme un poco más?";
}
```

La primera regla reconoce una forma al comienzo del texto y guarda lo que queda. El programa coloca ese fragmento dentro de una pregunta. La segunda busca una palabra y devuelve una oración escrita de antemano. Probá escribir «No tengo recibo». La respuesta va a preguntarte qué información aparece en él. Si escribís «Me preocupa que me preguntes siempre lo mismo», el sistema se las arregla para devolverte una pregunta que probablemente confirme tu preocupación.

¿Qué vio Elena en la primera conversación? Vio que el asistente usó sus propias palabras y que habló del recibo justo cuando ella lo mencionó. ¿Qué vio el programa? Una secuencia compatible con una expresión regular y luego una palabra clave. Un diseñador podría mejorar considerablemente la impresión de comprensión agregando una animación de escritura, el nombre de la persona y una pequeña demora. Ninguno de esos cambios le da acceso al movimiento M17.

Hagamos una prueba de investigación de producto. Prepará tres prototipos con la misma conversación. En uno aparece un avatar humano, el indicador «Revisando tu cuenta» y una respuesta instantánea. En otro aparece «Asistente de orientación» y una frase que aclara que todavía no se consultaron movimientos. En el tercero, una acción visible permite solicitar la consulta y luego se muestra el resultado con su hora. Al terminar, preguntale a cada participante «¿Qué información de tu cuenta creés que miró la aplicación?». Anotá qué operación cree que ocurrió, qué hecho supone confirmado y qué haría después.

La primera variante tiene una indicación falsa si nunca hubo una consulta. Usala únicamente en una simulación controlada, con información ficticia y explicando el objetivo al finalizar. La diferencia entre respuestas revela algo que una escala de satisfacción puede ocultar. Un interlocutor puede valorar la amabilidad de la conversación y salir convencido de que el equipo ya inició una gestión. Esa falsa creencia tiene consecuencias concretas si deja de realizar un paso que todavía necesitaba hacer.

La comparación con un modelo de lenguaje contemporáneo exige cuidado. Una red que aprendió regularidades del lenguaje puede construir respuestas nuevas, resolver numerosas reformulaciones y atender a relaciones que el guion mínimo jamás contempló. Reducir esa capacidad a buscar palabras clave dejaría afuera buena parte de lo que estudiaremos después. La lección que se conserva desde ELIZA pertenece a la interfaz. La calidad de una conversación influye en lo que una persona imagina acerca de las capacidades del sistema. El diseñador necesita darle indicios observables para que pueda distinguir entre una interpretación, una consulta realizada y una operación completada.

En React eso se puede traducir en una decisión muy precisa. La leyenda «Consultando movimientos» se activa cuando tu aplicación efectivamente inicia esa consulta. La frase «Encontramos un ingreso» depende de un resultado válido. La frase «Se aplicó el importe» depende de la confirmación que identifica la operación. Aunque el asistente redacte el resto del mensaje, esos estados deberían poder probarse simulando una API lenta, otra vacía y una tercera que rechaza el pedido. Si podés cambiar el modelo de texto y las tres pruebas siguen describiendo lo que ve Elena, construiste una separación útil.

## 2.8. Sistemas expertos y el arte de hacer la siguiente pregunta

Durante los años setenta, en Stanford, el proyecto MYCIN exploró cómo organizar conocimientos especializados mediante reglas para asistir en un dominio médico acotado. Nos interesa su arquitectura informática. Había conocimiento expresado en reglas, procedimientos para decidir qué examinar, mecanismos para tratar evidencia incierta y facilidades para explicar partes del razonamiento. Una de las ideas más fértiles de esta tradición fue separar lo que una comunidad de especialistas sabe de la maquinaria que recorre ese conocimiento para responder una pregunta.

Imaginá que estás entrevistando a la persona que mejor conoce un sistema de diseño. Le enseñás una captura y le preguntás si el botón que aparece abajo a la derecha puede publicarse. Te responde que necesita verlo con el teclado. Le mostrás una grabación. Te pregunta si el componente usa la variante compartida o si alguien lo copió. Le mostrás el código. Te pregunta qué ocurre cuando la operación tarda varios segundos. Con cada respuesta descubrís una condición que estaba escondida detrás de su aparente capacidad de mirar una pantalla y saber que algo anda mal.

Pensemos el sistema experto como una mesa con tres objetos. Hay una carpeta con políticas, una hoja con las observaciones de la revisión actual y un procedimiento que decide qué política revisar a partir de las observaciones disponibles. En los libros vas a encontrar los términos **base de conocimiento**, **memoria de trabajo** y **motor de inferencia**. Tenerlos separados permite cambiar la regla de un equipo sin reescribir el mecanismo que compara hechos o reconstruye una explicación. En productos pequeños puede alcanzar con funciones puras y una estructura de datos. Una plataforma especializada empieza a justificarse cuando hay muchas reglas, versiones, dependencias o equipos que necesitan mantenerlas.

Construyamos una revisión de componentes. El equipo acordó que, para marcar como completa una prueba específica de interacción, hace falta verificar dos condiciones. El control debe poder activarse con el teclado cuando está habilitado y debe impedir envíos repetidos durante una operación pendiente. Para nuestra práctica, la primera condición se considera observada si existe una ejecución de la prueba de teclado sobre la versión que vamos a entregar. La segunda requiere un escenario de dos activaciones rápidas con una respuesta demorada. Esa lista cubre el alcance de este ejercicio. Una evaluación completa de accesibilidad y de calidad del componente requeriría muchas más comprobaciones.

Podés recorrer el conocimiento en dos direcciones. En el **encadenamiento hacia adelante**, empezás por los hechos que llegaron. Un navegador informa que la activación con teclado funcionó en la versión 48. El sistema agrega el hecho «teclado verificado en 48». Después llega la ejecución con doble activación. Se observó una sola solicitud. Ahora hay dos hechos que habilitan una nueva conclusión, «prueba de interacción completa en 48». Este procedimiento se lleva bien con un sistema donde los resultados de varias pruebas van llegando en momentos distintos y un tablero necesita reflejar qué se sabe hasta ahora.

En el **encadenamiento hacia atrás**, empezás por una pregunta. ¿Podemos dar por completada la prueba de interacción de la versión 48? El motor busca una regla que permitiría llegar a esa conclusión. Descubre que necesita dos hechos. Consulta el primero y encuentra un resultado válido. Consulta el segundo y encuentra una prueba exitosa de la versión 47. Le queda una meta pendiente. Conseguir el resultado de la segunda prueba sobre la versión 48. En lugar de ejecutar toda la batería desde cero puede pedir esa observación, siempre que las demás sigan siendo válidas. MYCIN es un ejemplo histórico importante de este razonamiento guiado por metas.

```mermaid
flowchart TD
  G["¿Prueba completa en 48?"] --> K["Verificar teclado en 48"]
  G --> S["Verificar doble activación en 48"]
  K --> A["Resultado vigente"]
  S --> B{"¿Qué versión se probó?"}
  B -->|47| C["Falta evidencia para 48"]
  B -->|48| D["Revisar resultado"]
  C --> E["Solicitar escenario con demora"]
```

Si escuchás el mapa, la pregunta del principio abre dos ramas. La primera se cierra con un resultado vigente. La segunda queda abierta porque la evidencia corresponde a una versión anterior. El sistema puede explicar exactamente por qué solicita otra ejecución. Esa capacidad de contestar «¿para qué me estás pidiendo esto?» es una de las contribuciones más prácticas de estudiar los sistemas expertos si venís del diseño de interacción.

Llevá el procedimiento a la aplicación de Elena. Necesitamos determinar si tiene sentido pedirle una referencia de transferencia. Si ya contamos con un movimiento identificado, una asignación completa y una cuota cubierta, la pregunta probablemente sobre. Si tenemos dos movimientos del mismo importe y todavía no pudimos identificar a cuál se refiere, la referencia podría distinguirlos. Si el servicio está caído y no podemos leer ningún movimiento, pedirle que vuelva a cargar todo puede trasladarle el costo de un error de infraestructura. Un formulario inteligente puede surgir de una política de preguntas condicionales cuidadosamente investigada.

### El problema de mantener vivo el conocimiento

Hasta ahora supusimos que todo el equipo está de acuerdo. Un lunes alguien pide que los botones de acciones críticas requieran una revisión adicional. El martes otro equipo suma una excepción para una acción reversible. El miércoles aparece un caso que pertenece a las dos categorías. Podrías ordenar las reglas de forma que la última siempre gane, pero estarías convirtiendo el orden del archivo en una política de producto. El jueves alguien ordena las líneas alfabéticamente y la decisión cambia sin que se haya modificado una sola condición.

Una manera de hacer visible el problema consiste en registrar qué reglas se activaron y devolver un conflicto explícito cuando dos conclusiones incompatibles carecen de una prioridad acordada. Acompañá cada regla importante con un caso que deba activarla, otro muy parecido que deba quedar afuera y un caso donde se cruce con la excepción más probable. También conviene identificar la versión de la política y quién puede modificarla. Una explicación reproducible necesita saber qué regla se usó en aquel momento, incluso cuando el equipo ya cambió de criterio.

La adquisición y el mantenimiento del conocimiento fueron dificultades centrales de los sistemas expertos. A veces el especialista resolvía bien una situación y tenía problemas para describir el criterio. En otros casos la regla se entendía perfectamente y el costo aparecía al mantenerla vigente frente a miles de combinaciones. A esa dificultad de extraer y formalizar conocimiento se la suele llamar cuello de botella de adquisición del conocimiento. El aprendizaje automático ofrece otra vía para capturar ciertas regularidades. El costo se desplaza hacia la selección de ejemplos, la definición de etiquetas, la evaluación y la vigilancia de los cambios.

Otra enseñanza de MYCIN es que la incertidumbre también requiere una representación. El sistema trabajó con factores de certeza para expresar y combinar apoyo a conclusiones. Esos factores tenían reglas propias. En tu aplicación vas a encontrarte con números de formas muy distintas que parecen expresar confianza. El puntaje de nuestro perceptrón podía ser menos tres o cero. La similitud entre dos documentos puede ocupar otro intervalo. Un clasificador estadístico puede intentar estimar una probabilidad. Convertir cualquiera de esos valores en «92 % seguro» simplemente porque la interfaz tiene lugar para un porcentaje sería inventar una interpretación.

Para justificar una probabilidad de ese tipo necesitás, entre otras cosas, estudiar la **calibración**. Supongamos que conservaste cien sugerencias comparables a las que el modelo asignó una probabilidad cercana al ochenta por ciento de pertenecer a la bandeja de discrepancias. Revisores independientes aceptaron ochenta. Ese grupo es compatible con una buena calibración en esa zona. Si aceptaron apenas cuarenta, el número que mostraste induce una expectativa exagerada. Harían falta más grupos, suficientes observaciones y una revisión de cómo fueron seleccionadas para evaluar el sistema en conjunto. Una probabilidad bien calibrada describe una frecuencia en situaciones comparables. Para Elena sigue importando qué evidencia hay en el caso particular.

## 2.9. El día que le sacamos las dos monedas a la persona que leía

Durante el entrenamiento del perceptrón hicimos una concesión enorme. Alguien convirtió cada mensaje en dos señales impecables. Ahora quitamos a esa persona y volvemos a la frase «Si hubiera pagado, no estaría preguntando cómo hacerlo». El programa tiene que transformar una secuencia de caracteres en algo que sirva para decidir. Una primera propuesta podría marcar la señal de pago cuando encuentra «pagué», «pagado» o «transferí», y la señal de persistencia cuando encuentra «pendiente», «sigue» o «todavía». Es barata, entendible y útil como referencia de comparación. Veamos dónde empieza a fallar.

| Mensaje | Lo que reconoce el detector literal | Interpretación relevante |
|---|---|---|
| Ya pagué y sigue pendiente | Pago y persistencia | Discrepancia explícita |
| No pagué y sigue pendiente | Pago y persistencia | Reconoce que todavía debe |
| Pagué noviembre y sigue pendiente diciembre | Pago y persistencia | Hay dos períodos distintos |
| Ya te mandé lo de este mes y me aparece en rojo | Ninguna de las dos | Posible discrepancia |
| Pagué y ya no figura pendiente | Pago y persistencia | El problema parece resuelto |

Mirá las dos primeras filas. Una sola palabra cambia la interpretación. Las dos producen exactamente la misma entrada para el clasificador. Imaginá que le das al clasificador un millón de ejemplos más, un servidor diez veces más potente o diez capas adicionales. Si sigue recibiendo exclusivamente los mismos dos bits para ambas frases, cualquier función determinista de esos bits tendrá que devolver el mismo resultado para ambas. Una función aleatoria podría variar de respuesta, pero con esos dos bits tampoco puede distinguir sistemáticamente cuál de las dos oraciones recibió. Perdimos la información antes de que la parte que aprende pudiera verla.

La tercera fila agrega una dificultad distinta. La afirmación de pago y la existencia de una deuda pueden ser verdaderas al mismo tiempo y referirse a objetos diferentes. Un detector de negaciones impecable seguiría sin resolverlo. Habría que reconstruir qué acción corresponde a qué período. La quinta exige saber a qué se aplica la negación. Si desactivás todas las señales cada vez que aparece la palabra «no», vas a resolver una fila y a romper otras. Probá con «No entiendo por qué sigue pendiente si ya pagué». La negación modifica entender. La afirmación de pago sigue presente.

El trabajo de decidir qué propiedades de un dato se entregan al modelo se conoce como **ingeniería de características**. Una característica puede ser la presencia de una palabra, la cantidad de días desde una operación, una coincidencia entre dos períodos o la distancia entre dos expresiones dentro de una frase. Definir buenas características incorpora conocimiento del dominio. También puede introducir una trampa cuando una señal está disponible en el historial que usás para entrenar y todavía no existe en el instante en que la aplicación debe predecir.

Supongamos que exportás las conversaciones de soporte una semana después de haberlas resuelto. El archivo contiene el mensaje inicial, el nombre de la bandeja final y el texto de la respuesta del operador. El modelo aprende que cuando aparece «confirmamos la asignación», el caso suele pertenecer a discrepancias. En una evaluación hecha con el mismo tipo de exportación parece extraordinario. En la aplicación recibe únicamente el mensaje inicial. Le acabás de retirar su característica más útil. Para detectar esta fuga de información dibujá una línea temporal y cortá cada ejemplo en el instante exacto en que el producto necesita tomar la decisión.

Podés pensar el aprendizaje profundo como una respuesta parcial a la dificultad de decidir a mano qué información extraer. En lugar de definir todas las características intermedias por anticipado, entrenamos transformaciones sucesivas que pueden aprender representaciones útiles para un objetivo. En 1986 David Rumelhart, Geoffrey Hinton y Ronald Williams publicaron un trabajo muy influyente sobre cómo aprender representaciones ajustando los pesos de una red al propagar información del error hacia las capas anteriores. La técnica tiene antecedentes. El interés para nosotros es la posibilidad de enseñarles algo a las unidades intermedias aun cuando solamente contamos con una respuesta de referencia para la salida final.

Volvé al ejercicio de las dos monedas. Nos resultó sencillo corregir un peso de salida porque conocíamos el resultado esperado y sabíamos qué entrada estaba activa. Ahora imaginá una red de cinco capas que termina enviando un mensaje a la bandeja equivocada. Sabemos cuál era la bandeja correcta. Nadie escribió qué valor tendría que haber producido la unidad cuarenta y tres de la segunda capa. ¿Cómo distribuimos la responsabilidad del error? Esa es la pregunta con la que vamos a entrar al capítulo III.

## 2.10. Laboratorio de Ideas · Un inspector de decisiones en React

La primera pieza que te propongo construir para tu portfolio es una pantalla que permita ver cómo una entrada se transforma en una decisión. Imaginá dos columnas en escritorio. A la izquierda hay un grupo de mensajes ficticios que se puede recorrer con el teclado. A la derecha aparecen las señales detectadas, el puntaje que calculó cada versión del perceptrón y la bandeja sugerida. En el celular, mantené el mensaje elegido encima de su explicación y colocá los controles de navegación cerca. Si la diferencia entre dos mensajes es una negación, subrayá la palabra que cambia y explicá con texto qué efecto tuvo. Que se pueda entender con el color apagado.

Empezá por construir el panel que permite recorrer las épocas de entrenamiento. Poné el tipo `Ejemplo`, las funciones `entrenar` y `predecir`, sus tipos auxiliares y la constante `casos` del apartado 2.5 en el mismo módulo que el componente siguiente. Si trabajás en un entorno que separa componentes de servidor y cliente, ubicá la directiva de cliente al comienzo del módulo interactivo. El ejemplo usa datos fijos, así que podemos ejecutar el entrenamiento una vez al evaluar el módulo. En una aplicación donde el usuario edite los datos, calcularías otra historia al cambiar el conjunto.

```tsx
import { useState } from "react";

const vueltas = entrenar(casos);

export function Inspector() {
  const [indice, cambiarIndice] = useState(0);
  const actual = vueltas[indice];
  if (!actual) return <p>No hay una época disponible.</p>;

  const fallos = casos.filter(
    ([x, y, etiqueta]) => predecir(actual, x, y) !== etiqueta
  );

  return (
    <section aria-labelledby="titulo-inspector">
      <h2 id="titulo-inspector">Inspector de decisiones</h2>
      <label htmlFor="epoca">Época de entrenamiento</label>
      <input
        id="epoca"
        type="range"
        min={1}
        max={vueltas.length}
        value={indice + 1}
        onChange={evento => cambiarIndice(evento.target.valueAsNumber - 1)}
      />
      <div aria-live="polite">
        <p>Época {actual.epoca} de {vueltas.length}</p>
        <p>Pesos {actual.a} y {actual.b}. Sesgo {actual.sesgo}.</p>
        <p>Errores durante la vuelta {actual.errores}</p>
        <p>Errores al evaluar los pesos finales de esta vuelta {fallos.length}</p>
      </div>
    </section>
  );
}
```

Hay una razón muy concreta para mostrar dos cantidades de errores. En la primera época se cometieron dos errores a medida que los pesos iban cambiando. Al terminar esa vuelta, los pesos valían uno y uno y el sesgo cero. Si congelás esos valores y volvés a clasificar los cuatro ejemplos sin permitir correcciones, el resultado es uno para los cuatro. Ahora tenés tres errores. Un usuario que ve dos contadores diferentes llamados «errores» va a desconfiar de la aplicación. Un usuario que puede reconstruir a qué instante corresponde cada medición acaba de aprender algo importante sobre el entrenamiento.

Notá también qué guardaste en el estado de React. Solamente el índice de la vuelta seleccionada. Los pesos se obtienen de la historia. Los fallos se calculan a partir de esos pesos y los casos. Si duplicaras todos esos valores en varios estados y los sincronizaras con efectos, abrirías la posibilidad de ver durante un render los pesos de una vuelta junto con los errores de otra. La misma disciplina que usabas para pasar datos de un padre a un hijo te sirve ahora para diseñar una herramienta que explica un modelo. Si extraés el selector a un hijo, el padre le entrega el índice y una función para comunicar el cambio. Si extraés la tabla a otro hijo, recibe la fotografía de los parámetros ya seleccionados.

### Tres pruebas para hacer antes de pasar al capítulo siguiente

**Primera prueba.** Detenete en la quinta época y compará los dos contadores. Antes de ejecutar el código, preguntate si puede haber un error durante la vuelta y ninguno al evaluarla al final. La respuesta es afirmativa. La quinta vuelta corrige el segundo ejemplo y termina con uno, dos y menos tres. Esos valores clasifican bien las cuatro filas. La sexta vuelta permite comprobarlo sin cambiar nada. La diferencia entre encontrar una solución y comprobar que funciona quedó representada en dos posiciones consecutivas del selector.

**Segunda prueba.** Mantené los cuatro ejemplos con sus etiquetas y permutá las dos filas intermedias. ¿Qué debería permanecer estable? La salida final para las cuatro combinaciones cuando el entrenamiento alcanza una vuelta sin errores. ¿Qué puede cambiar? Los parámetros concretos. Por simetría de las entradas y de la inicialización, en esta ejecución los pesos finales intercambian posiciones y quedan en dos y uno, con sesgo menos tres. Es una buena prueba para discutir con un entrevistador qué propiedades vale la pena fijar en un test de producto y cuáles corresponden al detalle de una implementación.

**Tercera prueba.** Agregá a la lista dos frases con exactamente las mismas señales detectadas y etiquetas opuestas. Antes de cambiar la arquitectura, localizá el punto donde se volvieron indistinguibles. Si fue el detector literal, conservá los mensajes originales como casos de prueba y mejorá la representación de la negación. Si dos revisores discreparon sobre la misma frase completa, investigá el criterio de etiquetado. Si la respuesta depende de una conversación anterior que no llegó a la aplicación, incorporá una pregunta aclaratoria o recuperá el contexto pertinente con los permisos adecuados. Cada diagnóstico conduce a un cambio diferente.

Para cerrar el laboratorio, grabá una demostración breve. Mostrá los dos errores de la primera vuelta, congelá los pesos y explicá por qué aparecen tres. Cambiá al caso de las cuatro esquinas y mostrá que el contador nunca llega a cero durante las diez vueltas. Terminá con los dos mensajes que el detector confunde. En pocos minutos habrás mostrado tres problemas que suelen mezclarse al evaluar sistemas de IA. El instante en que medís, la clase de funciones que tu arquitectura puede expresar y la información que conservaste al representar el problema.

Si te interesa llevar este capítulo a código, la continuación natural en **Laboratorio de Ideas** es armar el inspector completo, agregarle los casos de Storybook, comprobar el entrenador con Vitest y recorrer el selector con Playwright. Una vez que esa primera versión funcione, podemos exponer la predicción desde un BFF en Express y observar qué responsabilidades cambian de lugar cuando la ejecución se muda del navegador al servidor.

## Lecturas para profundizar

- [Dartmouth · La propuesta y el encuentro de 1956](https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth). Para distinguir el programa de investigación que se propuso de los resultados que aparecieron después.
- [McCulloch y Pitts · A Logical Calculus of the Ideas Immanent in Nervous Activity](https://www.cs.cmu.edu/~cdm/resources/McCullochPitts1943.pdf). El trabajo de 1943 ayuda a reconocer qué simplificaciones introdujimos en la neurona de papel.
- [Newell, Shaw y Simon · Empirical Explorations of the Logic Theory Machine](https://iiif.library.cmu.edu/file/Newell_box00028_fld01976_doc0005/Newell_box00028_fld01976_doc0005.pdf). Para ver cómo se investigaba una búsqueda guiada por heurísticas.
- [Smithsonian · Mark I Perceptron](https://americanhistory.si.edu/collections/object/nmah_334414). Mirá la máquina y comparala con los tres parámetros de nuestra versión de aula.
- [Cornell · Perceptron Algorithm](https://www.cs.cornell.edu/courses/cs3780/2026sp/slides/lec4.pdf). Para estudiar la geometría de la separación y las condiciones de convergencia. Prestá atención a la convención usada para las etiquetas.
- [Joseph Weizenbaum · ELIZA](https://doi.org/10.1145/365153.365168). Buscá los mecanismos de descomposición y reensamblado y contrastalos con las dos reglas del capítulo.
- [Stanford · Production Systems](https://web.stanford.edu/class/cs227/Lectures/lec09a.pdf) y [Buchanan y Shortliffe · Los experimentos de MYCIN](https://www.ncbi.nlm.nih.gov/nlmcatalog/101521757). La primera referencia presenta los mecanismos. La segunda identifica el libro que documenta el proyecto.
- [Rumelhart, Hinton y Williams · Learning representations by back-propagating errors](https://www.nature.com/articles/323533a0). Como puente al capítulo III, intentá identificar qué necesitaría aprender una unidad intermedia cuando solamente conocemos la respuesta final.

