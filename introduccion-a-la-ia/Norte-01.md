# Norte Tecnológico · Inteligencia artificial para ingeniería de producto

*De Alan Turing a las arquitecturas agénticas · Volumen 1*

# Capítulo I. ¿Qué puede hacer una máquina con un símbolo?

## Prólogo. El día que desapareció un pago

Una persona abre una aplicación y lee que todavía debe la cuota de diciembre. Busca el comprobante de la transferencia. Lo tiene. Abre el chat y escribe cuatro palabras.

**Figura 01 · Tu recorrido profesional**

![El diseño y la ingeniería se cruzan cuando decidís qué información necesita una persona y cómo comprobarla.](graficos/01.svg)

El diseño y la ingeniería se cruzan cuando decidís qué información necesita una persona y cómo comprobarla.

**«Pero si ya pagué».**

Ahora imaginá que sos vos quien construyó esa aplicación. Tenés la pantalla de React, el servicio que calcula los saldos y la posibilidad de conectar un modelo de lenguaje. Antes de tocar el código, hacé el intento de contestarle.

¿Le dirías que se quede tranquila? ¿Le pedirías que vuelva a pagar? ¿Le mostrarías el mismo saldo que acaba de cuestionar? ¿Le preguntarías la fecha de la transferencia?

Cada respuesta da por cierta una historia diferente. Podría haber una demora en la acreditación. Podría haberse aplicado el dinero a noviembre. Tal vez dos personas comparten apellido y alguien eligió la fila equivocada. Incluso es posible que el pago esté perfecto y que la pantalla siga mostrando datos viejos. Vamos a acompañar este caso ficticio a lo largo del capítulo. Hay una razón para elegir una situación tan cotidiana. Si entendemos qué ocurre entre esas cuatro palabras y una respuesta responsable, vamos a encontrar, en escala pequeña, buena parte de los problemas que dieron origen a la inteligencia artificial.

### Qué vamos a llamar inteligencia artificial

Usaremos una definición de trabajo. La inteligencia artificial es el campo que investiga y construye sistemas capaces de realizar tareas que asociamos con capacidades como percibir, aprender, razonar, interpretar lenguaje, planificar y elegir acciones para alcanzar objetivos. La lista queda abierta porque las capacidades se pueden estudiar por separado y porque hay desacuerdos razonables sobre cómo reunirlas bajo una definición única. Pensemos en alguien que organiza un ensayo. Reconoce una voz en un audio con ruido. Interpreta que «me complicó el tren» probablemente significa que una persona va a llegar tarde. Reorganiza las posiciones de baile. Escucha una corrección y cambia la formación. Hay percepción, interpretación, planificación y aprendizaje. Cada tarea plantea una dificultad diferente para quien quiera construir un programa capaz de realizarla.

Una forma de estudiar la inteligencia consiste en observar cómo resolvemos esos problemas las personas. Otra consiste en buscar cualquier procedimiento que consiga buenos resultados bajo condiciones precisas. Si te interesa la memoria humana, importa mucho que el mecanismo propuesto explique nuestros olvidos. Si te interesa encontrar una ruta corta entre direcciones, podés aceptar un mecanismo muy diferente del que usaría un conductor. Según la pregunta cambia lo que cuenta como una buena explicación.

Hay una tercera posibilidad que interesa especialmente a quien diseña productos. Podés repartir el trabajo. Un programa encuentra tres rutas posibles, una persona conoce una restricción temporal del barrio y la interfaz le permite incorporarla. Para evaluar el resultado tenés que observar qué ocurre cuando trabajan juntos. A lo largo de este libro vamos a movernos entre tres escalas. La primera es la operación elemental, como cambiar una marca en una cinta. La segunda es el procedimiento completo, como encontrar una ruta o reconocer una frase. La tercera es el producto que pone ese procedimiento en manos de alguien. Cuando aparezca una palabra técnica, vamos a preguntarnos en cuál de esas escalas tiene sentido.

### Cómo recorrer el capítulo

Podés escuchar el capítulo en seis sesiones. La primera va de la representación a la lógica, hasta el apartado 1.3. En la segunda vas a ejecutar una máquina imaginaria y explorar sus límites, del 1.4 al 1.7. En la tercera vas a seguir el viaje de una palabra desde los bytes hasta una conversación, del 1.8 al 1.11. La cuarta reúne el aprendizaje, la evaluación y la resolución del caso inicial, del 1.12 al 1.14. La quinta sigue el texto desde React hasta el modelo, del 1.15 al 1.17. La sexta recorre RAG, herramientas y automatización, del 1.18 al 1.20. Las pausas tienen respuesta en el propio texto. Al final vas a encontrar el índice de los doce capítulos y las lecturas para profundizar.

## 1.1. ¿Puede mecanizarse el pensamiento humano?

Antes de que existiera la inteligencia artificial, antes de que existieran las computadoras personales, antes de que existieran los lenguajes de programación y mucho antes de que alguien imaginara una conversación con una máquina, existía una pregunta profundamente filosófica.

**Figura 02 · De la realidad a React**

![Una transferencia y su asignación son hechos distintos. La pantalla depende de qué hechos conservamos.](graficos/02.svg)

Una transferencia y su asignación son hechos distintos. La pantalla depende de qué hechos conservamos.

¿Puede el razonamiento humano convertirse en un procedimiento mecánico?

Esta pregunta es mucho más antigua que la informática. Durante siglos, filósofos, matemáticos y científicos intentaron comprender si el pensamiento podía descomponerse en operaciones elementales. Si aquello que nosotros llamamos razonar podía representarse mediante símbolos, reglas y procedimientos. Cuando una persona resuelve una operación matemática, está realizando una serie de transformaciones sobre símbolos. Cuando un abogado interpreta una norma, establece relaciones entre conceptos. Cuando un médico analiza síntomas, relaciona observaciones con conocimientos previamente adquiridos.

Cuando un diseñador organiza una interfaz, establece jerarquías, relaciones, patrones y criterios de interpretación. Todas estas actividades son diferentes. Sin embargo, comparten algo: existe información que se transforma mediante algún proceso. La gran pregunta era si parte de esos procesos podía ser formalizada. Formalizar significa expresar algo mediante reglas suficientemente precisas como para que su interpretación no dependa exclusivamente de la intuición humana. Por ejemplo, cuando decimos que dos más dos es igual a cuatro, estamos utilizando un sistema de símbolos y reglas matemáticas.

No necesitamos conocer la intención emocional de quien escribió esa operación. Tampoco necesitamos saber si estaba pensando en cuatro manzanas, cuatro personas o cuatro componentes de una aplicación. La operación tiene una estructura abstracta. Y esa abstracción es fundamental para comprender el nacimiento de la computación. Porque una computadora no necesita comprender qué es una manzana para realizar una operación sobre la cantidad de manzanas.

Necesita una representación de esa cantidad y un conjunto de instrucciones que le permitan operar sobre ella. Acá aparece una primera separación que nos acompañará durante todo el aprendizaje de inteligencia artificial: la diferencia entre la realidad y su representación. Una computadora no trabaja directamente con la realidad. Trabaja con representaciones de la realidad. Una fotografía digital no es una persona. Es una representación numérica de una imagen.

Un archivo de audio no es una voz. Es una representación digital de determinadas variaciones sonoras. Un texto almacenado en una computadora no es directamente una idea. Es una secuencia de símbolos codificados. Y un embedding, que estudiaremos profundamente más adelante, tampoco es el significado mismo. Es una representación matemática aprendida que permite establecer determinadas relaciones entre contenidos. Esta distinción parece sencilla, pero es una de las bases intelectuales de toda la inteligencia artificial contemporánea.

### El primer acto de diseño ocurre antes de dibujar la pantalla

Volvamos a «ya pagué». En la conversación cotidiana, pagar puede significar que toqué el botón de transferir, que mi banco aceptó la operación, que el dinero llegó a la cuenta de destino o que la organización canceló mi deuda. Generalmente nos entendemos porque esas cosas suelen ocurrir juntas. Cuando se separan, descubrimos cuánta información escondía el verbo. Si al diseñar la base de datos elegís un único campo que se llama pagado y admite sí o no, acabás de tomar una decisión sobre el mundo. Decidiste que todas las situaciones relevantes caben en dos categorías. ¿Dónde guardás una transferencia recibida cuyo titular aún no identificaste? ¿Qué valor le das a un pago parcial? ¿Y a un comprobante que está esperando revisión?

Probemos otra representación. De un lado hay una obligación, por ejemplo la cuota de diciembre. Del otro hay un movimiento de dinero. Entre ambos hay una asignación, que indica qué parte de ese movimiento se aplicó a esa obligación. Un comprobante es una evidencia que puede ayudar a identificar el movimiento. Con esas cuatro piezas podés describir situaciones que antes resultaban imposibles. Supongamos que entran 50.000 pesos y que faltaban 15.000 de noviembre y 35.000 de diciembre. Hay un movimiento y dos asignaciones posibles. Si la política permite esa distribución y se registran ambas, las dos obligaciones quedan cubiertas. Si solo se registra la primera, quedan 35.000 sin asignar. La cuenta recibió exactamente la misma cantidad en ambas historias. Lo que cambió fue la relación entre los registros.

A esa selección de entidades, propiedades y relaciones la llamamos **modelo del dominio**. Dominio significa acá el pedacito del mundo que la aplicación intenta describir. Más adelante vamos a hablar de un modelo de aprendizaje automático. La palabra se repite, aunque en ese caso nos referiremos a una función cuyos valores internos se ajustan a partir de datos.

### Una lección que viene del diseño gráfico

Pensá en el plano de una red de subte. El diseñador puede modificar distancias y ángulos con tal de que las combinaciones entre líneas resulten fáciles de seguir. Si querés saber dónde cambiar de tren, esa deformación te ayuda. Si querés saber cuál de dos estaciones queda más cerca caminando, el mismo plano puede confundirte. Una representación se evalúa en función de las preguntas que debería permitir contestar. El mapa conserva ciertas relaciones y sacrifica otras. Para diseñarlo bien necesitás anticipar qué va a querer averiguar la persona.

Ahora trasladá esa idea a una imagen que se usa para entrenar un sistema. Si reducís la resolución de un afiche, quizás todavía puedas distinguir una composición centrada de otra asimétrica. Al mismo tiempo podés perder la diferencia entre dos fechas impresas en el pie. Una decisión que parecía puramente técnica acaba de determinar qué tarea seguirá siendo posible.

**Pausa.** Si conservás únicamente el saldo actual de cada persona, ¿podrías reconstruir cuánto tardaron en registrarse sus últimos tres pagos?

Podrías tener el saldo correcto de todos los usuarios y aun así carecer de la respuesta. Muchas historias de pagos terminan en el mismo saldo. Para conocer las demoras necesitabas conservar los acontecimientos y sus fechas. Cuando distintas historias dejan la misma huella, mirar esa huella con más atención tiene un límite.

## 1.2. La aparición del algoritmo

Para entender qué hizo Alan Turing, primero necesitamos entender qué es un algoritmo. Para empezar, llamaremos algoritmo a una descripción finita de pasos precisos que permiten realizar una tarea. Cuando se exige una respuesta para cada entrada admitida, también debemos garantizar que el procedimiento termine en cada una de ellas. No es necesariamente código. No necesita existir una computadora para que exista un algoritmo. Mucho antes de la informática moderna, los seres humanos ya utilizaban algoritmos.

**Figura 03 · Un procedimiento que se repite**

![El resto se hace más pequeño hasta llegar a cero. Ahí el primer valor es el resultado.](graficos/03.svg)

El resto se hace más pequeño hasta llegar a cero. Ahí el primer valor es el resultado.

El algoritmo de Euclides, desarrollado en la antigüedad, permite encontrar el máximo común divisor entre dos números. El procedimiento consiste en realizar determinadas operaciones de manera repetida hasta alcanzar una condición de finalización. Lo importante no es solamente el resultado matemático. Lo importante es que el procedimiento puede describirse de manera suficientemente precisa como para que otra persona lo ejecute sin necesidad de inventar nuevamente la solución.

Esa es una propiedad extraordinaria. El conocimiento sobre cómo resolver un problema puede separarse de la persona que originalmente descubrió la solución. Puede convertirse en instrucciones. Puede transmitirse. Puede reproducirse. Y eventualmente puede ejecutarse mediante una máquina. Cuando escribís una función en JavaScript para calcular el saldo pendiente de un usuario, estás haciendo algo conceptualmente parecido. Estás convirtiendo una regla del mundo real en un procedimiento formal.

El usuario tiene obligaciones económicas. Tiene pagos registrados. Existe una diferencia entre ambos valores. Vos representás esas entidades mediante estructuras de datos y establecés operaciones sobre ellas. La computadora ejecuta el procedimiento sin necesitar comprender la naturaleza social o económica de una deuda. Esto nos lleva a una distinción importante: ejecutar un procedimiento no equivale necesariamente a comprenderlo. Una calculadora puede realizar una multiplicación correctamente sin poseer una comprensión humana de los números.

Y esta diferencia entre ejecución, representación y comprensión volverá a aparecer cuando analicemos los grandes modelos de lenguaje.

### Ejecutemos el algoritmo de Euclides

Imaginá que tenés 84 tarjetas azules y 30 rojas. Querés armar la mayor cantidad posible de paquetes idénticos, sin que sobre una sola tarjeta. Cada paquete debe tener la misma cantidad de azules que los demás y también la misma cantidad de rojas. Podrías probar primero con treinta paquetes, después con veintinueve y así sucesivamente. Euclides nos ofrece una forma de achicar el problema mientras conservamos la respuesta.

Ochenta y cuatro contiene dos grupos de treinta y deja un resto de veinticuatro. Si una cantidad de paquetes permite distribuir exactamente las treinta tarjetas, también permite distribuir sesenta. Si además permite distribuir ochenta y cuatro, tiene que permitir repartir la diferencia entre ochenta y cuatro y sesenta. Esa diferencia es veinticuatro. El argumento funciona de vuelta. Si podés repartir treinta y veinticuatro, podés repartir dos veces treinta más veinticuatro. Por eso las cantidades de paquetes que sirven para ochenta y cuatro y treinta son exactamente las que sirven para treinta y veinticuatro.

Volvemos a empezar con números más chicos. Treinta contiene una vez veinticuatro y sobran seis. Ahora trabajamos con veinticuatro y seis. Veinticuatro contiene cuatro veces seis y no sobra nada. Llegamos a seis paquetes. Cada paquete recibe catorce tarjetas azules y cinco rojas. Detengámonos en lo que acabás de hacer. Encontraste una propiedad que se conserva mientras todo lo demás cambia. En computación se llama **invariante**. En este caso se conserva el conjunto de divisores comunes. También encontraste una razón para saber que el proceso termina. Cada resto distinto de cero es un entero positivo menor que el divisor anterior. Resulta imposible seguir bajando entre enteros positivos para siempre.

Estas dos ideas responden preguntas independientes. ¿Por qué el resultado, si llegamos a él, es correcto? ¿Por qué vamos a llegar alguna vez? Cuando puedas contestar las dos, vas a tener algo más fuerte que una lista de ejemplos que funcionaron.

### Un procedimiento que termina y da mal

Probemos con una regla inventada para la aplicación. Cada vez que llega un comprobante, se resta su importe de la deuda. Llega una foto de una transferencia por 35.000. Se registra. La conexión se corta antes de que aparezca el mensaje de éxito y la persona vuelve a enviar la foto. El programa termina las dos veces. El saldo queda mal.

¿Qué debería conservarse? La suma de las asignaciones activas de un movimiento nunca debería superar el importe disponible de ese movimiento. Además, la misma operación de negocio, reenviada por una falla de comunicación, debería dejar el mismo efecto que una sola ejecución. A esta última propiedad la llamamos idempotencia.

Un detalle importante es decidir qué identifica a la operación. Dos transferencias reales pueden compartir fecha e importe. Dos fotos diferentes pueden mostrar una misma transferencia. Comparar píxeles o cantidades puede servir para buscar candidatos. Para decidir qué movimiento se está aplicando hace falta una referencia confiable y una regla que se mantenga incluso si dos solicitudes llegan al mismo tiempo. Ahí aparece una buena pregunta para revisar código generado por un asistente. ¿Qué propiedad sigue siendo cierta cuando el usuario hace algo que el autor del ejemplo nunca imaginó?

## 1.3. El problema matemático que dio origen a la computación moderna

A principios del siglo veinte, la matemática atravesaba una transformación intelectual muy importante. Los matemáticos buscaban construir sistemas formales capaces de expresar el conocimiento matemático mediante axiomas y reglas lógicas. Un axioma es una proposición que se acepta como punto de partida dentro de un sistema. A partir de esos axiomas, mediante reglas de inferencia, pueden construirse demostraciones. La aspiración era encontrar fundamentos suficientemente sólidos para organizar la matemática como un sistema riguroso.

David Hilbert fue una de las figuras centrales de este movimiento. En 1928, Hilbert y Wilhelm Ackermann formularon el llamado problema de decisión, conocido en alemán como Entscheidungsproblem. La pregunta, simplificada, era si podía existir un procedimiento mecánico general capaz de determinar si cualquier fórmula de la lógica de primer orden era universalmente válida. No estaban preguntando simplemente si una máquina podía sumar. Estaban preguntando si existía un método general para resolver mecánicamente una clase fundamental de problemas lógicos.

Para responder a esa pregunta era necesario definir qué significaba exactamente un procedimiento mecánico. Esa pregunta reunió varias líneas de investigación.

### Una conclusión puede ser válida y llevarte a reclamarle a la persona equivocada

Considerá este razonamiento. Toda cuota sin asignación registrada está impaga. La cuota de Elena carece de asignación registrada. Por lo tanto, la cuota de Elena está impaga. La forma del razonamiento es válida. Si aceptás las dos premisas, la conclusión se sigue de ellas. Ahora recordá el movimiento que llegó a la cuenta y quedó pendiente de identificación. La primera premisa podía ser una descripción equivocada de lo que ocurre en la organización. La lógica preservó la consecuencia de una suposición que alguien introdujo al principio.

Cambiemos una sola frase. Toda cuota sin asignación registrada figura pendiente en el sistema. Ahora la conclusión describe algo que la aplicación está en condiciones de verificar. Esa modificación podría parecer una decisión de redacción. En realidad cambiaste el alcance de la afirmación.

En lógica de primer orden podemos hablar de objetos y propiedades, relacionar objetos y usar expresiones como «para todos» y «existe al menos uno». Escuchá estas dos afirmaciones con cuidado. «Cada cuota tiene algún pago que la cubre». «Existe un pago que cubre todas las cuotas». En la primera, cada cuota podría tener su propio pago. En la segunda exigimos que un mismo pago alcance para todas. Con dos cuotas abonadas por separado ya tenés un ejemplo donde la primera oración es verdadera y la segunda es falsa.

Un ejemplo que vuelve falsa una afirmación general se llama contraejemplo. Una manera de estudiar si una fórmula es universalmente válida consiste en preguntar si existe alguna interpretación en la que falle. El problema histórico era encontrar un procedimiento que siempre terminara con la respuesta correcta, incluso cuando no existía tal interpretación.

### Cómo llegamos a imaginar instrucciones para una máquina

En el siglo XIX, Charles Babbage trabajó en el diseño de la máquina analítica. El proyecto contemplaba almacenar cantidades y efectuar operaciones bajo el control de instrucciones. Ada Lovelace vio una posibilidad que merece especial atención si venís del mundo del diseño. Si ciertas relaciones entre sonidos podían expresarse mediante operaciones adecuadas, una máquina de ese tipo podría trabajar incluso con música.

Hacé el experimento con una melodía de tres notas. Tomá como referencia una nota inicial. Representá la segunda como un ascenso de dos semitonos y la tercera como un ascenso adicional de tres. Si cambiás la nota inicial pero conservás los saltos, trasladás el dibujo melódico a otra altura. Si omitiste la duración de cada nota, en cambio, perdiste el ritmo. Acabamos de descubrir una operación posible y otra información que necesitamos incorporar.

En otra línea de trabajo, George Boole investigó cómo expresar relaciones lógicas mediante operaciones algebraicas. Décadas más tarde, Claude Shannon mostró cómo aplicar el álgebra booleana al análisis de circuitos de conmutación. Imaginemos dos interruptores ideales conectados en serie. Para que circule corriente, los dos deben cerrar el camino. Acabás de construir una versión física de la operación lógica «y». Si disponés dos caminos en paralelo, alcanza con que uno esté cerrado. Eso se parece al «o» inclusivo, que también admite ambos a la vez.

La melodía y los interruptores muestran dos direcciones de una misma relación. Podemos traducir un fenómeno a símbolos para operar con él. También podemos construir un mecanismo físico que se comporte de acuerdo con una operación simbólica. Esa posibilidad de ir en ambas direcciones ayuda a entender cómo una idea abstracta termina haciendo algo en el mundo.

### La respuesta de Church y la de Turing

En los años treinta, Alonzo Church estudió la computación mediante un formalismo llamado cálculo lambda. Su punto de partida eran funciones y reglas para transformar expresiones. Turing llegó por otro camino, preguntándose qué movimientos elementales podía realizar alguien que calculase cuidadosamente sobre papel. Ambos obtuvieron respuestas negativas al problema de decisión general. Que formalismos tan diferentes coincidan en la clase de funciones que pueden calcular es un resultado matemático. Hay además una propuesta más amplia, conocida como tesis de Church y Turing. En su formulación clásica sostiene que todo procedimiento efectivo, entendido en el sentido intuitivo de un método mecánico, puede ser realizado por una máquina de Turing.

¿Por qué hablamos de tesis? Porque uno de los lados de la comparación es una idea informal, la de cualquier método mecánico que podamos considerar efectivo. Cuando comparamos dos sistemas definidos con precisión podemos demostrar su equivalencia. Cuando afirmamos que uno de ellos captura por completo esa intuición general, damos un paso conceptual adicional.

**Pausa de la primera sesión.** Hasta acá aprendimos a elegir qué conservar, a describir una transformación y a justificar por qué debería funcionar. En la próxima sesión vamos a dejar de mirar la máquina desde afuera. Vas a ocupar el lugar de quien ejecuta cada instrucción.

## 1.4. Alan Turing y la máquina que nunca necesitó construirse

En 1936, Alan Turing presentó un trabajo titulado *On Computable Numbers, with an Application to the Entscheidungsproblem*. En ese trabajo introdujo un modelo abstracto de computación que posteriormente sería conocido como máquina de Turing. Es importante entender que Turing no estaba diseñando una computadora comercial. No estaba pensando en una interfaz gráfica, un procesador moderno o un dispositivo electrónico. Estaba intentando responder una pregunta matemática: ¿qué significa que algo sea computable?

**Figura 04 · Máquina de Turing**

![El estado actual y el símbolo leído determinan la escritura, el movimiento y el siguiente estado.](graficos/04.svg)

El estado actual y el símbolo leído determinan la escritura, el movimiento y el siguiente estado.

Para hacerlo imaginó una máquina extremadamente sencilla. La máquina dispone de una cinta dividida en celdas. Cada celda puede contener un símbolo. La cinta puede extenderse tanto como sea necesario dentro del modelo teórico. Existe un cabezal capaz de leer el símbolo de una celda, modificarlo y desplazarse hacia la izquierda o hacia la derecha. Además, la máquina posee un conjunto finito de estados internos y una serie de reglas que determinan qué debe hacer ante cada combinación de estado y símbolo.

Eso es todo. No hay inteligencia artificial. No hay redes neuronales. No hay imágenes. No hay una comprensión del lenguaje. Solamente símbolos, estados, memoria y reglas de transición. Sin embargo, con esos elementos Turing consiguió formular uno de los modelos fundamentales de la computación. Detengámonos en cada uno de esos conceptos. La cinta representa un espacio de almacenamiento. Allí puede existir información de entrada, información intermedia y resultados.

El cabezal representa el mecanismo que accede a esa información. Los estados internos representan las diferentes situaciones en las que puede encontrarse la máquina durante la ejecución. Las reglas de transición establecen qué operación debe realizarse a continuación. Cuando la máquina lee un símbolo, su comportamiento no depende de una interpretación humana. Depende de la combinación entre ese símbolo y su estado actual. Esta combinación determina la siguiente operación.

Por ejemplo, si la máquina se encuentra en el estado A y lee un cero, puede tener una regla que le indique escribir un uno, desplazarse hacia la derecha y pasar al estado B. Después repite el procedimiento. Una operación tras otra. Un estado tras otro. Una transformación tras otra. La complejidad emerge de la composición de operaciones elementales. Y esta idea sigue siendo fundamental en el desarrollo de software contemporáneo.

### Tu primera ejecución a mano

Vamos a sumar uno al número once. Podríamos hacerlo con once rayitas y agregar una al final. Vamos a elegir otra representación porque nos permite ver para qué sirve cambiar de estado. En nuestro sistema decimal, el número once tiene un uno en el lugar de las decenas y otro en el de las unidades. En el sistema binario las posiciones, leídas desde la derecha, valen uno, dos, cuatro, ocho, dieciséis y así sucesivamente. Cada posición duplica el valor de la anterior. Un uno indica que usamos ese valor. Un cero indica que lo salteamos.

Para formar once necesitamos ocho, dos y uno. Dejamos afuera el cuatro. Desde la izquierda escribimos uno, cero, uno, uno. Vamos a pronunciar los cuatro símbolos por separado para que puedas seguirlos de oído. Imaginá que el cabezal está sobre el primer uno de la izquierda. La máquina comienza en un estado al que llamaremos avanzar. Mientras encuentre un cero o un uno, conserva lo que ve y da un paso hacia la derecha. Tiene que encontrar el final del número.

Primer paso. Lee uno y avanza. Segundo paso. Lee cero y avanza. Tercer paso. Lee uno y avanza. Cuarto paso. Lee uno y avanza. En el quinto paso encuentra una celda en blanco. Deja el blanco como estaba, retrocede una posición y cambia al estado que llamaremos llevar.

¿Te acordás de lo que ocurre cuando a diecinueve le sumás uno en decimal? Las unidades vuelven a cero y te llevás una decena. En binario ese desborde sucede apenas intentás agregarle uno a otro uno. La posición pasa a cero y llevás una unidad a la posición siguiente.

Sexto paso. Estamos sobre el último uno. Escribimos cero y retrocedemos. Seguimos llevando una unidad. Séptimo paso. Hay otro uno. Escribimos cero y volvemos a retroceder. Octavo paso. Encontramos el cero que ocupaba el lugar del cuatro. Escribimos uno y terminamos. Leamos lo que quedó. Uno, uno, cero, cero. Ocho más cuatro son doce. Volvé mentalmente al segundo paso y al octavo. En ambos casos la máquina leyó un cero. La primera vez lo dejó intacto. La segunda vez lo reemplazó por un uno. ¿Dónde estaba la diferencia? En la información que conservaba el estado de control acerca de lo que estaba haciendo.

### El caso que obliga a completar la regla

Ahora probá con siete. En binario se escribe uno, uno, uno. Al sumar una unidad, los tres unos se convierten en ceros. Seguimos llevando una unidad y el cabezal acaba de salir por la izquierda. ¿Qué encuentra ahí? Un blanco. Si solo hubiéramos escrito las reglas que usamos para el once, nuestra máquina quedaría sin una instrucción adecuada. Agreguemos la regla que faltaba. En el estado llevar, si aparece un blanco, escribimos uno y terminamos. El resultado es uno, cero, cero, cero. Ocho.

El blanco y el cero cumplen funciones distintas. El cero ocupa una posición del número. El blanco marca, en esta convención, el exterior de la representación. Si los tratáramos como equivalentes durante el recorrido inicial, la máquina confundiría el cero intermedio de once con el final de la entrada. Para esta versión asumimos una cinta que puede extenderse hacia ambos lados, un número binario finito sin espacios internos y una posición inicial conocida. Acabamos de formular las condiciones de entrada. Si mañana querés aceptar números negativos, primero vas a tener que explicar cómo se representan.

## 1.5. Estado, memoria e instrucciones

Quiero detenerme especialmente en el concepto de estado porque va a acompañarte desde React hasta los agentes de inteligencia artificial. El estado es una representación de la situación actual de un sistema. Imaginemos un pedido dentro de una aplicación de delivery. Inicialmente, el pedido puede encontrarse pendiente. Después puede ser confirmado. Luego preparado, enviado y finalmente entregado. Cada uno de esos momentos representa un estado.

**Figura 05 · Estado y eventos en React**

![La misma acción puede tener efectos distintos según el estado. Una consulta fallida permite reintentar.](graficos/05.svg)

La misma acción puede tener efectos distintos según el estado. Una consulta fallida permite reintentar.

Las operaciones permitidas pueden depender del estado actual. No tendría sentido marcar un pedido como entregado si todavía no existe un pedido registrado. Tampoco debería permitirse cualquier transición arbitraria sin considerar las reglas del negocio. Cuando desarrollás software, una parte importante de tu trabajo consiste en definir estados, transiciones y restricciones. React utiliza el concepto de estado para representar información que puede cambiar y afectar el comportamiento o la representación de una interfaz.

Un agente de inteligencia artificial también puede tener un estado administrado por el software que lo ejecuta. Puede encontrarse analizando una solicitud, buscando información, esperando el resultado de una herramienta, solicitando autorización o elaborando una respuesta. No significa que React, un agente y una máquina de Turing sean exactamente lo mismo. Significa que comparten conceptos computacionales fundamentales. Ahora bien, estado y memoria no son necesariamente sinónimos.

La memoria permite almacenar información. El estado representa una configuración particular del sistema en un momento determinado. Una aplicación puede almacenar miles de registros históricos en una base de datos, mientras que su estado actual representa solamente el usuario autenticado, la pantalla activa y las operaciones pendientes. Más adelante, cuando estudiemos la memoria de los agentes, esta distinción será esencial. Porque un modelo de lenguaje no posee necesariamente una memoria persistente de todas sus conversaciones. Esa persistencia puede depender de una arquitectura externa que almacena y recupera información.

La capacidad de recordar puede ser una propiedad del sistema completo, no exclusivamente del modelo.

### Dos relojes en una misma pantalla

A las diez, una persona abre el detalle de diciembre. La aplicación pide los datos y la red demora la respuesta. Un instante después la persona toca enero. El pedido de enero vuelve enseguida y React muestra enero. Finalmente llega la primera respuesta, la de diciembre. Si el componente conserva una sola variable llamada saldo y cada respuesta la reemplaza, podrías terminar viendo el encabezado de enero con el importe de diciembre. Los dos servicios devolvieron números correctos. La secuencia en que llegaron hizo visible una combinación falsa.

¿Qué faltaba representar? La relación entre el resultado y la consulta que lo originó. Podrías guardar cada respuesta bajo una clave que incluya persona y período. Podrías asociar cada solicitud con una versión y aceptar en la vista solo aquella que todavía corresponda. Cancelar una consulta anterior también evita trabajo cuando la infraestructura lo permite.

Ahora agregá un asistente que redacta «Tu saldo de enero es…» a partir de lo que encuentra en la pantalla. Si recibe esa mezcla, puede convertir una inconsistencia transitoria en una frase muy convincente. Entrenar otro modelo resolvería poco en este caso. La primera corrección corresponde al manejo del estado.

### Qué tendría que sobrevivir a un reinicio

Imaginá que un proceso se interrumpe justo después de asociar una transferencia y antes de mostrar la confirmación. Cuando la persona vuelve a abrir la página, ¿qué debería seguir existiendo? La asignación confirmada tiene que poder recuperarse. El estado visual de un botón presionado ya perdió interés. El texto de una aclaración que la persona estaba redactando quizás merezca conservarse como borrador. Para cada dato aparecen tres preguntas prácticas. ¿Quién tiene autoridad para cambiarlo? ¿Durante cuánto tiempo importa? ¿Cómo sabemos que sigue vigente?

La misma distinción ayuda a entender una conversación con IA. El texto que ves en la pantalla, el historial almacenado por la aplicación y el conjunto de mensajes que llegan al modelo en una llamada concreta pueden ser tres colecciones diferentes. Que puedas desplazarte hacia arriba y leer una frase antigua no demuestra que esa frase haya sido incluida en la última consulta.

## 1.6. La máquina universal de Turing

El mismo trabajo de Turing incluía otra idea decisiva. Imaginó una máquina universal capaz de simular el comportamiento de otras máquinas de Turing. Para hacerlo, la máquina universal debía recibir una descripción de la máquina que quería simular, junto con los datos sobre los cuales esa máquina debía operar. Esto introduce una idea revolucionaria: las instrucciones de un procedimiento también pueden representarse como información. Pensalo detenidamente.

Una máquina especializada podría estar construida exclusivamente para realizar una tarea. Otra máquina podría estar construida para realizar una tarea diferente. Pero una máquina universal podría recibir distintas descripciones de procedimientos y comportarse de maneras diferentes sin necesidad de reconstruir físicamente toda la máquina. Esta idea anticipa conceptualmente la separación entre hardware y software. Tu computadora no necesita convertirse físicamente en otra máquina cada vez que abrís una aplicación.

Puede ejecutar un navegador, un editor de código, un programa de diseño o un sistema de gestión porque recibe diferentes instrucciones. El hardware proporciona capacidades de procesamiento y almacenamiento. El software organiza esas capacidades mediante procedimientos. Y los programas, a su vez, pueden almacenarse, copiarse, transmitirse y modificarse como información. Esto resulta tan habitual para nosotros que cuesta percibir la magnitud de la transformación. La humanidad consiguió construir máquinas de propósito general cuyo comportamiento podía modificarse mediante representaciones simbólicas.

El comportamiento dejó de estar determinado exclusivamente por la estructura física del dispositivo. Ahora podía definirse mediante software. Décadas después, la inteligencia artificial introduciría otra transformación: algunos comportamientos podrían adquirirse mediante procesos de aprendizaje, en lugar de especificarse completamente mediante reglas escritas a mano.

### Cuando un programa se convierte en la entrada de otro

Tomemos un archivo de TypeScript que contiene una función para calcular un saldo. Lo abrís en el editor. El editor lo trata como texto, reconoce estructuras y les asigna colores. Un formateador lee el archivo y cambia espacios. Un verificador de tipos examina si estás intentando sumar una cantidad con algo que podría ser indefinido. Una herramienta de compilación transforma el código para que pueda ejecutarse en el entorno elegido.

En cada paso el archivo fue el objeto de trabajo de otro programa. Cuando ejecutás la función resultante con los datos de diciembre, parte de ese contenido pasa a determinar qué operaciones se realizan. Esta doble vida del software explica por qué podemos construir herramientas que trabajan sobre otras herramientas. Imaginá ahora que le entregás el archivo a un asistente de programación y le pedís que agregue pagos parciales. Puede producir una modificación que parezca razonable. Todavía quedan preguntas que pertenecen a etapas distintas. ¿La modificación se aplicó al archivo correcto? ¿El proyecto acepta el nuevo código? ¿La función da el saldo esperado? ¿La interfaz explica qué ocurrió con el importe restante?

Incluso una máquina universal necesita una descripción adecuada de la tarea y recursos para ejecutarla. Universal significa acá que puede simular a cualquier máquina de la clase considerada. Esa propiedad deja abierta la cuestión de si la simulación será rápida, económica o útil. Hay otra distinción histórica que conviene conservar. La máquina universal es un resultado sobre un modelo matemático. Construir una computadora electrónica de programa almacenado exigió resolver problemas físicos de memoria, control y comunicación. La relación conceptual es poderosa, pero una descripción matemática por sí sola deja muchas decisiones de ingeniería pendientes.

## 1.7. Los límites de la computación

Turing no solamente contribuyó a establecer qué podían hacer las máquinas. También contribuyó a demostrar que existen problemas que no pueden resolverse mediante un algoritmo general. Uno de los ejemplos más conocidos es el problema de la parada. Imaginemos que tenemos un programa cualquiera y una determinada entrada. Queremos construir otro programa capaz de analizar ambos y determinar siempre si el primero terminará su ejecución o continuará ejecutándose indefinidamente.

**Figura 06 · Ciclo de trabajo de un agente**

![Después de observar el resultado, el agente comprueba el objetivo y el presupuesto restante.](graficos/06.svg)

Después de observar el resultado, el agente comprueba el objetivo y el presupuesto restante.

Para determinados programas concretos podemos responder esa pregunta. Sin embargo, no existe un algoritmo general que pueda responder correctamente para todos los programas y todas las entradas posibles. Este resultado tiene consecuencias profundas. La computación posee límites matemáticos. No todos los problemas se resuelven simplemente aumentando la potencia de procesamiento. No todo se soluciona incorporando más memoria. No todo se resuelve construyendo un modelo más grande.

Existen diferencias entre un problema difícil, un problema computacionalmente costoso y un problema que no admite una solución algorítmica general. Esto es importante para nuestra relación contemporánea con la inteligencia artificial. Los avances tecnológicos pueden ampliar enormemente las capacidades prácticas de los sistemas. Pero no debemos confundir esa ampliación con la desaparición automática de todos los límites computacionales. Un agente puede analizar código, ejecutar pruebas y detectar errores. Eso no significa que pueda garantizar universalmente que cualquier programa arbitrario es correcto.

La ingeniería sigue necesitando métodos de validación, restricciones, pruebas y decisiones humanas.

### La trampa de un programa que se mira a sí mismo

Vamos a reconstruir una demostración moderna del problema de la parada. La versión de Turing de 1936 usaba una formulación técnica diferente. Para este argumento alcanza con recordar que un programa se puede representar como información. Supongamos por un momento que alguien inventó un analizador perfecto. Le entregás el texto de un programa y una entrada. El analizador siempre termina y acierta. Contesta «termina» o «sigue para siempre». Podés imaginar que tarda muchísimo. Lo único que exigimos es que alguna vez dé una respuesta correcta.

Con ese analizador vamos a construir un programa nuevo llamado Contrario. Contrario recibe el texto de un programa. Le pide al analizador que averigüe qué ocurriría si ese programa recibiera su propio texto como entrada. Cuando el analizador responde «termina», Contrario entra en un ciclo infinito. Cuando responde «sigue para siempre», Contrario se detiene de inmediato. Hasta acá, Contrario parece un programa bastante caprichoso. Ahora viene el giro. Entreguémosle a Contrario el texto de Contrario.

Tomate un momento. El analizador tiene que predecir qué hará exactamente la ejecución que estamos observando. Si pronostica que termina, Contrario obedece su regla y sigue para siempre. El pronóstico queda refutado. Si pronostica que sigue para siempre, Contrario se detiene. El segundo pronóstico también queda refutado. ¿Y si el analizador se queda pensando? Entonces incumple la condición de responder siempre. La contradicción nació de suponer que podía existir un analizador con esas garantías para todos los programas y todas las entradas. La autorreferencia hizo posible poner a prueba esa suposición desde adentro.

### Cuatro motivos distintos para no saber una respuesta

Primero, puede faltar información. Si dos transferencias del mismo importe carecen de referencia y tenés dos posibles titulares, tal vez necesites pedir un dato adicional. Segundo, puede faltar una definición. Si te preguntan cuál es la mejor interfaz sin decirte para quién o para qué tarea, necesitás acordar un criterio. Una pantalla pensada para cargar cien movimientos por hora puede ser incómoda para quien entra una vez al mes.

Tercero, puede faltar tiempo de cómputo. Imaginá doce entregas, un punto de partida fijo y libertad de elegir el orden. Tenés doce opciones para la primera parada, once para la segunda, diez para la tercera y así hasta llegar a una. Multiplicadas dan 479.001.600 órdenes posibles. Si evaluaras mil por segundo, revisar todos llevaría más de cinco días. Esto describe el costo de enumerarlos de esa manera. Un algoritmo mejor podría evitar examinar muchas alternativas.

Cuarto, puede existir una imposibilidad matemática para el problema general que formulaste. Acabamos de ver una. Reducir el conjunto de programas aceptados, permitir que el analizador responda «desconocido» o pedir garantías sobre una propiedad más acotada cambia el problema y puede volverlo abordable.

**Pausa de la segunda sesión.** Un agente lleva diez minutos trabajando y todavía no terminó. ¿Demostramos que entró en un ciclo infinito? Solo sabemos cuánto tiempo pasó. Podemos fijar un presupuesto, interrumpir la tarea y guardar el progreso. Esa decisión operativa es compatible con ignorar cuánto habría tardado si lo dejábamos continuar.

## 1.8. De los símbolos físicos a la información digital

Para comprender cómo evolucionamos desde una máquina abstracta hasta un modelo de lenguaje, necesitamos introducir el concepto de representación digital. Las computadoras digitales representan información mediante estados discretos. Un bit es una unidad de información que puede adoptar dos valores, convencionalmente representados como cero y uno. Pero esos ceros y unos no tienen un significado intrínseco. Su significado depende del sistema de representación utilizado. Una secuencia de bits puede representar un número, un carácter, una instrucción, una parte de una imagen o una muestra de audio.

**Figura 07 · Del texto a los bytes**

![En UTF-8 la letra é precompuesta ocupa dos bytes. La palabra pagué ocupa seis.](graficos/07.svg)

En UTF-8 la letra é precompuesta ocupa dos bytes. La palabra pagué ocupa seis.

El significado depende de las reglas que utilizamos para interpretar esa secuencia. Esto nos lleva al concepto de encoding, o codificación. Codificar significa transformar información desde una representación hacia otra mediante un conjunto de reglas. Por ejemplo, Unicode establece una manera de identificar caracteres mediante valores numéricos. UTF-8 define cómo representar esos valores mediante secuencias de bytes. Cuando escribís una palabra en un editor de código, la computadora no almacena esa palabra como una entidad lingüística abstracta.

Almacena una representación codificada. El software puede recuperar esa representación y mostrar los caracteres correspondientes. El mismo principio general se aplica a las imágenes. Una imagen digital puede representarse mediante una matriz de píxeles. Cada píxel puede contener valores numéricos correspondientes a diferentes canales de color. Vos, como diseñador gráfico, observás una fotografía y reconocés composición, iluminación, contraste, figuras y relaciones espaciales. La computadora recibe una representación numérica.

Durante mucho tiempo, uno de los grandes problemas de la inteligencia artificial fue precisamente cómo conseguir que una máquina pudiera identificar patrones relevantes dentro de esas representaciones.

¿Cómo pasar de los valores de los píxeles al reconocimiento de un rostro?

¿Cómo pasar de una secuencia de caracteres a la identificación de una intención?

¿Cómo pasar de una señal sonora al reconocimiento de una palabra?

Estas preguntas conectan la computación clásica con el aprendizaje automático. Y también nos permiten empezar a comprender por qué los modelos contemporáneos necesitan transformar el lenguaje en representaciones numéricas.

### Una letra que se puede guardar de dos maneras

Escribí mentalmente la palabra «pagué». La última letra puede representarse con un único punto de código de Unicode para la e con acento agudo. También puede representarse con una e común seguida de un signo combinante que indica el acento. Una tipografía y un motor de composición adecuados pueden mostrar las dos versiones de manera prácticamente idéntica. Contemos. En su forma precompuesta, «pagué» tiene cinco puntos de código. Las primeras cuatro letras ocupan un byte cada una en UTF-8. La é ocupa dos. El total es seis bytes. En la versión descompuesta hay seis puntos de código. Las primeras cinco letras ocupan cinco bytes y el acento combinante ocupa dos más. El total es siete.

Desde la lectura humana seguimos percibiendo cinco unidades gráficas. En este ejemplo las llamamos grupos de grafemas. Ya tenemos tres respuestas razonables a la pregunta «¿cuánto mide esta palabra?», según contemos unidades percibidas, puntos de código o bytes. Si una búsqueda literal falla con un nombre que se ve idéntico al registrado, una posibilidad es que las secuencias subyacentes sean distintas. La normalización de Unicode permite llevar formas equivalentes a una representación común. Eliminar todos los acentos es otra operación y tiene otras consecuencias. Basta comparar «pago» con «pagó».

### El mismo texto entra en un modelo de lenguaje

Un tokenizador prepara el texto según las reglas de un modelo. Puede dividirlo en unidades que coinciden con palabras, partes de palabras, signos o secuencias que incluyen espacios. A esas unidades las llamamos tokens. El vocabulario les asigna identificadores numéricos. No podemos deducir cuántos tokens ocupará «pagué» con solo contar sus cinco letras. Necesitamos conocer el tokenizador y la cadena exacta. Incluso agregar un espacio al comienzo puede modificar la segmentación. Por eso, cuando presupuestes una consulta, te va a interesar medir el texto completo con el mecanismo correspondiente al modelo elegido.

Un identificador funciona como el número de una entrada en un catálogo. Si dos entradas tienen números consecutivos, eso por sí mismo dice muy poco sobre su significado. Para empezar a trabajar con relaciones aprendidas, el modelo puede utilizar ese identificador para seleccionar una fila de una tabla de vectores. Vamos a entrar ahora en esa diferencia.

## 1.9. La diferencia entre codificar y representar significado

Este punto merece una atención especial porque suele generar confusión cuando empezamos a estudiar tokens y embeddings. Imaginemos dos palabras: automóvil y vehículo. Desde el punto de vista lingüístico, existe una relación entre ellas. Sin embargo, un sistema convencional de codificación de caracteres no tiene por qué representar esa relación. Unicode identifica caracteres. UTF-8 representa esos caracteres mediante bytes. Ninguno de esos sistemas necesita determinar si dos palabras poseen significados similares.

**Figura 08 · Relaciones de significado**

![Agrupación conceptual ilustrativa. En una búsqueda real medimos las relaciones en un espacio de vectores.](graficos/08.svg)

Agrupación conceptual ilustrativa. En una búsqueda real medimos las relaciones en un espacio de vectores.

La codificación resuelve un problema de representación y almacenamiento. No necesariamente resuelve un problema semántico. La semántica estudia el significado y las relaciones de significado. Para construir sistemas capaces de operar sobre relaciones semánticas, necesitamos mecanismos adicionales. Durante décadas, los investigadores intentaron representar esas relaciones mediante diccionarios, reglas, taxonomías y estructuras simbólicas. Posteriormente aparecieron técnicas estadísticas y representaciones aprendidas. Los embeddings pertenecen a esa evolución.

Un embedding permite representar una entidad mediante un conjunto de valores numéricos organizados en un espacio vectorial. Dependiendo de cómo haya sido entrenado el modelo que genera esos embeddings, determinadas relaciones semánticas pueden quedar reflejadas en la proximidad o similitud entre vectores. No estamos todavía estudiando cómo se construyen esos vectores. Lo haremos en un capítulo completo. Lo que quiero que comprendas ahora es que existe una diferencia fundamental entre representar caracteres y construir representaciones que permitan establecer relaciones de significado.

Esa diferencia será central cuando estudiemos la búsqueda semántica, los modelos de lenguaje y los sistemas RAG.

### Un buscador que encuentra algo muy parecido y se equivoca

Imaginá tres mensajes de soporte. El primero dice «Ya pagué y todavía aparece pendiente». El segundo dice «Hice la transferencia pero me sigue figurando la deuda». El tercero dice «Todavía no pagué, ¿me pasás los datos para transferir?». Una búsqueda por coincidencias puede encontrar rápidamente la palabra «pagué» en el primero y el tercero. El segundo expresa una inquietud muy parecida al primero con otras palabras. Ahí aparece el atractivo de una búsqueda que compare representaciones aprendidas. Pero el tercero también habla de pagos y transferencias. Puede quedar cerca de los otros dos a pesar de expresar una situación operativa diferente.

Para entender qué es un vector, imaginá primero un catálogo de afiches en el que anotás dos valores por pieza. El primero mide la proporción de superficie cubierta por texto. El segundo, la proporción ocupada por fotografías. Un afiche podría quedar representado por un par de números, por ejemplo 0,2 y 0,7. Dos piezas con valores cercanos pueden tener una distribución de superficies similar aunque una anuncie un recital y la otra una campaña institucional.

En este ejemplo elegimos nosotros los ejes. En una representación aprendida, el entrenamiento ajusta cómo se construyen las coordenadas. Pueden intervenir centenares de dimensiones y a menudo resulta difícil ponerle un nombre comprensible a cada una. La utilidad depende de qué relaciones aprendió a conservar el sistema. Además, el vector asociado inicialmente a un token y el vector que representa una frase completa para buscar documentos cumplen trabajos diferentes. Entre ambos puede haber muchas transformaciones. Cuando estudiemos atención, vamos a ver cómo la representación de una palabra puede incorporar información de las palabras que la rodean.

### Una prueba que podés hacer antes de elegir tecnología

Escribí diez maneras de decir que un pago ya se realizó. Después armá diez preguntas que incluyan las mismas palabras pero expresen otra necesidad. «Quiero pagar», «quiero saber si pagué» y «quiero anular el pago» sirven como comienzo. Para cada consulta elegí qué documento debería aparecer primero y qué resultado sería especialmente confuso. Esa pequeña colección te va a permitir comparar una búsqueda literal, una semántica y una combinación de ambas. También te va a mostrar cuándo conviene mantener un criterio exacto. Si alguien proporciona el identificador de un movimiento, el registro cuyo número se parece mucho al solicitado podría pertenecerle a otra persona.

## 1.10. Alan Turing y la pregunta sobre la inteligencia

En 1950, Turing publicó otro trabajo fundamental: *Computing Machinery and Intelligence*. En él planteó una pregunta que marcaría profundamente la historia de la inteligencia artificial.

¿Pueden pensar las máquinas?

El problema es que la palabra pensar resulta difícil de definir de manera universal.

¿Qué significa pensar? ¿Resolver problemas? ¿Comprender el lenguaje? ¿Tener conciencia? ¿Aprender? ¿Adaptarse? ¿Construir explicaciones?

Turing propuso reformular la discusión mediante un experimento basado en la comunicación, conocido posteriormente como test de Turing. En una de sus formulaciones, un evaluador mantiene intercambios escritos con interlocutores sin observarlos directamente e intenta distinguir a una persona de una máquina. Lo relevante es que el comportamiento comunicativo de la máquina se convierte en objeto de evaluación. No estamos observando directamente una supuesta conciencia interna.

Estamos observando lo que el sistema es capaz de hacer. Esta distinción continúa siendo importante cuando conversamos con modelos de lenguaje actuales. Un sistema puede producir una explicación convincente, mantener una conversación, generar código o responder una pregunta filosófica. Pero esas capacidades, por sí solas, no demuestran que experimente conciencia, emociones o comprensión de la misma manera que una persona. La calidad de una respuesta y la naturaleza del mecanismo que la produce son cuestiones relacionadas, pero diferentes.

Turing abrió una discusión que todavía no está completamente cerrada.

### Dos asistentes frente al mismo evaluador

Imaginá que el primer asistente le responde a Elena con una frase muy natural. «Quedate tranquila, ya encontré tu transferencia y en unos minutos se actualiza». El segundo responde de forma más seca. «La cuota aparece pendiente. El servicio de movimientos está temporalmente fuera de línea. Podés volver a consultar sin cargar otro comprobante». Si el evaluador debe elegir cuál de los dos suena más humano, podría preferir el primero. Si sabe que el servicio efectivamente está caído y su tarea es verificar la fidelidad a los datos disponibles, probablemente elija el segundo.

Lo interesante es que ambos evaluadores podrían haber hecho bien su trabajo. Recibieron preguntas distintas. El problema aparecería si usáramos la respuesta del primero para sacar conclusiones sobre la tarea del segundo. El artículo de Turing de 1950 comienza con un juego de imitación entre personas e introduce una variante en la que participa una máquina. La versión popular que acabamos de describir simplifica ese recorrido. Y hacia el final del artículo aparece otra idea que anticipa nuestra siguiente pregunta. Turing contempla la posibilidad de construir una máquina con capacidades iniciales más sencillas y someterla a un proceso educativo.

Pensá en la diferencia entre describir cada movimiento de un bailarín experto y diseñar una secuencia de prácticas para que un principiante aprenda. En el primer caso tu problema consiste en especificar la ejecución. En el segundo necesitás elegir ejercicios, decidir cómo observar los errores y encontrar una forma de introducir correcciones. Queda abierta una pregunta crucial. ¿Cómo sabrás si aprendió a bailar o si memorizó una sola coreografía?

## 1.11. El nacimiento de la inteligencia artificial como disciplina

En 1956 se celebró el encuentro de Dartmouth, considerado habitualmente uno de los acontecimientos fundacionales de la inteligencia artificial como disciplina académica. John McCarthy, Marvin Minsky, Nathaniel Rochester y Claude Shannon estuvieron entre los organizadores de la iniciativa. La hipótesis que impulsaba aquella investigación era extraordinariamente ambiciosa: que determinados aspectos del aprendizaje y de la inteligencia podían describirse con suficiente precisión como para ser simulados mediante máquinas.

**Figura 09 · Familias de inteligencia artificial**

![Las ramas se combinan en productos reales. Los grandes modelos de lenguaje son una familia dentro del campo.](graficos/09.svg)

Las ramas se combinan en productos reales. Los grandes modelos de lenguaje son una familia dentro del campo.

A partir de ese momento comenzaron a consolidarse diferentes líneas de investigación. Algunos investigadores intentaban reproducir el razonamiento mediante símbolos y reglas lógicas. Otros estudiaban modelos inspirados en el funcionamiento de las neuronas. Otros desarrollaban métodos de búsqueda, resolución de problemas, planificación y reconocimiento de patrones. No existía una única inteligencia artificial. Existían diferentes intentos de mecanizar capacidades asociadas con la inteligencia. Y esta diversidad continúa existiendo.

Un sistema experto, un modelo de clasificación de imágenes, un algoritmo de recomendación, un modelo de lenguaje y un agente autónomo no son necesariamente manifestaciones de una misma arquitectura. Son sistemas que pueden utilizar técnicas diferentes para resolver problemas diferentes. Por eso es incorrecto reducir toda la inteligencia artificial a ChatGPT o a los grandes modelos de lenguaje. Los LLM representan una etapa importante de una historia mucho más extensa.

### Cuatro equipos intentan resolver un mismo ensayo

Imaginá que veinte personas deben pasar de una formación a otra durante ocho tiempos de música. Quienes están en las puntas necesitan cruzarse, nadie debería chocar y la figura final tiene que verse simétrica desde el frente. Entregamos el problema a cuatro equipos. El primero escribe restricciones. Dos personas no pueden ocupar el mismo lugar al mismo tiempo. La distancia que cada una puede recorrer en un tiempo tiene un límite. Algunas posiciones finales están reservadas. El equipo consigue una manera de comprobar si una propuesta respeta las reglas.

El segundo genera movimientos posibles a partir de la posición actual. Descarta las secuencias que infringen restricciones y explora primero las que parecen acercarse al objetivo. Está haciendo búsqueda y planificación. Una estimación que orienta la exploración recibe el nombre de heurística. Puede ahorrar mucho trabajo. Según cómo se use, también puede hacer que pasemos por alto una solución mejor. El tercero observa grabaciones de ensayos anteriores e intenta anticipar en qué cruces suelen producirse demoras. Necesita ejemplos y una definición observable de demora. Descubre que el espacio entre dos filas ayuda a predecir el problema. Todavía habría que investigar si modificar ese espacio mejora el resultado.

El cuarto construye una herramienta para que el guía pueda mover posiciones, reproducir la transición y escuchar una explicación de los cruces conflictivos. Puede combinar el verificador del primer equipo, la búsqueda del segundo y las estimaciones del tercero.

Esa es una manera de ordenar el vocabulario. La inteligencia artificial abarca distintas estrategias. El aprendizaje automático reúne métodos que ajustan su comportamiento mediante datos o experiencia. El aprendizaje profundo trabaja con redes de múltiples capas de transformación. Un gran modelo de lenguaje, o LLM por sus iniciales en inglés, es un tipo de modelo de gran escala especializado en lenguaje. Cuando decimos generativo destacamos su capacidad para producir contenido. Cuando decimos agente estamos describiendo cómo un sistema observa, elige y realiza acciones en un entorno.

Esos nombres responden preguntas distintas. Un planificador puede trabajar sin un modelo de lenguaje. Un modelo de lenguaje puede generar una explicación sin tomar ninguna acción externa. Una aplicación puede combinarlos.

**Pausa de la tercera sesión.** Si el guía pregunta «¿podemos cruzarnos en ocho tiempos?», ¿qué le mostrarías para que pudiera comprobar la respuesta? Una posibilidad es reproducir la secuencia, señalar el instante más ajustado y permitirle modificar la velocidad máxima supuesta. El diseño acaba de convertir un resultado en algo que se puede discutir.

## 1.12. De programar reglas a aprender patrones

Durante buena parte de la historia de la informática, el enfoque dominante consistió en definir explícitamente el comportamiento de un programa. El programador analizaba un problema, identificaba sus reglas y las convertía en instrucciones. Este enfoque continúa siendo indispensable. Si construís un sistema de tesorería, necesitás reglas precisas para calcular pagos, validar operaciones y controlar permisos. No querés que un modelo de lenguaje invente el importe de una deuda.

**Figura 10 · Reglas y aprendizaje supervisado**

![A la izquierda escribimos las reglas. A la derecha ajustamos un modelo a partir de ejemplos etiquetados.](graficos/10.svg)

A la izquierda escribimos las reglas. A la derecha ajustamos un modelo a partir de ejemplos etiquetados.

Sin embargo, existen problemas cuyas reglas son extremadamente difíciles de describir manualmente. Imaginemos que queremos construir un sistema capaz de reconocer gatos en fotografías. Podríamos intentar escribir reglas sobre la forma de las orejas, el tamaño de los ojos, la presencia de bigotes y la estructura corporal. Pero rápidamente encontraríamos excepciones. Hay gatos de diferentes tamaños, colores y razas. Pueden estar parcialmente ocultos, fotografiados desde diferentes ángulos o iluminados de maneras distintas.

Escribir manualmente todas las reglas necesarias sería extraordinariamente complejo. El aprendizaje automático propone otro enfoque. En lugar de especificar completamente las reglas que determinan la respuesta, construimos un modelo cuyos parámetros pueden ajustarse utilizando datos y un objetivo de aprendizaje. Durante ese proceso, el modelo adquiere regularidades estadísticas que pueden permitirle realizar predicciones sobre ejemplos nuevos. Esta transformación es fundamental. En la programación tradicional, una parte importante del conocimiento sobre cómo resolver el problema se expresa mediante instrucciones escritas por programadores.

En el aprendizaje automático, una parte del comportamiento se adquiere mediante el ajuste de parámetros. Eso no significa que desaparezca la programación. Necesitamos programar la arquitectura, los procedimientos de entrenamiento, el procesamiento de datos, la evaluación y la integración del modelo. Lo que cambia es la manera en que se obtiene una parte del comportamiento del sistema. Esta evolución terminará conduciéndonos a las redes neuronales profundas y posteriormente a los Transformers.

### Un modelo diminuto que podemos entrenar de oído

Vamos a crear un ejemplo con números inventados. Queremos estimar cuántos minutos requiere revisar un lote de comprobantes. Para empezar suponemos que todos llevan el mismo tiempo y que preparar el lote no agrega demora. Es una simplificación deliberada. Tomamos un solo parámetro, los minutos por comprobante. Elegimos un valor inicial de dos. Para un lote de cuatro comprobantes el modelo predice ocho minutos. Observamos que la revisión llevó doce. Nos quedamos cortos por cuatro.

¿Cómo le explicamos matemáticamente al modelo que preferimos otra predicción? Podríamos calcular la diferencia entre la estimación y el tiempo observado y elevarla al cuadrado. Ocho menos doce da menos cuatro. Menos cuatro multiplicado por sí mismo da dieciséis. Ese número es una medida del error que vamos a intentar reducir. La función que lo calcula recibe el nombre de función de pérdida.

Probemos dos minutos y medio por comprobante. Para cuatro comprobantes predecimos diez minutos. La diferencia es menos dos y la pérdida es cuatro. Mejoramos. Con tres minutos por comprobante llegamos a doce y la pérdida baja a cero. Si termináramos acá, tendríamos una regla perfecta para el único lote que observamos. Llega un segundo lote de ocho comprobantes y tarda veinte minutos. Con nuestro parámetro de tres predecimos veinticuatro. La pérdida vuelve a ser dieciséis.

Probemos ahora con 2,6 minutos por comprobante. En el primer lote estimamos 10,4 minutos. El error al cuadrado es 2,56. En el segundo estimamos 20,8 y el error al cuadrado es 0,64. El promedio de ambas pérdidas es 1,6. Con el parámetro anterior, tres minutos, el promedio era ocho. Aceptar cierto error en el primer lote permitió mejorar el ajuste conjunto.

### De probar valores a seguir una pendiente

Imaginá un gráfico donde la posición horizontal es el valor que elegiste para el parámetro y la altura representa la pérdida promedio. En nuestro ejemplo la curva tiene forma de cuenco. A la izquierda de su fondo, aumentar el parámetro ayuda. A la derecha, conviene reducirlo. La derivada mide la pendiente local. Si es positiva, un pequeño paso hacia valores menores puede reducir la pérdida. Si es negativa, podemos probar hacia valores mayores. El tamaño de la actualización se controla con una cantidad llamada tasa de aprendizaje. Un paso excesivo puede hacernos cruzar el fondo y terminar cada vez más lejos. Un paso diminuto puede exigir demasiadas actualizaciones.

**Figura 11 · Curva de pérdida**

![Para cuatro comprobantes que demoraron doce minutos, tres minutos por comprobante minimizan el error cuadrático.](graficos/11.svg)

Para cuatro comprobantes que demoraron doce minutos, tres minutos por comprobante minimizan el error cuadrático.

Con muchos parámetros necesitamos saber cómo cambia la pérdida al variar cada uno. El conjunto de esas derivadas parciales forma el gradiente. El descenso por gradiente usa la dirección opuesta al gradiente para buscar valores que reduzcan la pérdida. En una red profunda, la retropropagación permite calcular esas derivadas a través de las capas. El algoritmo de optimización usa esa información para actualizar los parámetros.

### Lo que el ejemplo escondía

¿Y si abrir la aplicación y preparar el lote llevara cuatro minutos, y revisar cada comprobante llevara otros dos? Para cuatro comprobantes eso daría doce. Para ocho daría veinte. Esa segunda explicación encaja perfectamente con los dos ejemplos.

Ahora tenemos dos parámetros. Uno representa el tiempo fijo de preparación. El otro representa el costo por unidad. Cambiamos la familia de funciones que el entrenamiento puede considerar. En la primera familia, cualquier lote de cero comprobantes obligatoriamente daba cero minutos. En la segunda puede existir un tiempo de preparación independiente del tamaño.

¿Cuál describe mejor el proceso real? Busquemos otro lote antes de decidir. Si revisamos diez comprobantes, el primer modelo predice veintiséis minutos y el segundo veinticuatro. Si los datos nuevos se parecen a una de esas predicciones, empezamos a reunir evidencia. Un solo lote adicional todavía puede estar afectado por una interrupción, la experiencia de la persona o la calidad de las fotos.

Acabás de recorrer el ciclo básico de un proyecto de aprendizaje automático. Elegimos qué medir, propusimos una familia de funciones, ajustamos valores con ejemplos y diseñamos una observación futura que podría hacernos cambiar de opinión.

## 1.13. Qué significa que una máquina adquiera conocimiento

Cuando decimos que un modelo aprende, debemos tener cuidado con el significado de esa palabra. No estamos afirmando necesariamente que aprende de la misma manera que una persona. En muchos sistemas de aprendizaje automático, aprender significa modificar parámetros internos para mejorar el desempeño respecto de un objetivo determinado. Un parámetro es un valor numérico que influye sobre el comportamiento del modelo. Durante el entrenamiento, esos valores se ajustan mediante procedimientos matemáticos.

**Figura 12 · Una red neuronal pequeña**

![Cada unidad intermedia recibe ambas entradas. Los pesos determinan la influencia de cada señal.](graficos/12.svg)

Cada unidad intermedia recibe ambas entradas. Los pesos determinan la influencia de cada señal.

En una red neuronal pueden existir millones o miles de millones de parámetros. La interacción entre esos parámetros permite transformar información de entrada y producir resultados. El conocimiento adquirido no suele almacenarse como una biblioteca de frases organizadas en carpetas. En un modelo neuronal, parte de ese conocimiento queda distribuido en las relaciones matemáticas entre sus parámetros. Esto explica por qué no debemos imaginar un LLM simplemente como una enorme base de datos de preguntas y respuestas.

Un modelo de lenguaje aprende regularidades presentes en los datos de entrenamiento. Esas regularidades pueden permitirle generar textos nuevos, establecer relaciones, reproducir estructuras lingüísticas y resolver determinadas tareas. Pero también puede generar afirmaciones incorrectas. La capacidad de producir lenguaje plausible no garantiza automáticamente la verdad de cada afirmación. Precisamente por eso aparecen arquitecturas que incorporan fuentes externas de conocimiento, herramientas de verificación, recuperación de documentos y mecanismos de evaluación.

RAG y MCP, aunque resuelven problemas diferentes, forman parte de esa evolución hacia sistemas que no dependen exclusivamente de las capacidades internas de un modelo.

### Entrenamiento, inferencia y memoria

Mientras ajustábamos los minutos por comprobante estábamos entrenando. Cuando llegó un lote nuevo y usamos el valor aprendido para estimar su duración hicimos inferencia. Si guardamos el resultado de esa consulta en una base de datos, agregamos un registro. El parámetro sigue valiendo lo mismo hasta que algún mecanismo lo actualice. Traslademos la distinción a un modelo de lenguaje. Durante una etapa habitual de preentrenamiento, un modelo autorregresivo recibe una secuencia previa e intenta anticipar el token siguiente. El propio texto proporciona el objetivo. Por eso se habla de aprendizaje autosupervisado. Podemos ocultar al modelo lo que sigue y después comparar su predicción con el token que realmente estaba en el texto.

**Figura 13 · Entrenar y usar un modelo**

![Durante el entrenamiento se ajustan parámetros. Durante una inferencia se usan para responder a otra entrada.](graficos/13.svg)

Durante el entrenamiento se ajustan parámetros. Durante una inferencia se usan para responder a otra entrada.

Imaginá que el contexto termina en «La persona adjuntó el comprobante de». Entre las continuaciones plausibles podrían estar «pago» y «transferencia». El modelo produce valores para los tokens del vocabulario. Una operación matemática llamada softmax permite convertir esos valores en una distribución de probabilidades. Durante el entrenamiento, asignar poca probabilidad al token que efectivamente seguía produce una penalización mayor bajo una pérdida habitual llamada entropía cruzada.

Durante la generación, el sistema selecciona un token de acuerdo con una estrategia de decodificación, lo agrega a la secuencia y vuelve a calcular la continuación. Repetir ese proceso permite construir una respuesta larga. La probabilidad que tenga una continuación lingüística y la probabilidad de que una transferencia haya llegado al banco son cantidades diferentes. Para estimar la segunda necesitamos evidencia sobre el movimiento.

### Cómo un modelo puede sacar un diez copiándose

Queremos clasificar mensajes de personas que dicen haber pagado y todavía ven deuda. Reunimos conversaciones históricas y marcamos cuáles corresponden a esa categoría. En aprendizaje supervisado, esa respuesta esperada recibe el nombre de etiqueta. Por comodidad exportamos cada conversación con el mensaje original y la respuesta del operador. En muchos casos, cuando el reclamo es válido, el operador escribe «asignación corregida». El modelo aprende a reconocer esas dos palabras. Obtiene resultados excelentes en las conversaciones históricas. El día del lanzamiento recibe por primera vez mensajes recién llegados, todavía sin respuesta del operador. Su desempeño se desploma.

A este problema lo llamamos fuga de información. El entrenamiento o la evaluación tuvieron acceso a una pista que en el momento real de predecir todavía no existía. Para corregirlo tenemos que reconstruir qué podía observar el sistema en ese instante. Otro problema aparece si repartimos partes de una conversación entre entrenamiento y prueba. El modelo podría reconocer un caso casi repetido. Conviene separar conversaciones completas y, según lo que queramos medir, reservar usuarios o períodos enteros. Usamos entrenamiento para ajustar parámetros, validación para elegir alternativas y una prueba reservada para estimar el desempeño una vez tomadas esas decisiones.

### El sistema que acertaba el 95 por ciento y no ayudaba a nadie

Supongamos que entran mil mensajes. Cincuenta son reclamos de pagos realizados que aún figuran pendientes. Los otros 950 tratan sobre horarios, indumentaria y temas diversos. Un clasificador que siempre responda «otro tema» acierta 950 veces. Su exactitud global alcanza el 95 por ciento. Se le escapan todos los reclamos que queríamos encontrar. Ahora probamos otro clasificador. Marca ochenta mensajes para revisar. Cuarenta son reclamos reales y cuarenta son falsas alarmas. De los cincuenta reclamos reales quedan diez sin detectar.

Preguntémonos primero cuánto trabajo útil produce la bandeja de revisión. De ochenta mensajes señalados, cuarenta corresponden al problema. La precisión positiva es del 50 por ciento. Ahora preguntemos cuántos de los reclamos existentes logramos rescatar. Encontramos cuarenta de cincuenta. La sensibilidad, también llamada recall, es del 80 por ciento. Hagamos una cuenta más. El segundo clasificador comete cuarenta errores por falsas alarmas y diez por omisiones. Cincuenta errores en mil mensajes. Su exactitud global también es del 95 por ciento. Dos productos con el mismo número en la portada del informe generan experiencias radicalmente diferentes.

¿Lo pondrías en producción? Si solo ordena una bandeja y el equipo puede revisar ochenta casos, quizá valga la pena probarlo. Si además envía una confirmación de pago a cada mensaje detectado, las consecuencias serían muy distintas. Aun entre los cuarenta reclamos reales, detectar lo que una persona afirma deja pendiente verificar si el movimiento existe.

**Pausa.** Preguntate qué etiqueta aprendió a predecir el modelo. «Alguien reclama por un pago» y «el pago está acreditado» podrían aparecer juntas muchas veces. En nuestro experimento solo entrenamos y evaluamos la primera.

## 1.14. La continuidad entre Turing y la inteligencia artificial contemporánea

Cuando hoy abrís Codex, Claude Code o Antigravity y le pedís a un agente que construya una aplicación en React, estás utilizando el resultado de muchas décadas de evolución científica y tecnológica. Debajo de esa experiencia existen sistemas operativos, procesadores, memoria, redes de comunicación, protocolos, lenguajes de programación, compiladores, intérpretes y estructuras de datos. Existen modelos neuronales entrenados mediante procedimientos matemáticos. Existen mecanismos de representación del lenguaje.

**Figura 14 · Arquitectura de una aplicación con IA**

![El servicio aporta hechos verificados. El modelo puede proponer consultas y la interfaz valida qué mostrar.](graficos/14.svg)

El servicio aporta hechos verificados. El modelo puede proponer consultas y la interfaz valida qué mostrar.

Existen sistemas capaces de ejecutar herramientas y recuperar información. Y existen aplicaciones que coordinan todas esas capacidades. La inteligencia artificial contemporánea no aparece como una tecnología aislada. Es una construcción que se apoya sobre la historia de la computación. Cuando un agente modifica un componente de React, no está sustituyendo los fundamentos computacionales. Está utilizándolos. Cuando consulta una base de datos, utiliza sistemas de almacenamiento y recuperación.

Cuando se conecta mediante MCP, utiliza un protocolo de comunicación. Cuando genera código, produce una representación simbólica que posteriormente puede ser interpretada, compilada o ejecutada. Cuando utiliza una herramienta, existe software encargado de validar la solicitud, realizar la operación y devolver el resultado. La aparente simplicidad de una conversación esconde una arquitectura extraordinariamente compleja. Y tu objetivo como Product Engineer especializado en inteligencia artificial será comprender esa arquitectura.

No solamente aprender a conversar con ella.

### El recorrido completo de «Pero si ya pagué»

Retomemos el caso inicial con una arquitectura posible para practicar. Todos los registros son ficticios. Elena abre el detalle de diciembre. La interfaz indica una obligación de 35.000 pesos y ninguna asignación visible. En ese contexto escribe el mensaje. El primer trabajo del frontend es conservar la referencia de lo que Elena estaba mirando. Si el mensaje sale desde una pantalla específica, tenemos una pista valiosa sobre el período. Si sale desde un chat general y hay varias obligaciones abiertas, quizá necesitemos preguntarle a cuál se refiere. Una buena entrada a la conversación puede evitar una pregunta incómoda.

La solicitud llega al servidor. Podemos tener una capa adaptada a las necesidades de la interfaz, conocida como Backend for Frontend o BFF. Esa capa obtiene la identidad de la sesión y comprueba qué información puede consultar la persona. Puede reunir resultados de distintos servicios para devolver una respuesta que la pantalla pueda representar sin reinventar las reglas de tesorería. En este punto podemos pedirle a un modelo que proponga una interpretación estructurada. La intención probable es revisar un pago informado. El período viene del detalle abierto. El mensaje carece de un identificador de movimiento. El servidor valida esos campos. Aunque la estructura sea impecable, necesitamos comprobar aparte qué hechos están respaldados.

### Qué se consulta y por qué

Hay dos preguntas escondidas en el reclamo. Una es «¿qué hacen ustedes cuando una transferencia queda sin identificar?». La otra es «¿qué pasó con mi transferencia?». Para la primera podríamos recuperar la política vigente y darle al modelo el fragmento aplicable antes de redactar. A esa combinación de recuperación y generación se la conoce como RAG. Para la segunda necesitamos registros actualizados. Una función del servicio podría consultar las obligaciones y asignaciones disponibles para la sesión. Si el modelo propone llamar a esa función con determinados argumentos, estamos ante un ejemplo de llamada a herramientas. El programa que recibe la propuesta controla si la operación está habilitada y ejecuta la consulta cuando corresponde.

Una API es la interfaz definida para que un programa utilice capacidades de otro. MCP, sigla de Model Context Protocol, ofrece una forma estandarizada de exponer herramientas y otros recursos a aplicaciones compatibles. Podríamos conectar directamente el servicio de tesorería desde el backend de nuestro prototipo. Si más adelante varios asistentes necesitan descubrir y utilizar las mismas herramientas, podemos evaluar qué aporta ofrecerlas mediante MCP.

¿Dónde aparecería un agente? Imaginá que el programa permite al modelo elegir el próximo paso según lo que encontró. Primero consulta la obligación. Al detectar una asignación parcial, revisa el detalle permitido. Si quedan varios movimientos posibles, decide pedir una referencia. El software controla qué herramientas están disponibles, cuántos pasos se permiten y cuándo debe cerrar o derivar el caso. Si la secuencia siempre es idéntica, podemos escribirla directamente como un flujo de trabajo.

### Tres desenlaces y tres interfaces

En el primero, el servicio confirma una asignación completa y la vista estaba desactualizada. Volvemos a consultar el detalle, reemplazamos la versión anterior y mostramos «Tu cuota de diciembre está cubierta. Actualizamos el saldo». Debajo dejamos disponible el movimiento asociado. La persona puede verificar el resultado aunque cierre el chat. En el segundo, la consulta funciona y encuentra 20.000 pesos asignados a una cuota de 35.000. La interfaz puede decir «Hay 20.000 pesos aplicados a diciembre. Quedan 15.000 por cubrir según los registros actuales. Si transferiste el resto, podés pedir una revisión». El servicio calcula la diferencia. La pantalla presenta importe, período y una acción concreta.

**Figura 15 · Interfaz generativa**

![Una salida estructurada permite elegir un componente conocido después de validar su contrato.](graficos/15.svg)

Una salida estructurada permite elegir un componente conocido después de validar su contrato.

En el tercero, el servicio de movimientos falla. La pantalla todavía conserva la última consulta exitosa. Conocemos la hora de esa consulta y podemos comunicarla. «No pudimos verificar tu pago ahora. El último saldo disponible es de las 10.15. Volvé a consultar en unos minutos». Si el producto permite dejar un reclamo, ofrecemos esa opción y confirmamos su creación únicamente cuando el servidor devuelve una referencia.

Fijate en el costo de una mala abstracción de interfaz. Si los casos de saldo cero, lista vacía y error de conexión terminan representados por una misma lista vacía, un componente perfectamente alineado y accesible podría comunicar una falsedad. La calidad del diseño depende también de conservar las diferencias que importan.

### Qué pasó finalmente con Elena

En nuestra historia elegimos una cuarta variante. El movimiento de 50.000 pesos del comienzo había ingresado. Quince mil se aplicaron a noviembre. Los otros 35.000 quedaron disponibles porque faltaba confirmar a qué concepto correspondían. Elena había enviado el dinero suficiente y el sistema mostraba correctamente que diciembre todavía estaba abierto. Elena aporta una referencia. Una persona autorizada verifica la identidad del movimiento, revisa la distribución y confirma la asignación pendiente. El servidor comprueba que el importe sigue disponible y registra el cambio. La interfaz vuelve a leer el saldo. Recién entonces puede decirle que diciembre está cubierto.

¿En qué instante se resolvió el problema? Hubo al menos tres momentos significativos. El dinero llegó. La organización identificó cómo distribuirlo. La aplicación pudo mostrar el resultado. La frase «ya pagué» describía el primero. El saldo correspondía al segundo. La conversación hizo visible la distancia entre ambos.

### Laboratorio de Ideas. Una práctica en tres rondas

En la primera ronda, prepará cinco historias con datos ficticios. Una cuota cubierta, una parcial, un movimiento sin asignar, una consulta fallida y una acreditación que llegó después de abrir la pantalla. Escribí para cada una qué conoce el sistema, qué ignora y qué acción tiene disponible la persona. Si dos historias requieren acciones distintas y tu componente se ve exactamente igual, revisá qué información perdiste.

En la segunda ronda, construí una vista en React con datos simulados. Hacé que diciembre tarde dos segundos en responder y enero apenas una fracción de segundo. Abrí diciembre y enseguida pasá a enero. La prueba se considera superada cuando el resultado tardío de diciembre jamás se presenta como resultado de enero. Repetí el ejercicio simulando una caída del servicio y verificá que el saldo conserve su contexto temporal.

En la tercera ronda, incorporá texto libre. Prepará variantes como «ya lo mandé», «me sigue saliendo diciembre», «no pagué todavía» y «pagué noviembre, diciembre no». Antes de integrar un modelo, anotá la interpretación esperada y cuándo corresponde pedir una aclaración. Después compará el resultado de un formulario con opciones, una búsqueda por palabras y un clasificador. Registrá especialmente las negaciones y los cambios de período.

Para contar este proyecto en tu portfolio, elegí un error que hayas encontrado. Mostrá la secuencia que lo produce, explicá qué decisión de representación lo hizo posible y presentá una prueba que compruebe la corrección. Esa historia permite ver al mismo tiempo cómo pensás una interacción y cómo verificás el comportamiento del software.

## 1.15. Abrir la conversación como abrirías las herramientas de desarrollo

Volvamos a sentar a Elena frente a la pantalla justo antes de que escriba. Esta vez vamos a hacer algo que a un desarrollador de frontend le resulta familiar. Abrimos las herramientas del navegador, entramos en la pestaña de red y dejamos que el producto nos cuente cómo está construido. Vamos a imaginar qué veríamos allí y también qué quedaría del otro lado de la conexión. Es una distinción importante cuando trabajás con inteligencia artificial. Una pantalla que parece conversar con una sola entidad puede estar participando en una operación distribuida entre varios programas. Si la respuesta contiene un error, corregirla requiere encontrar el primer lugar en el que se perdió información.

**Figura 16 · Backend for Frontend**

![El BFF coordina las necesidades de la vista y mantiene las credenciales del lado del servidor.](graficos/16.svg)

El BFF coordina las necesidades de la vista y mantiene las credenciales del lado del servidor.

En el árbol de componentes tenemos una vista de cuenta, un detalle de cuota y, dentro de ese detalle, un formulario para hacer consultas. El padre conoce el identificador de la cuota seleccionada. El formulario conoce el borrador que todavía se está escribiendo. Cuando Elena toca Enviar, el formulario invoca una función que recibió del padre. Esa función combina el texto con el identificador de la cuota. Hay un detalle fácil de pasar por alto cuando uno ya tiene años de React. Diseñamos la relación entre los componentes para que el usuario pueda escribir «esto» y el programa conserve la posibilidad de averiguar a qué se refiere.

~~~tsx
function Detalle({ cuotaId, consultar }: Props) {
  return (
    <Consulta
      onEnviar={texto => consultar({ cuotaId, texto })}
    />
  )
}
~~~

Leé el ejemplo de oído. El detalle recibe una cuota y una operación. Le entrega al formulario una función que acepta apenas el texto. Cuando el formulario la llama, esa función sigue teniendo acceso al identificador que existía cuando se creó. En JavaScript se llama clausura, o *closure*, a esa combinación de función y entorno léxico. En React cada renderizado tiene su propia vista de los valores. Esa propiedad ayuda a conservar el origen de una pregunta. También puede producir un error si una función que conservamos durante demasiado tiempo sigue operando sobre una selección anterior.

Imaginá que el formulario permanece abierto mientras Elena cambia de diciembre a enero. Había empezado a escribir en diciembre. Termina la frase en enero y toca Enviar. La función más reciente recibe el identificador de enero y hace exactamente lo que escribimos. ¿Era esa la intención de Elena? Acabamos de descubrir una decisión de diseño que ningún modelo puede reconstruir con certeza a partir de «pero si ya pagué». Podés conservar un borrador por cuota, mostrar una pequeña referencia al período encima del campo de texto o pedir confirmación al cambiar de contexto. Cada solución tiene un costo. Descartar el borrador sin avisar es particularmente desagradable cuando alguien acaba de transcribir una referencia larga desde el celular.

En la pestaña de red podríamos ver un POST a la ruta de consultas. HTTP es un protocolo que establece cómo intercambian solicitudes y respuestas un cliente y un servidor. POST es uno de sus métodos y permite, entre otras cosas, enviar datos para su procesamiento. El cuerpo contiene un documento JSON, una forma textual de representar objetos, listas, números y otros valores sencillos. Para el ejercicio alcanza con dos campos. En el servidor verificamos quién inició sesión, comprobamos que puede leer la cuota indicada y volvemos a obtener el período y su descripción desde el sistema. El identificador enviado por el navegador permite localizar un objeto. La facultad de leerlo depende de la relación entre ese objeto y la persona autenticada.

~~~json
{
  "cuotaId": "cuota_demo_12",
  "texto": "Pero si ya pagué"
}
~~~

El servidor podría ofrecer una API general con operaciones independientes para cuotas, movimientos y reglamentos. API significa interfaz de programación de aplicaciones. Es el acuerdo que permite que otro programa use una capacidad sin conocer cada detalle de su implementación. Un componente con propiedades públicas tiene una API aunque jamás haga una petición de red. Cuando hablamos de una API HTTP agregamos una forma de transportarla. Cuando hablamos de REST nos referimos a un estilo de arquitectura con restricciones sobre recursos, representaciones e interacción. Una ruta que recibe JSON por HTTP puede ser perfectamente útil aunque no satisfaga todas esas restricciones.

Ahora suponé que para esta pantalla tendrías que consultar cuatro servicios, reducir campos, reconciliar diferentes formatos de fecha y resolver qué hacer si falla uno. Podés escribir ese trabajo en una capa del servidor diseñada alrededor de las necesidades de esta interfaz. Esa responsabilidad recibe el nombre de *Backend for Frontend*, o BFF. En el Laboratorio de Ideas podría vivir en un manejador de rutas de Next.js o en una aplicación de Express sobre Node.js. Node es el entorno donde se ejecuta JavaScript fuera del navegador. Express facilita la organización de rutas y funciones que intervienen antes de producir la respuesta. Tener ambos servidores desde el primer día agregaría un límite de red que conviene poder justificar.

### Mapa de la consulta

```mermaid
flowchart TD
  A["Detalle en React"] --> B["BFF de la aplicación"]
  B --> C["Sesión y permisos"]
  C --> D{"¿Qué se necesita?"}
  D --> E["Estado de la cuota"]
  D --> F["Reglamento vigente"]
  D --> G["Aclaración de Elena"]
  E --> H["Preparar la vista"]
  F --> H
  G --> H
  H --> I["React muestra el resultado"]
```

Si estás escuchando, imaginá una bifurcación después de comprobar la sesión. Por un camino está lo que pasó con una cuota. Por otro, la política que explica cómo se trabaja. Por el tercero, la pregunta que falta hacerle a la persona. A veces necesitamos recorrer dos caminos. La aplicación puede informar que la cuota sigue abierta y explicar simultáneamente que una transferencia pendiente de identificación requiere una referencia. El dato particular y la explicación general conservan su procedencia durante todo el viaje.

## 1.16. El instante en que el texto entra en el modelo

Hagamos una segunda inspección. Esta vez acompañamos al servidor cuando prepara una solicitud para interpretar lenguaje. Queremos distinguir tres consultas. «Ya pagué» informa una acción pasada. «¿Dónde pago?» pide instrucciones. «¿Si pago hoy entro en la lista?» plantea una condición. Las tres comparten vocabulario. El tiempo verbal, los signos, el orden y la relación con el resto de la frase cambian lo que necesitamos hacer. Un buen ejercicio es intentar escribir un pequeño programa que distinga las tres y después entregárselo a un amigo para que lo contradiga en su manera habitual de hablar.

**Figura 18 · Tokenización y representaciones**

![Los identificadores buscan filas de una tabla aprendida. El ejemplo usa un vocabulario ficticio.](graficos/18.svg)

Los identificadores buscan filas de una tabla aprendida. El ejemplo usa un vocabulario ficticio.

Cuando el navegador transmite la palabra «pagué» en UTF-8, las cuatro primeras letras ocupan un byte cada una y la última, si usamos el carácter precompuesto, ocupa dos. Tenemos cinco puntos de código y seis bytes. Un byte tiene ocho bits. El último par de bytes, escrito en hexadecimal, es C3 A9. El sistema hexadecimal representa cantidades usando dieciséis dígitos posibles, de cero a nueve y de A a F. Dos dígitos alcanzan para escribir cualquiera de los 256 valores de un byte. Podemos inspeccionar esa decisión en la consola.

~~~js
const palabra = "pagué"
const bytes = new TextEncoder().encode(palabra)
console.log([...bytes])                 // [112, 97, 103, 117, 195, 169]
console.log(new TextDecoder().decode(bytes)) // "pagué"
~~~

En ingeniería vas a escuchar la palabra *encoding* en conversaciones muy distintas. En una discusión sobre HTTP probablemente estés hablando de cómo recuperar caracteres a partir de bytes. En el contexto de un tokenizador, codificar puede significar obtener una secuencia de identificadores. En una red neuronal, un encoder puede transformar una entrada en representaciones numéricas aprendidas. Preguntá siempre qué entra, qué sale y qué se puede reconstruir. El caso de UTF-8 nos permite volver al texto original si los datos son válidos y permanecen intactos. Un vector que resume un artículo para buscarlo está diseñado para conservar relaciones útiles y puede perder una enorme cantidad de detalles.

### Un vocabulario que podemos construir a mano

Imaginá un idioma diminuto compuesto por tres palabras sin acentos para simplificar la cuenta. En la colección aparece cuatro veces «pago», tres veces «paga» y dos veces «pato». Empezamos separando letras, sin cruzar límites de palabra. Contamos pares vecinos. La pe seguida de la a aparece nueve veces. La a seguida de la ge aparece siete. La ge seguida de la o aparece cuatro. El par más frecuente es pe y a. Lo incorporamos como una pieza «pa» y volvemos a escribir la colección con esa nueva unidad. Ahora «pago» tiene tres piezas, «pa», «g» y «o».

Volvé a contar. La pieza «pa» seguida de «g» aparece siete veces. Al unirlas obtenemos «pag». Si detuviéramos el entrenamiento del vocabulario en ese momento, «pago» y «paga» compartirían una primera unidad y conservarían una segunda que las diferencia. «Pato» empezaría por «pa» y seguiría con «t» y «o». Hicimos dos rondas de una versión didáctica de Byte Pair Encoding, o BPE. En una implementación real importa con qué unidades iniciales se empieza, cómo se separan los espacios, qué normalización se aplica y cómo se ordenan las fusiones. Otros tokenizadores siguen procedimientos distintos. Ninguna segmentación inventada acá pretende describir el vocabulario de un modelo comercial.

¿Por qué hacer todo este trabajo? Si cada palabra posible tuviera su propia fila tendríamos dificultades con apellidos, errores, formas verbales y nombres de variables que nadie escribió antes. Si representáramos cada letra por separado, una pregunta cotidiana podría convertirse en una secuencia larga. Aprender piezas frecuentes permite negociar entre el tamaño del vocabulario y la longitud de las secuencias. El resultado tiene una consecuencia económica y otra de producto. Un identificador repetido en cientos de líneas de código ocupa espacio en el contexto aunque para vos parezca una sola palabra. Y el mismo mensaje en dos idiomas puede requerir cantidades de tokens diferentes.

Demos a «pag» el identificador 41, a «o» el 8 y a «a» el 9. En este mundo de juguete «pago» se transforma en la secuencia 41, 8. ¿Está «a» más cerca del significado de «o» porque 8 y 9 son consecutivos? Podríamos renumerar el vocabulario entero y reordenar junto con él las filas que utiliza el modelo. Si actualizamos todas las correspondencias de entrada y salida, habríamos cambiado los números sin cambiar el comportamiento. El identificador funciona como una clave. Para averiguar qué papel puede desempeñar una pieza necesitamos mirar lo que el modelo aprendió a hacer con ella.

### De una clave a una dirección en el espacio

Imaginá una tabla con una fila por pieza y, por ahora, tres columnas numéricas. Buscamos la fila 41 y recuperamos una lista ordenada de tres números. Esa lista es un vector. El orden importa porque la primera posición de una fila tiene que compararse con la primera de las demás. El conjunto de posiciones posibles constituye un espacio. Si en lugar de tres coordenadas tenemos cientos podemos seguir sumando, multiplicando y comparando aunque ya no podamos dibujar cada eje en una hoja. Llamamos embedding a una representación en ese espacio que, en este caso, se aprendió junto con el resto del modelo.

Para imaginar cómo puede emerger una relación, pensá en una biblioteca donde cada libro comienza en un lugar elegido al azar. Los lectores nos muestran pares de consultas y libros útiles. Después de cada observación modificamos un poquito la ubicación de algunas cosas para que la consulta quede mejor asociada a los libros que la resuelven y peor asociada a ejemplos engañosos. Al cabo de muchas observaciones aparece una organización que nadie tuvo que dibujar estante por estante. Esta es una intuición para ciertos sistemas de búsqueda entrenados con pares. Un modelo que aprende a continuar texto puede adquirir relaciones útiles a través de un objetivo diferente. El objetivo de entrenamiento condiciona qué significa cercanía.

Construyamos un cálculo que entre en una servilleta. Para esta sola demostración usamos dos ejes explícitos. El primero mide cuánto habla un texto de transferencias. El segundo, cuánto habla de vestuario. Nuestra pregunta vale dos y uno. Un reglamento de pagos vale cuatro y dos. Una ficha de vestuario vale uno y dos. La similitud coseno compara la orientación de dos vectores. Primero multiplicamos las coordenadas correspondientes y sumamos los resultados. Esa operación recibe el nombre de producto escalar. Para la pregunta y el reglamento obtenemos dos por cuatro más uno por dos, o sea diez. Para la pregunta y la ficha obtenemos dos por uno más uno por dos, o sea cuatro.

Ahora dividimos por el producto de las longitudes. La longitud de dos y uno es la raíz cuadrada de cinco, la misma que la de uno y dos. La longitud de cuatro y dos es la raíz de veinte. La primera comparación da diez dividido por diez, igual a uno. La segunda da cuatro dividido por cinco, igual a cero coma ocho. La ficha de vestuario obtuvo una puntuación que a primera vista parece bastante alta. Si hubieras puesto un cartel de «80 % de certeza» estarías comunicando una probabilidad que jamás calculamos. Un vector nulo agrega otro problema. Su longitud es cero y la división queda indefinida.

En un modelo real los ejes suelen combinar propiedades difíciles de nombrar. Tampoco son intercambiables los vectores provenientes de modelos diferentes por el solo hecho de tener la misma cantidad de columnas. Al cambiar el modelo que usás para indexar documentos, estudiá si necesitás volver a generarlos y cómo vas a identificar cada versión. Es parecido a conservar en una base coordenadas de mapas levantados con sistemas de referencia diferentes. La forma del dato puede coincidir y aun así la operación de compararlos carecer de sentido.

## 1.17. Qué aprende un modelo de lenguaje cuando intenta continuar una frase

Construí mentalmente una colección de diez mensajes cuyo comienzo sea «el pago quedó». Seis continúan con «pendiente», tres con «registrado» y uno con «duplicado». Si quisiéramos un primer modelo de lenguaje podríamos almacenar cuántas veces vimos cada continuación y dividir por diez. Acabamos de asignar probabilidades en función de un contexto. Un modelo de lenguaje, o LM por *language model*, puede describirse en esta familia de ejemplos como un sistema que estima cómo se distribuyen las posibles continuaciones de una secuencia. El procedimiento de contar tiene una virtud extraordinaria para aprender. Podés señalar con el dedo por qué obtuvo cada número.

**Figura 19 · Generar una respuesta**

![Cada pieza elegida actualiza la secuencia hasta que se cumple una condición de parada.](graficos/19.svg)

Cada pieza elegida actualiza la secuencia hasta que se cumple una condición de parada.

Probá ahora con «la transferencia de ayer que te mandé después del ensayo quedó». Es posible que esa secuencia exacta jamás haya aparecido. Podemos mirar únicamente la última palabra, pero perdemos casi todo lo que Elena se tomó el trabajo de explicar. Podemos mirar las dos últimas y seguir reduciendo hasta encontrar antecedentes. Esta familia de compromisos aparece en modelos de n-gramas, donde se trabaja con secuencias de longitud acotada. Un salto importante consiste en aprender representaciones compartidas que permitan aprovechar contextos parecidos aunque difieran en las palabras exactas.

Un LLM es un modelo de lenguaje de gran escala. En muchos asistentes actuales encontramos redes neuronales que generan una pieza por vez. Durante el preentrenamiento de un modelo causal se presentan secuencias y se busca que, en cada posición válida, el sistema asigne una probabilidad alta a la pieza que efectivamente sigue en los datos. El texto proporciona la señal con la que se lo corrige. Esta modalidad se llama aprendizaje autosupervisado. Hace falta un enorme trabajo humano para preparar datos, diseñar experimentos y evaluar resultados, pero se pueden crear ejemplos de predicción sin pedirle a una persona que anote manualmente la respuesta correcta de cada posición.

Supongamos que después de cierto contexto el token observado era «registrado». Un modelo le asignó una probabilidad de 0,1 y otro le asignó 0,8. Podemos convertir esa probabilidad en una penalización tomando el logaritmo natural y cambiándole el signo. Obtenemos aproximadamente 2,30 para el primero y 0,22 para el segundo. El logaritmo permite que una reducción multiplicativa de la probabilidad produzca un aumento aditivo de la penalización. Si el sistema le daba una posibilidad entre un millón al token observado, recibe una penalización mucho mayor. En el entrenamiento se combinan muchísimos términos de este tipo. La cantidad que intentamos reducir se llama pérdida.

¿Cómo se decide qué cambiar dentro de una red con tantas operaciones? Si una salida depende de un valor intermedio, y ese valor depende a su vez de un parámetro, la regla de la cadena del cálculo conecta ambas sensibilidades. La retropropagación recorre las dependencias en sentido inverso y acumula esas contribuciones. Un optimizador usa la información obtenida para actualizar los parámetros. La tasa de aprendizaje influye en el tamaño de los pasos. Un paso demasiado ambicioso puede llevarnos al otro lado de una zona favorable. Un paso minúsculo puede volver el progreso impracticable. Esta descripción permite separar tres preguntas que suelen confundirse cuando alguien dice que un modelo aprende. Qué queremos mejorar, cómo estimamos la influencia de cada parámetro y cómo decidimos modificarlo.

### Cómo cambia el sentido de una misma pieza

Leé «el banco rechazó la operación» y «dejé la campera en el banco de la plaza». Si una pieza del vocabulario representa «banco», la consulta inicial de su fila puede ser idéntica. Lo interesante ocurre cuando se combina información entre posiciones. En una arquitectura Transformer, la atención permite calcular, para una posición, una combinación de información procedente de otras posiciones accesibles. En un modelo causal, al predecir la continuación de una frase, las posiciones futuras están ocultas. Esto exige cuidado con un ejemplo muy repetido. Cuando el modelo acaba de leer «banco» todavía no vio «de la plaza». Más adelante, al predecir desde la última posición, sí puede aprovechar esas palabras.

**Figura 20 · Atención con Query, Key y Value**

![La consulta se compara con las claves. Los pesos resultantes indican cómo combinar los valores.](graficos/20.svg)

La consulta se compara con las claves. Los pesos resultantes indican cómo combinar los valores.

Para seguir el cálculo, imaginá que cada posición produce tres transformaciones de su representación. Una sirve para formular una consulta, otra para describir con qué consultas podría coincidir y otra para ofrecer información que se puede incorporar. Se las conoce como query, key y value. Sus nombres recuerdan a una búsqueda, aunque en esta operación las tres son cantidades numéricas aprendidas. Comparamos la consulta con las claves permitidas, ajustamos la escala y convertimos los puntajes en pesos positivos que suman uno mediante una función llamada softmax. Finalmente combinamos los valores con esos pesos.

Si tenemos dos puntajes de cero y de aproximadamente 0,693, sus exponenciales son uno y dos. Al dividir por la suma obtenemos un tercio y dos tercios. Si los valores fueran, para simplificar, tres y nueve, el resultado combinado sería uno más seis, igual a siete. Cambiar la consulta puede cambiar el reparto aunque los valores disponibles sigan siendo los mismos. Esta flexibilidad permite que una posición aproveche información diferente según el contexto. Varias cabezas de atención realizan combinaciones en paralelo. Otras operaciones transforman cada representación, conservan caminos para que circule información previa y regulan las escalas. Al apilar capas se pueden construir relaciones progresivamente más elaboradas.

¿Dónde queda el orden? Sin alguna forma de distinguir posiciones, combinar elementos por su contenido perdería relaciones necesarias para entender quién hizo qué. «Ana le pagó a Luis» y «Luis le pagó a Ana» contienen prácticamente las mismas piezas. Los mecanismos de posición introducen información sobre el orden o la separación entre elementos. La arquitectura original propuso señales posicionales que se sumaban a las representaciones. Hay diseños posteriores que incorporan posiciones de otras maneras. La idea que importa para leer una arquitectura es localizar dónde entra esa información y qué posiciones permite consultar el mecanismo de atención.

### De las probabilidades a la pantalla

Al final de una pasada, una transformación produce puntajes para posibles tokens del vocabulario. A esos puntajes se los suele llamar logits. Una operación de normalización puede convertirlos en una distribución de probabilidades. La aplicación de una estrategia de decodificación decide qué pieza agregar. Se puede tomar la de mayor puntuación o sortear entre varias con probabilidades ajustadas. La temperatura modifica la concentración de la distribución al reescalar los puntajes antes de normalizarlos. Una distribución muy concentrada favorece las opciones dominantes. Si la más favorecida es un dato equivocado, aumentar su predominio solo logra que el error sea más insistente.

El token elegido vuelve a formar parte del contexto para calcular la siguiente distribución. En la práctica pueden reutilizarse cálculos de posiciones anteriores. El proceso continúa hasta encontrar una condición de finalización, llegar a un límite o producir una solicitud de herramienta que la aplicación deba atender. En la interfaz vemos una respuesta que avanza. El servidor puede agrupar varios fragmentos antes de transmitirlos. Un fragmento recibido por red, un token y una palabra visible son unidades diferentes. Si intentás interpretar JSON en cada pedacito que llega, es probable que encuentres llaves abiertas, cadenas incompletas y estados intermedios que nunca deberían presentarse como una decisión final.

Hay una consecuencia profunda para el producto. Durante el entrenamiento, continuar con «registrado» pudo ser una excelente predicción en millones de conversaciones. En el caso de Elena, la respuesta depende de un movimiento ocurrido hace tres minutos en una cuenta privada. La facilidad para formular la frase y la posibilidad de comprobarla se construyen por caminos diferentes. Este es el motivo técnico por el que una aplicación madura invierte tanto trabajo fuera del modelo.

## 1.18. La pregunta que decide la arquitectura

Hay una manera muy efectiva de aprender RAG, herramientas y agentes. Tomá un pedido compuesto y separalo en preguntas que puedan fallar independientemente. «Si ya mandé la transferencia, ¿por qué me sigue figurando diciembre y qué tengo que hacer?» contiene por lo menos tres. Qué registra la cuenta, qué procedimiento está vigente y qué acción puede iniciar Elena. Una cuarta aparece al intentar explicar la causa. ¿Contamos con evidencia que vincule ese movimiento concreto con esa cuota? Podemos responder las dos primeras y seguir sin conocer la cuarta. Si la interfaz exige un único texto que explique todo, induce al sistema a completar los huecos.

**Figura 21 · Ingeniería de contexto**

![La aplicación selecciona el material pertinente antes de cada llamada al modelo.](graficos/21.svg)

La aplicación selecciona el material pertinente antes de cada llamada al modelo.

Para el primer trabajo, una función del servicio recibe el identificador de cuota y el contexto autenticado. Devuelve el importe exigible, el importe ya aplicado y la hora de consulta. Para el segundo tenemos un documento que cambia de vez en cuando. Para el tercero quizá exista un formulario de revisión que se abre con algunos campos ya completados. Si la interfaz ya ofrece un botón «Consultar estado» y sabemos exactamente qué operación ejecutar, una llamada directa al servicio es un buen punto de partida. Agregar una clasificación del modelo a ese clic consumiría recursos para volver a descubrir la decisión que Elena acaba de tomar.

### Recuperar evidencia antes de escribir

RAG significa *Retrieval-Augmented Generation*, generación aumentada por recuperación. Imaginá la diferencia entre responder una consulta de memoria y responderla con una carpeta abierta en la sección que corresponde. El primer trabajo es encontrar la sección. El segundo consiste en utilizarla para redactar la respuesta. En una implementación sencilla el backend realiza la búsqueda antes de pedirle al modelo que redacte. Si lo único que queremos es mostrar el artículo encontrado, podemos detenernos después de la búsqueda. La generación aporta valor cuando hace falta relacionar varios pasajes, explicar una condición en lenguaje cotidiano o adaptar una respuesta a una pregunta concreta.

**Figura 22 · RAG y recuperación documental**

![La búsqueda respeta permisos y vigencia. El generador recibe la consulta y los pasajes seleccionados.](graficos/22.svg)

La búsqueda respeta permisos y vigencia. El generador recibe la consulta y los pasajes seleccionados.

Construyamos la biblioteca. Tenemos una guía de transferencias de noviembre que indicaba enviar la referencia por correo. En diciembre cambió el procedimiento y ahora se utiliza un formulario. Hay además una guía de vestuario que pide conservar el comprobante del calzado. Los tres documentos contienen palabras que podrían atraer la consulta. Al importar cada documento conservamos su autoría, la organización a la que corresponde, la fecha de vigencia, la versión y un identificador estable. Extraemos texto, cuidamos el orden de lectura y lo dividimos en unidades que se puedan recuperar. A cada unidad se la suele llamar *chunk*.

Ese corte es una decisión editorial además de técnica. Supongamos que un párrafo dice «Para solicitar revisión, adjuntá la referencia de la operación» y el siguiente empieza «Esta opción se habilita únicamente cuando la operación ya aparece en la lista de movimientos». Si descartamos el segundo, el asistente puede recomendar un control que Elena no tiene en la pantalla. Podemos conservar ambas frases en la misma unidad, incluir el párrafo vecino cuando recuperamos el primero o registrar la relación con una sección superior. La mejor elección depende de cómo están escritos los documentos y de las preguntas reales. Un diseñador acostumbrado a distinguir título, bajada, condición, nota al pie y excepción tiene mucho que aportar en esta etapa.

En el momento de consultar, limitamos la búsqueda a las fuentes permitidas y vigentes para el caso. Una búsqueda léxica aprovecha palabras y códigos exactos. Una búsqueda vectorial compara la representación de la consulta con la de los fragmentos. Una combinación de ambas puede conservar la precisión de un identificador como TR-042 y permitir que «la plata no aparece» encuentre un artículo llamado «Conciliación de transferencias». Podemos reunir candidatos y volver a ordenarlos con otro procedimiento que evalúe cada pareja de pregunta y fragmento. A esa segunda ordenación se la llama *reranking*. Conviene medir si la mejora justifica el tiempo adicional.

Ahora construimos el contexto que verá el generador. Incluimos la pregunta, el estado verificado cuando corresponda, los fragmentos recuperados con sus identificadores y las instrucciones sobre qué producir. Si el modelo menciona el artículo D12, la aplicación puede comprobar que D12 pertenece al conjunto recuperado y construir el enlace desde sus propios metadatos. Queda una comprobación mucho más difícil. ¿El artículo realmente respalda lo que se afirmó? Mostrar un enlace válido al pie de una conclusión incorrecta le da una apariencia de autoridad. En las pruebas hay que leer juntos la afirmación y el pasaje.

Una manera de depurar el sistema consiste en repetir la consulta entregándole a mano el fragmento correcto. Si mejora, investigá la recuperación, sus filtros y el corte de los documentos. Si sigue equivocándose, observá cómo se compuso el contexto y qué le pediste al generador. Si ambos pasos funcionan y Elena sigue sin poder completar la tarea, probá la interfaz con una cuenta que tenga sus mismos permisos. Quizá el artículo esté bien escrito para una persona administradora y describa un botón que el resto jamás ve.

### Pedir una función y ejecutarla son dos acontecimientos

Supongamos que desde un chat general se puede preguntar por cuotas, ensayos o vestuario. El servidor le describe al modelo algunas operaciones que sabe realizar. Una de ellas consulta el estado de una cuota. Esa descripción incluye un nombre, la intención de uso y un esquema de argumentos, una especificación de la forma que deben tener los datos. El modelo puede devolver una propuesta estructurada. En nuestra versión didáctica tendría esta forma.

**Figura 23 · Function Calling paso a paso**

![La propuesta de una herramienta pasa por el backend antes de consultar los datos de la cuenta.](graficos/23.svg)

La propuesta de una herramienta pasa por el backend antes de consultar los datos de la cuenta.

~~~json
{
  "name": "consultarCuota",
  "arguments": { "periodo": "2026-12" }
}
~~~

El sistema que recibe la propuesta busca el nombre en un registro de operaciones permitidas. Comprueba que el período sea válido, resuelve la sesión, verifica el acceso, ejecuta el servicio y devuelve el resultado asociado a la llamada. Si «diciembre» pudiera significar dos años y la interfaz no aporta ninguna pista, pedir el año puede ser la mejor respuesta. El JSON que acabás de ver sirve para entender el contrato, cada proveedor tiene sus propios detalles de transporte. A esta posibilidad de producir una solicitud de función se la conoce como *function calling*. El término *tool calling* suele usarse en sentido más amplio para invocar capacidades, incluidas algunas administradas por una plataforma.

Volvamos al hijo que recibe una función del padre. El hijo conoce qué datos entregar cuando ocurre una intención. El padre conserva la implementación de lo que va a hacer. Esa separación te da una intuición útil para leer el código de un agente. La analogía tiene un límite. Un modelo remoto suele devolver datos serializados que describen la operación y puede elegir mal sus argumentos. El programa anfitrión necesita tratar esa solicitud como una propuesta externa. Un esquema puede garantizar que el campo período tenga determinado formato. La existencia de la cuota y su pertenencia a Elena se comprueban en otro lugar.

Una salida estructurada también puede usarse sin ejecutar ninguna función. Por ejemplo, pedimos una clasificación entre consulta de estado, instrucciones y aclaración. React recibe una variante y elige un componente conocido. Cuando se recibe una solicitud de herramienta, en cambio, hay un paso pendiente de ejecución y quizá otra interacción con el modelo. No confundas ambos contratos al diseñar el estado de carga. Tener una intención bien clasificada puede ser suficiente para abrir un formulario y todavía quedar muy lejos de haber registrado una operación.

### Qué agrega MCP cuando ya tenemos una API

Imaginá que la misma consulta de documentación tiene que funcionar en el asistente del producto, en una herramienta interna y en un entorno de desarrollo. Todos podrían llamar por su cuenta a una API. Con el tiempo cada integración tiene que conocer cómo descubrir qué operaciones hay, qué argumentos esperan y con qué forma responden. Model Context Protocol, abreviado MCP, define un modo compartido de conectar aplicaciones de IA con servidores que ofrecen capacidades. La aplicación anfitriona administra clientes que se comunican con esos servidores. Un servidor puede exponer herramientas invocables, recursos que se pueden leer y plantillas de prompts que el cliente puede solicitar, según las capacidades negociadas.

**Figura 24 · Arquitectura MCP**

![El host administra clientes. Cada cliente mantiene una conexión con su servidor correspondiente.](graficos/24.svg)

El host administra clientes. Cada cliente mantiene una conexión con su servidor correspondiente.

Pensá en un servidor del sistema de diseño. Un recurso describe los tokens semánticos de color. Una herramienta permite buscar componentes que acepten una variante determinada. Una plantilla organiza la revisión de una pantalla. El cliente puede descubrir las herramientas disponibles y sus esquemas. Cuando se elige una, la invocación viaja por la conexión y el servidor puede consultar una API o leer un catálogo permitido. El host decide qué se pone a disposición del modelo y qué resultados se incorporan a la conversación. Un cliente MCP también puede ser software convencional y puede probarse sin conectar un LLM.

```mermaid
flowchart TD
  A["Aplicación anfitriona"] --> B["Cliente de diseño"]
  A --> C["Cliente de documentación"]
  B --> D["Servidor MCP de diseño"]
  C --> E["Servidor MCP de guías"]
  D --> F["Catálogo de componentes"]
  E --> G["Buscador de artículos"]
  A --> H["API propia de cuotas"]
```

Para escucharlo, imaginá tres caminos que salen de una misma aplicación. Dos hablan un protocolo común con servidores especializados. Uno va directo a una API conocida. Podemos combinarlos. RAG describe cómo usar información recuperada para generar una respuesta. MCP describe una forma de conectar programas. Una herramienta expuesta por MCP puede realizar la búsqueda de un sistema RAG. El mismo sistema puede funcionar con una función local. En una entrevista, explicá qué problema concreto resolvió la incorporación de cada capa y qué costo agregó a las pruebas, la latencia y la operación.

## 1.19. Diseñar el trabajo de una IA que construye interfaces

Cambiemos de escritorio. Ahora sos vos quien necesita construir el componente que verá Elena. Tenés un diseño en Figma, una biblioteca en Storybook y una aplicación existente. Escribís «haceme una tarjeta moderna para mostrar el pago». La primera versión viene con un degradado que tu marca jamás usó, un ícono de moneda que no agrega información y un botón verde que dice «Confirmar». El resultado puede estar bien compuesto y ser inservible. ¿Qué tendría que haber sabido el sistema para tomar mejores decisiones? Empecemos por revisar la información que vos, como diseñador y desarrollador, utilizarías casi sin darte cuenta.

**Figura 26 · Automatización del diseño**

![Los tokens conectan Figma con la biblioteca. El agente necesita ejemplos y pruebas para respetar ese sistema.](graficos/26.svg)

Los tokens conectan Figma con la biblioteca. El agente necesita ejemplos y pruebas para respetar ese sistema.

Mirarías si la pantalla tiene un título que ya identifica a la persona. Buscarías un componente equivalente antes de inventar otro. Revisarías el espaciado vertical, las variantes de texto, la jerarquía entre importe y explicación, el comportamiento con números largos, el orden de tabulación y la posibilidad de corregir un error. También preguntarías si el control «Confirmar» modifica un registro o apenas lleva a otra pantalla. Esas decisiones pertenecen a capas distintas. Cuando las reunís de forma explícita, podés decidir cuáles conviene escribir como instrucciones, cuáles entregar como materiales y cuáles convertir en pruebas automáticas.

Un prompt es la entrada mediante la que orientamos una tarea del modelo. En una aplicación puede formar parte de una solicitud mucho más amplia. El contexto efectivo incluye las instrucciones disponibles en ese turno, los mensajes que conservamos, el material recuperado, las definiciones de herramientas y los resultados que decidimos enviar. La ventana de contexto limita cuántos tokens puede procesar el modelo según su configuración. Si trabajáramos con un presupuesto hipotético de ocho mil unidades compartidas entre entrada y salida y reserváramos dos mil para responder, quedarían seis mil para el resto. Con mil de instrucciones, mil quinientas de historial y mil de definiciones, dispondríamos de dos mil quinientas para evidencia y tarea. Copiar un repositorio completo obligaría a descartar parte de lo que sí importa.

La ingeniería de contexto consiste, entre otras cosas, en seleccionar ese material, conservar su procedencia y renovarlo cuando cambia. Un ejemplo concreto sería entregar las propiedades públicas del componente de estado, dos historias reales y los nombres de los tokens semánticos que utiliza. Un token de diseño es una decisión nombrada, como el color destinado a una advertencia. Puede cambiar de valor entre temas. Un token de lenguaje es una unidad del vocabulario de un modelo. Cuando mandás a un modelo el nombre de un token de diseño, ese nombre puede ocupar varios tokens de lenguaje. Esta distinción aparentemente menor ayuda a evitar confusiones cuando estás conectando herramientas de diseño y generación de código.

### Una consigna que se pueda poner a prueba

> Implementá el detalle de cuota usando los componentes que ya existen en el repositorio. Inspeccioná primero la tarjeta equivalente y sus historias. El servicio entrega tres resultados posibles, cuota cubierta, saldo abierto y consulta no disponible. En el último caso conservá el período, explicá que falló la actualización y ofrecé reintentar. Representá un movimiento por revisar sin sumarlo al importe aplicado. Mantené el orden de lectura al ampliar el texto. Usá los colores semánticos existentes y acompañá cada estado con texto. Prepará historias para los tres resultados y una prueba en la que enero responda antes que diciembre. Mostrame qué archivos cambiaste, qué ejecutaste y qué quedó sin comprobar.

Esta consigna sigue necesitando un entorno. Si el modelo no puede leer el repositorio, no tiene forma de saber cuál es la tarjeta equivalente. Si puede leerlo pero carece de un navegador, quizá genere una historia correcta sin haber visto el resultado. Si puede ejecutar pruebas y se cae la instalación de dependencias, el informe debe distinguir un fallo de infraestructura de un fallo del componente. La calidad del resultado depende tanto de la formulación como de las herramientas, los datos de prueba y la posibilidad de observar las consecuencias del trabajo.

Una *skill* en varios entornos de desarrollo permite empaquetar instrucciones reutilizables, ejemplos y, cuando corresponde, scripts o recursos. Podrías tener una dedicada a revisar estados asíncronos. Primero localiza el contrato que alimenta la vista. Después construye casos de carga, vacío, error, éxito y respuesta tardía. Finalmente ejecuta las comprobaciones disponibles e informa los huecos. El formato concreto depende de la herramienta. La ventaja de escribir el procedimiento una vez es que podés revisarlo junto al código y mejorarlo cuando descubrís una regresión que el procedimiento anterior no encontraba.

Un flujo de trabajo con pasos fijos puede resolver buena parte de esta tarea. Un agente aporta otra posibilidad. Observa el resultado de la acción anterior y elige qué acción realizar después dentro de un conjunto habilitado. Si la prueba de enero falla, puede inspeccionar el efecto que obtiene los datos, proponer una corrección y volver a probar. Si el problema está en una dependencia ausente, el camino cambia. Hay que establecer un criterio para terminar, un presupuesto de intentos y límites sobre los cambios permitidos. Un agente que logra que la prueba pase eliminando la aserción muestra por qué la prueba y su objetivo merecen una revisión independiente.

```mermaid
flowchart TD
  A["Leer el contrato y las historias"] --> B["Proponer un cambio"]
  B --> C["Probar en el navegador"]
  C --> D{"¿Cumple los criterios?"}
  D -->|Sí| E["Mostrar evidencia y cambios"]
  D -->|No| F{"¿Quedan intentos?"}
  F -->|Sí| G["Investigar el fallo"]
  G --> B
  F -->|No| H["Informar qué quedó pendiente"]
```

En este circuito Figma puede expresar variables, jerarquía y composición. Storybook expone componentes en estados conocidos. Tailwind organiza estilos mediante utilidades. Las primitivas de Radix pueden aportar comportamientos de interacción y shadcn/ui puede servir como punto de partida para componentes que tu proyecto modifica. Son elecciones que conviene contrastar con la base existente. Antes de aceptar una tercera manera de construir un diálogo, pedile al agente que encuentre las dos anteriores y explique en qué situación concreta fracasan. A veces la contribución más valiosa del sistema consiste en localizar una solución ya mantenida por tu equipo.

## 1.20. Cómo demostrar que el producto mejoró

La primera demostración de tu laboratorio puede tener dos paneles. A la izquierda, el caso que se está simulando. A la derecha, lo que ve la persona. Seleccioná «transferencia recibida, asignación parcial». El importe transferido es de cincuenta mil, la aplicación a noviembre es de quince mil y la aplicación a diciembre es cero. Mostrá por separado la deuda de diciembre y el movimiento disponible para revisión. Ahora cambiá un solo dato. Una persona autorizada confirma la asignación de los treinta y cinco mil restantes. Si el componente sigue mostrando el botón «Solicitar revisión» junto al saldo cubierto, encontraste una contradicción que se puede reproducir.

Para la lógica del cálculo, Vitest permite expresar ejemplos como pruebas repetibles. Para la interacción entre pantallas, Playwright permite operar un navegador y controlar el orden en que llegan determinadas respuestas. En React podés empezar con estado local y un reductor, una función que recibe el estado anterior y un evento y devuelve el estado siguiente. Si después aparecen necesidades de caché, actualización y reutilización de datos remotos, TanStack Query puede administrarlas con claves que incluyan las variables de la consulta y el aislamiento adecuado entre sesiones. Zustand puede servir cuando varios componentes distantes necesitan compartir estado de interfaz. Mantener una segunda copia editable del saldo en ese almacén exigiría resolver qué copia gana cuando llega una actualización.

Una base relacional como PostgreSQL permite representar por separado movimientos, obligaciones y asignaciones. Una asignación relaciona un movimiento con una obligación e indica qué parte del importe utiliza. Si dos operadores intentan usar al mismo tiempo los mismos treinta y cinco mil, ambos podrían leer el dinero disponible antes de que el otro escriba. Hace falta que el servicio y la base coordinen la comprobación y la escritura con una estrategia de concurrencia apropiada. Deshabilitar un botón ayuda a una persona que toca dos veces, pero deja abierta la situación de dos sesiones distintas. Esta es una razón muy concreta para que un profesional de frontend aprenda qué sucede más allá del borde de la pantalla.

### El experimento que llevaría a una entrevista

Prepará tres versiones pequeñas del mismo recorrido. La primera ofrece opciones explícitas. La segunda permite escribir una frase y propone una intención entre las mismas opciones. La tercera agrega una explicación apoyada en documentos. Mantené idéntico el servicio de cuotas. Elegí veinte frases de prueba antes de ajustar la consigna. Reservá otras, escritas por personas distintas, para el momento de evaluar. Si cada vez que encontrás un error modificás el prompt mirando las respuestas del examen, ese examen pasa a formar parte del desarrollo. Necesitás casos nuevos para estimar cómo funcionará con gente que todavía no conocés.

Supongamos que la primera versión permite completar dieciséis de veinte tareas y la segunda dieciocho. Es una diferencia de diez puntos porcentuales en esa muestra. Averiguá qué pasó en cada caso. Tal vez la segunda haya recuperado tres personas que no entendían la palabra «imputación» y haya perdido una que escribió «no pagué todavía». Probá cambiar el texto de la opción por «Envié dinero y todavía figura pendiente». Acabás de diseñar una comparación más exigente. Si la mejora desaparece al corregir una etiqueta, aprendiste dónde estaba el problema. Si persiste en relatos con dos períodos y una corrección, encontraste un grupo más específico donde vale la pena usar interpretación de lenguaje.

La tercera versión necesita otra evaluación. Registrá si recuperó el artículo correcto, si la respuesta respetó sus condiciones, si el enlace abrió la sección adecuada y si la persona logró completar el trámite. Medí también cuánto tiempo pasó antes de que pudiera actuar. Un texto que empieza a aparecer en medio segundo y tarda quince en habilitar la única acción útil puede sentirse lento. A veces podés mostrar el saldo verificado apenas llega y agregar la explicación después, con un encabezado propio y sin desplazar el botón que alguien está por tocar.

Para GIRA Delivery, repetí la transferencia de conocimiento con una pregunta diferente. «Somos seis, dos no toman alcohol y quiero gastar menos de lo que gasté la última vez». Hay una cantidad explícita, una preferencia, una comparación que requiere historial y una decisión que depende del catálogo vigente. Si falta el historial, pedí un importe máximo. Si aparece una promoción en la guía pero el catálogo dice que terminó, el servicio de precios debe resolver el valor que se cobrará. El modelo puede convertir un relato en restricciones y explicar una selección. El carrito necesita comprobar cantidades, disponibilidad y total antes de cerrar la operación. Cambiamos de dominio y reapareció el problema de Elena bajo otra forma.

### Una última prueba de comprensión

Imaginá que una entrevista termina con esta pregunta. «Si mañana tu proveedor de modelos deja de responder, ¿qué sigue funcionando?». En la arquitectura que construimos, la persona mantiene acceso al estado de sus cuotas, puede abrir la guía mediante un enlace y completar el formulario de revisión. Perdemos la interpretación flexible y parte de la asistencia para explicar casos complejos. Ahora invertí la avería. El modelo responde de inmediato y el servicio de movimientos se cayó. Podemos explicar el procedimiento general, conservar el borrador y facilitar un reintento. El estado actual de la transferencia permanece desconocido. Haber diseñado dos respuestas diferentes para esas dos averías indica que entendiste dónde vive cada capacidad.

**Para pasar al Laboratorio de Ideas, ¿podrías mostrar el mismo caso con un botón, con una llamada de función y con un cliente MCP, y señalar qué parte del resultado debería permanecer idéntica?** Empezá por el contrato del estado de cuota. Es el punto de comparación que va a permitirte cambiar la tecnología sin perder de vista la tarea de la persona.

### La pregunta que abre el capítulo II

Imaginá que mañana llegan tres mensajes nuevos. «Ya pagué». «Pagar, pagué». «Si hubiera pagado, no estaría preguntando cómo hacerlo». Podés escribir reglas para los tres. El cuarto llega como audio, el quinto mezcla dos períodos y el sexto contiene una ironía que depende de la conversación anterior.

¿Hasta dónde conviene seguir agregando reglas? ¿Qué tendría que observar una máquina para aprender una distinción que a nosotros nos cuesta poner en palabras? ¿Y qué hacemos cuando aprendió una regularidad que funciona en casi todos los ejemplos, salvo en los que más nos importan?

En el capítulo II vamos a seguir esa discusión a través de la inteligencia artificial simbólica, las primeras redes neuronales, el perceptrón, ELIZA y los sistemas expertos. Vamos a mirar qué podía demostrar cada propuesta en su propio momento histórico y por qué algunas de sus limitaciones todavía aparecen cuando diseñamos productos con modelos de lenguaje.

## Recorrido de la obra

1. El nacimiento de la computación y la máquina de Turing.
2. La historia de la inteligencia artificial: del pensamiento simbólico al aprendizaje automático.
3. Las redes neuronales, el conocimiento y el aprendizaje profundo.
4. El lenguaje como representación matemática: encoding, tokenización y Token IDs.
5. Los embeddings, los espacios vectoriales y la representación del significado.
6. Los Transformers, los mecanismos de atención y la construcción del contexto.
7. Los grandes modelos de lenguaje: entrenamiento, inferencia y generación.
8. La recuperación de información: búsqueda tradicional, búsqueda semántica y RAG.
9. La comunicación entre modelos y sistemas: APIs, Function Calling y MCP.
10. Los agentes, las skills, la memoria y la orquestación.
11. La ingeniería de contexto y el desarrollo de productos inteligentes.
12. La arquitectura de aplicaciones con React, Next.js, backend e inteligencia artificial.

## Lecturas para profundizar

- Charles Babbage y Ada Lovelace. [Archivo de la máquina analítica](https://www.fourmilab.ch/babbage/contents.html). Buscá la nota A de Lovelace para explorar la relación entre operaciones y música.
- Claude Shannon. [Material histórico del MIT](https://web.mit.edu/6.02/www/f2013/handouts/L01_slides.pdf). El vínculo entre álgebra booleana y circuitos.
- Alan Turing. *On Computable Numbers, with an Application to the Entscheidungsproblem* (1936–1937). [Artículo original](https://doi.org/10.1112/plms/s2-42.1.230). La suma en binario y el programa Contrario son ejemplos didácticos de este capítulo.
- Stanford Encyclopedia of Philosophy. [La tesis de Church y Turing](https://plato.stanford.edu/entries/church-turing/) e [historia moderna de la computación](https://plato.stanford.edu/entries/computing-history/). Para distinguir modelos matemáticos, procedimientos efectivos y máquinas físicas.
- Alan Turing. [Computing Machinery and Intelligence](https://doi.org/10.1093/mind/LIX.236.433) (1950). Leé el comienzo junto con la sección final sobre máquinas que aprenden.
- John McCarthy, Marvin Minsky, Nathaniel Rochester y Claude Shannon. [La propuesta de Dartmouth de 1955 y el encuentro de 1956](https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth).
- Unicode Consortium. [Preguntas sobre normalización](https://www.unicode.org/faq/normalization.html). Para reproducir el caso de la vocal acentuada.
- Google. [Métricas de clasificación](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es). Para profundizar en el ejemplo de los mil mensajes.
- Stuart Russell y Peter Norvig. [Artificial Intelligence, A Modern Approach](https://aima.cs.berkeley.edu/). Como lectura transversal sobre agentes, búsqueda, razonamiento y aprendizaje.


- React. [El estado como instantánea](https://react.dev/learn/state-as-a-snapshot).
- Hugging Face. [Entrenar un tokenizador BPE](https://huggingface.co/learn/llm-course/en/chapter6/5).
- Vaswani y colaboradores. [Attention Is All You Need](https://arxiv.org/abs/1706.03762).
- Lewis y colaboradores. [Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401).
- Anthropic. [Interacción con herramientas](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview).
- Model Context Protocol. [Arquitectura y participantes](https://modelcontextprotocol.io/docs/learn/architecture).
