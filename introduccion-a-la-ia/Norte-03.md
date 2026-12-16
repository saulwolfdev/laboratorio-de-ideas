# Capítulo III. ¿Cómo aprende una capa que nadie corrigió?

*Redes neuronales, aprendizaje profundo y un experimento que podés reconstruir en TypeScript*

En la pantalla de tu laboratorio hay una fila que debería llamar la atención. El diseño muestra el botón «Solicitar revisión» deshabilitado. La implementación también lo muestra deshabilitado. Las dos versiones coinciden. Sin embargo, el detector que acabamos de instalar le pide a una persona del equipo que revise una posible discrepancia. Alguien abre la historia de Storybook, comprueba las dos variantes, vuelve a la lista y marca la alerta como incorrecta. Esa corrección contiene un solo dato. En este caso, la respuesta esperada era cero.

Adentro del detector hay varias operaciones. Una recibe el dato del diseño. Otra lo combina con el estado de la implementación. Una tercera modifica el resultado de esa combinación y entrega un número a la operación siguiente. Si le preguntás a la persona que descartó la alerta cuánto debería haber valido el resultado intermedio, probablemente te pida que le expliques de qué estás hablando. Y tiene razón. Su trabajo le permite decidir si existe una discrepancia. La organización interna del modelo es una elección nuestra.

Al final del capítulo anterior dejamos pendiente la pregunta por la unidad cuarenta y tres de la segunda capa de una red. ¿Cómo puede aprender algo esa unidad si las personas solamente corrigen el resultado final? Vamos a seguir una corrección completa, desde la pantalla hasta cada uno de los nueve números ajustables de una red diminuta. Después vamos a construir una segunda forma de comprobar el cálculo. Si ambas coinciden, tendremos un motivo concreto para confiar en el mecanismo. También vamos a encontrar un caso en que el procedimiento mejora el resultado general y empeora deliberadamente una de las filas.

## 3.1. Dos botones idénticos y cuatro maneras de equivocarse

Antes de dibujar una red, pedile a dos personas que definan qué significa que un botón esté deshabilitado. Una diseñadora probablemente te muestre la variante de la biblioteca visual. Un desarrollador puede señalar la propiedad de un elemento HTML. Quien prueba la interfaz con el teclado va a querer comprobar si puede activar la operación. En un producto real necesitás distinguir esas observaciones. Es posible que el control tenga apariencia atenuada y siga enviando el formulario. También puede ocurrir que la representación visual esté perfectamente implementada y la regla de negocio que eligió esa variante sea incorrecta.

Para el primer experimento tomamos dos observaciones de una misma situación, con la misma cuenta, la misma historia y los mismos datos de prueba. La primera indica si el diseño espera que el botón esté deshabilitado. La segunda indica si la implementación declara que está deshabilitado. Las vamos a llamar equis y ye, y las escribiremos como x e y. Usamos uno para deshabilitado y cero para habilitado. La letra t representa la respuesta que debería dar el detector. Elegimos uno cuando deseamos que el detector señale una diferencia. Elegimos cero cuando queremos que deje pasar la comparación.

| Diseño x | Implementación y | Resultado esperado t | Lectura del caso |
|---|---|---|---|
| 0 | 0 | 0 | Ambos habilitados |
| 1 | 0 | 1 | La implementación permite más de lo esperado |
| 0 | 1 | 1 | La implementación bloquea una opción prevista |
| 1 | 1 | 0 | Ambos deshabilitados |

Acabamos de recuperar las cuatro esquinas del capítulo anterior. Se conoce como XOR, u operación de disyunción exclusiva, a la función que devuelve uno cuando exactamente una de las dos entradas binarias vale uno. En TypeScript podríamos resolver este ejemplo comparando los dos valores con el operador de desigualdad estricta. Si mañana tuvieras que entregar esta funcionalidad, usaría esa comparación. Su costo es mínimo y podés demostrar su comportamiento para cada caso posible. La red va a servirnos como instrumental de estudio. Elegimos un problema con solución conocida para poder detectar si nos engañamos al interpretar el entrenamiento.

Imaginá que imprimís cuatro tarjetas. En la esquina inferior izquierda de una hoja colocás la que tiene dos ceros. A su derecha, la que tiene un uno en la primera posición. Encima de la primera, la que tiene un uno en la segunda. Arriba a la derecha queda la de dos unos. Marcá las tarjetas de las diferencias con una cruz. Las dos cruces ocupan extremos opuestos de una diagonal. Las coincidencias ocupan los extremos de la otra. Si pasás una regla recta por la hoja, vas a poder aislar una esquina, separar las de arriba de las de abajo o dividir las de la izquierda y la derecha. Cada vez que intentes dejar las dos cruces juntas de un lado y las coincidencias del otro, una tarjeta va a quedar mal ubicada.

Existe una demostración corta que te permite verificarlo sin mirar el dibujo. Supongamos que una sola unidad calcula un peso por x, otro peso por y, agrega un sesgo y señala diferencia cuando el total es estrictamente positivo. Para los dos ceros el total es el sesgo, que debe ser menor o igual que cero. Para una cruz necesitamos que el primer peso más el sesgo sea positivo. Para la otra cruz necesitamos que el segundo peso más el sesgo sea positivo. Si sumás ambas condiciones, la suma de los dos pesos y dos veces el sesgo resulta positiva. Como el sesgo es cero o negativo, al quitar una de sus apariciones el resultado sigue siendo positivo. Acabamos de obtener que el caso de dos unos activa la alerta. Queríamos exactamente lo contrario.

Esta demostración importa porque nos ahorra una búsqueda inútil. Podemos modificar los pesos iniciales, conseguir más ejemplos idénticos o dejar encendido el equipo todo el fin de semana. La familia de funciones que elegimos carece de una solución para esta tabla. A esa familia la llamamos clase de hipótesis. En el trabajo cotidiano rara vez vas a tener una demostración tan limpia. Con frecuencia vas a observar una métrica que dejó de mejorar y tendrás que investigar si falta información, si los ejemplos están mal anotados, si el modelo tiene capacidad suficiente o si el procedimiento utilizado para ajustar sus parámetros está fallando.

Para salir de esta dificultad vamos a cambiar qué observa la última unidad. En lugar de mostrarle directamente las dos tarjetas binarias, fabricaremos dos señales intermedias. Una responderá cuando empiece a haber evidencia de botones deshabilitados. La otra responderá con fuerza cuando ambos estén deshabilitados. Combinarlas permitirá subir la alarma en las dos esquinas intermedias y volver a bajarla en la última. Nuestra pregunta inicial adquiere ahora una forma precisa. ¿Cómo modificar esas señales si lo único que sabemos evaluar es la alarma?

## 3.2. Una neurona, una capa y la forma de los datos

**Figura 31 · Anatomía de una neurona**

![Cada señal se multiplica por su peso. El sesgo desplaza el resultado antes de la activación.](graficos/31.svg)

Cada señal se multiplica por su peso. El sesgo desplaza el resultado antes de la activación.

Pensá en una fila del inspector de React. Tenés las dos propiedades del caso y necesitás calcular una cantidad que depende de ambas. Multiplicás x por un número a. Multiplicás y por un número b. Sumás los dos productos y agregás una constante c. Por ahora la operación cabe en una línea, que podemos leer en voz alta como «a por equis, más be por ye, más ce». Los números a y b reciben el nombre de pesos. La constante c recibe el nombre de sesgo. Los tres son parámetros, valores que vamos a permitir que el entrenamiento modifique.

La palabra constante puede generar una confusión. Durante una pasada de evaluación, c tiene el mismo valor para todos los casos de la tabla. Durante el entrenamiento, una actualización puede reemplazarlo por otro valor. La constante es independiente de la entrada para esa versión del modelo. Algo parecido ocurre con un espaciado definido en un sistema de diseño. Una compilación utiliza el valor acordado cada vez que se lo necesita. El equipo puede cambiar ese valor al preparar la versión siguiente. Mantener identificada la versión permite reconstruir un resultado que antes se veía diferente.

La operación que acabamos de describir se llama transformación afín. Una transformación lineal estricta lleva el origen al origen. Acá, cuando x e y valen cero, podemos obtener c. Esa libertad permite desplazar la zona en la que una unidad comienza a responder. Imaginá que x e y valieran uno y que ambos pesos también valieran uno. Con sesgo cero obtenemos dos. Con sesgo menos uno y medio obtenemos medio. En los dos casos la contribución de las entradas es idéntica. Cambiamos la referencia desde la que medimos esa contribución.

A ese primer resultado lo llamaremos preactivación. Lo escribimos con la letra s. Ahora aplicamos una segunda operación. Si s es positiva, la conservamos. Si es negativa o cero, devolvemos cero. Esta función se conoce como ReLU, abreviatura inglesa de unidad lineal rectificada. El código equivalente es `Math.max(0, s)`. Imaginá un deslizador que va desde menos dos hasta dos. Mientras permanece en la parte negativa, el indicador de salida queda quieto en cero. Cuando atraviesa el origen hacia la derecha, el indicador empieza a acompañarlo. La salida después de esta transformación recibe el nombre de activación.

Vamos a preparar una segunda unidad con otros tres parámetros. Sus pesos se llaman d y e, su sesgo se llama f. Ambas unidades reciben la misma entrada. Podríamos calcular la segunda antes que la primera y obtendríamos el mismo resultado. Son operaciones hermanas que forman una capa. A sus salidas las llamamos h1 y h2. Las dos activaciones se entregan a una tercera unidad que multiplica h1 por u, h2 por v y agrega un sesgo k. Al resultado lo llamaremos z. Hasta aquí tenemos nueve parámetros. Tres para cada unidad de la primera capa y tres para combinar sus salidas.

| Etapa | Qué calcula | Qué queda disponible |
|---|---|---|
| Entrada | Lee los estados de diseño e implementación | x, y |
| Primera unidad | Máximo entre cero y a por x más b por y más c | h1 |
| Segunda unidad | Máximo entre cero y d por x más e por y más f | h2 |
| Salida afín | u por h1 más v por h2 más k | z |

¿Por qué decimos que la primera capa está oculta si acabamos de imprimir hasta el último valor? Porque sus respuestas son intermedias y el conjunto de entrenamiento carece de una columna que especifique cuáles deberían ser. Vos podés inspeccionarlas durante la ejecución. La ausencia de un objetivo directo para cada activación es justamente lo que vuelve interesante este problema. En la salida conocemos la etiqueta t. En la capa oculta vamos a deducir cómo convendría mover los parámetros utilizando esa información final.

Cuando leas una implementación vas a encontrar estas operaciones agrupadas en matrices. Una matriz es una tabla rectangular de números cuyo lugar determina cómo participa cada valor en el cálculo. Tomemos como convención una fila por ejemplo y una columna por característica. Con las cuatro tarjetas tenemos una tabla de cuatro filas por dos columnas. Si armamos otra tabla de dos filas por dos columnas, con los pesos a y b en la primera columna y d y e en la segunda, podemos multiplicar ambas matrices. En cada encuentro entre una fila de entradas y una columna de pesos multiplicamos los elementos correspondientes y sumamos los productos. Obtendremos cuatro filas con dos resultados por fila. Al primero de cada par le sumamos c y al segundo le sumamos f.

Hacé una cuenta con la fila uno, cero. La primera columna aporta uno por a y cero por b. La segunda aporta uno por d y cero por e. Después de sumar los sesgos tenemos a más c y d más f. Es la misma cuenta de las dos unidades. En una biblioteca de aprendizaje automático vas a encontrarte con convenciones que almacenan los pesos transpuestos, con filas y columnas intercambiadas. La forma de verificar si entendiste la operación consiste en tomar un ejemplo concreto y reconstruir qué números terminan participando en una salida.

Hay una trampa didáctica en nuestra red. La entrada y la capa oculta tienen dos posiciones. Si te equivocás al orientar una matriz cuadrada, el programa podría seguir funcionando y entregar otros números. Cambiá mentalmente la capa oculta a tres unidades. Con nuestra convención necesitás dos filas de pesos y tres columnas. La salida de la capa tendrá cuatro filas por tres columnas. La combinación final requerirá tres pesos y un sesgo. Ahora la primera capa tiene seis pesos y tres sesgos, y la segunda agrega cuatro parámetros. La cuenta completa da trece. Aprender a predecir estas dimensiones antes de ejecutar es una manera económica de encontrar errores de arquitectura.

## 3.3. Por qué apilar capas puede cambiar el problema

Vamos a retirar durante un instante las dos funciones ReLU. Tenemos una transformación afín que produce dos valores y otra transformación afín que los combina. Podrías sentir que ganamos capacidad porque incorporamos más parámetros. Hagamos la cuenta. La primera unidad produce a por x más b por y más c. Multiplicamos todo eso por u. La segunda produce d por x más e por y más f. Multiplicamos el segundo resultado por v y finalmente sumamos k. Si reunimos los términos que acompañan a x, obtenemos u por a más v por d. Si reunimos los que acompañan a y, obtenemos u por b más v por e. El resto es una constante formada por u por c más v por f más k.

Terminamos otra vez con un peso para x, un peso para y y un sesgo. Cambiamos la manera de escribirlos. La demostración de las cuatro esquinas sigue vigente. Podríamos repetir esta composición de operaciones afines cien veces y todavía tendríamos una transformación afín. Este es un buen momento para recordar las transformaciones de una interfaz gráfica. Una cadena de traslaciones, rotaciones y escalados afines en el mismo plano puede combinarse en una sola transformación. Si querés que regiones distintas respondan de maneras diferentes, hace falta introducir alguna operación que distinga esas regiones.

Devolvamos las ReLU a la red. Cuando una preactivación cruza el cero, la regla que vincula la entrada con la salida cambia. De un lado, una variación pequeña puede quedar anulada. Del otro, la misma variación puede transmitirse. En una región donde conocemos exactamente qué unidades están activas podemos volver a simplificar la cuenta. La expresión resultante puede cambiar al pasar a otra región. Esto permite construir una función compuesta por tramos. Cada tramo es sencillo. La combinación puede doblar la frontera que separa las clases.

Vamos a elegir valores que muestren esa posibilidad con claridad. Conservá el dibujo de las cuatro esquinas y escribí sobre cada tarjeta la suma de sus entradas. La primera vale cero. Las dos cruces valen uno. La última vale dos. El problema ahora consiste en hacer que la respuesta suba al pasar de cero a uno y baje al pasar de uno a dos. A la primera unidad le pedimos que conserve la suma positiva. A la segunda le restamos uno a la suma antes de aplicar la ReLU. La primera unidad entrega cero, uno y dos. La segunda entrega cero, cero y uno.

Para calcular la salida, tomamos la primera activación, le restamos dos veces la segunda y descontamos medio punto. En la tarjeta inicial obtenemos menos medio. En las dos cruces obtenemos medio. En la última tarjeta obtenemos dos menos dos menos medio, otra vez menos medio. Si disparamos la alerta con resultados positivos, clasificamos correctamente las cuatro esquinas. Acabamos de exhibir una solución. Esto es distinto de demostrar que un procedimiento de entrenamiento siempre la encontrará. Conviene separar ambas preguntas cada vez que compares modelos.

| Suma de entradas | Primera activación | Segunda activación | Puntaje final |
|---|---|---|---|
| 0 | 0 | 0 | −0,5 |
| 1 | 1 | 0 | 0,5 |
| 2 | 2 | 1 | −0,5 |

Imaginá el gráfico mientras escuchás. Con la suma en el eje horizontal, arrancás medio punto por debajo de la línea de decisión. Caminás una unidad hacia la derecha y subís una unidad. Ahora estás medio punto por encima. Al avanzar otra unidad, la primera señal sigue subiendo, pero la segunda empieza a restar el doble de lo que avanza. El movimiento combinado te devuelve por debajo de la línea. El cambio de pendiente en la mitad es la operación que faltaba cuando solamente teníamos una recta.

Esta cuenta explica una distinción que suele quedar escondida detrás de la palabra profundidad. Una red ancha puede evaluar muchas combinaciones de la misma entrada en paralelo. Una red profunda reutiliza resultados de transformaciones anteriores para construir las siguientes. Pensá en una aplicación que inspecciona capturas de una interfaz. Una operación puede detectar contrastes locales. Otra puede aprovechar esos contrastes para responder a contornos. Otras pueden reunir señales distribuidas en zonas diferentes de la imagen. Esta descripción es una intuición de cómo podrían combinarse características. Para afirmar que una unidad de una red concreta detecta botones o interpreta jerarquía visual tendrías que estudiarla experimentalmente.

También existe una lección para la lectura de explicaciones automáticas. Intercambiá las dos unidades ocultas de nuestra solución e intercambiá a la vez sus pesos de salida. La función completa sigue dando lo mismo. Incluso podés multiplicar los pesos y el sesgo de una unidad ReLU por dos y dividir por dos su peso de salida. Como el factor es positivo, la activación se duplica cuando estaba activa y permanece en cero cuando estaba apagada. La salida vuelve a ser idéntica. Dos listas distintas de parámetros pueden representar el mismo comportamiento. Mostrar un peso grande en rojo como si demostrara la importancia absoluta de una característica puede inducir a conclusiones equivocadas.

Tenemos una solución hecha a mano y sabemos por qué funciona. Para aprender a entrenar necesitamos empezar en otra posición, una donde la respuesta todavía sea incorrecta. Vamos a cambiar los valores, conservar la arquitectura y pedirle a la red que encuentre una manera de mejorar usando únicamente las cuatro etiquetas de salida.

## 3.4. De una alarma encendida a una medida que podamos mejorar

El inspector original mostraba si cada caso estaba bien o mal clasificado. Esa cuenta sigue siendo útil para evaluar resultados. Intentá usarla ahora para decidir cuánto mover un peso. Supongamos que el detector genera una puntuación de menos tres para una discrepancia real. Al corregir un parámetro conseguimos que la puntuación sea menos uno. Si la alerta requiere superar el cero, todavía tenemos un error. Repetimos el cambio y llegamos a menos una centésima. La cantidad de errores permanece igual. La salida está cada vez más cerca de cruzar el umbral y el contador sigue mostrando exactamente la misma cifra.

Necesitamos una medida que pueda registrar progresos antes de que cambie la clasificación. Vamos a transformar el puntaje z en una cantidad p comprendida entre cero y uno mediante una función llamada sigmoide logística. Su expresión se lee «uno dividido por la suma de uno y la exponencial de menos z». En JavaScript se escribe `1 / (1 + Math.exp(-z))`. La exponencial toma como base un número llamado e, aproximadamente 2,71828, y lo eleva al exponente que le indiquemos. Para z igual a cero, la exponencial también recibe cero y devuelve uno. El denominador es dos y obtenemos medio.

Cuando z es muy positivo, la exponencial de su opuesto se vuelve diminuta y el cociente se acerca a uno. Cuando z es muy negativo, la exponencial aumenta y el cociente se aproxima a cero. Cerca del centro, un pequeño movimiento de z puede modificar apreciablemente p. En los extremos, el mismo movimiento tiene un efecto mucho menor. Si dibujás la curva de izquierda a derecha verás una ese acostada que se aplana cerca de los extremos. Esta transformación permite interpretar la salida como la probabilidad que el modelo asigna a la clase positiva bajo su formulación. Saber si esas probabilidades coinciden con frecuencias observadas en casos nuevos exige otra clase de comprobación.

Vamos a fijar una regla de evaluación para todo el laboratorio. Si p es mayor o igual que medio, mostramos alerta. Con exactamente medio, la alerta aparece. Podríamos haber elegido el desempate contrario. Anotar esta decisión nos va a ahorrar una discusión cuando lleguemos al primer resultado. La convención estrictamente positiva de la demostración del apartado inicial también sirve para demostrar la limitación de una recta. Allí estudiábamos una propiedad de representación. Acá estamos a punto de comparar dos implementaciones numéricas y conviene hacer explícito hasta el empate.

Ahora necesitamos cuantificar el costo de cada predicción. Si la etiqueta correcta es uno, miramos p. Si la etiqueta correcta es cero, miramos uno menos p. En ambos casos tenemos la probabilidad asignada a la clase observada. Aplicamos el logaritmo natural a esa cantidad y cambiamos el signo. El resultado es la pérdida logarítmica de este ejemplo, una forma de expresar la entropía cruzada binaria con etiquetas de cero y uno. El logaritmo natural responde a una pregunta concreta. ¿A qué exponente tendría que elevar la base e para recuperar el número que tengo delante? Para obtener uno, el exponente es cero. Para obtener una cantidad positiva inferior a uno, el exponente es negativo. De ahí el cambio de signo que nos deja una penalización positiva.

| Probabilidad asignada a la clase correcta | Pérdida aproximada |
|---|---|
| 0,99 | 0,010 |
| 0,90 | 0,105 |
| 0,50 | 0,693 |
| 0,10 | 2,303 |
| 0,01 | 4,605 |

Leé las dos últimas filas despacio. Bajar de una posibilidad entre diez a una entre cien multiplica por diez la sorpresa que podríamos expresar como inversa de la probabilidad. En la escala logarítmica añade aproximadamente 2,303 unidades de pérdida. Una predicción equivocada y muy segura puede influir considerablemente en el promedio. Esto tiene una consecuencia para quienes preparan los ejemplos. Una etiqueta incorrecta que contradice fuertemente el resto de la colección puede aparecer una y otra vez entre los casos de mayor pérdida. Cuando investigues esos extremos, mirá también el procedimiento que produjo las etiquetas.

Llevemos estas definiciones a la red. Para la primera unidad ponemos ambos pesos en uno y el sesgo en menos 0,2. Para la segunda usamos también dos pesos iguales a uno y un sesgo de menos 1,2. En la salida multiplicamos la primera activación por uno y la segunda por menos uno, y agregamos un sesgo de menos uno. En el orden a, b, c, d, e, f, u, v, k que usaremos en el código, los valores son uno, uno, menos 0,2, uno, uno, menos 1,2, uno, menos uno y menos uno.

Para dos ceros las activaciones son cero. El puntaje final vale menos uno y la sigmoide devuelve aproximadamente 0,269. Para cada una de las dos discrepancias, la primera activación vale 0,8 y la segunda vale cero. El puntaje queda en menos 0,2 y la sigmoide devuelve 0,450. La red pierde las dos discrepancias. Para los dos unos las activaciones valen 1,8 y 0,8. Restamos la segunda de la primera y descontamos una unidad. Llegamos exactamente a cero. La salida es 0,5 y, por el desempate que elegimos, la interfaz muestra una alerta incorrecta. Esta es la fila que abrió el capítulo. Ahora tenemos una explicación reproducible de cómo apareció.

## 3.5. La derivada vista desde un control deslizante

Abrí mentalmente un panel de herramientas de desarrollo con nueve deslizadores. Cada uno modifica un parámetro de nuestra red. A la derecha se actualiza un gráfico de pérdida. Querés descubrir qué deslizador tocar, hacia dónde moverlo y cómo comparar el efecto de dos cambios. Podrías probar a mano. El método más directo consiste en congelar ocho parámetros, mover el noveno una distancia pequeña y observar cuánto cambió la pérdida. Si al aumentarlo la pérdida sube, tal vez convenga reducirlo. Si al aumentarlo la pérdida baja, tenemos una dirección prometedora.

Supongamos que el control mueve un valor r y que la pantalla muestra su cuadrado. Cuando r vale tres, vemos nueve. Si lo llevamos a cuatro, vemos dieciséis. La cantidad mostrada aumentó siete unidades por una unidad de desplazamiento. Si en cambio lo movemos de tres a 3,1, el cuadrado pasa de nueve a 9,61. La pantalla aumentó 0,61 por un movimiento de 0,1. Dividimos 0,61 por 0,1 y obtenemos una razón de cambio de 6,1. Con un paso de 0,01 obtenemos 6,01. Al achicar el paso nos acercamos a seis.

Podemos averiguar por qué. Llamemos h al pequeño desplazamiento. El cuadrado de tres más h equivale a nueve más seis veces h más h al cuadrado. Restamos el valor inicial, nueve. Nos queda seis veces h más h al cuadrado. Dividimos por el desplazamiento h, mientras siga siendo distinto de cero. Obtenemos seis más h. Cuando el desplazamiento se acerca a cero, esa expresión se acerca a seis. A ese límite de la razón de cambio lo llamamos derivada. En el punto tres, la derivada de elevar al cuadrado vale seis.

La diferencia entre cambio total y sensibilidad local merece una pausa. Si movés el control una unidad entera, el aumento fue siete. La derivada nos había dicho seis. Ambas cuentas pueden ser correctas porque la derivada describe la inclinación justo donde empezamos. Al recorrer una unidad también atravesamos zonas con inclinaciones diferentes. En una red, un paso grande puede incluso llevar una neurona de la región activa a la región apagada. La sensibilidad que calculaste al comienzo pertenece a la fotografía anterior de los parámetros.

Para practicar con una composición, imaginá un componente que primero duplica el valor del deslizador, después le suma uno y finalmente eleva el resultado al cuadrado. Cuando la entrada vale uno, la primera transformación completa entrega tres. Ya sabemos que elevar al cuadrado cerca de tres tiene una sensibilidad de seis. La transformación que precede al cuadrado cambia dos unidades por cada unidad de entrada. Por lo tanto, un movimiento diminuto de la entrada se amplifica primero por dos y después aproximadamente por seis. La sensibilidad conjunta es doce. Si probás con 1,001, el valor intermedio será 3,002 y el resultado 9,012004. La diferencia dividida por 0,001 vale 12,004. El cálculo experimental se acerca al doce previsto.

Acabamos de utilizar la regla de la cadena. Cuando una operación alimenta a la siguiente, las sensibilidades a lo largo de ese camino se multiplican, evaluadas en los valores que efectivamente tomó cada operación. Si la misma variable participa en varios caminos que se reúnen, las contribuciones de esos caminos se suman. Supongamos que además del cuadrado del ejemplo anterior agregamos tres veces el valor original. Esa segunda ruta aporta tres unidades de sensibilidad. El resultado conjunto tendrá una derivada de quince en la entrada uno. En redes con conexiones que se bifurcan, olvidar una de esas rutas puede producir un gradiente de tamaño correcto y contenido equivocado.

Volvamos a los nueve deslizadores. La derivada de la pérdida respecto de uno de ellos mientras los demás permanecen fijos se llama derivada parcial. Colocamos las nueve derivadas parciales en el mismo orden que los nueve parámetros. Esta lista ordenada recibe el nombre de gradiente de la pérdida respecto de los parámetros. Si cada coordenada tiene una interpretación distinta, el orden forma parte del contrato. Intercambiar por error la derivada de un sesgo con la de un peso puede pasar inadvertido durante varias pruebas en las que la entrada que acompaña a ese peso vale uno.

Nos falta una operación particular. ¿Qué sensibilidad tiene la ReLU? Si su entrada está bien por encima de cero, una variación pequeña se transmite sin modificación. La derivada vale uno. Si está por debajo de cero y el cambio es suficientemente pequeño, el resultado sigue siendo cero. La derivada vale cero. En el punto exacto de unión, al acercarnos desde la izquierda y desde la derecha aparecen dos pendientes distintas. La derivada ordinaria en ese punto carece de un valor único. Para nuestro programa vamos a elegir cero en la unión, una convención habitual. Este detalle va a ser importante cuando comparemos la derivada calculada por el programa con el experimento de mover deslizadores.

## 3.6. Una retropropagación completa, número por número

**Figura 32 · Retropropagación**

![En la ida calculamos el error. En la vuelta calculamos cuánto cambia si modificamos un peso.](graficos/32.svg)

En la ida calculamos el error. En la vuelta calculamos cuánto cambia si modificamos un peso.

Tomemos exclusivamente la última fila. Las entradas valen uno y uno. La etiqueta esperada es cero. Guardamos los dos resultados previos a la activación, que valen 1,8 y 0,8. Como ambos son positivos, las dos ReLU los conservan. El puntaje z vale cero, la probabilidad p vale medio y la pérdida vale aproximadamente 0,693147. Durante el recorrido hacia adelante calculamos todos estos valores. En el recorrido inverso vamos a preguntar cómo cambiaría la pérdida si variara cada cantidad intermedia. A este procedimiento organizado de cálculo de derivadas lo llamamos retropropagación.

Empecemos por la sensibilidad de la pérdida respecto del puntaje z. Hay dos transformaciones entre ese puntaje y la pérdida. Una sigmoide produce p y una función logarítmica evalúa la probabilidad de la clase correcta. La derivada de la sigmoide respecto de z es p multiplicada por uno menos p. Podés deducirla escribiendo la sigmoide como el recíproco de uno más la exponencial de menos z. Al derivar el recíproco aparece un signo negativo y el denominador al cuadrado. Al derivar la exponencial de menos z aparece otro signo negativo. Ambos se cancelan y queda la exponencial de menos z dividida por el cuadrado del denominador. Al reorganizar los factores obtenemos p por uno menos p.

Para la etiqueta cero la pérdida es menos el logaritmo de uno menos p. El logaritmo tiene como derivada el recíproco de su argumento. Al seguir la cadena obtenemos uno dividido por uno menos p. Multiplicamos por la sensibilidad de la sigmoide y se cancela el factor uno menos p. El resultado es p. Para la etiqueta uno la pérdida es menos el logaritmo de p. Su derivada respecto de p es menos uno dividido por p. Al multiplicar por la sensibilidad de la sigmoide obtenemos p menos uno. Podemos reunir ambas situaciones en una sola expresión, p menos t. A esta cantidad la vamos a llamar delta. La simplificación depende de haber elegido esta combinación concreta de salida y pérdida.

En nuestra fila, delta vale medio menos cero, o sea 0,5. Un pequeño aumento del puntaje final incrementaría la pérdida. En la salida tenemos tres controles. El peso u multiplica la activación de 1,8. Si incrementamos u una cantidad diminuta, el puntaje cambia en proporción a 1,8. Multiplicamos por delta y obtenemos una derivada de 0,9. El peso v multiplica 0,8, por lo que su derivada es 0,4. El sesgo k entra sumando directamente y su derivada es 0,5. Ya conocemos tres de las nueve coordenadas del gradiente.

Ahora respondamos la pregunta más importante. ¿Cuánto le importa a la pérdida la primera activación oculta? Para llegar a la salida esa activación se multiplica por u, que vale uno. La sensibilidad que le llega es 0,5 por uno, igual a 0,5. La segunda activación se multiplica por v, que vale menos uno. Le llega una sensibilidad de menos 0,5. El mismo error final le indica a una activación que convendría bajar y a la otra que convendría subir. La arquitectura de las conexiones contiene la información que necesitábamos para distinguir sus responsabilidades.

Ambas ReLU están activas. Multiplicamos por uno en cada camino y las sensibilidades se conservan. La primera unidad recibe dos entradas iguales a uno y un sesgo. Para los pesos a y b multiplicamos la sensibilidad de 0,5 por la entrada correspondiente. Para c la conservamos. Las tres derivadas valen 0,5. En la segunda unidad, las tres derivadas valen menos 0,5. Ahora sí podemos ordenar la fotografía completa.

| Parámetro | Valor inicial | Derivada de la pérdida | Valor con un paso de 0,1 |
|---|---:|---:|---:|
| a | 1 | 0,5 | 0,95 |
| b | 1 | 0,5 | 0,95 |
| c | −0,2 | 0,5 | −0,25 |
| d | 1 | −0,5 | 1,05 |
| e | 1 | −0,5 | 1,05 |
| f | −1,2 | −0,5 | −1,15 |
| u | 1 | 0,9 | 0,91 |
| v | −1 | 0,4 | −1,04 |
| k | −1 | 0,5 | −1,05 |

Para construir la última columna usamos descenso por gradiente. A cada parámetro anterior le restamos su derivada multiplicada por la tasa de aprendizaje, que elegimos igual a 0,1. Cuando la derivada es negativa, restar un valor negativo aumenta el parámetro. Es importante que todas las derivadas de este paso se calculen con los valores iniciales. Si modificás u apenas terminás de calcular su derivada y después lo utilizás para propagar la sensibilidad a la primera capa, mezclás dos versiones de la red. La cuenta de la tabla ya no describe ese procedimiento.

Hagamos otra pasada hacia adelante con los parámetros actualizados. La primera unidad entrega 0,95 más 0,95 menos 0,25, igual a 1,65. La segunda entrega 1,05 más 1,05 menos 1,15, igual a 0,95. En la salida calculamos 0,91 por 1,65 menos 1,04 por 0,95 menos 1,05. El puntaje es menos 0,5365. La probabilidad cae aproximadamente a 0,369 y la pérdida baja a 0,46045. El inspector deja de señalar la última tarjeta. Una sola corrección alcanzó para modificar la clasificación de esa fila.

Todavía falta revisar las otras. Tomá la entrada uno, cero, cuya etiqueta es uno. La primera unidad ahora entrega 0,70. La segunda permanece en cero porque 1,05 menos 1,15 es negativo. El puntaje de salida resulta 0,91 por 0,70 menos 1,05, igual a menos 0,413. Antes teníamos menos 0,2. Estamos más lejos de la alerta que necesitábamos. El descenso para un ejemplo puede perjudicar a otro que comparte los mismos parámetros. En la pantalla de laboratorio conviene mostrar las cuatro filas durante todo el recorrido. Si mirás solamente la tarjeta que estabas arreglando, es muy fácil terminar la demostración demasiado pronto.

## 3.7. Cuando cuatro ejemplos comparten los mismos pesos

Volvamos a la versión inicial de los nueve parámetros. Vamos a dejar de lado la última columna de la tabla anterior y comenzar una segunda historia de entrenamiento. En esta ocasión cada actualización va a considerar las cuatro tarjetas simultáneamente. Primero calculamos la pérdida de cada una manteniendo congelados los pesos. Después sumamos las cuatro pérdidas y dividimos el resultado por cuatro. Esta media aritmética será nuestro objetivo. Como la derivada de una suma es la suma de las derivadas y el factor un cuarto es constante, podemos promediar también los cuatro gradientes coordenada por coordenada.

Concentrémonos en el sesgo k. Su derivada para cada caso es delta. Para los dos ceros tenemos aproximadamente 0,269. Para la primera discrepancia tenemos 0,450 menos uno, alrededor de menos 0,550. Para la segunda discrepancia obtenemos el mismo número. Para los dos unos tenemos 0,5. Sumá estas cantidades y dividí por cuatro. Vas a obtener aproximadamente menos 0,083. El paso que favorecía a la última tarjeta pedía reducir el sesgo. El promedio de los cuatro casos pide aumentarlo ligeramente. Si trabajamos con los valores completos y tasa 0,1, k pasa de menos uno a aproximadamente menos 0,99173.

Hacé ahora el ejercicio con el peso u. La tarjeta de dos ceros produce una primera activación nula y por lo tanto carece de contribución directa a la derivada de u en ese punto. Las dos discrepancias aportan cada una aproximadamente menos 0,550 por 0,8, alrededor de menos 0,440. La última tarjeta aporta 0,9. Al combinar las cuatro contribuciones obtenemos una media cercana a 0,00507. Mirá qué fácil sería interpretar mal ese número. Un promedio pequeño puede aparecer porque todos los ejemplos ya tienen sensibilidades minúsculas o porque sensibilidades considerables de signos opuestos se están compensando. El diagnóstico requiere abrir la agregación y mirar las partes.

El conjunto de ejemplos utilizado para calcular una actualización recibe el nombre de lote, o batch. En esta segunda historia utilizamos el conjunto completo. Si tuviésemos cien mil comparaciones de pantallas y decidiéramos trabajar con lotes de cien, podríamos hacer mil actualizaciones para recorrerlas una vez, suponiendo que cada ejemplo aparezca exactamente una vez durante esa vuelta. Al recorrido completo se lo suele llamar época. Si cambiaras el tamaño del lote a mil, una época contendría cien actualizaciones. Mostrar «entrené diez épocas» sin indicar el tamaño del lote deja sin aclarar cuántas veces se modificaron los parámetros.

Usar lotes pequeños permite empezar a ajustar parámetros sin recorrer la colección completa y puede reducir la memoria necesaria para una pasada. También hace que la dirección obtenida dependa más de qué ejemplos cayeron juntos. Imaginá que ordenaste todas las comparaciones por producto y las últimas diez mil pertenecen al mismo componente. Los pasos finales pueden resultar demasiado sensibles a las particularidades de ese componente. Mezclar los ejemplos de entrenamiento suele ser útil en situaciones como esta. Cuando los datos tienen una dependencia temporal o forman secuencias, hay que cuidar qué grupos pueden moverse sin destruir la estructura del problema.

La retropropagación nos entrega derivadas. El optimizador decide cómo utilizarlas. Nuestro descenso hace un paso proporcional al gradiente actual. Una alternativa incorpora una media de direcciones anteriores para que el movimiento tenga memoria de la trayectoria reciente. El método conocido como momentum utiliza esa idea. Otro procedimiento, Adam, conserva estimaciones móviles de los gradientes y de sus cuadrados, aplica correcciones por la inicialización de esas estimaciones y utiliza la información para adaptar la escala de las actualizaciones por coordenada. Que una herramienta ofrezca una alternativa sofisticada todavía deja abierta la elección de la tasa de aprendizaje, la organización de los lotes y el momento de terminar.

Si querés guardar una ejecución y retomarla exactamente, esta diferencia se vuelve práctica. Para mostrar predicciones puede alcanzar con cargar la arquitectura, los parámetros entrenados y las transformaciones de entrada y salida, junto con cualquier otro estado necesario para inferencia. Para continuar un entrenamiento con Adam necesitás además conservar las estimaciones del optimizador, el número de paso y, según cómo hayas armado el experimento, la posición en los datos y los estados de los generadores aleatorios. A ese guardado de la ejecución se lo suele llamar checkpoint. Una aplicación que ofrece «Continuar entrenamiento» y reconstruye el optimizador desde cero puede producir una trayectoria nueva a partir de los mismos pesos.

## 3.8. Qué cambia cuando la red se vuelve profunda

Hagamos un viaje por una cadena de diez operaciones. Supongamos, para aislar el fenómeno, que cada una tiene una sensibilidad local de medio respecto de la anterior. Si la sensibilidad que llega desde la salida vale uno, al pasar por la primera operación hacia atrás tendremos medio. Al pasar por la segunda tendremos un cuarto. Después de diez multiplicaciones quedan aproximadamente 0,00098 unidades de la señal original. Si cada operación tuviera una sensibilidad de dos, después de los mismos diez pasos llegaríamos a 1.024. Una red real combina muchísimos caminos y matrices, pero estas cuentas ayudan a comprender las dificultades conocidas como desvanecimiento y explosión del gradiente.

En el primer escenario, las capas cercanas a la entrada podrían recibir instrucciones de cambio tan pequeñas que apenas progresen. En el segundo, una actualización puede alejar demasiado los parámetros y producir valores difíciles de representar numéricamente. En un panel de entrenamiento buscaría una vista por capa de la magnitud de los gradientes y otra de las activaciones. Si la última capa cambia con energía y las primeras permanecen inmóviles, tenemos una pista. También puede ocurrir que parte de la red se haya congelado deliberadamente o que una operación haya interrumpido el cálculo de las derivadas. El gráfico orienta la investigación. El código y los datos permiten distinguir las causas.

Probá una avería pequeña con nuestra red. Elegí para la segunda unidad pesos iguales a uno y un sesgo de menos tres. Incluso con dos unos la preactivación vale menos uno. Para las cuatro tarjetas la salida de esa ReLU es cero. La derivada elegida en esa región también vale cero. Como consecuencia, el entrenamiento por gradiente que implementamos entrega cero para d, e y f. El peso v recibe la multiplicación por una activación nula y tampoco cambia. Una parte entera de la red queda inactiva para esta colección. Acabamos de construir un caso en que la arquitectura dispone de dos unidades y el entrenamiento aprovecha una sola.

Otro problema aparece al iniciar dos unidades exactamente iguales, con los mismos pesos de entrada, sesgos y conexiones de salida. Si reciben los mismos ejemplos y aplicamos actualizaciones simétricas, pueden seguir siendo copias durante todo el entrenamiento. En nuestro ejemplo los dos pares de pesos de entrada empiezan iguales, pero los sesgos y los pesos de salida son distintos. Elegimos deliberadamente esos valores para escuchar las cuentas sin una calculadora. En redes grandes se utilizan procedimientos de inicialización que rompen simetrías y ajustan escalas teniendo en cuenta cuántas conexiones tiene una unidad y qué operaciones se van a aplicar.

Una estrategia arquitectónica especialmente fértil consiste en ofrecer un camino directo entre la entrada y la salida de un bloque. Imaginá que un bloque recibe una representación x y aprende una transformación F de esa representación. La salida combina x con F de x mediante una suma. Si F entrega cero, el bloque conserva la entrada. Cuando calculamos las sensibilidades aparece una contribución directa de la identidad además de la que atraviesa F. Esta estructura se conoce como conexión residual. Para poder sumar, las formas tienen que ser compatibles. Cuando cambia el número de dimensiones, algunos diseños transforman también el camino corto.

La conexión residual ayuda a entender por qué una arquitectura puede ser profunda y aun así tener rutas cortas para la información. También muestra que las dos ramas de una suma reciben contribuciones durante la retropropagación. En el capítulo de Transformers vas a volver a encontrar este diseño alrededor de operaciones de atención y de transformaciones que trabajan sobre cada posición. La existencia del camino corto facilita determinados entrenamientos, aunque las contribuciones todavía pueden cancelarse o amplificarse. Cuando leas una arquitectura, seguí la ruta más corta entre dos capas y después preguntate qué operación se combina con ella.

### Qué significa aprender características en una captura de pantalla

Imaginá una captura de 390 píxeles de ancho por 844 de alto con tres canales de color. Son 987.480 valores si conservamos una cifra por canal y posición. Conectar directamente cada valor con mil unidades de la primera capa requeriría 987.480.000 pesos, más los sesgos. Con valores de cuatro bytes por peso, solamente esa matriz ocuparía unos 3,95 gigabytes decimales. Todavía faltarían las demás capas, las activaciones y el estado necesario para entrenar. Una decisión de representación acaba de convertirse en una decisión de infraestructura.

Una capa convolucional permite reutilizar un conjunto de pesos en distintas posiciones espaciales. Imaginá una ventana de tres por tres píxeles que observa los tres canales de entrada. Un filtro tiene veintisiete pesos si utiliza todos esos valores, más un sesgo si lo incluimos. Aplicar el mismo filtro en muchos lugares produce un mapa de respuestas. Con treinta y dos filtros de ese tipo tendríamos 864 pesos y, en este ejemplo, 32 sesgos. La comparación con la matriz anterior ilustra el cambio de parametrización. Las dos operaciones tienen formas de salida y capacidades diferentes. Reutilizar pesos tampoco elimina el costo de evaluar cada ubicación.

¿Por qué podría ayudarnos el hecho de compartir pesos? El borde de un campo de texto puede aparecer arriba, abajo o en una ventana superpuesta. Un detector local aprendido en una posición puede resultar útil en otras. Al mismo tiempo, la ubicación importa para interpretar el producto. Un botón de cierre dentro de un diálogo y una cruz decorativa del encabezado pueden parecerse visualmente. Para evaluar un defecto funcional necesitaremos recuperar estructura, contexto o comportamiento. Si la duda era si el control responde al teclado y tenemos acceso a la aplicación, una prueba de interacción aporta evidencia que la captura carece de capacidad para ofrecer por sí sola.

## 3.9. Laboratorio de Ideas · Entrenar una red en TypeScript

Vamos a convertir la cuenta en un programa que puedas ejecutar en un archivo llamado `red.ts`. Los dos bloques siguientes pertenecen al mismo archivo y utilizan solamente operaciones de JavaScript y anotaciones de TypeScript. Para reproducir la ejecución usada en este capítulo podés utilizar Node.js 24 con `node red.ts`. Empezá por reconocer las tres responsabilidades. Analizar procesa una tarjeta y conserva sus resultados intermedios. Observar reúne varias tarjetas congelando los parámetros. Paso produce una versión nueva de los pesos. Esta separación hace posible inspeccionar cualquier instante sin volver a ejecutar todo el entrenamiento.

Hay una expresión que merece explicación antes de abrir el código. Para calcular la pérdida directamente a partir del puntaje utilizamos el máximo entre z y cero, le restamos z por la etiqueta y agregamos el logaritmo natural de uno más la exponencial de menos el valor absoluto de z. Es una reorganización algebraica de la pérdida que dedujimos antes. Para z positivo extraemos el factor exponencial dominante antes de tomar el logaritmo. Para z negativo podemos conservar la expresión con la exponencial pequeña. Así evitamos tomar el logaritmo de cero cuando el redondeo del equipo convierte una probabilidad extremadamente cercana a uno en un uno exacto. La función `Math.log1p` calcula el logaritmo de uno más su argumento con especial cuidado para cantidades pequeñas.

```ts
type Caso = readonly [number, number, number];

const casos: Caso[] = [
  [0, 0, 0],
  [1, 0, 1],
  [0, 1, 1],
  [1, 1, 0],
];

const inicio = [1, 1, -0.2, 1, 1, -1.2, 1, -1, -1];

function analizar(w: number[], [x, y, t]: Caso) {
  const [a, b, c, d, e, f, u, v, k] = w;
  const h1 = Math.max(0, a * x + b * y + c);
  const h2 = Math.max(0, d * x + e * y + f);
  const z = u * h1 + v * h2 + k;
  const p = 1 / (1 + Math.exp(-z));
  const perdida =
    Math.max(z, 0) - z * t + Math.log1p(Math.exp(-Math.abs(z)));

  const delta = p - t;
  const g1 = h1 > 0 ? delta * u : 0;
  const g2 = h2 > 0 ? delta * v : 0;
  const gradiente = [
    g1 * x, g1 * y, g1,
    g2 * x, g2 * y, g2,
    delta * h1, delta * h2, delta,
  ];
  return { h1, h2, z, p, perdida, gradiente };
}

function observar(w: number[], lote: Caso[]) {
  if (lote.length === 0) throw Error("Lote vacío");
  const filas = lote.map(caso => analizar(w, caso));
  const media = (valores: number[]) =>
    valores.reduce((s, v) => s + v, 0) / valores.length;
  const perdida = media(filas.map(fila => fila.perdida));
  const gradiente = w.map((_, j) =>
    media(filas.map(fila => fila.gradiente[j]))
  );
  return { filas, perdida, gradiente };
}

function paso(w: number[], lote: Caso[], tasa: number) {
  const { gradiente } = observar(w, lote);
  return w.map((valor, j) => valor - tasa * gradiente[j]);
}

function entrenar(cantidad: number, tasa: number) {
  const historia = [inicio.slice()];
  for (let i = 0; i < cantidad; i++) {
    historia.push(paso(historia[i], casos, tasa));
  }
  return historia;
}

const historia = entrenar(1000, 0.1);
for (const i of [0, 1, 10, 100, 1000]) {
  const { filas, perdida } = observar(historia[i], casos);
  console.log(i, perdida.toFixed(5), filas.map(fila => fila.p.toFixed(4)));
}
```

Cada posición de la historia guarda una colección de parámetros después de cierta cantidad de actualizaciones. La posición cero es la inicial. Con los cuatro casos, una actualización equivale a una época completa de nuestro experimento. Cuando compares tu consola con la tabla, mantené el orden de las entradas. Las dos columnas centrales coinciden porque la construcción inicial es simétrica al intercambiar diseño e implementación y el entrenamiento considera ambas tarjetas juntas.

| Pasos | Pérdida media | Ambos habilitados | Solo diseño | Solo implementación | Ambos deshabilitados |
|---|---:|---:|---:|---:|---:|
| 0 | 0,65067 | 0,2689 | 0,4502 | 0,4502 | 0,5000 |
| 1 | 0,64203 | 0,2706 | 0,4561 | 0,4561 | 0,4947 |
| 10 | 0,57361 | 0,2839 | 0,5074 | 0,5074 | 0,4531 |
| 100 | 0,37598 | 0,3754 | 0,6819 | 0,6819 | 0,2347 |
| 1.000 | 0,03413 | 0,0785 | 0,9797 | 0,9797 | 0,0138 |

Buscá la primera columna de predicciones en la fila cien. La tarjeta que empezó correctamente clasificada con 0,2689 ahora recibe 0,3754. La pérdida media siguió bajando y esa tarjeta se acercó a una equivocación. Después de mil pasos volvió a alejarse. Observá también que en el paso diez todas las clasificaciones ya son correctas con el umbral de medio. Si guardáramos solamente el contador de errores, perderíamos lo que ocurrió entre diez y mil. El entrenamiento continuó modificando la separación respecto del umbral sin cambiar las etiquetas elegidas entre esas tres fotografías.

### Una comprobación por otro camino

Supongamos que cometimos un error de signo en la retropropagación. Podría ocurrir que la red aprendiera de todos modos a través de las otras conexiones. Ver que el entrenamiento mejora proporciona evidencia favorable, pero conviene contrastar cada derivada con una medición independiente. Copiamos el vector de parámetros dos veces. En una copia aumentamos una coordenada en una cantidad h. En la otra reducimos esa misma coordenada en h. Medimos la diferencia de pérdida entre ambas versiones y dividimos por dos veces h, que es la separación entre los extremos. Esta aproximación se llama diferencia central.

```ts
function verificar(w: number[], lote: Caso[]) {
  const { gradiente } = observar(w, lote);
  const h = 0.00001;
  gradiente.forEach((calculada, j) => {
    const mas = w.slice();
    const menos = w.slice();
    mas[j] += h;
    menos[j] -= h;
    const medida = (
      observar(mas, lote).perdida - observar(menos, lote).perdida
    ) / (2 * h);
    if (!Number.isFinite(medida - calculada) ||
        Math.abs(medida - calculada) > 1e-6) {
      throw Error("Revisá el parámetro " + j);
    }
  });
}

verificar(inicio, casos);
verificar(inicio, [casos[3]]);
const final = observar(historia[1000], casos);
if (final.filas.some((fila, i) =>
  Number(fila.p >= 0.5) !== casos[i][2]
)) throw Error("Quedó una tarjeta mal clasificada");
```

El comprobador recorre las nueve posiciones y tolera una diferencia absoluta de una millonésima. Elegimos una configuración inicial alejada de las esquinas de las ReLU. Si la preactivación estuviera justo en cero, la medición central podría atravesar dos regiones con pendientes distintas y producir un valor diferente al elegido por convención. Reducir h indefinidamente tampoco mejora siempre el resultado. Cuando las dos pérdidas se vuelven casi indistinguibles para la precisión del equipo, su resta puede perder información significativa. Esta comprobación es extraordinariamente práctica en redes de juguete. En un modelo con millones de parámetros, medir dos pérdidas adicionales por coordenada puede ser demasiado costoso.

## 3.10. Del inspector de React a una evaluación de producto

**Figura 33 · Separar los datos para evaluar**

![Agrupá las variantes de un mismo caso antes de dividir el conjunto para evitar que el examen contenga copias.](graficos/33.svg)

Agrupá las variantes de un mismo caso antes de dividir el conjunto para evitar que el examen contenga copias.

En el inspector del capítulo II el padre conservaba el índice de la época y los hijos mostraban los resultados de la versión seleccionada. Conservemos esa decisión. El nuevo inspector tendrá dos selectores, uno para la posición de la historia y otro para la tarjeta. A partir de esos dos valores podés llamar a analizar para mostrar la fila elegida y a observar para mostrar el resultado conjunto. Mostrá los nueve parámetros en el orden del código. Al lado de cada uno colocá dos columnas, una para la derivada de la tarjeta y otra para el promedio. Permití que se elija una fila con teclado y mantené el nombre del parámetro visible cuando la tabla se apile en el celular.

La primera práctica consiste en adivinar el signo de la actualización antes de tocar el control. Elegí la última tarjeta y el sesgo de salida en el instante inicial. Preguntate si debería subir o bajar. Si mirás solo esa tarjeta, debería bajar porque la derivada es positiva. Si mirás el lote completo, debería subir porque la derivada media es negativa. Escribí en la interfaz qué objetivo alimenta el botón «Avanzar un paso». Una aplicación que dibuja la sensibilidad individual y mueve los pesos con la media necesita explicar esa diferencia. La persona que utiliza la herramienta tiene derecho a entender por qué la flecha y el movimiento parecen contradecirse.

Para la segunda práctica, copiá el programa, cambiá el sexto parámetro de menos 1,2 a menos tres y volvé a ejecutarlo. El comprobador final debería indicar que queda al menos una tarjeta mal clasificada. Ya conocemos la razón. La segunda unidad queda apagada para toda la colección. La salida depende de una sola activación rectificada seguida de una transformación afín y una sigmoide. El umbral sobre esa composición puede dar una decisión constante o separar mediante una frontera lineal en este dominio. Las cuatro esquinas exigen otra posibilidad. La prueba que antes confirmaba la solución ahora sirve para detectar una avería intencional.

La tercera práctica consiste en imaginar una demostración para una entrevista. Mostrás las cuatro filas bien resueltas y alguien pregunta cómo funcionaría el sistema con un botón de otra biblioteca. La respuesta exige distinguir dos problemas. Las cuatro tarjetas agotan todas las combinaciones de aquellos dos bits. Para esa función podemos verificar exhaustivamente la tabla. Queda por evaluar cómo obtenemos los bits a partir del diseño y de la implementación. En otra biblioteca podríamos extraer mal un estado, confundir una variante visual con una propiedad funcional o comparar dos historias con condiciones iniciales distintas. El éxito sobre las cuatro filas deja esa parte de la aplicación totalmente abierta.

Si el siguiente prototipo intentara inferir el estado visual desde capturas, armaría tres conjuntos de trabajo. El primero permitiría ajustar los parámetros. El segundo serviría para comparar configuraciones, elegir un umbral y decidir cuándo terminar. El tercero quedaría reservado para estimar el resultado de la solución elegida. Separaría por familias de componentes cuando la pregunta fuera qué sucede frente a familias nuevas. Una división aleatoria de capturas casi idénticas de la misma historia puede hacer que el examen se parezca demasiado a la práctica. Si la pregunta fuera qué ocurre después de un rediseño, una separación temporal ayudaría a estudiar ese cambio.

Durante el desarrollo observaría la pérdida de entrenamiento y la de validación en paralelo. Si la primera baja y la segunda empieza a subir de manera persistente, investigaría un posible sobreajuste. Una medida concreta consiste en conservar la versión que funcionó mejor en validación y detener la búsqueda cuando deja de mejorar según un criterio acordado. Otra familia de medidas modifica el objetivo para penalizar ciertas configuraciones de parámetros. También podemos generar variantes de entrada, siempre que conserven la etiqueta. En una prueba visual de contraste, alterar arbitrariamente el color podría cambiar justamente la propiedad que queremos evaluar. El conocimiento de diseño decide cuáles transformaciones son legítimas.

Antes de escribir «98 % de confianza» debajo de una captura, revisaría qué pasó con muchos ejemplos nuevos que recibieron puntuaciones cercanas a 0,98. Si alrededor del 98 % pertenecía a la clase positiva, tenemos una señal de calibración en esa región y para esa población. Si apenas acertamos en siete de cada diez, el indicador está exagerando la certeza empírica. También importa cuántos ejemplos había en ese intervalo. Un grupo de cuatro capturas ofrece poco fundamento para sostener una estimación tan fina. Podés tomar una decisión de producto más prudente y presentar la tarea pendiente de revisión con las dos evidencias visibles, sin una cifra que el equipo todavía no pudo justificar.

Volvé por última vez a la unidad cuarenta y tres. Nadie necesitó etiquetar su activación ideal. Durante la pasada hacia adelante guardamos los valores que explican cómo intervino en el cálculo. Durante la pasada inversa reunimos las sensibilidades de los caminos que llevan desde ella hasta la pérdida. El optimizador pudo usar esa información para ajustar sus parámetros. Lo que esa unidad puede aprender sigue dependiendo de la información que recibió. Si «ya pagué» y «todavía no pagué» llegan convertidos en la misma entrada, ni una retropropagación impecable puede devolvernos la diferencia perdida.

**¿Qué cambiarías en el Laboratorio de Ideas para que el inspector muestre dónde se perdió esa negación?** En el próximo capítulo vamos a seguir el viaje de las palabras desde el campo de texto de React hasta las unidades que recibe una red. La primera pregunta va a ser cuántas cosas distintas puede contar una computadora cuando le pedimos la longitud de una sola palabra.

## Lecturas para profundizar

- [Goodfellow, Bengio y Courville · Deep Feedforward Networks](https://www.deeplearningbook.org/contents/mlp.html). Releé el ejemplo de XOR y compará la representación intermedia con la de nuestras tarjetas.
- [Stanford CS231n · Backpropagation, Intuitions](https://cs231n.github.io/optimization-2/). Seguí las derivadas locales en una suma, una multiplicación y un nodo que alimenta varias rutas.
- [Google · Pérdida y regularización en regresión logística](https://developers.google.com/machine-learning/crash-course/logistic-regression/loss-regularization). Contrastá las penalizaciones para predicciones cercanas a cero y a uno.
- [Goodfellow, Bengio y Courville · Optimization for Training Deep Models](https://www.deeplearningbook.org/contents/optimization.html) y [Regularization for Deep Learning](https://www.deeplearningbook.org/contents/regularization.html). Para distinguir los problemas de optimización de los de generalización.
- [Kingma y Ba · Adam](https://arxiv.org/abs/1412.6980). Identificá las variables que conservarías al interrumpir una ejecución.
- [He y colaboradores · Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385). Seguí el camino corto de los bloques residuales.
- [Guo y colaboradores · On Calibration of Modern Neural Networks](https://arxiv.org/abs/1706.04599). Para evaluar si una puntuación merece aparecer como porcentaje de confianza en la interfaz.
