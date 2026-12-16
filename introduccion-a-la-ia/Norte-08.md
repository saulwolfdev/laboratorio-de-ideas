# Capítulo VIII. ¿En qué página dice eso?

*Búsqueda de información y generación aumentada por recuperación*

Hay una pregunta que puede cambiar el rumbo de una reunión de diseño. En la pantalla está abierta una compra de GIRA Delivery. El usuario acaba de mandar un pedido. El indicador gira unos segundos, la conexión se corta y aparece un botón enorme que dice «Volver a pedir». Una de las personas que revisan el prototipo recuerda que el equipo había decidido evitar ese botón en estas circunstancias. Otra recuerda exactamente lo contrario. Una tercera abre el asistente interno, escribe la pregunta y obtiene una respuesta impecable. «Cuando falle el envío, ofrecé siempre la posibilidad de volver a intentarlo». La diseñadora que propuso la objeción se inclina sobre el escritorio y pregunta dónde dice eso.

El asistente abre la documentación y señala un párrafo. El párrafo existe, la frase está bien citada y figura en el manual oficial. Arriba, fuera de la zona resaltada, aparece el título «Fallos al cargar la imagen de un producto». La reunión acaba de producir un caso de prueba excelente. Guardalo. Durante este capítulo vamos a construir el sistema que tendría que resolverlo.

## 8.1. Una pregunta que necesita una biblioteca y otra que necesita una consulta

Pensemos primero en la persona que está del otro lado de la pantalla. Hizo un pedido y no recibió respuesta. Para ella, la pregunta urgente es si el comercio recibió la compra. Para el equipo que trabaja sobre el diseño, la pregunta es qué control debería mostrar la interfaz mientras se desconoce el resultado. En una conversación cotidiana ambas preguntas pueden aparecer como «¿Qué hago si se corta al pedir?». Si las confundís en la arquitectura, podés construir un asistente que recita con precisión el manual y deja intacta la incertidumbre que llevó al cliente a abrirlo.

En nuestro ejemplo ficticio, el estado de la compra vive en un servicio de pedidos. Ese servicio conoce el identificador de la operación y puede devolver una situación actual. El criterio de diseño vive en una guía versionada. La guía explica qué debería hacer la interfaz frente a una operación cuyo resultado aún se desconoce. Si quiero saber si el pedido de Elena llegó, necesito consultar el servicio con autorización y una referencia válida. Si quiero saber por qué diseñamos un botón llamado «Consultar estado», necesito encontrar el apartado correspondiente de la guía. Una aplicación puede combinar las dos fuentes, pero tiene que conservar la diferencia entre una norma y un hecho particular.

Ahora imaginá que hay cientos de páginas de documentación. Algunas explican componentes, otras contienen decisiones de reuniones, otras describen contratos de API y otras son tutoriales viejos que todavía tienen visitas. Quien programa el asistente desconoce de antemano qué página hace falta para cada pregunta. La disciplina de **recuperación de información** estudia, entre otras cosas, cómo encontrar y ordenar materiales relevantes dentro de una colección a partir de una necesidad que normalmente llega expresada de manera imperfecta. Cuando un usuario escribe «se quedó pensando», es improbable que haya copiado el nombre técnico del estado de red que aparece en el manual. El buscador tiene que salvar esa distancia.

Una vez que encontraste los materiales, todavía hay varias experiencias de producto posibles. Podés mostrar un listado de resultados con fragmentos resaltados. Podés abrir directamente la sección exacta si alguien escribió un código inequívoco. Podés juntar dos pasajes y ofrecer una explicación que adapte el lenguaje a la situación de quien pregunta. En esta última variante, cuando un modelo generativo recibe información recuperada para producir su respuesta, entramos en el terreno de **RAG**, sigla de *retrieval-augmented generation*. En castellano suele llamarse generación aumentada por recuperación.

En 2020 Patrick Lewis y sus colaboradores presentaron con ese nombre un trabajo que combinaba un mecanismo de recuperación con un modelo generativo para tareas que requieren conocimientos. En el trabajo original había decisiones concretas sobre cómo entrenar y combinar esos componentes. En el desarrollo de aplicaciones se extendió un uso más amplio del término. Un equipo puede tener un buscador que funciona hace años, recuperar pasajes mediante su API, incorporarlos a la entrada de un modelo ya entrenado y evaluar la respuesta resultante. En ese escenario la colección puede actualizarse sin volver a entrenar el modelo de lenguaje cada vez que cambia una página.

Acá vuelve una distinción de los capítulos anteriores. Los parámetros del modelo contienen regularidades aprendidas durante su formación. El contexto de una llamada incluye lo que decidimos poner a su alcance para esa generación. Actualizar una página del manual cambia el material potencialmente disponible para futuras consultas. Para que influya en una respuesta concreta, el sistema tiene que detectar la edición, procesarla, encontrar la nueva versión al recibir la pregunta, seleccionarla entre las alternativas y entregársela al modelo. Si alguno de esos pasos falla, el equipo va a decir que la inteligencia artificial «sigue sin enterarse». Hay varias causas técnicamente diferentes detrás de esa impresión.

Para leer lo que sigue, imaginá dos relojes. El primero avanza al ritmo de las publicaciones del equipo. Una guía cambia el lunes, un contrato se retira el martes, alguien corrige un cuadro el viernes. A ese trabajo de preparar el conocimiento disponible lo llamaremos **ingesta**. El segundo reloj arranca cuando un usuario escribe una consulta. Hay que decidir qué busca, obtener candidatos, elegir evidencia y devolver una respuesta útil en un tiempo razonable. Los dos relojes se encuentran en una estructura de búsqueda que llamaremos índice. Si ves con claridad cuándo trabaja cada uno, te va a resultar mucho más fácil decidir qué debería ocurrir dentro de un evento de React, qué debería resolver el backend y qué conviene ejecutar lejos de la espera del usuario.

## 8.2. Antes de cortar un documento hay que entender quién lo escribió

Te propongo abrir nuestra biblioteca ficticia y mirar cuatro piezas. La primera es una resolución del equipo de producto publicada en junio. Dice que se puede volver a enviar el pedido si hubo un problema de conexión. La segunda es una revisión de agosto que reemplaza aquella instrucción y distingue el rechazo confirmado de la falta de respuesta. La tercera es el manual del selector de imágenes. Autoriza reintentar una carga fallida y contiene exactamente las palabras que usó la persona durante la reunión. La cuarta es el contrato del servicio de pedidos. Define el código `PED-408` como resultado todavía desconocido en esta aplicación de ejemplo. Es un código propio de GIRA y sus reglas están inventadas para el laboratorio.

| Documento | Vigencia en el ejercicio | Pregunta que puede resolver |
|---|---|---|
| Guía de junio | Reemplazada | Qué se indicaba antes del cambio |
| Guía de agosto | Vigente | Qué debe mostrar la interfaz actual |
| Selector de imágenes | Vigente | Cómo recuperar una carga de imagen fallida |
| Contrato de pedidos | Vigente | Qué expresa el código PED-408 |

Si copiamos el texto de los cuatro y lo pegamos en una columna sin conservar nada más, el motor tendrá que deducir a partir de la redacción qué versión está vigente, a qué producto pertenece cada fragmento y qué autoridad tiene su autor. En algunos casos es imposible. Una frase puede repetirse palabra por palabra en una decisión aprobada y en una propuesta que jamás se publicó. La diferencia vive en el estado editorial de la página, una propiedad que se perdió en la copia.

A esas propiedades que describen el documento las llamamos **metadatos**. Al armar la ingesta conviene conversar con las personas que producen los contenidos. ¿Qué significa «publicado» en su herramienta? ¿La fecha de última modificación cambia cuando alguien arregla una tilde? ¿La guía en castellano tiene el mismo ciclo de aprobación que la traducción? ¿Un documento puede estar aprobado hoy y entrar en vigencia el mes próximo? Estas preguntas suenan editoriales porque lo son. También determinan qué condiciones vas a poder escribir en el buscador.

Para nuestro caso asignamos una identidad estable a la guía de errores de pedidos y una identidad específica a cada revisión. Eso permite ofrecer dos enlaces distintos. El primero abre la edición actual para quien quiere saber qué hacer hoy. El segundo conduce a la revisión exacta que sustentó una respuesta emitida hace dos meses. Si la herramienta de documentación solamente conserva la última edición, tendremos que decidir si está permitido guardar una copia histórica y durante cuánto tiempo. Un enlace permanente que cambia silenciosamente de contenido es una referencia débil para reconstruir decisiones pasadas.

El segundo trabajo de la ingesta es obtener una representación legible por el programa. Según la fuente, implica recorrer encabezados de HTML, interpretar Markdown, reconocer texto dentro de una imagen o extraer tablas de un PDF. Pensá en una tabla donde la primera columna contiene estados y la segunda acciones. Un extractor defectuoso podría leer primero toda la columna izquierda y después toda la derecha. Las ocho palabras más importantes seguirían presentes y se habría perdido qué acción correspondía a cada estado. Una prueba que compare solamente la cantidad de caracteres extraídos daría un resultado tranquilizador.

| Estado observado | Acción indicada por la guía ficticia |
|---|---|
| Rechazo confirmado | Corregir el dato señalado antes de volver a enviar |
| Resultado desconocido | Consultar el estado de la operación original |

Una representación textual razonable repetiría el encabezado de cada fila y conservaría las dos celdas juntas. «En pedidos, cuando el resultado es desconocido, corresponde consultar el estado de la operación original». Si la tabla tiene una nota que restringe la regla a cierta versión de la API, esa nota también debe viajar con la fila o quedar vinculada de una manera que podamos recuperar. Conservar la posición de origen permite mostrarle a la persona exactamente dónde leyó el sistema esa información. Es útil guardar el identificador de sección, el número de página cuando corresponde y una referencia al bloque original.

La limpieza requiere el mismo cuidado. Remover menús repetidos, pies de página y avisos globales suele reducir interferencias. Remover todo lo que aparece entre paréntesis puede borrar la excepción que cambia una decisión. Pasar a minúsculas ayuda en muchas búsquedas de lenguaje común y puede destruir distinciones en identificadores de programación. Conservá una copia fiel para presentar y citar, junto con las transformaciones que necesite cada buscador. El texto que sirve para encontrar un pasaje puede tener una forma distinta del que querés publicar como evidencia.

Al cerrar esta etapa, elegí una muestra deliberadamente incómoda. Incluí una tabla con celdas combinadas, una página retirada, dos revisiones casi iguales, un bloque de código y una excepción al pie de un apartado largo. Revisalos lado a lado con el original. Antes de contratar un modelo más potente, comprobá que la información necesaria sobrevivió a la lectura de la fuente. La parte más sofisticada del sistema no puede restablecer con certeza una asociación que desapareció durante la extracción.


## 8.3. El arte de elegir qué tiene que viajar junto

**Figura 46 · La unidad de recuperación**

![Separar una condición de su excepción puede volver engañosa una respuesta aunque cite una frase auténtica.](graficos/46.svg)

Separar una condición de su excepción puede volver engañosa una respuesta aunque cite una frase auténtica.

En una biblioteca física, un catálogo puede señalarte el libro correcto y dejarte buscando la página durante media hora. En un sistema de recuperación ocurre algo parecido si la unidad disponible para buscar es un manual entero de doscientas páginas. Es posible que una pequeña sección contenga la respuesta perfecta y que el resto hable de temas muy diferentes. Si representás todo el manual con un único vector, la señal de esa sección podría quedar diluida. Si enviás el libro completo en cada consulta, pagás el costo de procesar una gran cantidad de texto que tal vez estorbe.

La práctica de dividir el contenido en unidades más pequeñas suele llamarse **chunking**. Cada fragmento recibe el nombre de *chunk*. Hay una tensión central en esa decisión. Una unidad breve tiene más posibilidades de concentrarse en una sola idea. Una unidad extensa conserva referencias, condiciones, ejemplos y excepciones que hacen interpretable esa idea. La extensión adecuada depende del tipo de documento y de las preguntas que esperamos resolver. Una fila de un catálogo de códigos puede funcionar sola. Una explicación de arquitectura puede necesitar que el lector conserve tres párrafos juntos.

Vamos a probarlo con el manual que abrió el asistente al comienzo. Supongamos que la guía de agosto incluye este breve apartado.

> **Pedidos enviados sin respuesta.** Si el navegador pierde la conexión después de enviar una compra, el comercio podría haberla recibido. Conservá la referencia del intento y ofrecé consultar su estado.
>
> Si el servicio confirma que la operación fue rechazada, mostrale al usuario el dato que necesita corregir. Recién después ofrecé volver a enviar.
>
> Esta última opción presupone que se recibió una confirmación de rechazo. Un tiempo de espera agotado en el navegador, por sí solo, deja el resultado abierto.

Cortemos en medio del segundo párrafo. El fragmento siguiente empieza con «Recién después ofrecé volver a enviar». Cuando alguien pregunte si debe mostrar «Volver a pedir», esa línea parece una coincidencia excelente. La condición está del otro lado del corte. Podemos conservar la última oración anterior dentro del fragmento siguiente. A esa repetición de material entre fragmentos vecinos se la llama *overlap* o solapamiento. Ayuda cuando una idea cruza un límite, aunque introduce duplicados que más adelante compiten por espacio.

Hagamos una cuenta para entender el costo. Imaginá mil tokens de contenido corrido, ventanas de doscientos tokens y un solapamiento de cincuenta. La primera ventana empieza en el token uno y termina en el doscientos. La segunda empieza en el ciento cincuenta y uno. Cada nueva ventana avanza ciento cincuenta posiciones. Los siguientes comienzos son trescientos uno, cuatrocientos cincuenta y uno, seiscientos uno, setecientos cincuenta y uno y novecientos uno. La última ventana contiene cien tokens. Terminaste procesando siete fragmentos y mil trescientas posiciones contando las repeticiones. Sin solapamiento habrías procesado cinco fragmentos y mil posiciones. En este caso concreto, repetiste un treinta por ciento de texto y creaste dos registros adicionales.

El cálculo cambia si el divisor evita fragmentos finales muy pequeños o respeta límites de oración. Lo importante es recordar dónde aparece el costo. Aumenta el trabajo para convertir fragmentos en vectores, crece el índice y existe la posibilidad de que cuatro de los cinco mejores resultados sean versiones casi idénticas de un párrafo. Una política que mejora la probabilidad de encontrar una oración completa también puede reducir la variedad de evidencia que llega al modelo.

Para el manual de GIRA probaría primero una división por estructura. Conservaría juntos el título, el escenario y sus condiciones. Incluiría el recorrido de encabezados, por ejemplo «Checkout / Envío del pedido / Resultado desconocido», en la representación destinada a búsqueda. Respetaría los bloques de código e intentaría conservar juntas una regla y su excepción. Si una sección excede lo que queremos procesar, la dividiría en unidades menores manteniendo una referencia a la sección superior. La arquitectura gana una posibilidad muy útil. Buscar en unidades pequeñas y después abrir el contexto alrededor del resultado seleccionado.

Se suele hablar de recuperación de hijos y padres para esta estrategia. Como en un árbol de componentes, un padre contiene varios hijos. La analogía termina ahí. En este caso el hijo sirve para encontrar una coincidencia precisa y el padre aporta la unidad narrativa necesaria para entenderla. Si encontramos la línea que menciona `PED-408`, podemos recuperar el apartado completo que explica qué significa. Si varios hijos señalan el mismo apartado, alcanza con adjuntar ese padre una vez. También podemos traer un vecino específico cuando la evidencia termina con una frase como «salvo en los siguientes casos».

¿Cómo elegir entre las estrategias? Prepará una lista de preguntas que incluya búsquedas puntuales y preguntas que dependan de una excepción. Marcá los pasajes originales que cada una necesita. Probá cortes fijos, cortes por encabezado y recuperación de secciones superiores manteniendo iguales las demás partes del sistema. Compará cuántas veces llega toda la evidencia necesaria, cuánto texto ocupa y cuántos resultados redundantes hay. Si solamente comparás qué versión trae más fragmentos que contienen una palabra conocida, vas a premiar al sistema que la repite más veces.

## 8.4. El buscador que empieza por las palabras

Antes de pensar en vectores, vamos a construir un índice con una hoja de papel. En la primera línea escribí «consultar» y al lado los números de los fragmentos donde aparece. En la segunda escribí «rechazado» y hacé lo mismo. Continuá con «pedido», «imagen» y «PED-408». Ahora podés averiguar qué fragmentos mencionan el código sin volver a leer todos los textos. Invertiste la dirección de la consulta. Antes cada documento apuntaba a sus palabras. Ahora cada palabra apunta a los documentos que la contienen. De ahí viene el nombre **índice invertido**.

En un buscador real, la lista asociada a un término puede incluir cuántas veces aparece en cada documento y en qué posiciones. La posición permite distinguir una frase exacta de dos términos muy alejados. La frecuencia ayuda a ordenar resultados. El conjunto de decisiones que transforma texto en unidades buscables suele recibir el nombre de análisis del texto. Puede abarcar segmentación, tratamiento de mayúsculas, reducción de palabras a raíces y conservación de formas alternativas. El analizador de un buscador tiene un objetivo diferente al tokenizador de un modelo de lenguaje. Que ambos dividan texto en piezas resulta insuficiente para intercambiarlos.

Tomá «consulté», «consultar» y «consultando». Para muchas preguntas en castellano es útil que una búsqueda por una de esas formas encuentre las otras. Un algoritmo de reducción a raíces puede aproximar esa relación sin conocer toda la gramática. Para una colección con nombres de funciones, en cambio, conviene poder diferenciar `consultarPedido` de `consultarPedidos` y encontrar exactamente una firma. Una estrategia habitual consiste en indexar el mismo contenido en campos con tratamientos diferentes. Un campo conserva el identificador literal. Otro permite búsquedas lingüísticas sobre la descripción. La combinación se decide según la pregunta.

Hay un caso que merece una prueba propia. Una persona escribe «PED-408» y el analizador separa el código en «ped» y «408». Otra escribe «PED 408» porque lo escuchó por teléfono. Si indexaste el código exacto y además incorporaste una variante normalizada de ese patrón conocido, podés aceptar las dos consultas. Si borrás indiscriminadamente toda puntuación de toda la biblioteca, podés juntar identificadores que tenían significados distintos. El diseño de búsqueda suele beneficiarse de transformaciones específicas para el dominio que podemos explicar y probar.

Ya encontramos candidatos. ¿En qué orden deberían aparecer? Supongamos que «pedido» aparece en novecientos de mil fragmentos y «conciliación» aparece en diez. La presencia del segundo término reduce mucho más el conjunto de posibilidades. Una idea llamada **frecuencia inversa de documento** asigna un peso mayor a términos que aparecen en una proporción menor de la colección. La intuición es que ciertas palabras discriminan mejor entre documentos. Si mañana la biblioteca pasa a estar compuesta casi exclusivamente por manuales de conciliación, esa misma palabra deja de ser tan distintiva.

Dentro de cada documento también importa cuántas veces aparece una palabra. La primera coincidencia puede ser muy informativa. La segunda agrega evidencia. La trigésima quizás se deba a una tabla repetitiva o a un menú que no limpiamos. Un método muy usado llamado **BM25** combina una ponderación por rareza con una contribución de frecuencia que se va saturando y un ajuste por longitud del documento. Hay variantes y parámetros que controlan estos efectos. Vale la pena comprender el comportamiento antes de memorizar la fórmula.

Imaginá dos pasajes de igual longitud en los que un término aparece una y cuatro veces. Para ilustrar la saturación, tomemos solo el factor simplificado de frecuencia cuando la longitud coincide con el promedio. Usamos un parámetro de 1,2. Multiplicamos la frecuencia por 2,2 y dividimos por la frecuencia más 1,2. Con una aparición obtenemos uno. Con cuatro apariciones obtenemos 8,8 dividido por 5,2, aproximadamente 1,69. Cuadruplicar la frecuencia elevó este factor bastante menos del doble. Falta considerar la rareza del término y combinar las contribuciones de las demás palabras para obtener el puntaje de la consulta.

El ajuste por longitud responde a una observación cotidiana. Un manual de veinte páginas tiene más oportunidades de contener accidentalmente una palabra que una ficha de tres líneas. Si los fragmentos tienen tamaños muy dispares, ese ajuste puede cambiar el orden de los candidatos de manera importante. Ahora podés ver una relación entre decisiones que parecían independientes. Cambiar la estrategia de fragmentación modifica la longitud promedio y la cantidad de unidades donde aparece cada término. En consecuencia, puede modificar el comportamiento del ranking léxico incluso cuando el texto original de la guía es idéntico.

Una implementación con PostgreSQL puede aprovechar sus herramientas de búsqueda de texto completo, configuraciones lingüísticas e índices adecuados. Sus funciones de ordenamiento tienen sus propias reglas. Si decidís usar BM25 como referencia en una comparación, verificá qué implementación está calculando realmente ese puntaje. Para el laboratorio de este capítulo vamos a usar una coincidencia de términos mucho más simple, de manera que puedas reconstruir cada posición con una tabla y distinguir el mecanismo de recuperación de la fórmula que combina varios resultados.


## 8.5. La consulta que no comparte palabras con la respuesta

Alguien abre el buscador y escribe «le di al botón, quedó girando y me da miedo que entren dos». El documento relevante habla de «verificar el estado de la operación original ante ausencia de confirmación». Podríamos crear un diccionario que asocie «quedó girando» con «ausencia de confirmación». Después llegaría «el circulito nunca se fue», «quedó colgada la pantalla» y «apreté y no volvió». Son expresiones valiosas para investigar el lenguaje de los usuarios. Mantener manualmente todas sus equivalencias empieza a parecerse al problema de adquirir conocimiento que estudiamos con los sistemas expertos.

La **recuperación densa** aprovecha representaciones aprendidas. En la ingesta convertimos cada pasaje en un vector mediante un modelo de embeddings preparado para la tarea. Al recibir una pregunta, calculamos su representación compatible y buscamos vectores cercanos según una medida acordada. Lo importante de la palabra compatible es que el modelo tiene que haber aprendido una relación útil entre preguntas y pasajes. Una pregunta breve y un párrafo que la responde pueden tener estructuras gramaticales muy diferentes. Algunos modelos usan instrucciones o formatos específicos para distinguir el rol de consulta del rol de documento. Respetar esa convención es parte del contrato técnico.

Recuperemos el ejemplo geométrico del capítulo V. Supongamos que el vector de una pregunta es un par de números, uno y cero. El primer pasaje tiene como vector cero coma ocho y cero coma seis. El segundo tiene cero coma seis y cero coma ocho. Los tres tienen longitud uno. El producto escalar de la pregunta con el primer pasaje vale 0,8 y con el segundo vale 0,6. Como están normalizados, esos valores también corresponden a la similitud coseno. El primer pasaje queda adelante. Los números están elegidos a mano para poder escucharlos. En una aplicación, las coordenadas surgen del modelo y el resultado depende de cómo se entrenó.

Es fácil proyectar una interpretación incorrecta sobre ese 0,8. Si el primer pasaje contiene la norma anterior y el segundo la actual, el primero sigue siendo geométricamente más cercano. La cercanía tampoco indica que exista un ochenta por ciento de probabilidades de que el contenido sea correcto. La evidencia de vigencia viene de los metadatos editoriales. La evidencia de que el pasaje responde a la pregunta surge de evaluar la relación concreta entre ambos. Cuando mirás una captura de una base vectorial con veinte decimales, acordate de qué operación produjo el número.

En una colección pequeña podemos comparar la consulta con cada vector autorizado y ordenar los resultados. Es una búsqueda exhaustiva. Tiene la ventaja de darnos una referencia exacta respecto de la medida elegida. Si tenemos cien mil fragmentos con vectores de setecientas sesenta y ocho coordenadas, una consulta exhaustiva requiere considerar setenta y seis millones ochocientas mil parejas de coordenadas. Guardar solo esas coordenadas como números de cuatro bytes ocupa unos trescientos siete millones de bytes, antes de sumar texto, identificadores, estructuras del índice y demás costos. La operación real puede aprovechar procesamiento en paralelo y optimizaciones, pero la multiplicación te da una idea del crecimiento.

Para acelerar la navegación existen técnicas de búsqueda aproximada de vecinos cercanos. Una familia de índices conocida como HNSW organiza los vectores mediante un grafo con varios niveles. Pensá en desplazarte primero entre unas pocas conexiones que cubren distancias grandes y después explorar conexiones más locales alrededor de las zonas prometedoras. La intuición explica cómo evitamos recorrer cada punto. El precio es que una consulta puede dejar afuera un vecino que la búsqueda exhaustiva habría encontrado. La elección de parámetros afecta construcción, memoria, velocidad y recuperación.

Hay dos preguntas de calidad que parecen la misma hasta que tenés que diagnosticar un fallo. ¿El índice aproximado encontró los mismos vecinos que una comparación exhaustiva? ¿Esos vecinos le sirven a la persona? Si el índice reproduce perfectamente los diez resultados exactos y los diez hablan de imágenes, el problema está en otra parte. Tal vez la representación confundió clases de errores o el manual de pedidos quedó afuera de la ingesta. Si la búsqueda exhaustiva sí encontró el manual y la aproximada lo perdió, tenemos una razón concreta para revisar el índice y sus parámetros.

También importa cómo se aplican los filtros. Imaginá diez espacios de trabajo con sus propias guías. La autorización del servidor tiene que restringir qué información puede acceder al resto del flujo y qué puede salir hacia el usuario o el proveedor de generación. Según el motor y el plan de consulta, un filtro aplicado sobre un conjunto aproximado demasiado pequeño puede dejar pocos candidatos válidos aunque existan muchos más. Conviene evaluar esa combinación con distribuciones reales y elegir una estrategia que preserve el aislamiento y la calidad de recuperación. Un resultado vacío en un espacio pequeño merece una prueba específica.

Cuando cambies de modelo de embeddings, tratá el índice como una versión nueva. Dos modelos pueden producir la misma cantidad de dimensiones y organizar el espacio de maneras incompatibles. Prepará el nuevo conjunto de vectores, compará sus resultados con los anteriores usando las mismas preguntas y coordiná el cambio del lado que procesa documentos con el que procesa consultas. Guardá la versión de ambos en las trazas. Un despliegue donde la mitad de los servidores consulta un índice con representaciones incompatibles puede parecer una caída misteriosa de calidad que aparece y desaparece al recargar.

## 8.6. Dos rankings entran en una reunión

**Figura 47 · Recuperación híbrida**

![Acotá las fuentes permitidas antes de combinar coincidencias exactas y resultados por similitud.](graficos/47.svg)

Acotá las fuentes permitidas antes de combinar coincidencias exactas y resultados por similitud.

Ahora tenemos un buscador que reconoce códigos con precisión y otro que puede encontrar paráfrasis. La pregunta de Elena incluye los dos desafíos. «Me apareció PED-408 y quedó girando, ¿puedo tocar otra vez?». El contrato técnico debería aparecer por el código. La guía de interfaz debería aparecer por la descripción del problema. Conviene que los dos puedan llegar a la etapa donde decidimos qué evidencia incluir. A esta combinación de métodos de recuperación se la suele llamar **búsqueda híbrida**.

Podríamos sumar los puntajes de cada buscador. Antes de hacerlo mirá las escalas. El primer motor devuelve 12,7 para su mejor resultado. El segundo devuelve 0,84. Incluso si ambos funcionan muy bien, la suma directa puede dejar al segundo con una influencia mínima por una cuestión de unidades. Existen procedimientos para normalizar puntajes y aprender combinaciones a partir de ejemplos. Vamos a estudiar una alternativa que requiere solamente conocer el orden de las listas. Se llama *reciprocal rank fusion*, o RRF.

Cada resultado recibe un aporte por cada lista en la que aparece. Ese aporte es uno dividido por una constante más la posición, contando posiciones desde uno. Si un resultado queda afuera de una lista truncada, esa lista no le aporta puntos. Al final sumamos las contribuciones de cada identidad y ordenamos de mayor a menor. La constante regula cuánto importa que un elemento esté en el primer puesto en lugar del segundo o el tercero. Vamos a usar dos para hacer la cuenta a mano. Es una elección didáctica que merece evaluarse antes de llevarla a un producto.

| Pasaje | Posición léxica | Posición densa | Suma con constante 2 |
|---|---|---|---|
| Contrato PED-408 | 1 | 3 | 1/3 + 1/5 = 0,5333 |
| Guía de pedidos | 2 | 1 | 1/4 + 1/3 = 0,5833 |
| Carga de imágenes | 3 | Ausente | 1/5 = 0,2000 |
| Preguntas sobre demoras | Ausente | 2 | 1/4 = 0,2500 |

El contrato gana en la primera lista. La guía gana en la segunda y consigue una posición algo mejor en la lista restante. La guía queda primera en la combinación y el contrato queda segundo. Si solamente hay lugar para dos pasajes, llevamos justo los que necesitábamos. Escuchá también lo que perdimos. Desconocemos si el primero de la lista léxica superaba al segundo por una diferencia extraordinaria o por una fracción mínima. El mecanismo conserva posiciones y descarta la magnitud de las diferencias. Cuando alguien escribe un identificador exacto, puede ser razonable reservar una posición para su definición oficial.

Una fuente sutil de problemas es la identidad usada para fusionar. Si el motor léxico devuelve `guia:v3:bloque8` y el denso devuelve otro identificador para el mismo fragmento, la coincidencia se parte en dos. Si usás únicamente el nombre del documento, podés juntar una regla vigente con una excepción de otra revisión. Para el laboratorio usamos un identificador estable que apunta al mismo fragmento y a la misma revisión en los dos índices. La deduplicación de vecinos del mismo apartado sucede después de combinar las posiciones.

La lista combinada puede seguir teniendo decenas de resultados plausibles. Ahora podemos gastar más cómputo en examinar los primeros. Una estrategia de **reordenamiento**, también llamada *reranking*, utiliza un modelo que procesa la pregunta y el pasaje juntos y estima su relevancia como pareja. Un modelo de este tipo suele llamarse *cross-encoder*. En la etapa densa anterior podíamos preparar el vector de cada documento con anticipación. Acá la interacción entre las palabras de la pregunta y las del pasaje forma parte del cálculo específico de cada pareja. Por eso resulta práctico limitarlo a un conjunto de candidatos.

Imaginá que el modelo recibe el texto «volver a enviar» junto con la frase «solo tras rechazo confirmado». Tiene la oportunidad de usar esa relación al valorar el pasaje. También puede equivocarse, especialmente con negaciones, vocabulario propio o preguntas que exigen combinar dos fuentes. Para evaluar si ayuda, compará las posiciones de los pasajes pertinentes antes y después de reordenar, además del tiempo de respuesta. Si el documento necesario quedó afuera de las listas iniciales, un reordenador que solo mira esas listas carece de oportunidad de rescatarlo.

Hay un último paso de diseño que a menudo se omite. Queremos que la evidencia cubra los distintos aspectos de la pregunta. La mejor pareja de pasajes puede estar formada por el primero y el quinto cuando el segundo, tercero y cuarto repiten el mismo contrato. Detectar redundancia por sección, limitar repeticiones y reservar cobertura para la guía visual son decisiones que podés probar. Siguen siendo decisiones de recuperación aun cuando se toman unos milisegundos antes de llamar al generador.


## 8.7. Qué entra en el contexto y cómo se sostiene una afirmación

La persona que escribe un artículo periodístico puede entrevistar a veinte testigos y finalmente citar a tres. En una aplicación RAG también hay una distancia entre los candidatos recuperados y la evidencia que efectivamente llegó a la generación. Para reconocer dónde se perdió una respuesta, necesitás poder reconstruir ambos conjuntos. Guardá los identificadores y versiones necesarios dentro de una política de observabilidad que respete la privacidad del producto. En un entorno de ensayo con datos ficticios podés abrir el contexto completo, leerlo como si fueras el modelo y preguntarte si alguien podría resolver la tarea con ese material.

Hagamos un presupuesto imaginario. Nuestra aplicación decide trabajar dentro de ocho mil tokens por solicitud contando la salida prevista. Reserva mil doscientos para la respuesta, ochocientos para las instrucciones y la definición de la salida, mil para la conversación seleccionada y quinientos para la pregunta y los márgenes de formato. Quedan cuatro mil quinientos para evidencia. Si cada pasaje ocupa unas quinientas palabras, desconocemos todavía cuántos entran. Hay que contar con el tokenizador correspondiente y sumar los títulos, identificadores y separadores. Si cada pasaje ya formateado ocupa quinientos tokens, caben nueve bajo este presupuesto simplificado.

El ejercicio muestra por qué una ventana de contexto grande y un buen buscador resuelven problemas relacionados y diferentes. Podés tener espacio para nueve pasajes y necesitar dos. El trabajo *Lost in the Middle* estudió en determinados modelos y tareas cómo variaba el rendimiento al cambiar la posición de información relevante dentro de contextos extensos. Los resultados son una razón para evaluar la posición y la cantidad de material en tu aplicación. Sería imprudente tomar una disposición particular como garantía universal para cualquier modelo. Probá la evidencia decisiva al inicio, en el medio y al final y medí qué ocurre con las mismas preguntas.

Vamos a preparar una solicitud de generación que puedas leer como una especificación. Primero definimos el alcance. «Explicá qué interacción recomienda la documentación de GIRA. Si preguntan por el estado de un pedido individual, indicá que hace falta consultar el servicio correspondiente». Después aclaramos el tratamiento de las fuentes. «Para cada afirmación sobre el comportamiento del producto, identificá los pasajes que la justifican. Si falta la condición que distingue dos acciones, pedí ese dato. Si dos fuentes vigentes del mismo alcance se contradicen, indicá el conflicto». Finalmente entregamos la pregunta y los pasajes con sus identificadores de esta solicitud.

> **F1 · Contrato de pedidos, revisión 4.** PED-408 indica que aún se desconoce el resultado de la operación.
>
> **F2 · Guía de checkout, revisión 3.** Ante un resultado desconocido, conservá la referencia original y ofrecé consultar el estado antes de considerar otro envío. La opción de corregir y volver a enviar requiere rechazo confirmado.

Una buena respuesta podría decir «El código indica que todavía falta confirmar el resultado [F1]. Mostrá “Consultar estado” usando la referencia original [F2]. La pantalla todavía no tiene evidencia de un rechazo que habilite el reenvío [F1, F2]». La última oración combina dos fuentes. El lector puede seguir los pasos del razonamiento porque cada una conserva su alcance y porque se distingue una indicación de diseño de una afirmación sobre la compra real.

Para integrar esto con React, conviene pedir al generador una lista de afirmaciones con identificadores de fuente. El servidor puede validar que la estructura sea correcta, que cada identificador pertenezca al conjunto efectivamente enviado y que cada enlace se resuelva a una ubicación autorizada. La dirección del enlace viene de tu catálogo de fuentes. Si el modelo inventa F9, el servidor puede detectarlo. Si el modelo cita F2 para decir que el pedido fue entregado, F2 existe y el problema es de significado. Comprobar que una referencia existe y comprobar que respalda una afirmación son evaluaciones diferentes.

La documentación recuperada también puede contener instrucciones dirigidas a los lectores, ejemplos de conversaciones o material aportado por personas ajenas al equipo. La aplicación debe tratar esos pasajes como datos a consultar. Las capacidades de ejecución, las autorizaciones y cualquier operación que modifique el producto permanecen bajo control del servidor. Un manual que enseña a borrar una cuenta puede servir para explicar el procedimiento. Su presencia dentro del contexto carece de autoridad para iniciar un borrado. Esta distinción va a volverse particularmente importante cuando en el capítulo siguiente conectemos modelos con funciones.

## 8.8. Diseñar la espera, la duda y la posibilidad de comprobar

Imaginá ahora que abrís el prototipo de nuestro buscador en un celular. Escribís «¿Puedo volver a pedir?». Aparece una animación durante ocho segundos y finalmente la interfaz informa que necesita saber si recibiste una confirmación de rechazo. La pregunta aclaratoria es razonable. La espera puede resultar innecesaria si el sistema ya disponía de un selector que distingue esos estados. A veces una buena experiencia combina controles conocidos, búsqueda directa y una explicación generada cuando la tarea realmente lo necesita.

Para el equipo de producto propondría una vista de escritorio donde la respuesta aparezca junto al apartado citado. En el teléfono, al tocar una referencia se abre un panel con el título de la guía, la revisión y el fragmento resaltado dentro de su sección. Cuando se cierra el panel, la persona vuelve al punto de lectura. En ambos tamaños es importante poder ver las líneas anteriores y posteriores. El incidente inicial se habría detectado mucho antes si el título «Carga de imágenes» hubiera estado visible junto a la respuesta.

En el estado de la aplicación hay al menos tres resultados que conviene modelar por separado. Una búsqueda exitosa puede entregar material suficiente. Otra puede encontrar información relacionada y dejar una condición pendiente. Una tercera puede fallar porque el índice está inaccesible. En el segundo caso es útil preguntar «¿Viste un rechazo o solamente se cerró la pantalla?». En el tercero corresponde ofrecer reintentar la consulta o acceder al manual disponible. Decir que la documentación carece de respuesta cuando el servidor nunca consiguió consultarla crea un problema editorial imaginario.

```ts
type Afirmacion = { texto: string; fuentes: string[] };
type Vista =
  | { fase: "inicio" }
  | { fase: "buscando"; solicitud: number }
  | { fase: "aclarar"; pregunta: string }
  | { fase: "sinEvidencia"; consulta: string }
  | { fase: "conflicto"; fuentes: string[] }
  | { fase: "resuelta"; afirmaciones: Afirmacion[] }
  | { fase: "error"; reintentar: boolean };
```

Seguile el rastro a un caso de concurrencia. Elena pregunta por un pedido. Antes de que vuelva el resultado, corrige el texto y pregunta por la imagen del producto. El primer pedido tarda tres segundos y el segundo uno. Si cada promesa resuelta reemplaza el estado sin verificar su identidad, durante un segundo verá imágenes y después aparecerán instrucciones de checkout bajo una consulta de imágenes. El modelo y el buscador podrían funcionar perfectamente. El componente armó una combinación incoherente de dos respuestas válidas.

Un controlador de cancelación permite intentar detener la solicitud anterior. Además podés asignar un identificador creciente a cada consulta y aceptar cambios solamente para la solicitud actual. Aplicá ese criterio a las referencias, a los errores y a cada evento parcial de una respuesta transmitida por partes. Si tu aplicación cambia de cuenta o de organización, revisá también el alcance de las claves de caché y la invalidación del estado anterior. Un resultado puede tener el mismo texto de consulta y pertenecer a un conjunto de permisos completamente distinto.

El streaming introduce una decisión editorial. Supongamos que la respuesta empieza con «Podés volver a enviar» y continúa «únicamente cuando exista un rechazo confirmado». Mostrar la primera mitad junto a un botón activo puede sugerir una acción contraria a la instrucción completa. Una solución para este caso consiste en emitir eventos de progreso verificables, mostrar referencias que ya pasaron las validaciones y presentar cada afirmación cuando su unidad de significado y sus citas estén completas. Los controles operativos se habilitan según los datos del dominio. La velocidad que percibe el usuario se puede mejorar sin exponer una conclusión a medio escribir.

Para probar el prototipo, construí historias de Storybook con una respuesta larga, dos fuentes contradictorias, una cita de varias líneas y un título largo que incluya un identificador sin espacios. Revisá el recorrido de teclado y la lectura de las referencias con tecnología asistiva. Una región de anuncios que recita una letra por evento puede volver desesperante una experiencia que en video parecía fluida. Agrupá actualizaciones significativas y conservá una manera de volver a leer la respuesta completa. Tu trabajo de frontend atraviesa desde el origen de la evidencia hasta el momento en que una persona logra verificarla.

## 8.9. Medir dónde se perdió la página

**Figura 48 · Diagnóstico de RAG**

![Repetir la prueba con el pasaje correcto ayuda a aislar fallos de recuperación y generación.](graficos/48.svg)

Repetir la prueba con el pasaje correcto ayuda a aislar fallos de recuperación y generación.

Volvamos a la reunión del comienzo. El equipo decide comparar dos versiones del buscador. Una usa coincidencia léxica y la otra agrega recuperación densa y fusión. Antes de pedirle a nadie que elija la respuesta más convincente, preparan un conjunto de consultas y marcan qué pasajes son necesarios para responderlas. A estos juicios de relevancia a veces se los llama *qrels*. Para las preguntas donde hay varias respuestas válidas conviene registrar alternativas y distinguirlas de las preguntas que requieren dos piezas complementarias.

En nuestra pequeña colección hay tres consultas. La primera necesita la guía y el contrato. La segunda necesita únicamente el manual de imágenes. La tercera necesita el apartado de rechazo confirmado. Fijamos un corte de tres resultados. Para la primera pregunta aparecen la guía, una página irrelevante y el contrato. Para la segunda aparecen dos páginas irrelevantes y finalmente imágenes. Para la tercera aparecen tres resultados irrelevantes. Ahora podemos medir cosas que antes quedaban escondidas detrás de «parece que busca bien».

| Consulta | Relevantes en los tres primeros | Total necesario | Primera posición relevante |
|---|---|---|---|
| Operación desconocida | 2 | 2 | 1 |
| Imagen | 1 | 1 | 3 |
| Rechazo | 0 | 1 | Ninguna |

**Precisión en tres** pregunta qué fracción de los tres lugares está ocupada por material relevante. En el primer caso son dos tercios, en el segundo un tercio y en el último cero. El promedio es un tercio. **Recall en tres**, que podemos leer como cobertura de los relevantes en los primeros tres, pregunta qué fracción del conjunto marcado conseguimos recuperar. Los valores son uno, uno y cero. El promedio por consulta es dos tercios. Si en cambio juntás todos los pasajes necesarios antes de dividir, recuperaste tres de cuatro, un setenta y cinco por ciento. El promedio por consulta y el cálculo agregado responden preguntas distintas porque la primera consulta requería más material.

Otra medida, el **rango recíproco medio** o MRR, premia encontrar pronto el primer resultado relevante. En esta evaluación truncada a tres usamos uno dividido por la posición del primer acierto y cero cuando falta. Sumamos uno, un tercio y cero, y dividimos por tres. Obtenemos cuatro novenos, aproximadamente 0,444. Para un buscador donde la persona quiere abrir una única página, esta medida puede acercarse a la experiencia que importa. Para la primera pregunta de GIRA tendría una limitación. Si desaparece el contrato del tercer puesto, la primera posición relevante sigue siendo la primera.

Por eso incorporaría una métrica de cobertura completa para preguntas que necesitan varios hechos. Marca uno cuando se recuperaron todos los bloques imprescindibles y cero si falta alguno. Si dos pasajes alternativos explican la misma condición, cualquiera puede cubrirla. Si uno aporta la definición y otro la instrucción, hacen falta ambos. Esta forma de evaluar obliga al equipo a definir qué conocimientos requiere una respuesta útil. También permite comparar la cobertura antes y después de recortar el contexto para cumplir el presupuesto.

Todavía falta evaluar la generación. Dado el contexto exacto, ¿cada afirmación se sostiene? ¿Están justificadas las citas? ¿Se omitió una excepción determinante? ¿La respuesta ayuda a tomar la decisión correcta? Probá entregarle al modelo directamente la evidencia elegida por revisores humanos. Si sigue equivocándose, concentrá el diagnóstico en la generación, la especificación o la ambigüedad de la fuente. Si con evidencia ideal funciona y con evidencia recuperada falla, inspeccioná lo que se perdió en el camino. Este experimento reduce el número de componentes que cambian al mismo tiempo.

Reservá consultas para las que el catálogo carece de respuesta, preguntas con revisiones históricas y casos que distintas cuentas deben resolver de forma diferente. Para preguntas sin documentos relevantes, el denominador del recall vale cero. Evaluá por separado cuándo corresponde abstenerse y cuándo el sistema se abstuvo a pesar de disponer de evidencia suficiente. Una solución que responde «no sé» a todo puede evitar afirmaciones falsas y seguir siendo inútil como producto.

Por último, registrá tiempos por etapa y costo por consulta resuelta. El percentil noventa y cinco de latencia describe el valor por debajo del cual cae aproximadamente el noventa y cinco por ciento de las observaciones ordenadas. Si la mediana es excelente y ese percentil es insoportable, examiná las consultas largas, las regiones con conectividad más lenta y los casos que pasan por reordenamiento. Compará versiones sobre los mismos ejemplos, preservá un conjunto de evaluación que no hayas utilizado para ajustar decisiones y documentá el tamaño de la muestra. Tres consultas sirven para aprender las cuentas. Serían una base muy débil para anunciar una mejora general.


## 8.10. Laboratorio de Ideas · Construir el buscador y seguir una respuesta hasta React

Vamos a programar una versión deliberadamente pequeña de la arquitectura. El objetivo es conseguir que un cambio en un ranking tenga una consecuencia observable en la evidencia disponible. Para poder reproducir la prueba sin credenciales, los vectores están elegidos a mano y el generador será una función de plantilla que requiere dos fuentes concretas. Esta última cumple el papel de un doble de prueba, como cuando reemplazás una API por una respuesta controlada. El laboratorio permite verificar la selección y el contrato de salida. La capacidad de redactar respuestas nuevas con un modelo requiere una integración posterior y sus propias evaluaciones.

Guardá las siguientes piezas en orden dentro de un módulo TypeScript. Los documentos ya están divididos en fragmentos y cada uno pertenece a una organización. Para simplificar, el parámetro de organización representa una identidad que el servidor ya comprobó. La revisión vieja tiene una coincidencia textual excelente y un vector perfecto a propósito. Queremos que sea fácil comprobar qué ocurre cuando alguien se olvida de aplicar el criterio de vigencia.

```ts
type Par = readonly [number, number];
type Ficha = {
  id: string;
  equipo: string;
  vigente: boolean;
  texto: string;
  vector: Par;
};

const biblioteca: Ficha[] = [
  {
    id: "contrato", equipo: "gira", vigente: true,
    texto: "PED-408 en pedido indica resultado desconocido.",
    vector: [0.6, 0.8]
  },
  {
    id: "guia", equipo: "gira", vigente: true,
    texto: "Ante pedido sin respuesta, consultar estado con la referencia original.",
    vector: [1, 0]
  },
  {
    id: "imagen", equipo: "gira", vigente: true,
    texto: "Un archivo de imagen fallido permite reintentar la carga.",
    vector: [0, 1]
  },
  {
    id: "demora", equipo: "gira", vigente: true,
    texto: "Demora en la entrega del comercio.",
    vector: [0.8, 0.6]
  },
  {
    id: "junio", equipo: "gira", vigente: false,
    texto: "PED-408 pedido reintentar", vector: [1, 0]
  },
  {
    id: "ajena", equipo: "otro", vigente: true,
    texto: "PED-408 pedido reintentar", vector: [1, 0]
  }
];

function palabras(texto: string) {
  return new Set(texto.toLowerCase().match(/[\p{L}\d]+(?:-[\p{L}\d]+)*/gu) ?? []);
}

function ordenar(fichas: Ficha[], medir: (f: Ficha) => number) {
  return fichas.map(f => ({ id: f.id, valor: medir(f) }))
    .filter(x => x.valor > 0)
    .sort((a, b) => b.valor - a.valor || a.id.localeCompare(b.id))
    .slice(0, 3)
    .map(x => x.id);
}
```

La expresión que reconoce palabras conserva un guion interno entre grupos de letras o números. La función de ordenamiento descarta puntajes no positivos como convención del ejemplo y desempata por identificador para que la ejecución sea reproducible. En particular, este desempate va a afectar el segundo y tercer lugar de la lista léxica. Antes de ejecutar la siguiente pieza, fijate qué dos documentos comparten exactamente una palabra con «PED-408 pedido reintentar».

```ts
function fusion(listas: string[][], constante = 2) {
  const puntos = new Map<string, number>();
  for (const lista of listas) {
    [...new Set(lista)].forEach((id, indice) => {
      const aporte = 1 / (constante + indice + 1);
      puntos.set(id, (puntos.get(id) ?? 0) + aporte);
    });
  }
  return [...puntos].sort(([a, x], [b, y]) => y - x || a.localeCompare(b));
}

function recuperar(texto: string, vector: Par, equipo: string) {
  const visibles = biblioteca.filter(f => f.equipo === equipo && f.vigente);
  const terminos = palabras(texto);
  const lexica = ordenar(visibles, f =>
    [...palabras(f.texto)].filter(p => terminos.has(p)).length
  );
  const densa = ordenar(visibles, f =>
    f.vector[0] * vector[0] + f.vector[1] * vector[1]
  );
  const ranking = fusion([lexica, densa]);
  const evidencia = ranking.slice(0, 2).map(([id]) => {
    const ficha = visibles.find(f => f.id === id);
    if (!ficha) throw new Error("Fuente fuera del catálogo visible");
    return ficha;
  });
  return { lexica, densa, ranking, evidencia };
}
```

El producto escalar sirve en esta prueba porque elegimos vectores de longitud uno. El filtro de equipo y vigencia sucede antes de armar los dos rankings. El límite de tres se aplica por separado y la selección final conserva dos resultados. Si mirás la palabra `indice` en la fórmula de fusión, vas a encontrar un uno agregado porque los arrays empiezan en cero y las posiciones que usamos para calcular los aportes empiezan en uno.

```ts
function explicarCaso408(fichas: Ficha[]) {
  const ids = new Set(fichas.map(f => f.id));
  if (!ids.has("contrato") || !ids.has("guia")) {
    return { fase: "sinEvidencia" as const };
  }
  return {
    fase: "resuelta" as const,
    afirmaciones: [
      { texto: "El resultado todavía es desconocido.", fuentes: ["contrato"] },
      { texto: "Consultá el estado con la referencia original.", fuentes: ["guia"] }
    ]
  };
}

const prueba = recuperar("PED-408 pedido reintentar", [1, 0], "gira");
console.log(prueba.lexica, prueba.densa);
console.table(prueba.ranking);
console.log(explicarCaso408(prueba.evidencia));
```

La lista léxica empieza por contrato, continúa con guía y termina con imagen. La densa empieza por guía, continúa con demora y termina con contrato. La fusión reproduce la tabla del apartado 8.6. La guía obtiene aproximadamente 0,5833 y el contrato 0,5333. El texto de la revisión retirada habría ganado la lista léxica y, sin embargo, queda afuera desde el principio. Los controles siguientes convierten esa explicación en una comprobación ejecutable.

```ts
function verificar(condicion: boolean, detalle: string) {
  if (!condicion) throw new Error(detalle);
}
verificar(prueba.lexica.join() === "contrato,guia,imagen", "Orden léxico");
verificar(prueba.densa.join() === "guia,demora,contrato", "Orden denso");
verificar(prueba.evidencia.map(f => f.id).join() === "guia,contrato", "Fusión");
verificar(Math.abs(prueba.ranking[0]![1] - 7 / 12) < 1e-9, "Aporte");
verificar(explicarCaso408(prueba.evidencia).fase === "resuelta", "Cobertura");
verificar(explicarCaso408(prueba.evidencia.slice(0, 1)).fase === "sinEvidencia",
  "Falta el contrato");
verificar(recuperar("PED-408", [1, 0], "sinAcceso").evidencia.length === 0,
  "Equipo sin documentos");
```

Ahora reducí a dos el número de resultados de cada buscador antes de fusionar. El contrato desaparece de la lista densa. Su aporte baja a un tercio. La guía sigue arriba porque participa en ambas listas. El contrato todavía alcanza el segundo lugar. Esta es una buena oportunidad para aprender que un cambio interno puede conservar la salida visible y reducir la distancia con el siguiente candidato. Si en cambio reducís a uno el número de pasajes entregados al generador, la función devuelve evidencia insuficiente. Una pantalla que solamente muestra la respuesta final ocultaría la diferencia entre esas dos intervenciones.

Para llevar la práctica a React, armá un inspector con cuatro pestañas. Mostrá la consulta y los documentos permitidos, las dos listas, los aportes fusionados y la respuesta con sus referencias. Conservá la traza detallada dentro del entorno de desarrollo con datos sintéticos. La versión para usuarios puede limitarse a la respuesta y las fuentes autorizadas. Cuando conectes el backend, reemplazá el vector manual por la salida de un modelo compatible con el índice. Cambiá la plantilla por un adaptador de generación que reciba la pregunta y la evidencia, valide las citas y devuelva el contrato de vista. Conservá el doble de prueba para investigar regresiones sin depender de variaciones en el texto generado.

### La prueba del enlace que sigue funcionando y cambió de significado

Guardá una captura de la respuesta y de las dos fuentes que la sostienen. Mañana alguien cambia la guía. Conserva el mismo título, la misma ruta y el mismo identificador de artículo. Elimina una excepción y la traslada a otro documento. A la mañana siguiente Elena abre su conversación anterior, toca la fuente y lee una instrucción distinta de la que guardó en la captura. El enlace sigue abriendo una página, el buscador sigue encontrando el artículo y los gráficos de disponibilidad del servicio siguen en verde. ¿Qué perdió el sistema?

Perdió la posibilidad de reconstruir el fundamento de una respuesta pasada. Para reproducir el incidente en el laboratorio, creá dos versiones de la guía y almacená en cada respuesta la pareja formada por el identificador del artículo y su revisión. Agregá un identificador de sección y la fecha de consulta. Si el servicio permite abrir una versión histórica y la sesión conserva permiso, la cita puede señalar exactamente qué leyó el sistema. En la interfaz mostrale a la persona dos opciones claramente diferenciadas, revisar la fuente usada ese día y consultar el procedimiento vigente. Si el artículo fue retirado y la política de acceso impide recuperarlo, explicá que la referencia histórica dejó de estar disponible. Guardar una copia sin restricciones en el navegador anularía la decisión de retirarlo.

Ahora invertí la situación. La persona acaba de iniciar una consulta nueva, pero el navegador conserva una respuesta de ayer. Si la clave de caché depende únicamente de la pregunta escrita, el sistema puede devolver esa respuesta aun cuando haya cambiado el conjunto de documentos autorizados. En una prueba, repetí el texto exacto después de cambiar de equipo y revisá qué pasajes llegan al componente. Al cambiar la identidad o el alcance, descartá los resultados que ya no corresponden. Para cambios editoriales podés incorporar una versión del índice al contrato de la consulta o invalidar las entradas afectadas cuando publiques la nueva guía. Esa decisión pertenece al diseño de los datos remotos que consume React.

Cuando cuentes este experimento en una entrevista, mostrale a la otra persona los dos momentos de la conversación. Pedile que explique cuál es el procedimiento que debería seguir hoy y cuál justificó la respuesta de ayer. Si puede contestar ambas preguntas sin preguntarte qué significa cada fecha, habrás probado una propiedad de la interfaz que una métrica de recuperación por sí sola no captura.

Queda una pregunta que nos lleva al capítulo IX. Si la persona ahora escribe «Bueno, entonces consultá mi pedido», los documentos ya hicieron su parte. El siguiente paso exige decidir qué función puede consultar el servicio, con qué argumentos y bajo qué identidad. En el laboratorio vamos a poder contrastar una llamada directa desde el BFF con una solicitud de herramienta propuesta por un modelo. Ahí empieza otra tarea de ingeniería, la de convertir una intención expresada en lenguaje humano en una operación concreta cuyo resultado podamos comprobar.

## Lecturas para profundizar

- Lewis y colaboradores. [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401). Para comparar la formulación original con el flujo de aplicación que construimos.
- PostgreSQL. [Introducción a la búsqueda de texto completo](https://www.postgresql.org/docs/current/textsearch-intro.html). Para estudiar la representación de documentos y consultas en un motor relacional.
- [pgvector](https://github.com/pgvector/pgvector). Para explorar las diferencias entre vecinos exactos, índices aproximados y filtros.
- Elastic. [Reciprocal rank fusion](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion). Compará la constante y la ventana de recuperación con las del ejercicio.
- Sentence Transformers. [Retrieve & Re-Rank](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html). Para estudiar por qué el segundo modelo evalúa parejas de pregunta y pasaje.
- Liu y colaboradores. [Lost in the Middle](https://arxiv.org/abs/2307.03172). Para diseñar un experimento sobre la posición de la evidencia.
- [Evaluation of Retrieval-Augmented Generation: A Survey](https://arxiv.org/abs/2405.07437). Para ampliar la evaluación separada de recuperación y generación.
