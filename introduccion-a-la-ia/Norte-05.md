# Capítulo V. ¿Qué significa que dos ideas estén cerca?

*Embeddings, espacios vectoriales y búsqueda semántica en un sistema de diseño*

## 5.1. La búsqueda que terminó en un componente duplicado

**Figura 37 · Del nombre al componente**

![Un identificador exacto y una descripción informal requieren estrategias de búsqueda complementarias.](graficos/37.svg)

Un identificador exacto y una descripción informal requieren estrategias de búsqueda complementarias.

A las nueve y cuarto de la mañana, Julia abre la biblioteca de componentes de un producto que acaba de heredar. Tiene que diseñar un campo para elegir la localidad de entrega. En el catálogo hay más de cuatro mil localidades y el problema aparece apenas intenta probar el formulario desde el teléfono. Si el cliente tiene que recorrer toda esa lista con el dedo, va a pasar la mañana buscando dónde vive. Julia se imagina una solución bastante concreta. Quiere que la persona escriba unas letras, vea cómo se achica la lista de opciones y elija una de las localidades que efectivamente cubre el servicio. En el buscador de la biblioteca escribe «lista que se filtra mientras escribo». Obtiene cero resultados.

Prueba con «desplegable», abre una historia de Storybook y encuentra un menú de acciones. El aspecto se parece bastante a lo que dibujó. Cuando toca una opción, en cambio, se ejecuta una acción inmediatamente. Prueba con «localidad» y encuentra un viejo formulario de facturación que tiene el mismo problema que quiere resolver. Después de veinte minutos decide que va a necesitar un componente nuevo. Lo llama LocalityPicker, documenta sus estados y abre una propuesta para incorporarlo. A la tarde, durante la revisión, otra desarrolladora le deja un comentario de una línea. «¿Probaste el Combobox con la variante de búsqueda remota?».

El componente existía desde hacía dos años. Tenía pruebas con teclado, soporte para lectores de pantalla, manejo de respuestas tardías y un caso documentado para listados de más de diez mil elementos. En la descripción figuraba «Editable combobox with asynchronous suggestions and constrained selection». Julia describió la experiencia que necesitaba, mientras que la biblioteca estaba redactada con el vocabulario técnico de quienes habían construido la solución. Entre ambos textos había una relación muy útil para el proyecto y muy poca coincidencia literal. La consecuencia de ese desencuentro podría haber sido mantener durante años dos implementaciones de una interacción particularmente delicada.

Vamos a trabajar con esa biblioteca ficticia durante todo el capítulo. Si alguna vez buscaste un patrón en Figma y terminaste reconstruyéndolo porque nadie se acordaba de cómo se llamaba, ya conocés la parte humana del problema. Nuestro trabajo ahora consiste en construir un procedimiento que permita encontrar una implementación existente a partir de una descripción escrita por alguien que todavía desconoce su nombre. Queremos poder medir cuándo ese procedimiento ayuda, reconocer cuándo está confundiendo componentes peligrosamente parecidos y decidir qué presentar en una pantalla que probablemente tenga espacio para tres sugerencias.

Antes de elegir una tecnología, prepará mentalmente tres consultas. La primera es «Combobox». La segunda es «necesito elegir una dirección entre resultados que llegan del servidor». La tercera es «quiero escribir cualquier dirección aunque no esté en la lista». En la primera, el nombre exacto es una pista extraordinaria. En la segunda importa la relación entre una tarea y una implementación. En la tercera, una cláusula corta cambia el contrato de interacción. Un sistema que encuentre el mismo componente con la misma variante para los tres pedidos puede haber reconocido muy bien el tema general y, sin embargo, haber fallado justo en la distinción que determina si una persona podrá completar el formulario.

¿En qué sentido se parecen dos cosas? Si organizás los componentes por su silueta en una captura de pantalla, el menú y el selector pueden terminar juntos. Si los organizás por la interacción que permiten, el selector quizá quede más cerca de un grupo de botones de radio, porque en ambos casos la persona está eligiendo un valor. Si los organizás por sus dependencias de código, tal vez ambos estén lejos y el menú comparta la mayor parte de su implementación con una ayuda flotante. Cada organización responde una pregunta diferente. Cuando alguien te diga que un modelo captura el significado, pedile que te muestre qué relaciones aprendió a conservar y en qué tarea las midió.

En el capítulo anterior llegamos a representar una secuencia de texto mediante identificadores. Ahora vamos a construir una segunda representación sobre la que tenga sentido calcular distancias, orientaciones y vecindades. Usaremos la palabra *embedding* para una representación de un objeto en un espacio numérico que busca conservar relaciones útiles. En los sistemas que nos interesan esas relaciones se aprenden habitualmente a partir de datos. Primero vamos a fabricar una representación a mano. Es una decisión didáctica parecida a implementar un filtro con un arreglo de JavaScript antes de delegar el trabajo en un motor de búsqueda. Tener todos los valores a la vista te permite distinguir un error de aritmética de un error en la manera de formular el problema.

Hacé una primera predicción antes de seguir. Si reemplazáramos el buscador por una lista de sinónimos que asocie «desplegable» con «Combobox», ¿cuál de las tres consultas resolveríamos? Probablemente mejoraríamos la búsqueda de algunas personas que usan esa palabra, pero ninguna de nuestras tres consultas la contiene. Acabamos de obtener una pequeña lección de evaluación. Una mejora que suena convincente puede tener un efecto nulo en el conjunto de situaciones que nos propusimos resolver. Guardá las tres consultas. Volveremos a ellas después de aprender a calcular qué tan cerca están dos representaciones.

## 5.2. Construir un espacio donde comparar tenga sentido

En una hoja cuadriculada escribí cuatro nombres de componentes, uno debajo del otro. Elegí Combobox, Select, SearchField y ActionMenu. Al lado dibujá una columna para cada uno de esos nombres, en el mismo orden. Marcá con un uno la columna que coincide con el nombre de la fila y completá las demás con ceros. Si estás escuchando, imaginá cuatro interruptores alineados y una regla que permite encender solamente uno a la vez. Cada componente tiene su propio interruptor. Acabamos de construir una representación que en aprendizaje automático suele llamarse *one-hot*.

| Componente | Combobox | Select | SearchField | ActionMenu |
|---|---:|---:|---:|---:|
| Combobox | 1 | 0 | 0 | 0 |
| Select | 0 | 1 | 0 | 0 |
| SearchField | 0 | 0 | 1 | 0 |
| ActionMenu | 0 | 0 | 0 | 1 |

Leé la primera fila como una lista ordenada. Uno, cero, cero, cero. Esa lista es un vector de cuatro componentes. La palabra «dimensión» identifica, en este ejemplo, cada una de las cuatro posiciones independientes que podemos utilizar para expresar un valor. Si intercambiamos dos columnas en toda la tabla y conservamos los nombres correspondientes, la identidad de los objetos sigue siendo recuperable. Si intercambiamos las columnas en una sola fila, el dato puede pasar a describir otra cosa. Esta observación, tan simple en una tabla de cuatro elementos, va a reaparecer cuando migremos una colección de varios millones de documentos a un modelo nuevo.

Intentemos medir la separación entre dos filas. Al pasar de Combobox a Select tenemos que apagar el primer interruptor y encender el segundo. Al pasar de Combobox a ActionMenu también tenemos que apagar uno y encender otro. Cualquier par de elementos distintos exige exactamente dos cambios. La representación conserva muy bien la identidad, pero trata a todos los demás componentes como vecinos igualmente diferentes. Si la biblioteca tuviera cincuenta mil componentes, cada fila tendría cincuenta mil posiciones y solamente una de ellas estaría ocupada. A una representación con gran proporción de ceros se la llama dispersa. Podemos almacenarla indicando solamente dónde quedaron los valores distintos de cero.

Probemos otra idea. En vez de utilizar una columna por componente, armemos una columna por palabra de las descripciones. Supongamos que tenemos un vocabulario diminuto formado por «escribir», «elegir», «lista» y «acción». Para el documento «escribir para elegir de una lista» anotamos uno, uno, uno, cero. Para «elegir de una lista» anotamos cero, uno, uno, cero. Para «ejecutar una acción» anotamos cero, cero, cero, uno. Hay palabras que ignoramos porque no entraron en nuestro vocabulario. Ya podemos observar que los dos primeros documentos comparten dos posiciones activas, mientras que el tercero queda separado.

Esta representación se conoce como bolsa de palabras cuando conservamos las ocurrencias de los términos y prescindimos del orden en que aparecieron. Es fácil de inspeccionar. Si un documento obtuvo una coincidencia, podemos señalar la palabra exacta que la produjo. También resulta fácil encontrar límites. «Permitir escribir sin elegir» y «permitir elegir sin escribir» contienen las mismas palabras con las mismas frecuencias. Sin embargo, para quien implementa el formulario, los dos contratos pueden significar comportamientos muy diferentes. Una posible mejora consiste en agregar secuencias de términos contiguos. Entonces «sin elegir» ocupa una posición distinta de «sin escribir». El vocabulario crece y aparecen nuevas oportunidades de coincidencia.

En una biblioteca real algunas palabras están tan presentes que resultan poco informativas. Si todos los documentos contienen «componente», encontrar ese término en una consulta nos ayuda bastante poco a decidir cuál mostrar primero. «Virtualización», en cambio, puede aparecer en unos pocos artículos especializados. Los métodos de recuperación léxica pueden ponderar la frecuencia de un término en un documento junto con la cantidad de documentos de la colección que lo contienen. En la familia TF-IDF, una parte del peso corresponde a la frecuencia local y otra parte a la frecuencia documental inversa. Hay distintas convenciones para normalizar los valores, suavizar los extremos y evitar que los documentos extensos ganen por acumulación.

Pensá en una biblioteca de cien documentos. Si una palabra está en los cien, el cociente entre el número total y el número de documentos que la contienen es uno. Si otra palabra aparece en dos documentos, ese cociente es cincuenta. Una versión sencilla de la frecuencia inversa toma el logaritmo de ese cociente. El logaritmo de uno es cero y el de cincuenta es positivo. La operación comprime diferencias muy grandes y permite darle más importancia a un indicio que aparece en pocos lugares. El mecanismo es útil hasta que la palabra rara es un error de escritura o un identificador irrelevante copiado por casualidad. La rareza es una pista estadística cuyo valor depende de la tarea.

Todavía nos falta resolver la consulta de Julia escrita en castellano frente a la documentación en inglés. Podríamos mantener traducciones, extraer propiedades de las historias de Storybook o aprender a partir de ejemplos qué textos conviene acercar. Vamos a comenzar por la segunda opción. Leemos cada implementación y anotamos dos cantidades didácticas. La primera indica el peso que tiene la escritura de texto en la interacción. La segunda indica el peso que tiene elegir una opción. Son puntuaciones inventadas para poder calcular con lápiz. A partir de acá vamos a observar lo que cambia cuando la geometría empieza a formar parte de la decisión del producto.

## 5.3. Una tarde con dos ejes, tres candidatos y una decisión de diseño

**Figura 38 · Comparar por dirección**

![La consulta (3, 4) y Combobox (6, 8) apuntan en la misma dirección. Select está más cerca en distancia euclídea.](graficos/38.svg)

La consulta (3, 4) y Combobox (6, 8) apuntan en la misma dirección. Select está más cerca en distancia euclídea.

Dibujá una línea horizontal que crezca hacia la derecha y otra vertical que crezca hacia arriba. El punto donde se cruzan representa el origen. Sobre la horizontal medimos escritura y sobre la vertical medimos selección. Nuestra consulta de ejemplo tiene tres unidades de escritura y cuatro de selección. Para ubicarla avanzá tres casilleros a la derecha y cuatro hacia arriba. Marcá ese punto con la letra Q, por *query*, que en inglés significa consulta. Ahora imaginá una flecha que parte del origen y termina en Q. Podemos interpretar las dos coordenadas como una posición o como el desplazamiento necesario para llegar hasta ella desde el origen.

Tenemos tres candidatos. Una historia extensa de Combobox recibió seis unidades de escritura y ocho de selección. Una variante de Select recibió cero y cuatro. Una historia de SearchField recibió cuatro y cero. Las unidades podrían proceder, por ejemplo, de contar cuántas veces encontramos determinados indicadores de interacción durante una inspección. Una historia extensa podría repetir varias veces una propiedad que otra muestra una sola vez. Guardá ese detalle porque va a decidir qué medida nos resulta más apropiada.

| Objeto | Escritura | Selección |
|---|---:|---:|
| Consulta Q | 3 | 4 |
| Combobox | 6 | 8 |
| Select | 0 | 4 |
| SearchField | 4 | 0 |

Empecemos por la longitud de la flecha Q. La línea horizontal y la vertical forman un ángulo recto. Si completamos el triángulo, el teorema de Pitágoras permite calcular el lado inclinado. Tres al cuadrado es nueve. Cuatro al cuadrado es dieciséis. Sumamos nueve y dieciséis y obtenemos veinticinco. La raíz cuadrada de veinticinco es cinco. A esa longitud se la conoce como norma euclídea o norma dos. Para Combobox hacemos seis al cuadrado más ocho al cuadrado. Obtenemos cien y su raíz es diez. El vector de Combobox tiene el doble de longitud y apunta exactamente en la misma dirección que la consulta.

La distancia euclídea entre dos puntos se obtiene calculando la longitud del desplazamiento que conecta uno con el otro. Para ir de Q a Combobox debemos avanzar tres unidades en horizontal y cuatro en vertical. La distancia es cinco. Para ir de Q a Select necesitamos retroceder tres unidades en horizontal y quedarnos a la misma altura. La distancia es tres. Para ir de Q a SearchField avanzamos una unidad y bajamos cuatro. La distancia es la raíz de diecisiete, aproximadamente cuatro coma doce. Si ordenamos los resultados de menor a mayor distancia, Select aparece primero y Combobox queda último.

Ahora calculemos el producto escalar. Multiplicamos las primeras coordenadas entre sí, hacemos lo mismo con las segundas y sumamos ambos productos. Para Q y Combobox obtenemos tres por seis más cuatro por ocho. Dieciocho más treinta y dos da cincuenta. Para Q y Select obtenemos dieciséis. Para Q y SearchField obtenemos doce. Si queremos priorizar el mayor producto escalar, Combobox pasa del último al primer lugar. Los datos son idénticos. La operación que decidimos utilizar cambió la respuesta que vería la persona.

El producto escalar se puede expresar también como la multiplicación de las longitudes por el coseno del ángulo entre las flechas. Si dividimos el producto escalar por ambas longitudes, queda una medida de orientación. En nuestro ejemplo, la similitud coseno entre Q y Combobox es cincuenta dividido por cinco por diez, es decir, uno. Entre Q y Select es dieciséis dividido por veinte, o sea cero coma ocho. Para SearchField es doce dividido por veinte, cero coma seis. La coincidencia de orientación favorece a Combobox porque nuestra relación de tres partes de escritura por cuatro de selección se conserva en seis partes por ocho.

| Candidato | Distancia euclídea | Producto escalar | Similitud coseno |
|---|---:|---:|---:|
| Combobox | 5 | 50 | 1 |
| Select | 3 | 16 | 0,8 |
| SearchField | 4,12 aprox. | 12 | 0,6 |

¿Significa esto que siempre conviene usar el coseno? Agreguemos un cuarto documento con cero unidades de escritura y cien de selección. Su producto escalar con Q es cuatrocientos. Su similitud coseno sigue siendo cero coma ocho. Si la longitud refleja repeticiones accidentales de una historia, conservarla podría distorsionar la búsqueda. Si el entrenamiento del modelo utiliza esa magnitud como una señal útil para ordenar resultados, eliminarla puede producir una pérdida. Antes de elegir una métrica conviene conocer cómo se entrenó el modelo y contrastar la decisión con ejemplos propios.

Normalizar un vector a longitud uno significa dividir cada componente por la norma del vector original. Q se convierte en cero coma seis y cero coma ocho. Si normalizamos Combobox, obtenemos exactamente los mismos dos números. En vectores de longitud uno, el producto escalar coincide con el coseno. Además, la distancia euclídea al cuadrado es dos menos dos veces ese producto escalar. Podés comprobarlo desarrollando el cuadrado de las diferencias. Los cuadrados de los valores del primer vector suman uno, los del segundo suman otro uno y los términos cruzados restan dos veces el producto. Así se explica por qué algunos motores pueden usar una operación diferente y conservar el mismo orden cuando todos los vectores están normalizados.

Te dejo un caso límite resuelto. Si una consulta no contiene ningún indicador conocido, nuestro pequeño extractor podría devolver cero y cero. La longitud resulta cero y la división necesaria para calcular el coseno queda indefinida. La interfaz necesita una conducta específica. Podría solicitar una descripción más precisa u ofrecer una búsqueda por nombre. Si reemplazás automáticamente el resultado por cero, estás mezclando dos situaciones distintas. Una comparación válida entre vectores perpendiculares también puede dar cero. La primera situación indica que faltaba una representación utilizable. La segunda indica que dos representaciones válidas quedaron en direcciones perpendiculares según el espacio que construimos.

## 5.4. De elegir los ejes a aprender una geometría

Nuestro experimento de dos dimensiones tiene un costo considerable. Alguien tuvo que leer cada componente y decidir qué contaba como evidencia de escritura o de selección. Si el catálogo incluye mapas interactivos, visores de documentos, editores de fechas, reproductores y gráficos financieros, esos dos ejes van a resultar insuficientes. Podríamos incorporar más dimensiones manualmente, pero tendríamos que revisar las anteriores cada vez que descubramos una propiedad nueva. Existe otra posibilidad. Podemos proporcionar ejemplos de relaciones que nos interesa conservar y dejar que el entrenamiento ajuste las representaciones internas para favorecer esas relaciones.

Imaginá una colección de frases escritas por equipos de diseño durante varios años. En ciertas posiciones aparece «abrir el diálogo». En otras encontramos «mostrar el modal». También aparecen instrucciones como «cerrar el diálogo con Escape», «cerrar el modal con Escape», «devolver el foco al botón que abrió el diálogo» y «devolver el foco al botón que abrió el modal». Incluso si las palabras diálogo y modal jamás aparecieran juntas, sus entornos podrían presentar regularidades compartidas. La hipótesis distribucional sugiere que observar los contextos en los que aparecen las expresiones puede enseñarnos algo sobre sus relaciones de significado.

Una manera histórica de trabajar con esta idea consistió en construir tablas de coocurrencias. Elegimos una ventana alrededor de cada palabra y contamos qué términos suelen aparecer dentro de esa ventana. La fila de diálogo podría acumular observaciones relacionadas con foco, abrir, cerrar y Escape. La fila de modal podría presentar un patrón parecido. Una ventana muy pequeña destaca ciertas relaciones locales. Una ventana amplia puede recoger temas generales del documento. Si usáramos toda la guía como un único contexto, botones y cuadros de diálogo se asociarían por compartir producto aunque las interacciones que ofrecen sean distintas.

Los trabajos conocidos como Word2Vec propusieron formas eficientes de aprender representaciones mediante tareas predictivas. En una de ellas, llamada Skip-gram, una palabra central sirve para intentar predecir términos de su entorno. En otra, llamada CBOW, el contexto permite intentar predecir la palabra central. GloVe explora una formulación basada en estadísticas globales de coocurrencia y relaciones entre sus frecuencias. Estos enfoques históricos permiten reconocer dos ingredientes que siguen siendo relevantes. Necesitamos observaciones que contengan regularidades aprovechables y un objetivo matemático que transforme esas regularidades en presión sobre los parámetros del modelo.

Ahora vamos a hacer una actualización completa con dos números. Supongamos que la consulta de Julia empieza representada por uno y uno. El documento que queremos recuperar tiene el vector uno y cero. Un documento que parece relacionado pero resuelve otro problema tiene el vector cero y uno. Dejaremos fijos los dos documentos y modificaremos solamente la consulta. En un modelo entrenable real, esa consulta sería el resultado de una función compartida con muchos otros ejemplos y las actualizaciones tendrían efectos sobre ellos. Acá estamos aislando una sola operación para poder verla.

Calculamos el producto escalar de la consulta con cada documento. Ambos dan uno. Queremos construir una distribución que reparta el peso disponible entre los dos candidatos. Aplicamos la función exponencial a cada puntuación y dividimos cada resultado por la suma de ambas exponenciales. Esta transformación se llama softmax. Como las puntuaciones empatan, cada candidato recibe la mitad. La pérdida para el candidato que consideramos correcto será el logaritmo natural de su peso con el signo invertido. Para cero coma cinco obtenemos aproximadamente cero coma sesenta y nueve.

En este ejemplo concreto, la derivada de la pérdida respecto de la primera coordenada de la consulta es menos cero coma cinco y respecto de la segunda es más cero coma cinco. Podemos entender el resultado observando que la primera coordenada controla directamente la puntuación del documento deseado, mientras que la segunda controla la del competidor. Si damos un paso de descenso con una tasa de aprendizaje de cero coma cuatro, restamos la tasa multiplicada por cada derivada. La consulta pasa de uno y uno a uno coma dos y cero coma ocho. Volvemos a calcular las exponenciales y ahora el documento deseado recibe aproximadamente cero coma cinco nueve nueve. La pérdida baja a cerca de cero coma cincuenta y uno.

En términos geométricos, una observación etiquetada acabó de modificar el lugar que ocupa una consulta respecto de dos documentos. En aprendizaje contrastivo utilizamos información sobre pares que deberían coincidir y alternativas que deberían quedar peor posicionadas. Un negativo difícil es una alternativa suficientemente parecida como para que el modelo necesite aprender una distinción útil. Para Julia, una historia de Combobox que permite guardar texto arbitrario puede ser un negativo mucho más instructivo que un botón de cerrar sesión cuando la tarea exige elegir una localidad reconocida.

Hay que tratar esas etiquetas con criterio. Si la biblioteca ofrece dos componentes válidos, marcar uno como incorrecto simplemente porque nadie lo eligió durante una sesión de prueba puede enseñar una preferencia accidental. Incluso una colección de clics auténticos refleja la posición de los resultados, el conocimiento previo del equipo y la facilidad para reconocer un nombre. Un clic en el primer elemento podría significar que estaba bien ubicado o que la persona se cansó de buscar. Cuando diseñás la instrumentación del producto también estás condicionando qué observaciones podrán utilizarse después para mejorar sus representaciones.

## 5.5. El vector de una pieza, el de una oración y el de un componente

Vamos a seguir la vida de una palabra concreta. Imaginá que Julia escribe «quiero una tabla con filtros» y unos minutos después consulta «necesito consultar una tabla de la base de datos». Para simplificar, supongamos que el tokenizador entrega la misma pieza para tabla en ambas secuencias. Un modelo puede disponer de una matriz de embeddings de entrada. Cada fila contiene la representación inicial correspondiente a un identificador del vocabulario. Si ese identificador coincide, la búsqueda de la fila devuelve los mismos números. Todavía tenemos que incorporar información sobre el resto de la frase para distinguir qué sentido está tomando la expresión.

La matriz es una colección rectangular de números organizada en filas y columnas. Si tenemos un vocabulario hipotético de cuarenta mil piezas y elegimos una representación de doscientas cincuenta y seis dimensiones para cada una, la tabla contiene diez millones doscientos cuarenta mil valores. Para recuperar la representación inicial de una pieza alcanza con consultar su fila. Desde el punto de vista algebraico, podríamos multiplicar un vector one-hot por la matriz y nos quedaría exactamente esa fila. Desde el punto de vista de la implementación, buscar el índice directamente evita fabricar y recorrer una lista enorme de ceros.

Después de procesar la secuencia, muchas arquitecturas producen una representación distinta para cada posición. Una posición puede incorporar información de otras posiciones accesibles de acuerdo con la arquitectura. En un codificador bidireccional, por ejemplo, una palabra puede aprovechar el texto anterior y posterior dentro de la entrada suministrada. En un generador causal, la posición actual tiene restricciones sobre qué parte de la secuencia puede consultar. En el capítulo siguiente vamos a estudiar el mecanismo de atención que participa en esa combinación. Por ahora alcanza con distinguir la fila inicial de la tabla de entrada de una representación que ya fue transformada en contexto.

Si tenemos diez posiciones y cada una termina representada por un vector de cuatro dimensiones, al final disponemos de diez filas de cuatro números. Sin embargo, nuestro buscador quiere comparar una consulta completa con una historia completa de Storybook. Necesitamos decidir cómo obtenemos una representación por texto. Una familia de operaciones para combinar posiciones se conoce como *pooling*. Podemos promediar posiciones válidas, utilizar una posición especial preparada durante el entrenamiento o aplicar un mecanismo aprendido de agregación. La elección tiene que ser compatible con el modelo que usamos y con la tarea para la que fue ajustado.

Hagamos una prueba numérica. Tenemos tres posiciones válidas con los valores dos y cero, cuatro y tres, cero y tres. La suma por coordenada da seis y seis. Al dividir por tres obtenemos dos y dos. Ahora queremos procesar la frase en un lote junto con una secuencia más larga. Para completar cinco posiciones agregamos dos posiciones de relleno. Si ambas fueran cero y cero y dividiéramos por cinco, obtendríamos uno coma dos y uno coma dos. Conservamos la dirección en este caso particular, aunque modificamos la magnitud. Un producto escalar sin normalización puede cambiar a causa de ese error.

Las representaciones de relleno después de las transformaciones internas tampoco tienen por qué ser nulas. Si por error agregamos dos filas con cinco y cero, el promedio de las cinco posiciones termina en tres coma dos y uno coma dos. Ahora cambió también la orientación. Una máscara señala qué posiciones corresponden a datos válidos y cuáles cumplen una función de relleno. Un promedio enmascarado suma solamente las posiciones que interesan y divide por la cantidad correspondiente. Un buen ensayo de integración consiste en codificar la misma frase sola y acompañada de textos de distintas longitudes. Bajo condiciones equivalentes esperaríamos resultados compatibles dentro de una tolerancia numérica razonable.

Obtener un solo vector por frase sigue dejando abierta una pregunta. ¿Esa representación funciona bien para comparar frases independientes? Un modelo entrenado para una tarea de predicción de palabras puede producir estados internos muy útiles sin que sus promedios organicen las oraciones de la manera que necesita un buscador. Trabajos como Sentence-BERT estudiaron el entrenamiento de representaciones de oraciones que se pudieran calcular por separado y comparar de forma eficiente. Esa separación permite preparar los vectores del catálogo antes de que aparezca la próxima consulta.

Con la biblioteca de Julia tenemos otra particularidad. Las consultas son cortas, coloquiales y a veces incompletas. Los documentos pueden incluir una descripción técnica, propiedades, restricciones de interacción y ejemplos. Algunos modelos de recuperación distinguen el papel de la consulta del papel del documento mediante instrucciones, prefijos o rutas de codificación diferentes. Si el modelo espera esa distinción, hay que conservarla al preparar el índice y al consultar. Podemos incluso utilizar dos codificadores diferentes cuando fueron entrenados para producir representaciones compatibles. El hecho de que dos salidas tengan la misma longitud solamente nos dice que la aritmética cabe en los mismos arreglos.

Para terminar, imaginá que convertimos las cuarenta historias de un componente en una única cadena enorme y la entregamos al codificador. Si se corta la entrada antes de la historia que explica cómo impedir valores libres, perdemos justamente el detalle por el que Julia pregunta. Si todo entra pero agregamos indiscriminadamente controles para tareas diferentes, la representación puede perder especificidad. Por eso nuestro próximo experimento va a utilizar una historia por variante y va a conservar aparte las propiedades que deben cumplirse de manera estricta. Esta decisión está a mitad de camino entre la arquitectura de información y el diseño de un índice.

## 5.6. El primer buscador que podés desarmar desde el frontend

Vamos a construir una búsqueda pequeña en TypeScript. Para poder revisar cada cálculo usaremos los mismos dos ejes y los mismos números del ejercicio anterior. Los vectores están escritos a mano. Esta práctica verifica la comparación, las restricciones y el ordenamiento. La calidad de un codificador real requiere un experimento posterior con textos nuevos. Si estás escuchando, acompañá la lectura imaginando cuatro fichas. Cada una lleva un identificador, una descripción de la interacción, una posición en el plano y una indicación sobre si acepta valores libres.

La primera operación será validar la entrada. Una lista de dimensión cero, un número infinito y un vector cuya magnitud sea nula deben recibir un tratamiento explícito. El ejemplo usa la función Math.hypot para calcular longitudes de vectores de tamaño moderado. También divide cada coordenada por la longitud antes de multiplicar, lo que evita formar directamente el producto de dos magnitudes potencialmente grandes. El código rechaza longitudes que quedan fuera del rango numérico representable. Nuestro objetivo es tener un contrato fácil de probar en una práctica de escritorio.

```ts
type Vector = readonly number[]
type Ficha = {
  id: string
  titulo: string
  vector: Vector
  aceptaLibre: boolean
}

function normalizar(v: Vector): number[] {
  if (!v.length || !v.every(Number.isFinite)) {
    throw new Error("Coordenadas inválidas")
  }
  const longitud = Math.hypot(...v)
  if (!longitud || !Number.isFinite(longitud)) {
    throw new Error("Longitud inválida")
  }
  return v.map(x => x / longitud)
}

function coseno(a: Vector, b: Vector): number {
  if (a.length !== b.length) {
    throw new Error("Dimensiones incompatibles")
  }
  const u = normalizar(a)
  const v = normalizar(b)
  return u.reduce((suma, x, i) => suma + x * v[i]!, 0)
}
```

Ahora declaramos la colección. Una variante libre y una variante restringida de Combobox reciben exactamente la misma representación. Esta elección parece extraña al principio, pero nos permite aislar una limitación real. Una representación puede conservar muy bien la semejanza general y quedarse corta al distinguir una restricción específica que el sistema ya conoce por otra fuente. En este catálogo de juguete asumimos que una persona verificó las propiedades de cada historia. En un producto podríamos extraer parte de ese contrato mediante pruebas y metadatos revisados.

```ts
const fichas: Ficha[] = [
  {id: "c1", titulo: "Combobox libre",
   vector: [6, 8], aceptaLibre: true},
  {id: "c2", titulo: "Combobox restringido",
   vector: [6, 8], aceptaLibre: false},
  {id: "s1", titulo: "Select",
   vector: [0, 4], aceptaLibre: false},
  {id: "t1", titulo: "Campo de búsqueda",
   vector: [4, 0], aceptaLibre: true}
]

function buscar(
  consulta: Vector, datos: Ficha[],
  libre?: boolean, k = 3
) {
  if (!Number.isInteger(k) || k < 1) {
    throw new Error("Cantidad inválida")
  }
  normalizar(consulta)
  return datos
    .filter(f => libre === undefined || f.aceptaLibre === libre)
    .map(f => ({...f, puntaje: coseno(consulta, f.vector)}))
    .sort((a, b) =>
      b.puntaje - a.puntaje ||
      (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    .slice(0, k)
}
```

En esta función la ausencia de una preferencia, representada por undefined, tiene consecuencias diferentes del valor falso. Cuando omitimos la restricción aparecen ambas variantes. Cuando especificamos falso, solamente consideramos historias que exigen valores reconocidos. El ordenamiento compara primero los puntajes de mayor a menor y, si coinciden, utiliza el identificador como criterio estable. Para que ese desempate tenga sentido asumimos que los identificadores son únicos. La elección del identificador permite reproducir una prueba, aunque un quinto componente con mejor documentación podría merecer prioridad según un criterio editorial diferente.

Ejecutá mentalmente la consulta tres y cuatro sin restricciones. En primer lugar queda c1, después c2 y finalmente s1. Las dos primeras historias empatan en similitud y el identificador decide cuál se ve antes. Ahora repetí la búsqueda con la condición de que solamente se puedan elegir localidades existentes. Quedan c2 y s1. El sistema ofrece dos resultados aunque habíamos solicitado hasta tres. Inventar un tercero para llenar la pantalla implicaría violar el contrato. La vista puede explicar que se encontraron dos variantes compatibles y permitir que Julia inspeccione la decisión que recortó la lista.

¿Por qué realizamos el filtro antes de tomar los primeros resultados? Probá recuperar un único resultado sin restricciones y recién entonces descartar variantes libres. El buscador elegiría c1 y la interfaz quedaría vacía. Mientras tanto, c2 tendría exactamente la misma similitud y cumpliría las condiciones. Este error se vuelve difícil de detectar cuando la recuperación ocurre en un servicio independiente que devuelve una lista ya recortada. Si tus filtros forman parte de la tarea, tenés que entender en qué momento se aplican y cuántos candidatos sobreviven antes de decidir que la búsqueda no encontró nada.

En React, yo empezaría con una vista de dos controles deslizantes y una elección de tres estados para la condición de texto libre. El componente padre conserva los dos números y la condición. Los controles reciben los valores y comunican cambios. La lista se calcula a partir de esos datos durante el renderizado, evitando guardar una copia adicional del resultado que pudiera quedar desactualizada. Cuando ambos controles valen cero, el padre muestra una indicación para mover al menos uno. El código del buscador conserva la validación aunque el componente también se ocupe de orientar a la persona. Son dos responsabilidades distintas que se pueden verificar por separado.

Antes de avanzar, cambiá una sola dimensión. Mantené la escritura en tres y bajá la selección a cero. Las variantes de Combobox pasan a tener una similitud de cero coma seis, Select queda en cero y el campo de búsqueda llega a uno. Si además exigís valores restringidos, el campo de búsqueda desaparece y queda arriba una opción cuya orientación es bastante distinta. Ahí aparece una pregunta de diseño que la matemática todavía no contestó. ¿Queremos recomendar siempre la alternativa más cercana entre las permitidas o preferimos reconocer que la combinación de requisitos merece una aclaración?

## 5.7. Cómo se evalúa una lista cuando hay varias respuestas aceptables

Supongamos que ya reemplazaste los controles por un campo de texto y conectaste un modelo que produce representaciones reales. La primera demostración resulta espectacular. Escribís «necesito algo para buscar una ciudad» y aparece exactamente la historia que Julia había tardado veinte minutos en localizar. Un compañero te pide que pruebes «quiero borrar lo que elegí sin volver a abrir el desplegable». Los tres primeros resultados pertenecen a la familia correcta, pero ninguno cuenta con la propiedad de limpieza que necesita. ¿Cómo convertimos esas dos observaciones en evidencia que sirva para elegir una versión del buscador?

Primero definimos la unidad de relevancia. Para una consulta sobre la familia Combobox podría alcanzar con encontrar la página general. Para una consulta sobre borrar una selección, exigiremos que la historia tenga un ejemplo verificable de ese comportamiento. Invitemos a dos personas a clasificar los resultados por separado y pidámosles que expliquen sus desacuerdos. Si una acepta un componente que requiere escribir veinte líneas adicionales de lógica y la otra espera una propiedad ya implementada, necesitamos resolver ese criterio antes de discutir la calidad del modelo. Una etiqueta de relevancia contiene una decisión de producto.

Armemos un examen diminuto con cuatro consultas y un máximo de tres resultados visibles. Para la primera, Localidad, hay dos historias aceptables. Encontramos una en el primer puesto y la otra en el tercero. Para la segunda, Limpiar, hay una historia válida que aparece segunda. Para la tercera, Teclado, hay dos historias válidas que quedaron fuera de las tres posiciones. Para la cuarta, Código postal, hay una única historia válida y aparece primera. Suponemos que cada lista tiene tres resultados distintos y que revisamos la colección completa para construir la referencia.

| Consulta | Historias válidas | Puestos válidos en pantalla | Primer acierto |
|---|---:|---|---:|
| Localidad | 2 | 1 y 3 | 1 |
| Limpiar | 1 | 2 | 2 |
| Teclado | 2 | Ninguno | Ninguno |
| Código postal | 1 | 1 | 1 |

La primera pregunta podría ser cuántas consultas consiguen al menos una respuesta útil entre las tres primeras. Contamos tres de cuatro, un setenta y cinco por ciento. Esta medida suele llamarse tasa de acierto a tres, o Hit Rate at 3. Para una experiencia en la que la persona quiere resolver una necesidad puntual, empezar por esta cifra tiene sentido. Pero si nuestro sistema va a ofrecer una respuesta automática a partir del primer documento, solamente dos de las cuatro consultas tienen un acierto en el primer puesto. Cambiar el formato de la experiencia cambió la métrica que nos importa.

La segunda pregunta podría ser qué proporción de los resultados mostrados resulta útil. Entre doce tarjetas visibles tenemos cuatro que cumplen los criterios. La precisión a tres es, en promedio, un tercio. Ahora preguntemos qué proporción de lo relevante conseguimos traer para cada consulta. En Localidad encontramos las dos de dos. En Limpiar encontramos una de una. En Teclado ninguna de dos. En Código postal una de una. El promedio de esas cuatro proporciones da tres cuartos. Si reunimos todas las historias antes de dividir, encontramos cuatro de seis, aproximadamente dos tercios. La primera agregación le da el mismo peso a cada consulta y la segunda le da más peso a las que tienen más historias relevantes.

Podemos estudiar también cuánto tiene que recorrer la persona antes de encontrar el primer resultado útil. El rango recíproco asigna uno si el acierto está primero, un medio si está segundo y un tercio si está tercero. Dentro de nuestro corte, si no encontramos nada útil, asignamos cero. Para las cuatro consultas tenemos uno, un medio, cero y uno. La suma es dos y medio y el promedio es cero coma seiscientos veinticinco. Acabamos de calcular el rango recíproco medio truncado a tres resultados. Si una modificación mueve el acierto de Limpiar al primer puesto, el promedio sube a cero coma setecientos cincuenta, aunque el número de consultas resueltas permanezca idéntico.

Todavía falta un conjunto de pruebas que suele quedar afuera. ¿Qué pasa cuando Julia pide algo que la biblioteca jamás implementó? En una colección finita siempre podemos ordenar candidatos por cercanía si hay datos válidos. Eso no demuestra que alguno cumpla la tarea. Prepará consultas sin respuesta conocida y observá qué puntajes reciben. Contrastalas con consultas que sí tienen solución. Si las distribuciones se superponen, ningún umbral único va a separar perfectamente ambos grupos. Podés ajustar el punto de decisión en un conjunto de desarrollo y medir después en ejemplos reservados cuántas veces recomendaste algo sin fundamento y cuántas veces dejaste sin ayuda a alguien que tenía una solución.

Para evitar un examen demasiado fácil, separá grupos de consultas equivalentes antes de repartir los ejemplos. Si «¿cómo borro la ciudad?» queda en desarrollo y «¿cómo puedo borrar la ciudad?» termina en prueba, probablemente estés midiendo una variación superficial de un caso que ya viste. Reservá también consultas de personas ajenas al equipo y expresiones regionales. Los bancos de prueba públicos como BEIR y MTEB ayudan a comparar capacidades generales. Tu interfaz, tu vocabulario y las restricciones de tu organización introducen condiciones que merecen un examen propio.

## 5.8. El día que cuatro fichas se convirtieron en un millón

Durante la primera semana el catálogo recoge historias de un solo equipo. Después aparecen componentes de otras aplicaciones, documentos de diseño, guías de migración y versiones traducidas. Cada historia puede aportar una descripción general, ejemplos de propiedades y variantes específicas. Llega el día en que el índice contiene un millón de vectores. Antes de adoptar una base especializada, conviene hacer dos cuentas. Cuánto espacio ocupan las representaciones y cuánto trabajo exige compararlas con una consulta.

Supongamos que elegimos vectores de setecientas sesenta y ocho dimensiones y almacenamos cada coordenada en un número de punto flotante de treinta y dos bits. Cada valor utiliza cuatro bytes. Un vector requiere tres mil setenta y dos bytes. Un millón de vectores ocupa tres mil setenta y dos millones de bytes, aproximadamente tres coma cero setenta y dos gigabytes decimales o dos coma ochenta y seis gibibytes binarios. Este cálculo cubre las coordenadas densas. Todavía hay que sumar identificadores, texto, metadatos, estructuras de búsqueda, sobrecarga de almacenamiento y las copias que necesitemos para operar el sistema.

Si todas las filas y la consulta tienen longitud uno, una búsqueda exacta por producto escalar compara setecientos sesenta y ocho millones de pares de coordenadas para una sola consulta sobre la colección completa. Hay que multiplicar, acumular y seleccionar los mejores resultados. En el código didáctico también ordenábamos todas las filas, una decisión cómoda para cuatro elementos. Si quisiéramos solamente los diez mejores, podríamos conservar una estructura pequeña de candidatos mientras recorremos la colección. El tiempo real depende de la memoria, el hardware, la organización de los datos y cuántas consultas procesamos juntas. La cuenta de operaciones por sí sola no permite afirmar cuántos milisegundos tardará el servicio.

Hay casos en que la búsqueda exacta funciona muy bien. Si una organización autoriza consultar solamente las ochocientas historias de su producto y podemos delimitar ese grupo de antemano, el problema efectivo es mucho menor que el millón de filas globales. Además, una implementación exacta sirve de referencia para comprobar las optimizaciones posteriores. Desde la perspectiva del frontend, descargar millones de vectores al iniciar la aplicación agregaría un costo enorme y expondría representaciones que pueden pertenecer a colecciones con permisos diferentes. Un catálogo público pequeño y una aplicación multiempresa justifican arquitecturas distintas.

Una familia de métodos para acelerar la búsqueda intenta encontrar vecinos cercanos sin comparar la consulta con cada elemento de la colección. Se conoce como búsqueda aproximada de vecinos más cercanos. Uno de los métodos estudiados es HNSW, que organiza elementos en un grafo con distintas capas. Pensá en un mapa donde algunas conexiones permiten recorrer grandes distancias y otras sirven para inspeccionar una zona con detalle. Desde una entrada, el algoritmo explora conexiones que lo acercan a la región de la consulta y desciende hacia niveles con mayor densidad de elementos.

La analogía del mapa tiene un límite importante. Los enlaces del índice surgen de decisiones de construcción y de la medida de proximidad elegida. Una ruta prometedora puede conducir a una vecindad que deje afuera un candidato mejor. Ampliar la exploración durante la consulta suele ofrecer oportunidades de recuperar más candidatos a cambio de trabajo adicional. Conservar más conexiones también puede aumentar el espacio utilizado y el costo de construcción. Para decidir si una configuración sirve necesitamos comparar sus resultados con una búsqueda exacta bajo las mismas condiciones.

Imaginá que el motor exacto devuelve diez identificadores y el aproximado coincide en ocho. Bajo una referencia sin empates ambiguos y con los mismos filtros, recuperamos el ochenta por ciento del conjunto exacto de diez. Esta medición responde si el índice se parece a la operación geométrica de referencia. La evaluación del apartado anterior respondía si las historias realmente ayudaban a resolver la consulta. Un algoritmo puede reproducir todos los vecinos exactos de un espacio que organiza mal nuestras intenciones. También podría perder un vecino geométrico y conservar todas las historias que una persona consideraba relevantes.

Hay otra operación que conviene anticipar desde el primer día. Supongamos que el equipo cambia de modelo y el nuevo también devuelve setecientos sesenta y ocho números. Imaginá dos representaciones bidimensionales equivalentes donde el segundo modelo giró todo noventa grados. La flecha uno y cero pasa a cero y uno. Dos objetos que coincidían perfectamente en el primer espacio seguirán coincidiendo en el segundo si transformamos ambos. Si comparamos solamente la consulta nueva con el documento viejo, su producto escalar da cero. La forma del arreglo no detecta el problema.

Reservá un identificador de versión para el conjunto formado por modelo, configuración de entrada, agregación y normalización. Conservá el vínculo con la revisión del documento original. Prepará el nuevo índice en paralelo, aplicá las modificaciones que ocurran mientras se genera y compará ambos sistemas con un conjunto reservado de consultas. Al cambiar de versión, la ruta que codifica preguntas y la que elige el índice tienen que coincidir. Una clave de caché que ignore el cambio podría seguir devolviendo documentos ordenados con la configuración anterior. En una revisión de arquitectura, esta es una oportunidad excelente para demostrar cuánto aporta conocer el recorrido completo de los datos hasta la interfaz.

## 5.9. Diseñar resultados que permitan comprobar la semejanza

**Figura 39 · Cambiar el modelo de embeddings**

![Antes de cambiar de índice compará ambas versiones sobre las mismas preguntas y respuestas esperadas.](graficos/39.svg)

Antes de cambiar de índice compará ambas versiones sobre las mismas preguntas y respuestas esperadas.

Volvamos al escritorio de Julia. La nueva pantalla muestra tres tarjetas. En la primera se lee «Combobox» y una insignia verde dice «96 %». La segunda dice «Autocomplete» y muestra «94 %». La tercera presenta «Select» con «88 %». Le preguntamos cuál elegiría para el formulario de localidades. Julia contesta que la primera parece mejor, aunque todavía tiene que abrirla para saber si permite guardar una localidad que nunca apareció entre los resultados. La cifra le dio una razón para priorizar una tarjeta, pero la decisión importante sigue pendiente.

Si los números surgieron de multiplicar una similitud coseno por cien, la insignia está invitando a una interpretación que el cálculo no respalda. La cercanía de un par en determinado espacio no expresa automáticamente la probabilidad de que la historia cumpla el contrato. Incluso el rango de valores habituales cambia entre modelos y clases de consulta. Para presentar una estimación de probabilidad necesitaríamos definir el acontecimiento, conseguir ejemplos etiquetados y estudiar la calibración de la estimación sobre datos representativos. Si anunciamos una probabilidad del ochenta por ciento de resolver la tarea, deberíamos poder examinar muchos casos comparables y observar con qué frecuencia se cumple esa afirmación.

Probemos diseñar otra tarjeta. En la primera línea aparece el nombre estable de la variante. Debajo mostramos una frase que describe la acción central. En la tercera aparecen dos propiedades verificadas mediante historias o pruebas. Finalmente ofrecemos un enlace para abrir el ejemplo interactivo y otro para inspeccionar su contrato. La persona puede averiguar si el comportamiento buscado está respaldado por evidencia antes de incorporar una dependencia al producto.

> **Combobox con selección restringida**
>
> Escribí para filtrar localidades y elegí un resultado de la lista.
>
> Admite búsqueda remota. Exige una opción reconocida.
>
> Abrir ejemplo interactivo · Revisar las propiedades

Extendamos el experimento al caso en que falta información. Un componente tiene una historia de búsqueda remota y su documentación no menciona qué ocurre cuando la persona abandona el campo después de escribir un valor nuevo. Una ficha que muestre «Acepta texto libre» solo porque encontró un campo editable estaría inventando una propiedad. Podemos registrar tres estados de evidencia. Comprobado, descartado y pendiente de verificación. Si Julia activa un filtro estricto, la categoría pendiente puede quedar fuera de las recomendaciones principales y aparecer en un grupo separado para inspección. La diferencia entre desconocido y falso modifica la arquitectura visual del resultado.

El tiempo también interviene en la interpretación. Mientras Julia escribe «se», la aplicación inicia una búsqueda. Ella continúa hasta «selector con búsqueda remota». La consulta completa llega al servidor más tarde, pero responde antes porque estaba en caché. Un instante después llega la respuesta de «se». Si el componente actualiza su lista con cualquier respuesta que termine, va a mostrar sugerencias correspondientes a dos letras debajo de una pregunta de cuatro palabras. El modelo puede haber ordenado ambas consultas de manera impecable y la experiencia todavía será incorrecta.

En el cliente conviene asociar cada petición con la consulta normalizada, sus filtros y una identidad de solicitud. Cuando llega la respuesta verificamos que todavía corresponda a la vista activa. Podemos intentar cancelar trabajo que ya dejó de ser útil y conservar la comprobación de vigencia para resultados que alcancen a completarse. Si mantenemos las tarjetas anteriores mientras llega la nueva lista, la interfaz debe indicar con claridad a qué búsqueda corresponden. En una prueba de navegador provocaríamos deliberadamente el orden invertido. También comprobaríamos el foco del teclado cuando cambia la lista y qué escucha una persona que navega con un lector de pantalla.

Ahora imaginá una entrada diferente. Julia encuentra una captura de un producto anterior, marca una región y pregunta qué componente se utilizó. Modelos multimodales como CLIP se entrenaron para relacionar imágenes y texto en espacios compatibles. Un buscador inspirado en ese enfoque podría comparar una captura con imágenes de historias o con descripciones de componentes, dependiendo de las representaciones preparadas. La pregunta de evaluación cambia otra vez. Si la captura muestra un campo cerrado, un selector editable y uno de solo lectura pueden compartir exactamente la misma apariencia. La evidencia visual alcanza para proponer candidatos, mientras que conocer el comportamiento exige una interacción, un contrato o una referencia al código.

Diseñaría esa experiencia en dos tiempos. Primero mostraría las historias visualmente próximas con sus diferencias verificadas. Después, si las dos candidatas principales se distinguen por la posibilidad de escribir, preguntaría «¿La persona puede tipear dentro del campo?». Esa pregunta separa las hipótesis que todavía compiten por el primer puesto. El resultado de la búsqueda sirvió para identificar qué información convenía pedir. En un portfolio, mostrar la captura ambigua, la pregunta y la reducción del conjunto de candidatos explica mejor tu aporte como diseñador e ingeniero que una pantalla de resultados con una colección de porcentajes de difícil interpretación.

## 5.10. Laboratorio de Ideas · Un buscador que se deja interrogar

La práctica final tiene una consigna concreta. Construí una vista que permita observar cómo se ordenan cuatro historias, explicar qué cambió cuando una perdió posiciones y demostrar que una restricción obligatoria se conserva aunque contradiga al candidato más cercano. La primera versión puede funcionar enteramente en el navegador. Vas a utilizar las dos funciones y la colección del apartado 5.6. Conservá en un archivo llamado buscador.ts los dos bloques en el orden en que aparecen y agregá al final las pruebas siguientes. Con una versión de Node que ejecute TypeScript borrable directamente, como Node 24, podés correr el archivo con el comando que aparece después del código.

```ts
function verificar(condicion: boolean, caso: string) {
  if (!condicion) throw new Error(caso)
}

function rechaza(fn: () => unknown): boolean {
  try {
    fn()
    return false
  } catch {
    return true
  }
}

const consulta = [3, 4]
const ids = (r: ReturnType<typeof buscar>) =>
  r.map(f => f.id).join(",")

verificar(ids(buscar(consulta, fichas)) === "c1,c2,s1",
  "Orden con empate")
verificar(ids(buscar(consulta, fichas, false, 1)) === "c2",
  "Filtrar antes de recortar")
verificar(ids(buscar([3, 0], fichas, true)) === "t1,c1",
  "Cambiar la dirección")
verificar(ids(buscar([6, 8], fichas)) ===
  ids(buscar(consulta, fichas)), "Escala positiva")
verificar(Math.abs(coseno(consulta, [0, 4]) - 0.8) < 1e-12,
  "Tolerancia decimal")
verificar(rechaza(() => coseno([0, 0], consulta)),
  "Vector nulo")
verificar(rechaza(() => coseno([1], consulta)),
  "Longitudes distintas")
verificar(rechaza(() => buscar([NaN, 2], fichas)),
  "Entrada no finita")
verificar(rechaza(() => buscar(consulta, fichas, true, 0)),
  "Corte inválido")
verificar(buscar(consulta, []).length === 0,
  "Catálogo vacío")
console.log("Diez comprobaciones superadas")
```

```sh
node buscador.ts
```

Hay un detalle que vale la pena estudiar en la prueba de tolerancia decimal. Al operar con números representados en punto flotante, algunas fracciones y algunos resultados intermedios no se representan exactamente. Por eso medimos si la diferencia absoluta respecto del valor esperado es menor que una cantidad pequeña. La tolerancia elegida acá corresponde a la escala de este experimento con números de JavaScript. Si trasladás el cálculo a otro formato numérico o a un servicio que cuantiza vectores, necesitás elegir una tolerancia que tenga sentido para esa implementación y comprobar cómo afecta a los empates.

**Primer desafío.** Dibujá el plano mediante un SVG cuyo origen visual esté abajo a la izquierda. En SVG, con la configuración habitual, la coordenada vertical crece hacia abajo. Para una superficie de trescientos veinte píxeles de alto, un margen inferior de treinta y una escala de veinticinco píxeles por unidad, la posición visual de una coordenada vertical de cuatro será trescientos veinte menos treinta menos cien, o sea ciento noventa píxeles. La abscisa de tres, con un margen izquierdo de treinta, quedará en ciento cinco. Si tu consulta aparece en el extremo opuesto al esperado, comprobá primero la transformación de coordenadas. La función de similitud podría estar perfectamente bien.

**Segundo desafío.** Mové los deslizadores de tres y cuatro a seis y ocho. La flecha de consulta se hace el doble de larga y termina justo encima de las dos historias de Combobox. El orden por coseno debería conservarse. La distancia euclídea a esas historias pasa de cinco a cero. Mostrá ambos valores juntos y permití alternar el criterio de ordenamiento. Como las dos historias tienen coordenadas iguales, dibujá un único marcador con un indicador de cantidad y ofrecé ambas en la lista textual. Desplazar una de las marcas para que se vea mejor sin explicar ese cambio introduciría una diferencia geométrica que los datos no contienen.

**Tercer desafío.** Incorporá una historia sin verificar y una consulta que exige obligatoriamente texto libre. La solución puede ampliar el tipo de la propiedad para representar un estado desconocido y comparar de forma explícita los valores verdaderos y falsos. Prepará un caso donde la historia desconocida coincida exactamente con la consulta. Verificá que su proximidad no la haga pasar por una variante confirmada. Después repetí la prueba sin restricciones y comprobá que siga siendo descubrible con la indicación correspondiente.

Para presentar el trabajo, guardá una secuencia breve de tres pantallas. La primera muestra la consulta de Julia y las dos historias empatadas. La segunda incorpora la restricción que permite resolver el empate de manera significativa. La tercera muestra cómo un resultado que antes parecía perfecto puede ser insuficiente cuando el catálogo carece de evidencia. Acompañalas con los casos de prueba y una explicación de qué parte de la representación fue elegida a mano y cuál te gustaría aprender con datos. Una persona que revise tu trabajo podrá distinguir qué comprobaste, dónde intervino tu criterio de producto y qué falta para estudiar un modelo real.

Al cerrar el laboratorio aparece una pregunta que dejamos abierta cuando hablamos del significado de una palabra dentro de una oración. Si «permitir escribir sin elegir» y «permitir elegir sin escribir» comparten el vocabulario, ¿cómo consigue una red que el orden de las piezas y las relaciones entre posiciones cambien el resultado? En el capítulo VI vamos a entrar en una capa de un Transformer. Volveremos a calcular productos escalares, pero ahora van a intervenir en una operación distinta. Cada posición podrá reunir información de otras posiciones para transformar su propia representación.

## Lecturas para profundizar

- [Google · Espacio de embeddings y representaciones estáticas](https://developers.google.com/machine-learning/crash-course/embeddings/embedding-space). Compará la cantidad de posiciones de una representación dispersa con la de una representación densa.
- [Mikolov y colaboradores · Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781). Seguí el sentido de la predicción en CBOW y Skip-gram.
- [Pennington, Socher y Manning · GloVe](https://aclanthology.org/D14-1162/). Revisá por qué las relaciones entre frecuencias de coocurrencia pueden aportar información.
- [Reimers y Gurevych · Sentence-BERT](https://aclanthology.org/D19-1410/). Estudiá el costo de comparar parejas frente a codificar cada oración por separado.
- [Sentence Transformers · Semantic Search](https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html). Contrastá consultas y documentos en búsquedas asimétricas.
- [Thakur y colaboradores · BEIR](https://arxiv.org/abs/2104.08663) y [Muennighoff y colaboradores · MTEB](https://arxiv.org/abs/2210.07316). Elegí qué tareas públicas se parecen al catálogo y qué diferencias quedan sin evaluar.
- [Malkov y Yashunin · HNSW](https://arxiv.org/abs/1603.09320). Observá la relación entre las capas del grafo y la exploración de vecinos.
- [Radford y colaboradores · CLIP](https://arxiv.org/abs/2103.00020). Pensá qué parte de una interfaz puede observarse en una captura y qué comportamientos dependen del código.
