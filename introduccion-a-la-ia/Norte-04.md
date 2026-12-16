# Capítulo IV. ¿Cuánto mide una palabra?

*De los caracteres que dibuja el navegador a los identificadores que recibe una red neuronal.*

## 4.1. Cinco letras, seis bytes y una discusión entre equipos

Elena vuelve a abrir su consulta en Fraternity App. En la pantalla figura la conversación anterior, incluida la frase que escribió desde el teléfono. Hay un pequeño buscador en el encabezado. Teclea «pagué» y el buscador encuentra dos mensajes entre los siete que intercambió con tesorería. Al seleccionar el primero, la aplicación resalta exactamente la palabra que buscó. En el segundo mensaje resalta «agué» y el espacio siguiente. Elena prueba de nuevo. El error se repite. Te llega una captura con dos palabras aparentemente idénticas y dos rectángulos amarillos que empiezan en posiciones distintas.

Mientras tanto, una persona del equipo está instrumentando el asistente nuevo. Como quiere poner un límite al tamaño de cada consulta, agrega un contador debajo del campo de texto. Desde QA le preguntan qué está contando. Responde que caracteres. El backend le había pedido que limitara a cierta cantidad de bytes. Quien trabaja en la integración con el modelo esperaba un presupuesto de tokens. Los tres habían aprobado el mismo boceto, un círculo que se completa mientras escribís, con dos números separados por una barra. Todos podían imaginar cómo se vería el control. Ninguno había tenido que especificar qué magnitud representaba el dibujo.

En este capítulo vas a ocupar los tres puestos. Primero vas a medir el texto como lo haría una aplicación de edición. Después vas a transportarlo a través de una conexión y a recuperarlo aunque llegue partido en lugares incómodos. Finalmente vas a construir un pequeño tokenizador, enseñarle un vocabulario a partir de ejemplos y convertir un mensaje nuevo en la secuencia de identificadores que podría recibir un modelo. Al volver al problema del resaltado vas a tener suficientes instrumentos para demostrar dónde se perdió una posición. Todos los casos y números de producto son ficticios. Las propiedades del texto se pueden comprobar con las herramientas del navegador.

En el capítulo anterior estudiamos cómo una red modifica sus parámetros para reducir un error. Quedó una pregunta anterior al primer cálculo. Cuando alguien escribe una oración, ¿qué cantidades exactas colocamos a la entrada de la red? Si quisiéramos darle una imagen a un programa, podríamos comenzar por una grilla de píxeles y un conjunto de canales de color. En una oración, hasta la decisión de cuáles son las unidades tiene consecuencias. Un hablante reconoce «pagué» como una palabra. Podría distinguir una raíz y una terminación. Un tipógrafo prestaría atención al acento y al espacio que deja la letra de al lado. Un programa de transporte podría dividir la misma información en dos paquetes sin saber dónde termina la primera letra. Hay diferentes respuestas útiles según el trabajo que queramos realizar.

Para orientar la lectura, conviene rescatar una costumbre del diseño gráfico. Cada vez que alguien te pregunta cuánto mide una pieza para imprimir, seguramente quieras saber si te está hablando del tamaño final, del área con sangrado o de las dimensiones del archivo en píxeles. Si te dice que mide mil, falta información. Mil píxeles pueden producir tamaños físicos muy diferentes. En una aplicación de inteligencia artificial, «mi entrada mide mil» exige una precisión parecida. Hay que identificar la unidad, la transformación que ya sufrió la entrada y, en algunos casos, la versión exacta del procedimiento que se usó para contarla.

Empecemos con tres observaciones que podés repetir en la consola. En los ejemplos de código de este capítulo, los bloques TypeScript se pueden reunir en el orden de lectura en un único archivo. Para ejecutar las expresiones puramente JavaScript también sirve la consola del navegador. Las cadenas que contienen una barra invertida seguida de la letra u y cuatro dígitos indican un valor Unicode. Así podemos construir dos textos diferentes aun cuando la tipografía de la página los dibuje de la misma manera.

```ts
const simple = "pagué"
const combinado = "pague\u0301"
const utf8 = new TextEncoder()

console.table([simple, combinado].map(texto => ({
  texto,
  unidadesJS: texto.length,
  puntos: Array.from(texto).length,
  bytes: utf8.encode(texto).length
})))
```

Para la primera cadena los resultados son cinco, cinco y seis. Para la segunda son seis, seis y siete. Si estás escuchando, probá retener únicamente este detalle. Dos personas escribieron lo que ven como la misma palabra. La segunda utilizó una pieza adicional para dibujar la última vocal. La diferencia en la cantidad de piezas se propaga hasta el tamaño de la transmisión.

Ahora imaginá que guardamos en una base de datos una anotación que dice «resaltar desde cinco hasta diez». ¿Sobre cuál de las dos cadenas se calcularon los números? ¿Están contando posiciones de JavaScript o unidades del archivo transmitido? ¿Incluye el último extremo? Un registro puede resultar perfectamente válido para la base de datos y seguir siendo imposible de interpretar con certeza para el equipo que recibe la respuesta. Necesitamos construir una pequeña teoría de las posiciones antes de agregarle inteligencia al buscador.

## 4.2. Del dibujo de una letra a la selección del cursor

**Figura 34 · Una vocal con dos representaciones**

![El carácter é puede escribirse con uno o dos puntos de código. Normalizar en NFC permite comparar estas dos variantes.](graficos/34.svg)

El carácter é puede escribirse con uno o dos puntos de código. Normalizar en NFC permite comparar estas dos variantes.

Recordá las primeras veces que abriste una tipografía en un editor de vectores. Una letra podía convertirse en un conjunto de curvas, nodos y contraformas. Dos familias tipográficas podían resolver la misma letra de maneras tan diferentes que, superpuestas, apenas coincidían sus contornos. Aun así, al cambiar la fuente de un documento seguías pudiendo buscar la palabra escrita. Esa independencia se consigue separando la identidad del texto de los dibujos concretos que lo representan en pantalla.

La palabra *glifo* designa una forma gráfica que participa en la representación de texto. En algunas fuentes, la secuencia formada por la efe y la i se dibuja mediante una ligadura, un único glifo diseñado para que las dos letras se relacionen mejor. El documento puede seguir conteniendo dos letras. En otras situaciones, el motor tipográfico necesita combinar varios glifos para representar una sola unidad que la persona reconoce al leer. Contar dibujos resulta poco útil para guardar la posición de un comentario que tiene que sobrevivir a un cambio de tipografía.

Unicode ofrece un sistema para identificar elementos del texto mediante valores numéricos. Cada posición de ese espacio se llama punto de código. Es habitual escribirla con el prefijo U+ y una cantidad en hexadecimal. La letra e minúscula ocupa U+0065. La vocal é precompuesta ocupa U+00E9. El acento agudo combinante ocupa U+0301. En el ejemplo anterior llegamos a un resultado visual parecido por dos caminos. En uno recurrimos a U+00E9. En el otro escribimos U+0065 y después U+0301. Unicode reconoce una equivalencia canónica entre esas dos representaciones, una propiedad que vamos a aprovechar dentro de unas páginas.

Para trabajar con lo que una persona suele percibir como una unidad al editar texto, existe una aproximación denominada grupo de grafemas extendido. Las reglas de segmentación establecen dónde permitir una separación y dónde conviene mantener juntos varios puntos de código. En la segunda versión de «pagué», la e y el acento forman uno de esos grupos. Un ejemplo especialmente claro es la bandera de Argentina. La secuencia utiliza dos indicadores regionales. En un dispositivo que tenga la representación gráfica correspondiente, probablemente veas una bandera. La segmentación de grafemas permite tratar la pareja como una unidad aun cuando cambie la apariencia de esa bandera entre dispositivos.

JavaScript agrega una capa que conocés desde hace años, aunque quizá nunca hayas tenido necesidad de estudiarla por separado. Una cadena se indexa mediante unidades de código de dieciséis bits siguiendo la organización de UTF-16. Algunos puntos de código ocupan una unidad y otros requieren dos. A la pareja que representa uno de esos valores se la llama par sustituto. Por eso la longitud de un emoji como una cara sonriente puede ser dos, aun cuando el recorrido de la cadena mediante su iterador produzca un solo punto de código. El operador de expansión y la función que usamos antes, Array.from, aprovechan ese iterador para recorrer la cadena.

```ts
const segmentador = new Intl.Segmenter("es", {
  granularity: "grapheme"
})

function medidas(texto: string) {
  return [
    texto.length,
    Array.from(texto).length,
    Array.from(segmentador.segment(texto)).length,
    utf8.encode(texto).length
  ]
}

for (const ejemplo of ["A", "é", "e\u0301", "😀", "🇦🇷", "👩‍💻"]) {
  console.log(ejemplo, medidas(ejemplo))
}
```

| Muestra | Unidades UTF-16 | Puntos de código | Grafemas extendidos | Bytes UTF-8 |
|---|---:|---:|---:|---:|
| A | 1 | 1 | 1 | 1 |
| é precompuesta | 1 | 1 | 1 | 2 |
| e con acento combinante | 2 | 2 | 1 | 3 |
| 😀 | 2 | 1 | 1 | 4 |
| 🇦🇷 | 4 | 2 | 1 | 8 |
| 👩‍💻 | 5 | 3 | 1 | 11 |

La última fila vale una pausa. La secuencia contiene una mujer, un carácter de unión de ancho cero y una computadora portátil. La combinación suele representarse mediante un emoji de una profesional de la informática. Dos unidades para la primera figura, una para la unión y dos para la última dan cinco unidades UTF-16. En UTF-8 esas tres partes ocupan cuatro, tres y cuatro bytes. La misma unidad de edición atraviesa once bytes. Este resultado te permite anticipar por qué cortar una cadena después de una cantidad fija de posiciones puede dejar una figura incompleta.

En una caja de texto de React, el atributo de longitud máxima del control de HTML y el valor de la propiedad length trabajan con unidades UTF-16. Si el equipo define un límite de cuarenta grafemas, conviene escribir esa regla de manera explícita y comprobar el resultado de pegar texto, escribir con un método de composición y editar en el medio. En los métodos de composición, varios eventos intermedios participan en la construcción de una unidad final. Si reemplazás el contenido en cada evento, podés interferir con el teclado antes de que la persona termine de elegir el carácter. Un contador amable durante la edición y una validación definitiva al confirmar suelen dar más espacio para resolver estos casos.

Hay otra decisión de producto escondida acá. Si lo que te preocupa es que el nombre de una categoría entre en la barra de navegación, hasta un conteo impecable de grafemas puede ser una medida equivocada. Probá escribir ocho íes y ocho emes en una fuente proporcional. El ancho consumido cambia aunque los cuatro contadores de nuestra tabla coincidan. Para una restricción de composición necesitás observar la disposición real de la interfaz, incluyendo el tamaño de texto que eligió la persona. Cada instrumento conserva algunas propiedades y deja otras afuera.

## 4.3. UTF-8 desde adentro y una respuesta que llega en pedazos

Vamos a seguir una vocal hasta el cable. Si conocés la sintaxis hexadecimal de CSS, ya tenés experiencia con el sistema de numeración que vamos a usar. El número decimal 233 se representa en hexadecimal como E9. La E vale catorce veces dieciséis y el nueve agrega las nueve unidades restantes. Ese valor corresponde al punto de código de la é precompuesta. Si enviáramos directamente un byte con el valor E9 y el destinatario intentara leerlo como UTF-8, encontraría el comienzo de una secuencia que todavía necesita dos bytes de continuación. Una sola cantidad numérica puede requerir una distribución específica para que el receptor la interprete correctamente.

UTF-8 permite representar valores escalares Unicode válidos utilizando entre uno y cuatro bytes. Los primeros 128 valores conservan la representación habitual de ASCII. Cada uno de esos bytes empieza con un bit cero y dispone de siete posiciones para el valor. Para cantidades mayores aparecen prefijos que indican el tamaño total de la secuencia. En una de dos bytes, el primero comienza con los bits uno, uno y cero. Le quedan cinco posiciones disponibles para la información. El segundo comienza con uno y cero, y le quedan seis posiciones. Sumadas, las partes útiles de ambos bytes permiten transportar once bits.

Construyamos la é. El número 233 en binario es 11101001. Completamos con tres ceros a la izquierda para tener once posiciones. Separamos el resultado en dos grupos. Al primero le quedan los cinco bits 00011. Al segundo le quedan los seis bits 101001. Agregamos los prefijos que acabamos de estudiar. Obtenemos 11000011 y 10101001. En hexadecimal son C3 y A9. En decimal, 195 y 169. Son exactamente los dos números que encontramos al inspeccionar la palabra en el primer capítulo. Esta vez sabemos de dónde salió cada uno.

| Intervalo de valores válidos | Patrón del primer byte | Bytes de continuación |
|---|---|---:|
| U+0000 a U+007F | 0xxxxxxx | 0 |
| U+0080 a U+07FF | 110xxxxx | 1 |
| U+0800 a U+FFFF, excluidos sustitutos | 1110xxxx | 2 |
| U+10000 a U+10FFFF | 11110xxx | 3 |

En la tabla, cada equis representa una posición que transporta información del valor. Además de los prefijos, un decodificador correcto comprueba restricciones como la longitud mínima de la representación y la exclusión de valores reservados a los sustitutos de UTF-16. Los ejemplos de escritorio sirven para entender la estructura. Para procesar contenido real conviene utilizar una implementación establecida que contemple las secuencias incompletas y las inválidas.

Ahora imaginá que el asistente responde con la palabra «pagué» y que la capa de lectura de la aplicación recibe inicialmente los bytes 112, 97, 103, 117 y 195. El último valor indica que empezó una secuencia de dos bytes. La siguiente lectura entrega 169. Las dos lecturas, consideradas juntas, contienen toda la información. ¿Qué pasa si tratamos la primera como un archivo terminado y la segunda como otro archivo independiente?

```ts
const bytesPago = utf8.encode(simple)
const parteA = bytesPago.slice(0, 5)
const parteB = bytesPago.slice(5)
const roto = new TextDecoder().decode(parteA)
  + new TextDecoder().decode(parteB)

const lector = new TextDecoder("utf-8", { fatal: true })
const entero =
  lector.decode(parteA, { stream: true }) +
  lector.decode(parteB, { stream: true }) +
  lector.decode()

console.log({ roto, entero })
```

La primera versión produce «pagu��». El decodificador inicial cree que la transmisión terminó con una pieza faltante y coloca el carácter de reemplazo. El siguiente encuentra una continuación sin comienzo y vuelve a colocar uno. En la segunda versión el lector conserva información entre llamadas porque le indicamos que todavía esperamos datos. Cuando llega el byte restante consigue reconstruir la vocal. La última llamada vacía cierra la operación. Si faltaran datos y hubiéramos elegido la modalidad estricta, indicada por la opción fatal, se produciría una excepción que el producto tendría que manejar.

Esto te permite distinguir dos niveles de un asistente que transmite su respuesta poco a poco. En el primero reconstruís texto a partir de bytes. En el segundo interpretás las convenciones del protocolo que viaja dentro de ese texto. Una aplicación puede enviar un objeto JSON por línea, eventos separados por una línea vacía o alguna otra estructura acordada. Haber reconstruido todas las letras de un fragmento todavía deja abierta la posibilidad de que la comilla final o la llave de cierre aparezcan en la próxima lectura. El programa conserva un resto pendiente hasta disponer de una unidad completa del protocolo.

En una interfaz React podés acumular el contenido recibido y publicar actualizaciones visuales a una frecuencia razonable. Si cada fragmento activa el análisis de un documento Markdown entero, el tiempo de renderizado puede crecer a medida que se alarga la respuesta. Medí por separado cuánto tarda en llegar el primer dato, cuánto tarda en aparecer la primera oración legible y cuánto tiempo se consume actualizando la vista. Un usuario que espera instrucciones importantes agradece poder leer el comienzo mientras el resto llega. También agradece que el lugar que estaba leyendo permanezca estable cuando la siguiente línea completa una tabla y cambia su altura.

Al depurar este recorrido registraría en una prueba controlada la posición del corte, los bytes de entrada, el texto reconstruido y el evento obtenido. Basta una palabra ficticia para aislar un problema del decodificador. El contenido privado de una conversación completa agrega un riesgo innecesario cuando lo único que necesitamos comprobar es qué ocurrió entre los bytes 195 y 169.

## 4.4. La palabra correcta en el lugar equivocado

Ya podemos volver al error que vio Elena. Reproducilo con la frase «Café pagué hoy». Esta vez construí la primera vocal acentuada con dos puntos de código y la segunda con uno. En la pantalla se ven cuatro letras antes del espacio. La representación interna que usa JavaScript contiene cinco unidades antes de ese espacio. Cuando el buscador normaliza la frase, la primera e y su acento se combinan. A partir de ese instante, todas las posiciones siguientes del texto normalizado quedan desplazadas una unidad respecto del original.

```ts
const original = "Cafe\u0301 pagué hoy"
const paraBuscar = original.normalize("NFC")
const inicio = paraBuscar.indexOf("pagué")
const fin = inicio + "pagué".length
console.log(inicio, fin, paraBuscar.slice(inicio, fin))
console.log(original.slice(inicio, fin))
```

Los números son cinco y diez. El corte sobre la representación normalizada produce «pagué». El mismo corte sobre el original produce un espacio seguido de «pagu». Si intercambiás la dirección del error y calculás el intervalo en el original para aplicarlo a la versión compuesta, obtenés exactamente la captura del prólogo. La selección empieza una letra tarde, conserva «agué» e incluye el espacio siguiente. La coincidencia se encontró bien. El fallo ocurrió al transferir una posición entre dos versiones del texto.

Unicode define varias formas de normalización. La forma NFD realiza una descomposición canónica. Entre otras cosas permite representar una vocal acentuada mediante la vocal y su marca combinante cuando existe esa descomposición. NFC realiza la descomposición canónica, el ordenamiento correspondiente y una recomposición cuando las reglas lo permiten. NFKD y NFKC también aplican equivalencias de compatibilidad que pueden eliminar distinciones tipográficas. Por ejemplo, el carácter que dibuja un dos elevado puede convertirse en un dos ordinario. Esto resulta útil en ciertos índices de búsqueda, aunque puede alterar el sentido de una expresión matemática si lo aplicás indiscriminadamente.

Conviene evitar otra confusión frecuente. Convertir dos secuencias canónicamente equivalentes a NFC conserva el acento de «pagué». Si el equipo quiere permitir que alguien escriba «pague» y encuentre «pagué», hay que definir una política de búsqueda adicional. En español, eliminar todas las marcas después de descomponer también podría convertir «año» en «ano». Hay situaciones en que una búsqueda tolerante mejora la experiencia y otras en que mezclar términos diferentes introduce un problema grave para quien intenta distinguirlos. Una estrategia posible es mostrar primero coincidencias exactas y ofrecer coincidencias aproximadas en un grupo identificado.

Para el caso sencillo de Elena hay una solución económica. Si el texto se puede mostrar en NFC, utilizá esa misma versión tanto para buscar como para dibujar. Guardá el original por separado cuando sea necesario conservarlo. Si el producto exige que la vista reproduzca el texto original exactamente, podés construir un índice que relacione cada segmento procesado con su intervalo de origen. Lo vamos a hacer para coincidencias de grafemas completos bajo normalización canónica. Los intervalos incluyen el inicio y dejan afuera el extremo final, igual que el método slice. El procedimiento busca la primera coincidencia y declara una política para las consultas vacías.

```ts
function localizar(texto: string, consulta: string) {
  const buscado = consulta.normalize("NFC")
  if (!buscado) return null
  const bordes = new Map<number, number>([[0, 0]])
  let clave = ""
  for (const { segment, index } of segmentador.segment(texto)) {
    clave += segment.normalize("NFC")
    bordes.set(clave.length, index + segment.length)
  }
  let desde = 0
  while (desde < clave.length) {
    const pos = clave.indexOf(buscado, desde)
    if (pos < 0) break
    const a = bordes.get(pos)
    const b = bordes.get(pos + buscado.length)
    if (a !== undefined && b !== undefined) {
      return { desde: a, hasta: b, unidad: "utf16" as const }
    }
    desde = pos + 1
  }
  return null
}
```

Imaginate dos reglas graduadas sobre la misma mesa. La primera mide la clave que usamos en la búsqueda. La segunda mide la cadena original. Cada vez que terminamos de procesar un grafema trazamos una línea que conecta ambos bordes. Si la consulta empieza o termina dentro de una unidad que elegimos conservar, el procedimiento salta esa aparición y busca la siguiente. Estamos definiendo algo concreto para la experiencia de usuario. Quien busque solamente la figura de una computadora portátil no obtendrá automáticamente la mitad del emoji compuesto de la profesional. Otra aplicación podría preferir resaltar la figura completa y explicar la coincidencia más amplia.

En React, una vez obtenido el intervalo, podés pintar el texto anterior, el segmento marcado dentro de un elemento de resaltado y el contenido posterior como tres hijos de un mismo contenedor. La cadena se conserva como texto durante todo el recorrido. Si el resultado llega por una API, incluí la unidad de los desplazamientos y una referencia a la versión de la cadena. Cuando alguien modifica el mensaje entre la búsqueda y la visualización, un intervalo calculado sobre el contenido anterior vuelve a ser ambiguo aunque se mantengan exactamente las mismas convenciones de medición.

## 4.5. Elegir las piezas con las que un modelo aprende a leer

Abrí mentalmente una hoja de cálculo. En la primera columna vamos a colocar todas las unidades que el modelo puede recibir como entrada. En la segunda vamos a asignar a cada unidad un número entero. Más adelante, en el capítulo V, cada identificador permitirá acceder a una fila de números aprendidos. Antes de construir esa tabla necesitamos decidir qué merece ocupar una fila. ¿Incluimos «transferencia» completa? ¿Separamos «transfer» y «encia»? ¿Reservamos una fila para cada letra? ¿Qué hacemos con el nombre de una función recién inventada?

Tomá la expresión «consultarSaldoDeDiciembre». Una persona con experiencia en JavaScript probablemente detecte cuatro componentes porque reconoce la convención de comenzar las palabras interiores con mayúsculas. Un procedimiento que separe exclusivamente por espacios podría tratarla como una sola palabra. Si el vocabulario se construyó a partir de mensajes administrativos, es poco probable que haya visto ese nombre exacto. Una estrategia que asigne un único identificador de desconocido a todas las palabras nuevas eliminaría justamente la diferencia entre «consultarSaldoDeDiciembre» y «consultarSaldoDeNoviembre». Para un asistente de programación, esa diferencia puede determinar el archivo o la función que necesita inspeccionar.

En el extremo opuesto, podemos reservar un identificador para cada uno de los 256 valores posibles de un byte. Si la información de entrada es una secuencia de bytes, tenemos cobertura completa de esas unidades. El nombre anterior requerirá muchas posiciones. Una palabra frecuente volverá a ocupar su longitud completa cada vez que aparezca. A cambio, incluso un nombre que nadie utilizó en el entrenamiento se puede representar pieza por pieza. Existen modelos que trabajan con unidades muy pequeñas y arquitecturas diseñadas para aprovecharlas. La elección de la unidad está ligada a cuánto cuesta procesar una secuencia y qué regularidades esperamos que el sistema pueda aprovechar.

La tokenización por subpalabras explora una zona intermedia. Conserva unidades pequeñas que permiten formar expresiones nuevas e incorpora combinaciones frecuentes que resuelven parte del trabajo repetitivo. En una colección de documentos de frontend podrían repetirse expresiones como «component», «className», «padding» y «return». En conversaciones de tesorería aparecerían con mayor frecuencia «pago», «cuota» y «comprobante». El tamaño final del vocabulario y el material empleado para construirlo influyen en las piezas disponibles. La intuición de quien lee el texto puede coincidir con algunos cortes y discrepar por completo con otros.

Hay una diferencia entre el aprendizaje del tokenizador y el aprendizaje posterior de la red. Durante la preparación de un tokenizador BPE aprendemos qué pares combinar y con qué prioridad. Podemos explicar muchas de esas decisiones contando apariciones. Durante el entrenamiento de una red de lenguaje ajustamos parámetros continuos para mejorar un objetivo, por ejemplo la predicción de la siguiente pieza. El primer procedimiento puede realizarse antes de iniciar el segundo. Una vez entrenado el modelo con determinados identificadores, existe una dependencia fuerte entre la numeración del tokenizador y las filas que el modelo aprendió a utilizar.

Conviene además separar las etapas de una implementación. Algunas comienzan normalizando el texto según una política específica. Después realizan una pretokenización que delimita regiones donde se permiten ciertas combinaciones. Un procedimiento puede separar grupos de números, signos y letras antes de aplicar las fusiones. Otro puede asociar un espacio con la palabra siguiente. Más adelante se ejecuta el algoritmo que selecciona las unidades del vocabulario. Finalmente puede haber un procesamiento adicional para incorporar marcadores de comienzo, separadores entre segmentos u otras señales necesarias para la arquitectura. Los detalles dependen del modelo y de su configuración.

Pensá en la diferencia entre «pago» al comienzo de una respuesta y « pago» después de una palabra. Si un vocabulario incluye la combinación formada por un espacio y la palabra completa, esas dos entradas podrían producir identificadores distintos. En un ejemplo hipotético, la primera se divide en «pag» y «o», mientras la segunda ocupa una única pieza. Agregar un carácter redujo la cantidad de tokens. También puede ocurrir lo contrario. Por eso contar cada palabra en aislamiento y sumar los resultados puede producir un valor distinto al de tokenizar la cadena final.

Este hecho se vuelve importante para un frontend que muestra un estimador en vivo. Supongamos que la persona está escribiendo una consulta larga y el equipo quiere actualizar el contador solamente con los caracteres agregados. Una fusión nueva puede utilizar el último fragmento anterior y la primera letra recién escrita. Si el contador acumula piezas sin revisar la frontera, pierde la oportunidad de recomponerlas. Para textos moderados suele ser más sencillo medir de nuevo la cadena completa después de una pausa breve. Para documentos grandes, una estrategia incremental necesita demostrar que reproduce las reglas del tokenizador concreto, incluyendo el preprocesamiento y las fronteras que podrían cambiar.

## 4.6. Aprender un vocabulario BPE con lápiz y papel

**Figura 35 · Construir un vocabulario BPE**

![En este laboratorio el vocabulario inicial cubre los 256 bytes. Cada fusión agrega una pieza al final de la tabla.](graficos/35.svg)

En este laboratorio el vocabulario inicial cubre los 256 bytes. Cada fusión agrega una pieza al final de la tabla.

En el primer capítulo dejamos una colección diminuta a mitad de camino. Teníamos cuatro apariciones de «pago», tres de «paga» y dos de «pato». Contamos los pares y aprendimos a unir primero la pe y la a, y después la nueva pieza «pa» con la ge. Vamos a retomar el experimento, esta vez con una implementación capaz de repetir todo el entrenamiento. La colección utiliza exclusivamente letras ASCII. Cada letra de estos ejemplos corresponde a un byte, una comodidad que nos permite empezar con un vocabulario de 256 entradas y seguir leyendo las fusiones como palabras familiares.

Imaginemos que anotamos cada palabra una sola vez y colocamos al costado la frecuencia con que aparece. Al contar pares internos multiplicamos cada aparición por esa frecuencia. En «pago» encontramos pe y a, a y ge, ge y o. Cada par aporta cuatro al total. En «paga» encontramos pe y a, a y ge, ge y a. Cada par aporta tres. En «pato», la pe seguida de a suma dos más. El primer resultado es nueve, siete, cuatro, tres, dos y dos en las distintas combinaciones. Ganó el par que permite construir «pa».

El vocabulario comienza numerado desde cero hasta 255. Por convención interna de este laboratorio, el byte de la pe tiene el identificador 112 y el de la a, 97. La primera fusión recibe la siguiente posición disponible, 256. A partir de ahora, cada aparición de 112 seguida de 97 dentro de una palabra de entrenamiento puede convertirse en una única unidad. Para «pago» quedan los números 256, 103 y 111. La segunda ronda encuentra siete apariciones de 256 seguido de 103. Creamos el identificador 257 para «pag». La siguiente tabla muestra lo que ocurre si continuamos hasta completar cinco fusiones.

| Ronda | Par elegido | Apariciones | Pieza nueva | ID |
|---|---|---:|---|---:|
| 1 | p + a | 9 | pa | 256 |
| 2 | pa + g | 7 | pag | 257 |
| 3 | pag + o | 4 | pago | 258 |
| 4 | pag + a | 3 | paga | 259 |
| 5 | pa + t | 2 | pat | 260 |

La quinta ronda tiene un detalle fundamental para reproducir resultados. En «pato» aparecen dos pares empatados. Tanto «pa» seguido de «t» como «t» seguido de «o» aparecen dos veces. Nuestro programa conservará el primero que haya encontrado al recorrer la colección. Otra implementación podría utilizar el orden numérico de los identificadores como criterio de desempate. Ambas podrían producir vocabularios válidos. Si querés repetir exactamente un entrenamiento, ese pequeño detalle pertenece a la especificación del procedimiento.

Veamos primero la transformación que trabaja con un par ya elegido. Recorremos la secuencia de izquierda a derecha. Si encontramos los dos valores buscados, escribimos el identificador nuevo y avanzamos dos posiciones. Si la pareja no coincide, conservamos el primer valor y avanzamos una sola posición. Esto resuelve el caso en que un símbolo participa de dos pares vecinos.

```ts
type Regla = { izq: number; der: number; id: number }

function fusionar(ids: number[], regla: Regla) {
  const salida: number[] = []
  let i = 0
  while (i < ids.length) {
    if (ids[i] === regla.izq && ids[i + 1] === regla.der) {
      salida.push(regla.id)
      i += 2
    } else {
      salida.push(ids[i])
      i++
    }
  }
  return salida
}
```

En la cadena «aaa» podemos contar dos apariciones vecinas de «aa», una empezando en la posición cero y otra en la posición uno. Al ejecutar la sustitución podemos aprovechar una sola porque ambas comparten la letra central. Conservamos el par de la izquierda y dejamos la última a disponible. Por esa razón, contar pares y medir cuántas posiciones se ahorran después de una fusión son operaciones relacionadas que pueden dar resultados diferentes.

```ts
function entrenarBPE(datos: [string, number][], limite: number) {
  let corpus = datos.map(([texto, frecuencia]) => ({
    ids: Array.from(utf8.encode(texto)), frecuencia
  }))
  const reglas: Regla[] = []
  while (reglas.length < limite) {
    const cuenta = new Map<string, number>()
    for (const { ids, frecuencia } of corpus) {
      for (let i = 0; i + 1 < ids.length; i++) {
        const k = ids[i] + "," + ids[i + 1]
        cuenta.set(k, (cuenta.get(k) ?? 0) + frecuencia)
      }
    }
    let mejor = ""
    let maximo = 0
    for (const [k, total] of cuenta) {
      if (total > maximo) {
        mejor = k
        maximo = total
      }
    }
    if (!mejor) break
    const [izq, der] = mejor.split(",").map(Number)
    const regla = { izq, der, id: 256 + reglas.length }
    reglas.push(regla)
    corpus = corpus.map(fila => ({
      ...fila, ids: fusionar(fila.ids, regla)
    }))
  }
  return reglas
}

const reglas = entrenarBPE([["pago", 4], ["paga", 3], ["pato", 2]], 5)
console.table(reglas)
```

El programa trata cada registro de entrenamiento como una región independiente. Al terminar una palabra nunca formamos un par con el comienzo de la siguiente. El límite de cinco fusiones permite revisar cada paso de la prueba. En un sistema real importarían también la memoria necesaria para guardar frecuencias, la actualización eficiente de pares y las políticas de frecuencia mínima. Nuestro procedimiento vuelve a contar toda la colección después de cada fusión para que puedas revisar con facilidad el estado intermedio.

La tabla de reglas obtenida es un artefacto que podemos guardar. Mañana llegará una frase completamente nueva y tendremos que resolverla utilizando las mismas reglas y la misma numeración. Si al recibir cada pregunta volviéramos a entrenar el vocabulario desde cero, el identificador 258 podría representar «pago» hoy y «ensayo» mañana. Imaginá el efecto que tendría ese cambio sobre una red que ya pasó meses aprendiendo a utilizar la fila 258.

## 4.7. Del identificador de entrada al texto recuperado

**Figura 36 · Texto que llega en fragmentos**

![El decodificador conserva bytes incompletos entre lecturas. Al cerrar el flujo se vacía el búfer.](graficos/36.svg)

El decodificador conserva bytes incompletos entre lecturas. Al cerrar el flujo se vacía el búfer.

Ahora tenemos un vocabulario pequeño que aprendió a representar las palabras de una colección. Llega una palabra nueva, «pagos». El entrenamiento nunca vio un plural. ¿Cómo procedemos? Primero convertimos la entrada en bytes. Obtenemos cinco números, 112, 97, 103, 111 y 115. Aplicamos la primera regla aprendida y reemplazamos los dos valores iniciales por 256. Aplicamos la segunda y obtenemos 257, 111 y 115. La tercera reconoce la combinación que forma «pago» y llegamos a 258 y 115. Las reglas restantes no encuentran coincidencias. Una palabra ausente del entrenamiento se puede expresar mediante una pieza grande conocida y un byte que conserva la ese final.

Esta vez aparece una ventaja concreta de mantener los 256 bytes de base. Si la persona escribe «pagué», hay tres bytes finales que debemos conservar después de formar «pag». La u ocupa uno, y la vocal acentuada ocupa dos. El resultado será 257, 117, 195 y 169. Los últimos dos identificadores, considerados por separado como secuencias UTF-8 independientes, podrían dar lugar a errores de decodificación. Para obtener la palabra correcta conviene primero reunir los bytes de todas las piezas y después reconstruir la cadena.

En este vocabulario particular podemos aplicar las reglas una vez cada una en el orden aprendido. Cada nueva fusión introduce un identificador nuevo. Ninguna regla anterior puede tener ese identificador como componente porque todavía no existía cuando se creó. De ese modo una sustitución posterior nunca crea un par anterior que se nos haya pasado por alto. El argumento depende del modo en que definimos nuestras reglas y de que respetemos las mismas fronteras de pretokenización. Para el laboratorio entrenamos sobre palabras individuales y vamos a codificar cada región que entreguemos como una secuencia independiente. Las fusiones aprendidas contienen exclusivamente algunas letras ASCII, de manera que los espacios que aparezcan en una frase quedan intactos.

```ts
function codificar(texto: string, lista: Regla[]) {
  let ids = Array.from(utf8.encode(texto))
  for (const regla of lista) ids = fusionar(ids, regla)
  return ids
}

function recuperar(ids: number[], lista: Regla[]) {
  const vocabulario = Array.from({ length: 256 }, (_, i) => [i])
  for (const { izq, der, id } of lista) {
    if (id !== vocabulario.length ||
        !vocabulario[izq] || !vocabulario[der]) {
      throw new Error("Vocabulario inconsistente")
    }
    vocabulario.push([...vocabulario[izq], ...vocabulario[der]])
  }
  const bytes = ids.flatMap(id => {
    if (!Number.isInteger(id) || !vocabulario[id]) {
      throw new Error("Identificador desconocido")
    }
    return vocabulario[id]
  })
  return new TextDecoder("utf-8", {
    fatal: true, ignoreBOM: true
  }).decode(Uint8Array.from(bytes))
}

console.log(codificar("pagos", reglas))
console.log(recuperar([257, 117, 195, 169], reglas))
```

En la recuperación aparece una opción que suele resultar contraintuitiva. Un texto puede comenzar con el carácter U+FEFF. Al principio de un archivo, su secuencia de bytes puede utilizarse como marca del orden de bytes, conocida por sus siglas en inglés, BOM. En nuestro experimento queremos conservar el punto de código cuando aparece como parte de la entrada. Al indicarle al lector que ignore el tratamiento especial de esa marca, la incluye en la cadena recuperada. En un importador de archivos podríamos elegir otra política.

Hay un límite adicional cuando trabajamos con JavaScript. Una cadena puede contener una unidad sustituta aislada, por ejemplo después de cortar un emoji por la mitad. TextEncoder reemplaza esas unidades sin pareja por el carácter de reemplazo al convertir la cadena a valores Unicode válidos. Por lo tanto, la propiedad de ida y vuelta que vamos a pedir en nuestras pruebas se limita a cadenas bien formadas. Esta clase de precisión importa cuando un contrato promete que un editor va a conservar exactamente el contenido de origen.

¿Qué ocurre con el identificador 258 cuando entra al modelo? Imaginá una matriz con 261 filas y ocho columnas. El número de filas responde a los 256 bytes de base más las cinco fusiones. Las ocho columnas son una elección hipotética del diseñador de la red. Buscamos la fila 258 y recuperamos ocho cantidades aprendidas. Para el plural buscamos además la fila 115. A la siguiente etapa llegan dos listas de ocho números, en orden. Si quisiéramos representar la palabra como una única unidad nueva, necesitaríamos reservarle otra fila y encontrar una manera de asignarle valores útiles. Agregar una entrada al archivo del tokenizador por sí solo deja pendiente la parte del modelo que debe interpretarla.

Ahora podés revisar una equivocación común con un ejemplo concreto. Los valores 257 y 258 son consecutivos. En esta colección corresponden a piezas relacionadas porque una se construyó a partir de la otra. El 260 corresponde al comienzo de «pato». La cercanía aritmética de las etiquetas depende del orden de construcción. Para estudiar cómo se relacionan sus usos en diferentes contextos necesitaremos examinar las representaciones aprendidas que están detrás de esas etiquetas.

## 4.8. Vocabularios alternativos y el costo de cambiar de modelo

Hasta acá implementamos una estrategia para construir piezas. Conviene conocer dos alternativas porque tarde o temprano vas a integrar componentes entrenados por equipos diferentes. Un producto puede utilizar un modelo para representar preguntas de búsqueda, otro para ordenar los fragmentos recuperados y un tercero para escribir la respuesta. Aunque los tres trabajen con español y reciban exactamente la misma frase, sus vocabularios y reglas de segmentación pueden diferir. Un límite aplicado con el tokenizador del generador podría dejar que el modelo de búsqueda recorte contenido necesario para recuperar la respuesta.

En una versión habitual de WordPiece, durante la codificación se intenta encontrar el fragmento más largo del vocabulario que encaja al comienzo de la región pendiente. Si encontramos una pieza, avanzamos y repetimos el procedimiento. Algunos vocabularios distinguen las piezas que pueden comenzar una palabra de aquellas que solamente pueden continuarla, mediante una convención visual de dos signos de numeral. Supongamos que tenemos las piezas «pago», «pag», «pa», «##o» y «##s». Para «pagos» la elección inicial más larga es «pago». Queda la ese, que puede representarse mediante la pieza de continuación. El resultado tiene dos unidades, igual que en nuestro ejemplo BPE, pero llegamos a ellas siguiendo un criterio diferente.

Para apreciar el efecto de esa decisión, inventemos un vocabulario con «ab», «a», «##bc» y sin una continuación válida para «c». Recibimos «abc». Un algoritmo que siempre elige el prefijo más largo y carece de retroceso empieza por «ab». Al intentar representar la ce final descubre que no puede continuar. En una implementación clásica que marca la palabra completa como desconocida, perdemos toda la unidad. Si hubiese empezado por «a», la pieza «##bc» habría permitido completar la representación. Esta situación permite distinguir entre encontrar una pieza inicial larga y encontrar una segmentación completa con las propiedades deseadas.

Una familia diferente, conocida como Unigram, puede asignar una puntuación a cada pieza del vocabulario y comparar varias segmentaciones completas. Para tener una intuición, volvamos a «pago» e imaginemos tres alternativas de descomposición. A cada pieza le asociamos una probabilidad ficticia. Asignamos 0,03 a la pieza completa, 0,20 a «pag», 0,20 a «o», 0,25 a «pa» y 0,10 a «go». El resto de la masa de probabilidad corresponde a otras piezas que aquí no necesitamos. Bajo la simplificación de multiplicar las probabilidades de las piezas, obtenemos tres resultados.

| Segmentación | Operación | Puntuación |
|---|---|---:|
| pago | 0,03 | 0,030 |
| pag y o | 0,20 por 0,20 | 0,040 |
| pa y go | 0,25 por 0,10 | 0,025 |

La segunda posibilidad gana a pesar de que la primera representa toda la palabra con una sola pieza. Si el texto fuera largo y tuviéramos que probar todas las combinaciones completas, el trabajo podría crecer enormemente. Podemos guardar la mejor puntuación con la que alcanzamos cada posición y recordar desde dónde llegamos. Cuando una pieza permite alcanzar una posición nueva, combinamos su contribución con la mejor solución conocida para el prefijo anterior. Al final recorremos hacia atrás los pasos elegidos. La idea de conservar resultados parciales para evitar repetir los mismos cálculos recibe el nombre de programación dinámica.

En la práctica suelen utilizarse logaritmos para sumar puntuaciones que de otro modo tendríamos que multiplicar. Las probabilidades pequeñas multiplicadas muchas veces pueden acercarse a cero hasta quedar fuera del rango representable con la precisión disponible. El logaritmo conserva el orden entre productos positivos y permite trabajar con sumas. Este mismo recurso matemático reaparece en el entrenamiento de modelos y en procedimientos que comparan secuencias de distinta longitud. El objetivo que elegimos sigue siendo decisivo. Una segmentación que maximiza la puntuación de Unigram responde a una pregunta diferente de elegir la traducción más probable o la fuente más relevante.

¿Qué haría en una migración entre modelos? Tomaría una muestra pequeña pero variada de las tareas reales del producto. Incluiría una consulta coloquial, una tabla de cuotas, código TypeScript, un fragmento de documentación, nombres propios ficticios, acentos y una conversación extensa. Construiría el contenido final que recibe cada modelo con el formato de mensajes correspondiente. Después registraría la cantidad de tokens de entrada, la cantidad de salida, el tiempo de respuesta, los recortes y la calidad de la tarea. Una diferencia en la cantidad de tokens, aislada de esas otras variables, cuenta solamente una parte de lo que va a cambiar para las personas.

También conservaría una referencia a la configuración de tokenización en los resultados de las pruebas. Si una actualización cambia cómo se procesan espacios o secuencias de cifras, los límites de fragmentos de una biblioteca documental podrían variar. Un registro que antes entraba completo puede llegar truncado. La persona que mantiene el buscador necesita poder repetir el experimento con los dos conjuntos de reglas y mostrar en qué posición se separó una condición del resto del artículo.

## 4.9. De la caja de texto de React al presupuesto del servidor

Vamos a diseñar una funcionalidad concreta para el Laboratorio de Ideas. La pantalla tiene a la izquierda un editor donde una persona pega código y escribe preguntas. A la derecha aparece una explicación de las unidades que consume cada parte de la solicitud. El objetivo es que un desarrollador pueda observar por qué una pregunta de cuatro palabras termina acompañada por miles de unidades de contexto. En el celular los mismos elementos aparecen uno debajo del otro y el panel de detalle se puede desplegar sin perder el borrador.

La primera decisión consiste en separar el material visible del material incorporado por la aplicación. La persona escribió «¿Por qué parpadea esto?». El editor sabe que está mirando un componente de React y que seleccionó las líneas comprendidas entre dos posiciones. El servidor puede agregar el fragmento seleccionado, el nombre del archivo, el contrato de una función importada y una descripción de las herramientas disponibles. Si hay una conversación previa, también hay que decidir qué mensajes conservar. Al mostrar un único contador debajo de la pregunta, podríamos dar la impresión de que la persona consumió un presupuesto que en gran medida administra el producto.

Construyamos un caso numérico ficticio. Elegimos una configuración con un límite compartido de 8.192 tokens y reservamos 1.200 para la respuesta. Quedan 6.992 para la entrada. Las instrucciones y el formato de los mensajes requieren 640. Las herramientas declaradas requieren 850. El historial seleccionado consume 1.460. La pregunta actual ocupa 42. El código elegido por la persona requiere 2.400. Sumamos estas cantidades y obtenemos 5.392. Disponemos de 1.600 unidades para incorporar documentación adicional, bajo el supuesto de que ya contamos el formato y de que el modelo tiene el límite compartido de este ejemplo.

Ahora recuperamos tres fragmentos. El primero requiere 720 unidades, el segundo 650 y el tercero 410. Los tres juntos suman 1.780 y exceden el margen por 180. Disponemos de varias salidas. Podemos incluir únicamente los dos primeros y conservar un margen de 230. Podemos retirar una parte del historial que dejó de ser relevante. Podemos reemplazar una definición extensa por una descripción más precisa. También podemos pedirle a la persona que reduzca el fragmento de código, aunque antes conviene revisar si el producto está enviando información innecesaria.

| Componente de la solicitud | Tokens del ejemplo |
|---|---:|
| Instrucciones y formato | 640 |
| Herramientas | 850 |
| Historial | 1.460 |
| Pregunta | 42 |
| Código seleccionado | 2.400 |
| Documentos primero y segundo | 1.370 |
| Entrada total | 6.762 |
| Reserva de salida | 1.200 |
| Margen | 230 |

Hay una trampa en elegir documentos exclusivamente por tamaño. Supongamos que el tercer fragmento contiene la única condición que explica por qué un efecto de React vuelve a ejecutarse. Descartarlo por aparecer al final puede hacer que el asistente entregue una solución incorrecta. En cambio, podemos conservar el primer y el tercer fragmento y retirar el segundo. El total documental baja a 1.130 y el margen sube a 470. Para elegir entre ambas alternativas necesitamos estudiar la relevancia de cada pieza y las relaciones que mantiene con las demás. Esta es una de las razones por las que volveremos a la segmentación en el capítulo sobre recuperación de información.

En una implementación real, una suma de conteos aislados suele servir como estimación inicial. Antes de enviar, conviene medir el contenido armado con el tokenizador y el formato de mensajes que correspondan, usando un mecanismo de conteo del proveedor cuando esté disponible y resulte apropiado. Después de la operación podemos comparar la estimación con las métricas de uso que informa el servicio. Registrá si el número corresponde a una estimación previa o al uso observado. Las diferencias persistentes pueden revelar definiciones de herramientas omitidas del cálculo, plantillas adicionales o una configuración del modelo que cambió.

Del lado de React aparece un problema temporal. La persona pega un fragmento largo. El sistema inicia un conteo que puede realizarse en un proceso de trabajo del navegador o en una ruta del servidor. Mientras espera el resultado, la persona reemplaza el fragmento por uno pequeño. Si la primera consulta termina después de la segunda, podemos dejar en pantalla una advertencia de límite excedido que pertenece al texto anterior. Una solución consiste en asociar cada medición a una revisión del documento y aceptar solamente el resultado correspondiente a la revisión vigente. Cancelar trabajos innecesarios ayuda a ahorrar recursos. Verificar la revisión al presentar el resultado conserva el vínculo entre la medida y el texto.

La experiencia también cambia para quien usa tecnologías de asistencia. Si cada tecla provoca un anuncio con cuatro mediciones nuevas, el contador puede tapar auditivamente lo que la persona está escribiendo. Una alternativa es mantener las cifras visibles, permitir consultar el detalle a demanda y anunciar solamente cambios importantes, como acercarse al límite o recuperar espacio suficiente después de una edición. Probá el recorrido escribiendo, pegando y deshaciendo. Un contador que hace bien las cuentas todavía necesita encontrar el momento adecuado para comunicar lo que descubrió.

## 4.10. Laboratorio de Ideas · Un inspector de texto que explica sus decisiones

Vamos a cerrar el capítulo con una pequeña suite de pruebas que podés ejecutar en tu equipo. Reuní en un archivo llamado inspector.ts los bloques TypeScript en el orden en que aparecieron. Agregá las comprobaciones que siguen. En un entorno con soporte nativo para ejecutar TypeScript eliminando anotaciones de tipo, como Node.js 24, podés correr el archivo con el comando que aparece al final. Usamos operaciones que están disponibles en el entorno de ejecución y una función de comparación pequeña para conservar el foco en el comportamiento de las representaciones.

```ts
function igual(real: unknown, esperado: unknown, caso: string) {
  if (JSON.stringify(real) !== JSON.stringify(esperado)) {
    throw new Error(caso + " → " + JSON.stringify(real))
  }
}

igual(medidas(simple), [5, 5, 5, 6], "vocal precompuesta")
igual(medidas(combinado), [6, 6, 5, 7], "vocal combinada")
igual(medidas("👩‍💻"), [5, 3, 1, 11], "unión de figuras")
igual(localizar(original, "pagué"),
  { desde: 6, hasta: 11, unidad: "utf16" }, "coordenadas")
igual(localizar("👩‍💻", "💻"), null, "grafema incompleto")
igual(localizar("abc", ""), null, "consulta vacía")
igual(codificar("pagos", reglas), [258, 115], "plural")
igual(codificar("pato", reglas), [260, 111], "desempate")
igual(codificar("pagué", reglas), [257, 117, 195, 169], "acento")
igual(fusionarLetrasA("aaa"), [256, 97], "pares superpuestos")

function fusionarLetrasA(texto: string) {
  return fusionar(Array.from(utf8.encode(texto)),
    { izq: 97, der: 97, id: 256 })
}

const muestras = [
  "", simple, combinado, original, "🇦🇷", "👩‍💻", "¿Ya pagaste?",
  "pago pago", "const saldo = 35_000", "\uFEFFinicio", "東京"
]

for (const texto of muestras) {
  igual(recuperar(codificar(texto, reglas), reglas), texto, "ida y vuelta")
  const datos = utf8.encode(texto)
  for (let separacion = 0; separacion <= datos.length; separacion++) {
    const d = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true })
    const a = d.decode(datos.slice(0, separacion), { stream: true })
    const b = d.decode(datos.slice(separacion), { stream: true })
    igual(a + b + d.decode(), texto, "corte " + separacion)
  }
}
console.log("Pruebas del inspector completadas")
```

```bash
node inspector.ts
```

La última prueba merece una explicación. Para cada frase elegimos todos los puntos posibles donde podría dividirse su secuencia de bytes en dos partes. Empezamos antes del primer byte, cuando la primera parte está vacía. Terminamos después del último, cuando la segunda queda vacía. Entre ambos extremos recorremos también las divisiones incómodas dentro de una vocal o de un emoji. Estamos evaluando una propiedad que debería conservarse para todos esos cortes. Si cambiamos el decodificador y vuelve a aparecer el error que estudiamos, el mensaje de la prueba nos entrega una posición específica para reproducirlo.

### Primer ejercicio resuelto. Una palabra más larga que ocupa menos

Con el vocabulario aprendido, compará «pago» y «pa». La primera palabra ocupa cuatro bytes y la segunda ocupa dos. Al codificarlas con las cinco reglas, ambas quedan representadas mediante un único identificador, 258 y 256 respectivamente. Ahora compará «pago» con «pé». La segunda expresión tiene dos grafemas, tres bytes y tres tokens en nuestro vocabulario, porque ninguna de las cinco fusiones combina sus unidades. El texto visualmente más largo requiere menos posiciones del modelo. Si una persona de producto propone limitar la entrada a un máximo de letras como sustituto exacto del límite del modelo, podés mostrarle este contraejemplo.

### Segundo ejercicio resuelto. El costo de conservar el original

Probá la palabra «pagué» en sus dos versiones. En la forma precompuesta obtenemos cuatro identificadores. En la combinada, la pieza «pag» se conserva, después aparece la u, luego la e y finalmente dos bytes correspondientes a la marca combinante. El total sube a cinco. Si normalizamos ambas a NFC antes de codificarlas, las dos producen la misma secuencia. A cambio, la decodificación de esos identificadores recupera la versión compuesta. Si necesitamos devolver exactamente lo que la persona pegó, conservamos también el texto original. La función de búsqueda y el editor pueden compartir información sin perder sus responsabilidades particulares.

### Tercer ejercicio resuelto. Una respuesta demasiado segura

Imaginá que el panel informa «Todavía podés escribir 230 tokens» utilizando el presupuesto del ejemplo anterior. La persona abre el selector de herramientas y habilita una que incorpora 300 unidades adicionales a la solicitud. El nuevo total supera el límite por setenta. El texto del editor permaneció intacto. Para resolverlo, la revisión que identifica una medición debe incluir también la selección de herramientas, el modelo, los documentos y cualquier otra entrada que pueda modificar el pedido. Podemos mostrar «El contexto supera el límite por unas 70 unidades» y ofrecer retirar una referencia, reducir el historial o desactivar la herramienta. La palabra «unas» indica que estamos viendo una estimación.

### Cómo llevar el experimento a tu portfolio

Construí una vista que reciba una cadena y muestre cuatro bandas alineadas. La primera presenta los grafemas que reconoce el editor. La segunda conserva los puntos de código. La tercera muestra los bytes en hexadecimal. La cuarta enumera las piezas del pequeño vocabulario aprendido. Cuando alguien selecciona una unidad, resaltá qué partes de las otras bandas participan en ella. Una vocal acentuada puede ocupar dos bytes. La pieza «pago» puede abarcar cuatro grafemas. Si cada columna se dibuja con un ancho fijo independiente, la alineación visual dará una impresión equivocada. Podés tomar como grilla común los límites entre bytes y hacer que cada representación ocupe el ancho del intervalo que le corresponde, con una alternativa textual para pantallas pequeñas.

La pantalla tiene que identificar claramente que el algoritmo se entrenó con tres palabras de laboratorio. Agregá un control para elegir entre cero y cinco fusiones y permití observar cómo cambia la representación sin modificar la cadena de origen. Es una manera de mostrar por qué las decisiones de entrenamiento influyen en el tamaño de las entradas futuras. Una segunda versión del proyecto puede incorporar un tokenizador de un modelo real y comparar las segmentaciones sobre las mismas consultas, conservando la versión del vocabulario junto a cada resultado.

Al final de este recorrido llegamos a dos enteros, 258 y 115, capaces de conservar la palabra «pagos» según el acuerdo que construimos. Sabemos cómo obtuvimos cada uno, qué parte del texto representa y cómo recuperar la entrada. Sin embargo, seguimos sin una operación que nos diga por qué «pagos» podría resultar relevante para una búsqueda sobre transferencias. Para resolver ese problema vamos a abrir la tabla que se encuentra detrás de los identificadores, estudiar cómo se aprenden sus coordenadas y descubrir qué significa comparar dos direcciones en un espacio con muchas dimensiones. Ahí empieza el capítulo V.

## Lecturas para profundizar

- [Unicode Consortium · Normalización, anexo 15](https://www.unicode.org/reports/tr15/). Revisá los ejemplos de equivalencia canónica y de compatibilidad con las dos variantes de «pagué».
- [Unicode Consortium · Segmentación de texto, anexo 29](https://unicode.org/reports/tr29/). El apartado sobre grupos de grafemas permite estudiar las fronteras que usamos al resaltar una coincidencia.
- [RFC 3629 · UTF-8](https://www.rfc-editor.org/rfc/rfc3629). Reconstruí la codificación de la é usando la distribución de bits del estándar.
- [MDN · Intl.Segmenter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter) y [TextDecoder.decode](https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder/decode). Referencias prácticas para repetir el inspector de texto.
- [Sennrich, Haddow y Birch · Neural Machine Translation of Rare Words with Subword Units](https://arxiv.org/abs/1508.07909). El problema de representar palabras poco frecuentes mediante piezas más pequeñas en traducción automática.
- Hugging Face · [Byte Pair Encoding](https://huggingface.co/learn/llm-course/en/chapter6/5), [WordPiece](https://huggingface.co/learn/llm-course/en/chapter6/6) y [Unigram](https://huggingface.co/learn/llm-course/en/chapter6/7). Compará los criterios de entrenamiento y los procedimientos de segmentación.
- [OpenAI · tiktoken](https://github.com/openai/tiktoken). Implementación de tokenización BPE para contrastar el vocabulario didáctico con vocabularios utilizados por modelos reales.
