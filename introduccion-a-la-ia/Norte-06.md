# Capítulo VI. ¿A qué se refiere «el que lo abrió»?

*Transformers, atención y construcción del contexto*

## 6.1. Dos botones iguales y una historia diferente

El primer informe del equipo de calidad parece fácil de resolver. «Abrí el detalle de diciembre desde la segunda tarjeta. Al cerrarlo con Escape, el foco vuelve al botón de noviembre. Debería volver al que lo abrió». En la captura se ven dos tarjetas blancas, dos importes alineados a la derecha y dos botones idénticos con la leyenda «Ver detalle». La diseñadora mira el archivo de Figma, superpone la captura y comprueba que cada elemento coincide con la especificación. El desarrollador reproduce la interacción con el mouse y tampoco encuentra nada raro. Recién al recorrer la pantalla con el teclado aparece la diferencia entre la experiencia que creían haber construido y la que efectivamente recibió Elena.

Al presionar la tecla Tab, el navegador suele trasladar el foco al siguiente elemento que puede recibirlo. El foco identifica, entre otras cosas, el elemento al que se dirigirán determinadas acciones del teclado. Si al cerrar el diálogo volvés a un botón anterior, el siguiente movimiento puede obligarte a recorrer otra vez parte de la pantalla. En un listado largo que se actualiza en forma dinámica, incluso podés perder de vista el lugar donde estabas. En este producto el equipo decidió restaurar el foco al control de origen siempre que siga disponible. Es una condición que se verifica siguiendo una secuencia de acontecimientos. Una captura aislada del diálogo abierto deja afuera el dato decisivo.

Ahora imaginá que le entregamos el informe a un asistente de programación. Le pedimos que proponga una prueba de regresión, una prueba que falle ante el defecto de hoy y pueda advertirnos si reaparece en el futuro. Hay una pequeña proeza lingüística en lo que esperamos que haga. En la frase «debería volver al que lo abrió», el sujeto de «volver» es el foco, «el que» identifica un botón y «lo» se refiere al detalle presentado en el diálogo. La segunda tarjeta nos permite localizar el botón en el instante de apertura. Noviembre aparece más cerca del final del informe y, sin embargo, es precisamente el destino que tenemos que evitar.

Si estudiaste el capítulo anterior, ya podés imaginar una primera solución. Tomamos la frase del informe, generamos una representación vectorial y buscamos textos cercanos en la documentación. Es probable que recuperemos una buena guía sobre diálogos o una historia de Storybook con un ejemplo de navegación por teclado. Para producir la prueba concreta queda otro problema. Tenemos que combinar información distribuida a lo largo del relato y conservar las funciones distintas que cumplieron palabras parecidas. El mismo sustantivo puede señalar el origen correcto en una oración y el destino equivocado en la siguiente. Una representación útil para encontrar documentos puede conservar muy bien el tema general y perder esa distinción.

Vamos a estudiar una operación que permite que la representación de una posición se construya, en parte, con información procedente de otras posiciones. Se llama **atención**. En el transcurso de este capítulo vamos a calcularla con números que entran en una hoja, implementarla en TypeScript y ubicarla dentro de una red bastante más amplia. Cuando lleguemos al final vas a poder explicar por qué el asistente puede aprovechar una referencia escrita muchas líneas antes, por qué a veces la pierde y qué condiciones podés cambiar desde tu aplicación para ayudarlo. También vas a saber qué seguiría faltando aunque el modelo interpretara cada palabra perfectamente.

### Una prueba antes de mirar la arquitectura

Leé de corrido estas dos versiones del mismo pedido. Primera versión. «Abrí noviembre, cerré el detalle y después abrí diciembre. Cuando cierro este último, quiero volver al botón que lo abrió». Segunda versión. «Abrí diciembre, cerré el detalle y después abrí noviembre. Cuando cierro este último, quiero volver al botón que lo abrió». Si vas escuchando, tratá de responder antes de continuar. ¿Qué botón debería recibir el foco en cada caso? En la primera versión corresponde diciembre. En la segunda, noviembre. El vocabulario es el mismo. También coincide la cantidad de apariciones de cada palabra. Una bolsa de palabras, una representación que cuenta apariciones y descarta el orden, produciría exactamente el mismo registro para ambas entradas.

Podemos demostrar el límite de esa representación sin entrenar ningún modelo. Si dos entradas distintas se convierten en el mismo objeto y el programa que recibe ese objeto devuelve siempre el mismo resultado ante la misma entrada, por lo menos una de las respuestas va a quedar equivocada. Agregar capas después de haber destruido la diferencia no la va a reconstruir de manera fiable. Este razonamiento sirve para revisar un formulario, un esquema de base de datos y la preparación de los mensajes que enviamos a una IA. Antes de discutir la potencia del mecanismo que decide, averiguá si todavía dispone de la diferencia que necesita para decidir.

Guardemos una tercera versión. «Abrí el detalle y, cuando lo cierro, quiero volver al botón que lo abrió». Si la aplicación registró el elemento de origen, puede resolver el pedido aunque el texto carezca de un mes. Si le mandamos únicamente esa frase a un modelo remoto, noviembre y diciembre continúan siendo compatibles con la descripción. La diferencia entre una referencia que puede resolverse leyendo y una referencia que requiere observar el entorno va a organizar toda nuestra investigación.

## 6.2. Cómo llegó el lenguaje a procesarse con atención

En 2014, antes de que se publicara el trabajo que presentó el Transformer, un problema muy concreto ocupaba a muchos equipos de traducción automática. Se quería recibir una oración de longitud variable en un idioma y producir otra oración, posiblemente de una longitud diferente, en otro idioma. Pensemos en «Devolvé el foco al botón que abrió el diálogo». En inglés, en portugués o en alemán pueden cambiar el orden, la cantidad de palabras y las relaciones entre los elementos. Alinear la primera palabra con la primera, la segunda con la segunda y continuar de esa forma tiene posibilidades bastante limitadas. Necesitamos decidir qué información de la frase de origen resulta pertinente en cada paso de la traducción.

Una familia de soluciones empleaba redes recurrentes. Una red recurrente procesa una secuencia actualizando una representación interna a medida que recibe elementos. Podés pensar en una función que acepta dos argumentos, el estado anterior y la entrada actual, y devuelve un estado nuevo. Si conocés el método reduce de JavaScript, tenés una intuición de la estructura del recorrido. La función se aplica una y otra vez y cada ejecución recibe el acumulador producido por la anterior. En una red, la operación que actualiza el estado tiene parámetros ajustados durante el entrenamiento. El acumulador suele contener números que distribuyen información sobre lo observado hasta ese momento.

En una versión temprana de la arquitectura de codificador y decodificador, un primer sistema recorría la oración y construía un vector de tamaño fijo. Un segundo sistema utilizaba esa representación para producir la traducción. Imaginá a una persona que escucha una exposición larga, dispone de una ficha de tamaño limitado para tomar notas y debe empezar a traducir cuando el expositor ya se fue. Una abreviatura que parecía innecesaria al principio puede resultar decisiva cuando se llega a una expresión ambigua al final. La comparación tiene un límite, porque una red almacena números con una dinámica aprendida. Lo que nos interesa es la presión que ejerce el pedido de transportar toda la información útil a través de una única representación final.

En el trabajo de Dzmitry Bahdanau, Kyunghyun Cho y Yoshua Bengio, difundido en 2014, el decodificador podía construir para cada paso de salida una combinación diferente de representaciones asociadas a las posiciones de entrada. Conservábamos las anotaciones del recorrido y aprendíamos a consultarlas. Si en determinado momento hacía falta traducir la acción de abrir, unas posiciones podían adquirir más peso. Si después necesitábamos identificar el objeto abierto, el reparto podía cambiar. Los autores estudiaron esta posibilidad como una manera de aprender conjuntamente la alineación y la traducción. Ese antecedente ayuda a situar la atención en su problema original y a entender cuánto cambió su papel en pocos años.

### Qué cambió en 2017

El trabajo de Ashish Vaswani y sus colaboradores, *Attention Is All You Need*, presentó una arquitectura que utilizaba la atención para relacionar posiciones dentro de una secuencia y entre secuencias, prescindiendo de la recurrencia y las convoluciones como mecanismos centrales de composición secuencial. Esta decisión cambió la organización del cálculo. Si tenés disponibles las representaciones de entrada de todas las posiciones de una capa, podés construir muchas de sus consultas y comparaciones en paralelo. El cálculo de una posición puede tomar información de otra muy alejada a través de una sola operación de atención, siempre que el patrón de conexiones la permita.

Pensalo con veinte eventos de interfaz y una tarea que exige relacionar el primero con el último. En un recorrido recurrente simple, la influencia del primer evento en el estado final atraviesa las actualizaciones intermedias. En una capa de atención completa, la posición veinte puede combinar directamente un valor procedente de la posición uno. Eso acorta el camino de comunicación. Todavía hay que aprender qué relación conviene aprovechar, cómo distinguir los eventos y en qué momento importa esa información. Tener una conexión disponible establece una posibilidad, y el entrenamiento determina en qué medida esa posibilidad se utiliza para las tareas observadas.

Hay un precio por esa libertad. Con veinte posiciones podemos formar cuatrocientos pares ordenados si incluimos todas las consultas contra todas las claves. Con doscientas tenemos cuarenta mil. Multiplicamos por diez la cantidad de posiciones y por cien la cantidad de pares. Esta cuenta va a reaparecer cuando discutamos cuánto código conviene enviar en cada interacción. Por ahora alcanza con registrar que la operación diseñada para facilitar el acceso a posiciones distantes también introdujo un problema de escala.

El Transformer original incorporó un codificador y un decodificador. Una parte importante de la familia posterior desarrolló variantes que utilizan principalmente uno de esos dos recorridos. Vamos a estudiar las diferencias después de calcular una capa pequeña. Antes conviene distinguir dos clases de paralelismo. Cuando durante el entrenamiento conocemos una secuencia completa, podemos organizar cálculos para múltiples posiciones a la vez y ocultar la información futura allí donde corresponda. Cuando generamos una respuesta nueva de manera autorregresiva, el siguiente paso depende de la pieza elegida en el anterior. Una computadora puede aprovechar muchísima ejecución paralela dentro de cada paso y conservar esa dependencia entre pasos.

### Una pregunta para ordenar la historia

Si estuvieras traduciendo el informe de Elena y tuvieras permiso para volver a consultar cualquier parte del original mientras escribís, ¿guardarías una única ficha resumida o conservarías también las anotaciones de cada segmento? La segunda opción cuesta memoria y trabajo de selección. A cambio, te permite cambiar de interés mientras avanzás. Esa posibilidad de construir una combinación específica para cada consulta es el centro de lo que vamos a calcular ahora. La diferencia con una biblioteca convencional es que las consultas, las descripciones de los lugares consultados y parte del contenido que circula se aprenden junto con la tarea.


## 6.3. De una secuencia de vectores a tres preguntas de ingeniería

**Figura 40 · Una máscara causal**

![Cada posición puede consultar su propio token y los anteriores. Los siguientes permanecen ocultos.](graficos/40.svg)

Cada posición puede consultar su propio token y los anteriores. Los siguientes permanecen ocultos.

Retomemos las tarjetas de noviembre y diciembre. Vamos a construir un laboratorio donde se pueda seguir cada operación con papel y lápiz. Para conseguirlo comprimimos el escenario en tres posiciones didácticas. La primera representa el registro de noviembre. La segunda representa el de diciembre. La tercera representa el evento de cierre. En un modelo que recibe texto, cada una de estas expresiones podría ocupar varios tokens. Nosotros definimos tres eventos y les asignamos números elegidos a mano para poder auditar el cálculo. La atención también se puede aplicar a secuencias de eventos, regiones de una imagen u otros elementos que sepamos representar mediante vectores.

Usaremos una matriz de entrada llamada X. Una matriz es una disposición rectangular de números. Decidimos que cada fila corresponda a una posición de la secuencia y cada columna a una coordenada de su representación. Si hay tres posiciones y elegimos tres coordenadas, obtenemos una matriz de tres filas por tres columnas. Para que podamos hacer el recorrido sin perdernos vamos a usar la matriz identidad. Tiene unos sobre la diagonal principal y ceros en el resto. Esto permite distinguir las tres entradas con absoluta claridad y funciona como una herramienta de inspección de las operaciones que siguen.

| Posición | Coordenada A | Coordenada B | Coordenada C |
|---|---:|---:|---:|
| Noviembre | 1 | 0 | 0 |
| Diciembre | 0 | 1 | 0 |
| Cierre | 0 | 0 | 1 |

Una representación con una sola coordenada activa suele llamarse *one-hot*. Los tres vectores son perpendiculares entre sí. Si calculás el producto escalar de dos filas diferentes, el resultado siempre es cero. Eso nos deja un problema interesante. ¿Cómo hacemos para que cierre pueda relacionarse con diciembre si inicialmente no comparten ninguna coordenada activa? Vamos a transformar las representaciones. Las transformaciones son justamente el lugar donde una red entrenada puede incorporar regularidades aprendidas a partir de muchos ejemplos.

En atención distinguimos tres funciones. Para una posición que busca información necesitamos una forma de describir qué le interesa. A esa representación la llamamos consulta, o *query*. Para cada posición que puede ser consultada necesitamos una forma de participar en la comparación. La llamamos clave, o *key*. Finalmente necesitamos decidir qué información aporta la posición si la comparación le da peso. La llamamos valor, o *value*. Una clave puede ser muy útil para encontrar algo y contener pocos de los detalles que queremos recuperar. La separación permite que aprender a localizar y aprender qué comunicar tengan parámetros diferentes.

Pensá en una colección de componentes. Podés localizar una historia de Storybook mediante un nombre de paquete, una variante y un conjunto de etiquetas. Lo que querés observar una vez encontrada es el comportamiento del componente al cambiar de estado. Los datos que sirven para encontrarla y la información que te interesa después guardan una relación, aunque tengan estructuras diferentes. En atención, las claves y los valores son vectores. La consulta se compara con las claves y los resultados de esa comparación controlan la combinación de los valores. Un mismo elemento puede participar como consultante, como candidato y como proveedor de información.

### Una multiplicación que podés ejecutar de oído

Vamos a producir una consulta de cuatro coordenadas a partir de cada fila de tres. Para hacerlo necesitamos una matriz de pesos con tres filas y cuatro columnas. La vamos a llamar W de consulta. Cada fila de esa matriz contiene cuatro números. En nuestro primer ejercicio las tres filas son iguales. Cada una vale dos, cero, cero, cero. Elegimos esta repetición para aislar el efecto de las claves y, más adelante, de la máscara. En una red entrenada el contenido de estas matrices se ajusta mediante retropropagación.

Tomemos la fila de noviembre, uno, cero, cero. Para calcular la primera coordenada del resultado multiplicamos esa fila por la primera columna de la matriz de pesos. Uno por dos, más cero por dos, más cero por dos. Resultado, dos. Las otras columnas contienen solamente ceros, así que obtenemos dos, cero, cero, cero. Si repetís el procedimiento para diciembre, se selecciona la segunda fila de pesos. En el cierre se selecciona la tercera. Multiplicar a la izquierda por la identidad deja intacta la matriz de la derecha. Esta es la razón por la que armamos una entrada tan particular.

Vamos a hacer lo mismo con dos matrices adicionales. La de claves tiene tres filas de cuatro coordenadas. La de valores tiene tres filas de dos coordenadas. En la tabla siguiente podés leer simultáneamente las filas de las matrices de pesos y los resultados de multiplicarlas por nuestra entrada identidad. La abreviatura ln significa logaritmo natural. Por ahora podés tomar ln de dos como 0,693 y ln de tres como 1,099. En la sección siguiente vamos a ver por qué elegimos precisamente estos números.

| Evento | Consulta Q | Clave K | Valor V |
|---|---|---|---|
| Noviembre | [2, 0, 0, 0] | [0, 0, 0, 0] | [6, 0] |
| Diciembre | [2, 0, 0, 0] | [ln 2, 0, 0, 0] | [0, 6] |
| Cierre | [2, 0, 0, 0] | [ln 3, 0, 0, 0] | [2, 2] |

Una consulta y una clave que vamos a comparar tienen la misma longitud. Los valores pueden tener otra porque participan en una operación posterior. Antes de seguir, imaginá que reemplazamos la fila del evento de cierre por la combinación cero, un medio, un medio. La nueva clave será el promedio de la segunda y la tercera clave. El valor se convertirá en uno, cuatro. La consulta seguirá siendo la misma porque todas las filas de su matriz coinciden. Acabás de verificar cómo una entrada que distribuye información entre varias coordenadas puede producir representaciones diferentes según cuál sea la transformación aplicada.

## 6.4. Una cabeza de atención calculada de principio a fin

**Figura 41 · Una cabeza de atención**

![Las tres posiciones aportan uno, dos y tres sextos de sus respectivos valores. La mezcla produce el vector (2, 3).](graficos/41.svg)

Las tres posiciones aportan uno, dos y tres sextos de sus respectivos valores. La mezcla produce el vector (2, 3).

Vamos a quedarnos por un momento en la tercera posición. El evento de cierre dispone de una consulta que vale dos, cero, cero, cero. Tiene permiso para considerar las tres claves. El primer trabajo consiste en producir un puntaje por candidata. Usamos el producto escalar, que ya calculamos al estudiar vectores. Multiplicamos las coordenadas correspondientes y sumamos. Esta vez no vamos a dividir por el producto de las longitudes de ambos vectores. El mecanismo de atención por producto escalar escalado utiliza otro divisor. Anotá esa diferencia, porque una confusión muy común consiste en pensar que cualquier comparación de vectores utiliza similitud coseno.

La consulta de cierre contra la primera clave produce cero. Contra la segunda produce dos veces el logaritmo natural de dos, aproximadamente 1,386. Contra la tercera produce dos veces el logaritmo natural de tres, aproximadamente 2,197. Hasta acá tenemos tres puntajes reales. Podrían ser negativos, mayores que uno o iguales entre sí. Para escalarlos tomamos la raíz cuadrada de la dimensión de las claves. Elegimos cuatro coordenadas, de modo que dividimos por dos. Quedan cero, el logaritmo natural de dos y el logaritmo natural de tres.

¿Por qué dividir por la raíz de la dimensión? Considerá un escenario idealizado donde los componentes de consulta y clave tienen media cero, varianza uno y las independencias apropiadas. Cada producto aporta una cantidad de variabilidad. Al sumar cuatro productos independientes cuya varianza es uno, la varianza de la suma asciende a cuatro. La desviación estándar es la raíz de esa cantidad, dos. Si sumáramos sesenta y cuatro productos en condiciones semejantes, el valor típico de la fluctuación pasaría a ocho. El divisor ayuda a mantener una escala manejable al crecer la dimensión. Es una motivación estadística, con supuestos que no tienen por qué cumplirse exactamente en una red entrenada.

### De puntajes arbitrarios a proporciones

Queremos combinar tres valores usando pesos que sumen uno. La función softmax toma una lista de puntajes, calcula la exponencial de cada uno y divide cada resultado por la suma de las exponenciales. La exponencial natural es la función inversa del logaritmo natural. Si aplicamos la exponencial a cero obtenemos uno. Si la aplicamos al logaritmo natural de dos recuperamos dos. Si la aplicamos al logaritmo natural de tres recuperamos tres. Ya podés entender por qué nuestra tabla anterior tenía números tan peculiares. Queríamos llegar a una mezcla que se pudiera explicar con seis fichas.

La suma de uno, dos y tres es seis. Noviembre recibe una ficha de las seis, diciembre recibe dos y cierre recibe tres. En proporciones tenemos un sexto, un tercio y un medio. Antes de interpretar el resultado, mirá qué ocurrió con la primera posición. Su puntaje original era cero y conservó un peso positivo. Si quisiéramos excluir esa posición de manera efectiva, poner su puntaje en cero sería una estrategia equivocada. Vamos a necesitar una herramienta diferente para prohibir ciertos recorridos.

| Fuente | Puntaje escalado | Exponencial | Peso | Aporte al resultado |
|---|---:|---:|---:|---|
| Noviembre | 0 | 1 | 1/6 | [1, 0] |
| Diciembre | ln 2 | 2 | 2/6 | [0, 2] |
| Cierre | ln 3 | 3 | 3/6 | [1, 1] |
| Total |  | 6 | 1 | [2, 3] |

Multipliquemos cada valor por su peso. Un sexto de seis, cero nos da uno, cero. Un tercio de cero, seis nos da cero, dos. La mitad de dos, dos nos da uno, uno. Sumando las primeras coordenadas obtenemos dos. Sumando las segundas obtenemos tres. El resultado de la atención en esta posición es el vector dos, tres. Si estás leyendo en la computadora, cubrí con la mano la última columna y tratá de reconstruirla. Si estás escuchando, recordá que una ficha correspondía a la primera posición, dos a la segunda y tres a la tercera. Cada grupo decide qué proporción del vector de origen entra en la mezcla.

Ahora preguntémonos qué significa haber obtenido dos, tres. Aún no definimos ninguna regla que convierta ese vector en el identificador del botón correcto. Tampoco entrenamos este ejemplo con informes de errores. Obtuvimos una representación nueva que combina información de tres lugares y que podría atravesar otras operaciones. Si alguien dijera que la red decidió devolver el foco a cierre porque cierre recibió el peso mayor, estaría atribuyéndole al ejemplo una decisión que jamás programamos. Para determinar el destino necesitamos conocer cómo se interpreta la salida y comprobar el comportamiento del sistema completo.

### Dos experimentos que aclaran más que una fórmula

Conservá las claves y reemplazá la consulta por cuatro ceros. Los tres productos escalares dan cero. Las exponenciales son uno, uno y uno. La distribución se vuelve uniforme y la salida es el promedio de los tres valores. La primera coordenada vale ocho tercios y la segunda también. Ahora volvé a la consulta original y cambiá solamente el valor de diciembre, de cero, seis a cero, doce. El reparto de fichas queda intacto porque las claves y la consulta siguen iguales. El resultado pasa de dos, tres a dos, cinco. Conseguimos distinguir dos maneras de modificar lo que circula por la red. Cambiar cuánto se consulta una fuente y cambiar la información que aporta esa fuente.

Hay una propiedad de softmax que nos ayudará al programarla. Si sumamos la misma constante a todos los puntajes, cada exponencial se multiplica por el mismo factor. Ese factor se cancela al dividir por la suma. Por eso podemos restar el máximo de la fila antes de exponenciar. El mayor puntaje pasa a cero y las demás exponenciales quedan entre cero y uno, con las limitaciones de precisión de la máquina. Esta transformación evita desbordes frecuentes al procesar números grandes. Vamos a utilizarla en nuestro laboratorio y a probarla con números que romperían una implementación ingenua.


## 6.5. El orden de los hechos y el permiso para mirar

Hasta acá hicimos la cuenta desde una sola posición. Si repetimos el procedimiento para las otras dos, aparece algo incómodo. Las tres consultas son idénticas. Si todas pueden ver las mismas claves, las tres salidas van a ser dos, tres. El nombre que escribimos al costado de cada fila nos ayuda a seguir el ejercicio, pero el mecanismo matemático recibe solamente los números y las restricciones que efectivamente hayamos definido. Podemos incorporar una restricción muy importante para un sistema que intenta anticipar acontecimientos. En el momento de noviembre, diciembre y cierre todavía quedan en el futuro. En diciembre, cierre continúa siendo inaccesible.

Vamos a colocar una máscara causal. Una máscara indica qué comparaciones pueden participar en el cálculo. La llamamos causal porque restringe cada posición a su propio lugar y a los anteriores en el orden de la secuencia. Durante el entrenamiento de un modelo que debe anticipar el próximo token, esta restricción evita que el mecanismo de atención lea directamente la respuesta que se intenta predecir. Si en la posición actual tenemos «el foco vuelve al», queremos estimar qué sigue a partir de lo que ya se conoce. Cuando la oración completa está cargada en memoria durante una práctica de entrenamiento, el programa necesita impedir el acceso a las posiciones posteriores.

| Posición que consulta | Noviembre | Diciembre | Cierre |
|---|---:|---:|---:|
| Noviembre | 1 | 0 | 0 |
| Diciembre | 1/3 | 2/3 | 0 |
| Cierre | 1/6 | 2/6 | 3/6 |

En la primera fila queda una sola opción habilitada, así que recibe todo el peso y la salida vale seis, cero. En la segunda quedan las exponenciales uno y dos, que suman tres. Un tercio de seis, cero más dos tercios de cero, seis da dos, cuatro. En la tercera obtenemos dos, tres como antes. La máscara introdujo diferencias entre las posiciones aun con consultas idénticas. Las restricciones cambiaron el conjunto sobre el que se realiza la normalización. Si simplemente hubiésemos multiplicado por cero ciertos pesos después de calcularlos, las filas afectadas podrían haber quedado con una suma menor que uno.

En muchas implementaciones se agrega menos infinito a los puntajes prohibidos antes de aplicar softmax. La exponencial de un valor que tiende a menos infinito tiende a cero. En nuestro código trabajaremos con las posiciones válidas explícitamente. Hay que decidir qué hacer si ninguna queda disponible. Si todas las entradas son menos infinito y les restamos su máximo, aparece una resta indefinida. Es preferible reconocer ese caso y definir un contrato de manejo del error. Los modelos también pueden usar máscaras para ignorar relleno agregado por motivos de procesamiento en lotes. Allí la restricción distingue contenido útil de posiciones artificiales.

### ¿Cómo reconoce el modelo que diciembre estaba después?

Probá este experimento en una atención completa sin máscaras ni información posicional. Dejá la consulta de cierre en su lugar e intercambiá las dos primeras claves junto con sus valores. La segunda fuente trae consigo tanto la información que aporta como el puntaje que recibe. Al sumar los aportes el resultado de cierre permanece igual. Con todas las consultas procesadas a la vez, si reordenamos también sus filas de la misma manera, las salidas se reordenan con ellas. Esta propiedad se llama equivarianza ante permutaciones. Si una tarea requiere distinguir «primero noviembre y después diciembre» de su inversión, necesitamos examinar dónde se incorpora el orden.

El Transformer original agregó a cada embedding de entrada una señal que dependía de su posición. En una de las variantes descritas en el artículo se utilizaron senos y cosenos de diferentes frecuencias. Imaginá varias agujas que giran a velocidades distintas por cada paso que avanzás sobre la secuencia. Una se mueve mucho entre posiciones vecinas y otra apenas cambia. Para cada una anotás dos coordenadas que describen su ubicación en una circunferencia. Al reunir esas coordenadas obtenés una firma de la posición que se combina con el contenido. La red puede aprender a aprovechar los patrones que se producen cuando comparamos posiciones próximas o alejadas.

Otro enfoque conocido como RoPE aplica rotaciones relacionadas con la posición a pares de coordenadas de consultas y claves. Si girás dos flechas exactamente el mismo ángulo, su producto escalar se conserva. Si una gira un ángulo y otra gira otro distinto, la comparación depende de su diferencia angular. En un ejemplo con una rotación de treinta grados por paso, las posiciones dos y cinco tienen noventa grados de separación. Las posiciones siete y diez también. Los contenidos de las flechas pueden cambiar, de modo que tener la misma distancia sigue siendo solo una parte de la comparación.

Volvé a la pantalla. La posición de un botón en el listado se parece al número de fila de una tabla ordenada. La identidad del movimiento que representa se parece a su clave estable. Si el listado se reordena mientras el diálogo está abierto, el segundo control puede pertenecer a otra cuota. La posición dentro de una secuencia lingüística, el orden visual de una lista y la identidad persistente de una entidad son tres datos diferentes. La arquitectura neuronal necesita mecanismos para aprovechar el primero. Tu producto tiene que resolver la relación entre los otros dos.

## 6.6. Por qué usamos varias cabezas y qué ocurre entre una capa y otra

**Figura 42 · Un bloque Transformer**

![Esquema con normalización previa. Los caminos residuales suman la señal de entrada a cada transformación.](graficos/42.svg)

Esquema con normalización previa. Los caminos residuales suman la señal de entrada a cada transformación.

El informe original contiene una acción de apertura, una de cierre, dos controles con el mismo nombre visible, dos períodos y una instrucción sobre el foco. Una sola distribución de atención por posición obliga a combinar todas sus fuentes con un único reparto de pesos para esa operación. Podemos permitir varios repartos independientes. Cada uno utiliza sus propias transformaciones aprendidas de consultas, claves y valores en la formulación clásica. A cada cálculo lo llamamos cabeza de atención. La arquitectura reúne los resultados y aplica una transformación que puede mezclar información entre ellos.

Tomemos la salida dos, tres que obtuvimos antes y supongamos que una segunda cabeza produjo menos uno, cuatro. Al concatenarlas obtenemos dos, tres, menos uno, cuatro. Concatenar significa colocar las coordenadas de la segunda a continuación de las de la primera. Si la proyección de salida decide sumar la primera y la tercera coordenada para formar una característica, esa característica valdrá uno. Si construye otra restando la segunda de la cuarta, también valdrá uno. En una red real la proyección aprende los coeficientes de esas combinaciones y puede producir tantas coordenadas como necesite la dimensión de salida.

En un dibujo didáctico es tentador bautizar una cabeza como «la que recuerda noviembre» y otra como «la que identifica pronombres». Ciertos patrones de atención pueden mostrar regularidades que vale la pena investigar. La arquitectura por sí sola deja abierta la función que terminará desempeñando cada circuito. Una relación puede quedar distribuida entre múltiples cabezas y capas. La misma cabeza puede contribuir a tareas diferentes según la entrada. Cuando expliquemos resultados de modelos frente a otras personas, conviene distinguir una hipótesis sobre el trabajo de una cabeza de una propiedad que hayamos medido en condiciones precisas.

### Las dimensiones cuentan una historia

Imaginemos una arquitectura con seis posiciones y una representación de ocho coordenadas por posición. Dos cabezas trabajan con cuatro coordenadas cada una para consultas, claves y valores. En una cabeza, Q tiene seis filas y cuatro columnas. Para comparar cada consulta contra cada clave necesitamos transponer K, o sea, intercambiar filas y columnas. La matriz transpuesta tiene cuatro filas y seis columnas. Multiplicar seis por cuatro con cuatro por seis produce seis por seis. En esa tabla cada fila corresponde a una consulta y cada columna a una clave. Después de normalizar por filas, multiplicamos las seis filas de seis pesos por los seis valores de cuatro coordenadas. Volvemos a obtener seis filas de cuatro. Las dos cabezas concatenadas nos devuelven seis filas de ocho.

Esta costumbre de anotar las dimensiones te va a ahorrar mucho tiempo cuando leas código de modelos. Una biblioteca puede agregar al principio una dimensión de lote para procesar varias secuencias a la vez y otra para agrupar las cabezas. Un tensor es una estructura numérica que admite este tipo de ejes. Si te muestran una forma de dos, cuatro, ciento veintiocho y sesenta y cuatro, antes de interpretar cualquier valor preguntá qué representa cada eje. Podrían ser dos ejemplos con cuatro cabezas, ciento veintiocho posiciones y sesenta y cuatro coordenadas por cabeza. Algunas implementaciones cambian el orden de los ejes para aprovechar mejor el hardware.

### El camino que permite conservar lo anterior

Después de reunir información de otras posiciones, la red todavía necesita conservar aspectos de la representación que entró al bloque. Una conexión residual suma la entrada de una transformación a su resultado. Si una fila llevaba las coordenadas cuatro, dos y la transformación aporta menos uno, tres, la suma produce tres, cinco. La transformación puede aprender una corrección y la salida conserva una vía directa desde la entrada. Para que esa suma tenga sentido las dimensiones deben coincidir. Es una de las razones por las que proyectamos las salidas de las cabezas a la dimensión de trabajo del bloque.

Otra operación habitual es la normalización de capa. En una versión sencilla tomamos las coordenadas de una posición, calculamos su media, restamos esa media y dividimos por la raíz de la varianza más una cantidad pequeña que evita inestabilidades cerca de cero. La versión completa puede incluir parámetros aprendidos de escala y desplazamiento. Para tres coordenadas dos, cuatro y seis, la media es cuatro. Las desviaciones son menos dos, cero y dos. La varianza calculada dividiendo por tres vale ocho tercios. Si ignoramos por un instante la corrección pequeña, las coordenadas normalizadas quedan cerca de menos 1,225, cero y 1,225. Esta operación se realiza sobre las características elegidas de cada representación.

Finalmente encontramos una red que actúa por separado sobre cada posición, con los mismos parámetros para todas. Una transformación puede expandir las ocho coordenadas a treinta y dos, aplicar una función no lineal y proyectar otra vez a ocho. La atención permite intercambiar información entre posiciones. Esta parte, conocida como red de avance o *feed-forward*, permite transformar lo reunido dentro de cada posición. Ambas operaciones suelen acompañarse de caminos residuales y normalización. El artículo original colocaba la normalización después de las sumas residuales. Otras arquitecturas normalizan antes de cada transformación. Al leer un diagrama buscá la ubicación exacta de las conexiones y seguí una sola fila a través de ellas.

## 6.7. Tres maneras de organizar un Transformer

Hasta acá analizamos la atención como una operación que puede combinar representaciones. Ahora vamos a observar tres maneras de organizar bloques enteros alrededor de tareas diferentes. Para compararlas vamos a mantener fijo el dominio. Tenemos el informe del diálogo de Elena y queremos resolver tres trabajos. Clasificarlo para asignarlo al equipo adecuado, traducirlo a otro idioma y producir una prueba de interfaz. Hay varias arquitecturas capaces de intervenir en cada tarea. Las vamos a separar para entender qué información circula en cada una y después podremos elegir con mejores criterios.

### El codificador que recibe el informe completo

Un codificador Transformer puede permitir que cada posición de un texto completo reciba información de las demás posiciones válidas a ambos lados. En la frase «volvió al banco de la plaza», la representación interna asociada a banco puede incorporar información que aparece después de esa palabra. Si disponemos del informe completo antes de empezar el procesamiento, esto puede resultar útil para clasificar, extraer información o construir representaciones destinadas a una búsqueda. BERT es un ejemplo histórico importante de una arquitectura de codificador entrenada, entre otras tareas originales, para recuperar información de tokens ocultos utilizando contexto a ambos lados.

Imaginá que al final queremos elegir entre las categorías «foco y teclado», «datos inconsistentes» y «texto incorrecto». Una posibilidad es usar la representación final de una posición especial que se agregó al texto y entrenar una transformación que produzca tres puntajes. Otra consiste en reunir información de varias posiciones mediante algún mecanismo de agregación. Qué estrategia resulta útil depende del entrenamiento y de la tarea. Si elegimos un codificador cualquiera y promediamos sus filas, todavía necesitamos evaluar si las distancias entre esos promedios sirven para distinguir los casos que nos importan. La existencia de atención bidireccional deja abierta esa pregunta.

### El equipo formado por codificador y decodificador

Para traducir el informe podemos procesar primero el texto completo de origen. El resultado es una colección de representaciones contextualizadas. Después un decodificador genera la traducción paso a paso. En una de sus operaciones, la atención causal relaciona los elementos de la traducción que ya se conocen. En otra, la atención cruzada permite consultar las representaciones del informe original. La palabra cruzada se refiere a la procedencia de consultas, claves y valores. Las consultas se construyen desde el recorrido del decodificador. Las claves y los valores se obtienen de las representaciones producidas por el codificador.

Supongamos que el original ocupa nueve posiciones y llevamos cuatro posiciones de salida durante un cálculo de entrenamiento. En una cabeza de atención cruzada podemos obtener una tabla de cuatro filas y nueve columnas. Cada fila representa una posición de la traducción y cada columna una del original. La tabla causal que relaciona las cuatro posiciones de destino entre sí mide cuatro por cuatro y tiene restricciones por encima de la diagonal. Si abrís un cuaderno de investigación y encontrás una matriz rectangular de atención, preguntá de dónde provienen ambos ejes antes de asumir que hay un problema. Dos secuencias distintas pueden tener longitudes distintas.

### Un decodificador que continúa el contexto

En muchos asistentes generativos encontramos una pila de bloques con atención causal sobre una secuencia que reúne las instrucciones, el informe, ejemplos, posibles fragmentos de código y el comienzo de la respuesta. El formato exacto depende del entrenamiento y de la interfaz que recibe los mensajes. Para producir la primera pieza nueva se utiliza la información disponible hasta el final de la entrada. Después se incorpora esa pieza y se calcula la siguiente. Los puntajes sobre el vocabulario aparecen en una proyección de salida que tendremos oportunidad de estudiar en el capítulo siguiente.

Acá surge una aparente paradoja. Si la posición que contiene «botón» apareció antes que «diciembre», ¿cómo puede un modelo causal responder que el botón asociado a diciembre era el correcto? La representación en aquella posición temprana quedó limitada a lo que podía consultar en ese momento. Una posición posterior, como la que se utiliza para empezar la respuesta, dispone de ambos fragmentos. A través de las capas puede construir una representación que combine los dos. Para contestar al final del informe alcanza con que la relación resulte accesible desde las representaciones que intervienen en la respuesta.

Hagamos una prueba mental sobre una interfaz de autocompletado. El usuario escribió «al cerrar el diálogo devolvé el foco al» y a la derecha del cursor ya existe una descripción del componente de origen. Si el sistema solamente envía al modelo lo que hay a la izquierda del cursor, esa descripción queda afuera. Algunas herramientas organizan el prefijo y el sufijo dentro de una entrada preparada para completar una región intermedia. Un modelo adecuado puede utilizar ambos porque el formato de la tarea los presenta antes de pedir el relleno. La disposición visual del editor y la posición efectiva de los tokens en la entrada del modelo pueden ser muy diferentes.

Esta última observación tiene una consecuencia directa para tu trabajo. Cuando una herramienta parece ignorar una definición que ves abierta en otra pestaña, investigá primero si la definición formó parte de la solicitud efectiva. Después preguntá cómo se organizó dentro del contexto y qué comportamiento fue entrenado para ese formato. Recién entonces tiene sentido discutir si la arquitectura aprovechó la evidencia disponible.


## 6.8. El costo de una conversación y la experiencia de esperar

Una persona toca «Analizar componente» en tu aplicación. Pasa un segundo, después otro, aparece una primera frase y el resto se completa progresivamente. En la pantalla hubo una espera inicial y una etapa de lectura durante la generación. Del lado del sistema intervinieron la carga del contexto, el traslado por red, la disponibilidad de recursos, el procesamiento de las posiciones de entrada y los sucesivos pasos de producción. Si queremos mejorar lo que siente la persona necesitamos medir qué parte del tiempo se está consumiendo en cada tramo.

En una atención completa con dos mil cuarenta y ocho posiciones tenemos 4.194.304 pares posibles por cabeza. Si duplicamos la longitud a cuatro mil noventa y seis, llegamos a 16.777.216. Una tabla explícita que guardara un número de dos bytes por par ocuparía aproximadamente ocho mebibytes en el primer caso y treinta y dos en el segundo. Un mebibyte equivale a 1.048.576 bytes. Estamos haciendo la cuenta para una tabla de una cabeza de un ejemplo, con una representación numérica concreta. Todavía faltan los demás tensores, capas y lotes. Una máscara causal deja habilitado aproximadamente medio cuadrado, aunque el consumo efectivo depende de cómo se implemente el cálculo.

La cantidad de pares de una atención densa crece de manera cuadrática con la longitud. Eso explica la relación de cuatro a uno en el ejemplo anterior. Algunos métodos, entre ellos FlashAttention, organizan el trabajo en bloques y reducen movimientos entre distintos niveles de memoria, evitando materializar en memoria principal toda la tabla intermedia. Pueden calcular la misma operación matemática de atención densa dentro de la precisión numérica utilizada. Es importante distinguir las operaciones necesarias para examinar pares de la cantidad de datos que decidimos guardar simultáneamente. La estimación de la tabla completa explica el problema que busca resolver esta familia de implementaciones.

### Dos momentos de la inferencia

Al procesar el contexto inicial de un decodificador causal, la aplicación del modelo puede aprovechar que todas las piezas de entrada ya están disponibles. A esta etapa se la suele llamar *prefill*. Durante la generación posterior, cada paso incorpora una pieza que acabamos de conocer. La dirección causal nos ofrece una ventaja. Si mantenemos el mismo prefijo, las mismas posiciones y las mismas condiciones de inferencia, las claves y los valores ya calculados para las posiciones anteriores de cada capa pueden reutilizarse. Guardar esas representaciones recibe el nombre de caché de claves y valores, o *KV cache*.

Imaginá una implementación que guarda claves y valores de cuatro capas para una sola secuencia de mil posiciones. Cada capa tiene dos cabezas de claves y valores. Cada cabeza utiliza sesenta y cuatro coordenadas para claves y otras sesenta y cuatro para valores. Cada coordenada ocupa dos bytes. Multiplicá cuatro capas por mil posiciones por dos cabezas por sesenta y cuatro coordenadas por dos grupos, claves y valores, y finalmente por dos bytes. El resultado es 2.048.000 bytes, cerca de 1,95 mebibytes. Si la longitud se duplica, esta estimación de almacenamiento también se duplica. En una arquitectura con atención agrupada varias cabezas de consulta pueden compartir las mismas claves y valores, por eso en esta cuenta interesa la cantidad de cabezas que efectivamente se almacenan.

Para producir una nueva posición con atención densa todavía hay que comparar su consulta con las claves previas disponibles. La caché nos ahorra recalcular las proyecciones anteriores. La cantidad de comparaciones que realiza una sola consulta continúa creciendo con la longitud visible. Un proveedor puede incorporar estrategias adicionales de reutilización de prefijos entre solicitudes compatibles. Son decisiones del sistema de inferencia que conviene verificar antes de estimar ahorros. La caché de React Query, el historial guardado en una base de datos y la memoria interna de claves y valores resuelven trabajos con ciclos de vida distintos.

### Un experimento de rendimiento para frontend

Prepará tres versiones del pedido de revisión. En la primera enviá el informe y el contrato del componente. En la segunda agregá el código del diálogo y la historia que reproduce el error. En la tercera incluí además una colección extensa de componentes relacionados de manera indirecta. Usá los mismos criterios de corrección para todas. Medí desde el clic hasta la aparición del primer contenido útil y desde el clic hasta que la persona puede inspeccionar una prueba ejecutable. Repetí las consultas alternando su orden para reducir el efecto de cambios de carga. Registrá tanto los tiempos centrales como los casos especialmente lentos.

Si la segunda variante tarda un poco más y evita varias rondas de correcciones, puede ofrecer una experiencia mejor. Si la tercera demora el doble y comienza a mezclar dos implementaciones incompatibles, la longitud adicional introdujo dos costos distintos. También podés cambiar el orden de los fragmentos manteniendo fijo su contenido. El trabajo *Lost in the Middle* encontró sensibilidad a la posición de la evidencia en determinados modelos y tareas de contextos largos. Tomalo como una razón para medir tu caso. La capacidad anunciada de recibir una secuencia extensa y la habilidad para aprovechar cada dato de esa secuencia son magnitudes que conviene evaluar por separado.

## 6.9. Laboratorio de Ideas · Una cabeza de atención en TypeScript

Vamos a programar la cuenta de las seis fichas con un contrato que permita experimentar. La función recibirá una consulta, una colección de claves, una colección de valores y la cantidad de posiciones visibles desde el comienzo. Esta última decisión permite reproducir el caso causal de nuestro ejercicio. Para soportar una máscara arbitraria tendríamos que aceptar, por ejemplo, una lista de permisos por posición. Queremos que los pesos y la salida queden expuestos por separado para poder ver cuándo cambia cada cosa.

Guardá los bloques de TypeScript de esta sección, en el mismo orden, dentro de un archivo llamado atencion.ts. En un entorno de Node con ejecución directa de tipos borrables, como Node 24, podés ejecutar el archivo mediante el comando que figura al final. La implementación prioriza hacer visible cada operación. Las bibliotecas que se usan para entrenar redes grandes trabajan por bloques, aprovechan hardware especializado y resuelven problemas numéricos adicionales.

```ts
type Vector = readonly number[]

function matrixWidth(rows: readonly Vector[]): number {
  const width = rows[0]?.length ?? 0
  if (width === 0 || rows.some(row =>
    row.length !== width || !row.every(Number.isFinite)
  )) throw new Error("Matriz incompatible o vacía")
  return width
}

function dot(a: Vector, b: Vector): number {
  if (a.length !== b.length) throw new Error("Dimensiones distintas")
  return a.reduce((total, x, i) => total + x * b[i], 0)
}

function softmax(scores: Vector): number[] {
  if (!scores.length || !scores.every(Number.isFinite)) {
    throw new Error("Se necesitan puntajes finitos")
  }
  const max = scores.reduce((a, b) => Math.max(a, b))
  const exp = scores.map(x => Math.exp(x - max))
  const total = exp.reduce((a, b) => a + b, 0)
  return exp.map(x => x / total)
}
```

El primer procedimiento comprueba que todas las filas tengan la misma longitud y números finitos. El producto escalar empareja coordenadas. Softmax resta el máximo antes de exponenciar. Si los puntajes son mil y mil, las diferencias son cero y cero. Las exponenciales pasan a valer uno y uno, por lo que obtenemos dos pesos idénticos sin pedirle al motor de JavaScript que represente la exponencial de mil.

```ts
function attend(
  query: Vector,
  keys: readonly Vector[],
  values: readonly Vector[],
  visible = keys.length
) {
  const dimension = matrixWidth(keys)
  const width = matrixWidth(values)
  if (keys.length !== values.length ||
      !Number.isInteger(visible) || visible < 1 || visible > keys.length) {
    throw new Error("Cantidad de posiciones inválida")
  }

  const scores = keys.slice(0, visible)
    .map(k => dot(query, k) / Math.sqrt(dimension))
  const enabled = softmax(scores)
  const weights = keys.map((_, i) => enabled[i] ?? 0)
  const output = Array.from({ length: width }, (_, j) =>
    values.reduce((sum, row, i) => sum + weights[i] * row[j], 0)
  )
  return { scores, weights, output }
}
```

Leé las tres últimas variables como si fueran tres vistas de una aplicación. La primera lista contiene puntajes de posiciones permitidas. La segunda conserva una celda por cada posición original, incluidos los ceros de la máscara, lo cual resulta cómodo para dibujar la matriz. La tercera reúne las contribuciones por columna. Cada columna produce una coordenada de la salida. Si una interfaz presenta todas las posiciones en el mismo orden, el usuario puede relacionar una barra de peso con su fila de valores sin adivinar qué celdas desaparecieron.

```ts
const q = [2, 0, 0, 0]
const keys = [1, 2, 3].map(x => [Math.log(x), 0, 0, 0])
const values = [[6, 0], [0, 6], [2, 2]]

function closeTo(actual: Vector, expected: Vector) {
  if (actual.length !== expected.length || actual.some((x, i) =>
    !Number.isFinite(x) || Math.abs(x - expected[i]) > 1e-9
  )) throw new Error(JSON.stringify({ actual, expected }))
}

const rows = keys.map((_, i) => attend(q, keys, values, i + 1))
closeTo(rows[0].output, [6, 0])
closeTo(rows[1].output, [2, 4])
closeTo(rows[2].output, [2, 3])
closeTo(rows[2].weights, [1/6, 2/6, 3/6])
closeTo(softmax([1000, 1000]), [0.5, 0.5])
closeTo(attend([0, 0, 0, 0], keys, values).output, [8/3, 8/3])
closeTo(attend(q, keys, [[6, 0], [0, 12], [2, 2]]).output, [2, 5])
console.table(rows.map(row => row.weights))
console.log(rows.map(row => row.output))
```

```bash
node atencion.ts
```

Observá la comparación con una tolerancia pequeña. Las operaciones con números de punto flotante pueden dejar diferencias diminutas al calcular logaritmos y exponenciales. Un resultado de 2,9999999999999996 puede representar correctamente la aproximación esperada para este ejercicio. La tolerancia elegida depende de la escala, la precisión y la operación que estamos probando. Para una función matemática de este tamaño es razonable comprobar la distancia al resultado exacto. En otros dominios, como una conciliación contable, conviene representar los importes con una estrategia específica para el dinero.

### De la consola a una interfaz que enseña

Construí un componente padre que conserve dos estados, la posición desde la que consultamos y el primer coeficiente de la consulta. Los demás valores pueden derivarse durante el renderizado. Entregá al control de posición una función para cambiar el índice y al control numérico otra para modificar el coeficiente. Dibujá las tres claves, los tres valores y las tres barras con etiquetas de texto que indiquen el porcentaje y la disponibilidad. Cuando un peso sea cero por la máscara, mostrá también «posición futura». Un peso muy pequeño por competencia entre posiciones y una posición prohibida pueden resultar visualmente indistinguibles si confiás exclusivamente en el largo de la barra.

Probá una interacción concreta. Elegí la segunda posición y llevá el primer coeficiente de dos a cero. La primera y la segunda barra deberían quedar en cincuenta por ciento. La tercera debe continuar fuera del cálculo. La salida será tres, tres. Ahora cambiá a la tercera posición sin modificar la consulta. Las barras deberían mostrar aproximadamente un tercio cada una y el vector final debería cambiar a ocho tercios en ambas coordenadas. Si una barra conserva un valor viejo, revisá si guardaste una copia derivada que quedó desactualizada. Esta pequeña pantalla te permite estudiar al mismo tiempo la propiedad matemática de la máscara y la organización del estado en React.

## 6.10. Qué podemos afirmar después de mirar un mapa de atención

Volvamos al informe del diálogo. El equipo armó una visualización donde la palabra «volvió» aparece conectada a «noviembre» por una línea gruesa. La presentación es convincente. Un compañero señala la línea y dice que ahí encontraron la causa del error. Antes de aceptar la conclusión, hacé una pregunta. ¿Qué vector circuló por esa conexión? En nuestro laboratorio, la posición cierre recibió la mitad del peso y aportó uno, uno. Diciembre recibió un tercio y aportó cero, dos. Para la segunda coordenada, la fuente con menos peso aportó el doble. Conocer solamente los coeficientes dejó afuera una parte del cálculo que pudimos reconstruir porque teníamos acceso a los valores.

En una red completa quedan además la proyección que mezcla las cabezas, las conexiones residuales, la normalización, la red que procesa cada posición y las capas posteriores. Una visualización de pesos puede resultar útil para formular preguntas sobre rutas de información. Atribuirle una decisión final a una casilla de esa imagen requiere evidencia adicional. El trabajo de Sarthak Jain y Byron Wallace estudió límites de ciertas interpretaciones explicativas de los pesos de atención en las arquitecturas y tareas que analizaron. Para nuestro producto basta con reconocer una diferencia metodológica. Observar que dos elementos están vinculados en un cálculo y comprobar cómo cambia el resultado al intervenir sobre la información son investigaciones distintas.

### Tres intervenciones con respuesta comprobable

En la primera prueba vamos a mantener idéntico el texto del pedido y cambiar el origen registrado por la aplicación. Para la ejecución A, el botón tiene la identidad cuota de noviembre. Para la ejecución B, cuota de diciembre. Le solicitamos al sistema una prueba que compruebe el regreso del foco. La expectativa cambia entre ambas ejecuciones. Si la propuesta siempre busca el primer botón cuyo texto dice «Ver detalle», ya encontramos una falla que puede atravesar muchos ejemplos sin hacerse visible. Prepará una lista donde el botón correcto esté primero, después otra donde esté al final y finalmente una donde esté en el medio. La solución debería sobrevivir a esas tres disposiciones.

En la segunda prueba mantenemos fijo el origen y reordenamos la lista mientras el diálogo permanece abierto. Una implementación que guarda el índice dos puede apuntar ahora a otro registro. En React, una clave estable ayuda a identificar elementos entre renderizados, aunque por sí sola no realiza la restauración del foco. Una estrategia posible es conservar una referencia al control que abrió la vista y, cuando corresponde, resolver de nuevo la entidad mediante una identidad estable si el nodo fue reemplazado. El mecanismo concreto depende del componente de diálogo y de cómo el listado administra los elementos visibles. La prueba debería verificar qué elemento recibe efectivamente el foco después de cerrar, además de comprobar que el diálogo desapareció.

En la tercera prueba eliminamos la tarjeta de origen durante la operación. Acabamos de cambiar el problema. Devolver el foco a un elemento que ya salió de la pantalla puede resultar imposible. El equipo decide qué destino alternativo permite continuar el trabajo, por ejemplo el encabezado de la lista preparado para recibir foco programático. Documentá esa excepción junto a la historia de Storybook y entregásela al asistente cuando pidas la implementación. Si comparás una versión del pedido que incluye la excepción con otra que la omite, vas a poder investigar cuánto dependía el resultado de una decisión de producto que nunca habíamos escrito.

### Cómo contar el experimento en una entrevista

Llevá dos capturas sucesivas del mismo caso, una del listado ordenado al abrir y otra del listado reordenado al cerrar. Mostrá qué información guardaba la implementación inicial, qué dato nuevo necesitaste representar y qué prueba demuestra que la corrección sigue funcionando cuando cambia el orden. Después enseñá el laboratorio de atención. Modificá una consulta manteniendo las claves y mostrale a quien te entrevista cómo cambia el reparto. Por último cambiale el valor a una posición sin tocar la distribución. Son dos demostraciones breves que responden preguntas distintas. Una verifica el comportamiento del producto. La otra te permite explicar un mecanismo interno de los modelos que utilizaste para asistir al desarrollo.

Antes de cerrar, recuperemos la pregunta inicial. ¿A qué se refiere «el que lo abrió»? La interpretación lingüística nos orienta hacia el control de origen. Los eventos de la aplicación nos dicen cuál fue ese control en una sesión concreta. El contrato de interacción establece qué hacer si hoy ya no existe. Y la prueba en el navegador nos permite observar si nuestra implementación cumple lo acordado. Una descripción completa del trabajo necesita esas cuatro piezas. Podés entrenar un modelo con capacidades lingüísticas excepcionales y seguir necesitando las otras tres.

**Para el Laboratorio de Ideas, ¿podés construir una visualización donde el usuario distinga lo que una posición tiene permitido consultar, cuánto peso recibe y qué información aporta?** La respuesta mínima es una pantalla con tres filas, una máscara controlada por el índice de consulta, una columna de contribuciones y un resultado verificable. La versión que merece un lugar en tu portfolio agrega una prueba de regresión, una explicación accesible sin depender del color y una comparación entre dos entradas que tienen las mismas palabras en distinto orden.

Queda abierta una pregunta decisiva para el capítulo VII. Después de todas estas operaciones tenemos una representación de la posición desde la que vamos a continuar la secuencia. ¿Cómo convertimos esa lista de números en una elección entre miles de piezas posibles del vocabulario? Y si el sistema puede elegir la pieza más probable, ¿por qué dos ejecuciones del mismo pedido llegan a respuestas diferentes?

## Lecturas para profundizar

- Bahdanau, Cho y Bengio. [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473). Seguí el cambio del contexto a lo largo de los pasos de traducción.
- Vaswani y colaboradores. [Attention Is All You Need](https://arxiv.org/abs/1706.03762). Compará la figura de arquitectura con la tabla de tres posiciones que calculamos.
- Harvard NLP. [The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/). Para reconstruir las formas de los tensores en una implementación comentada.
- Devlin y colaboradores. [BERT](https://arxiv.org/abs/1810.04805). Para estudiar el entrenamiento de un codificador bidireccional.
- Su y colaboradores. [RoFormer](https://arxiv.org/abs/2104.09864). Para profundizar en el uso de rotaciones y posiciones relativas.
- Xiong y colaboradores. [On Layer Normalization in the Transformer Architecture](https://arxiv.org/abs/2002.04745). Compará las posiciones de la normalización respecto del camino residual.
- Dao y colaboradores. [FlashAttention](https://arxiv.org/abs/2205.14135). Para distinguir el movimiento de datos de la cantidad de comparaciones.
- Hugging Face. [How caching works](https://huggingface.co/docs/transformers/en/cache_explanation). Seguí cómo crece la colección de claves y valores durante la generación.
- Ainslie y colaboradores. [GQA](https://arxiv.org/abs/2305.13245). Para estudiar el uso de claves y valores compartidos entre grupos de consultas.
- Liu y colaboradores. [Lost in the Middle](https://arxiv.org/abs/2307.03172). Revisá cómo varían los resultados al trasladar evidencia dentro de una entrada.
- Jain y Wallace. [Attention is not Explanation](https://aclanthology.org/N19-1357/). Leé las preguntas experimentales y los límites del estudio antes de interpretar un mapa de atención.
