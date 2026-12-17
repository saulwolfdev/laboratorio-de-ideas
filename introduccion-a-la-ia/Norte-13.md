# Capítulo 13. ¿Dónde piensa la interfaz mientras vos esperás?

## 13.1. Dos personas, un mismo botón y dos trabajos distintos

A las diez de la mañana, durante una sesión de prueba de un producto ficticio, Julia selecciona con el mouse un párrafo de cuatro líneas. El texto dice «Necesitamos que quien atiende reclamos encuentre un pedido por teléfono o apellido, pueda distinguir dos clientes con el mismo nombre y consulte el último estado sin abandonar la conversación». Julia lo pega en Lumbre, un asistente para trabajar con un sistema de diseño, y toca «Generar». Se pone a mirar un indicador de carga. Si detuviéramos la grabación en ese instante, ¿qué esperarías que apareciera al terminar? Hacé el ejercicio en serio. Si tu primera imagen mental es una pantalla de búsqueda, pensá en cómo se organizan los resultados. Si imaginaste un conjunto de componentes, anotá sus nombres. Si pensaste que faltaba información, formulá la pregunta que le harías a Julia.

Ahora dejemos correr la grabación. Aparece una pantalla muy cuidada, con un campo de texto en la parte superior, tres tarjetas de clientes y un panel con un mapa. Julia recorre el resultado de arriba abajo y pregunta dónde se ve si el equipo de desarrollo ya tiene hecho ese selector de clientes. La pantalla le gusta. Cierra la pestaña y vuelve a buscar en la documentación. En el registro de uso figura una generación exitosa, la primera de la mañana. En la historia de Julia hay un viaje de ida y vuelta que le costó casi un minuto. Las dos descripciones son verdaderas y miden acontecimientos distintos.

Más tarde llega Pablo, desarrollador del mismo equipo. Pega el párrafo, hace clic y ve una propuesta parecida. Él espera poder copiar una implementación. Abre el código y descubre que el ejemplo importa un componente llamado CustomerPicker desde un paquete que el equipo nunca creó. Pablo reconoce que podría construirlo. Lo que necesita saber es si la combinación de dos componentes existentes resuelve el problema y evita mantener un tercero. Al final de la jornada hay dos generaciones completas, dos personas que regresaron al buscador manual y ninguna decisión de diseño que haya cambiado gracias al modelo.

Este libro empieza su segundo volumen ahí porque esa escena permite entender un problema técnico que aparece antes de elegir una tecnología. ¿Cuál es la unidad de trabajo que vamos a confiarle al modelo? Una pantalla completa exige decidir jerarquías, inventar contenido, producir una composición y proponer comportamientos. Identificar las operaciones que una persona quiere realizar exige interpretar un texto y devolver un conjunto pequeño de categorías. La primera tarea puede consumir cientos de palabras de salida. La segunda quizás se resuelva con tres. La diferencia determina cuánta memoria necesitamos, cuánto hay que esperar y, sobre todo, qué podemos verificar con el software que ya tenemos.

Probemos otra versión. Donde decía «Generar» escribimos «Buscar en el sistema de diseño». Debajo del campo anticipamos el resultado mediante un ejemplo. Si escribís «quiero elegir entre varias cuentas», Lumbre te va a proponer una intención de uso, va a buscar patrones que la resuelvan y te va a mostrar el origen de cada sugerencia. Julia puede corregir la interpretación. Pablo puede abrir la documentación de la versión existente. La nueva promesa tiene un límite preciso. El modelo participa en la interpretación del pedido. La existencia de un componente la establece el catálogo del equipo. Si mañana desaparece un paquete, el catálogo puede dejar de ofrecerlo aunque el modelo siga siendo capaz de pronunciar su nombre.

Pensá en las tareas que hacemos al preparar un archivo de diseño. Una capa puede tener el nombre «Combo final final 2», pero al verla en la pantalla descubrís que permite buscar, recorrer opciones con el teclado y seleccionar una. El nombre de la capa, la forma visual y la operación que consigue la persona son tres cosas distintas. A Lumbre le pediremos que ayude a pasar de una descripción en lenguaje cotidiano a una operación. Más adelante entraremos en el problema de encontrar componentes por significado. Por ahora nos alcanza un catálogo pequeño que podamos revisar completo y una pregunta que se pueda contestar sin conocer toda la empresa.

Imaginá que el catálogo admite cuatro resultados para la primera operación del pedido. Buscar cuando alguien intenta localizar algo, elegir cuando ya hay alternativas identificadas, consultar cuando quiere inspeccionar un dato y aclarar cuando el texto permite varias interpretaciones incompatibles. Son decisiones de diseño de este experimento. Podríamos haber usado otras categorías. En el pedido original hay varias tareas en secuencia, así que acordamos empezar por el primer objetivo explícito y conservar el texto entero para revisar los siguientes. Definir esa regla evita evaluar como error del modelo una diferencia entre dos personas del equipo que todavía no se pusieron de acuerdo sobre la pregunta.

Si te dedicás a UX, acabás de transformar una observación en una hipótesis de interacción. Si hacés diseño de producto, elegiste qué parte del flujo vale la pena mejorar y qué promesa queda afuera. Si trabajás con React, ya tenés un contrato tentativo para el estado y un evento que lo modifica. Los tres trabajos se encuentran cuando hacemos una predicción comprobable. Si el equipo puede corregir una intención antes de consultar el catálogo, esperamos que llegue con menos desvíos a una ficha útil. Para probarlo también necesitamos una versión donde la persona elija la intención directamente. Es una alternativa barata, completamente funcional y muy difícil de superar cuando hay pocas categorías.

A esta altura alguien propone instalar un modelo en la computadora de cada diseñador. La propuesta puede tener sentido para equipos con documentos internos y conectividad irregular. También puede traer una descarga grande, una máquina caliente, una batería que dura menos y una espera que cambia de persona a persona. Antes de dibujar un icono verde con la palabra «Local», tenemos que entender qué operación sucede físicamente cuando Julia toca el botón. Esa pregunta nos va a llevar desde el evento de React hasta los números almacenados en la memoria de una computadora y de vuelta a una interfaz que tiene que decir algo honesto mientras espera.

## 13.2. Local siempre significa local a alguna máquina

**Figura 61 · ¿Local a qué proceso?**

![La dirección de retorno pertenece al proceso que hace la llamada al modelo.](graficos/61.svg)

La dirección de retorno pertenece al proceso que hace la llamada al modelo.

Abrí mentalmente un proyecto Next.js en tu computadora. Tenés una terminal con el servidor de desarrollo, un navegador y otra aplicación llamada Ollama que puede cargar modelos de lenguaje y exponer una interfaz HTTP para usarlos. HTTP es el protocolo que permite que un programa envíe una solicitud a una dirección y reciba una respuesta. En desarrollo, esos tres programas pueden estar tan cerca que comparten el mismo ventilador. Sin embargo, cada uno se ejecuta en un proceso con su propia responsabilidad. Confundirlos es una de las razones por las que una demostración impecable de escritorio se rompe apenas la abrís desde el teléfono.

Julia escribe en un área de texto. El evento ocurre en el navegador y React conserva el borrador en el estado del componente. Cuando confirma el envío, el código de la interfaz hace una petición a una ruta de la aplicación, por ejemplo `/api/intencion`. Ese camino relativo significa que se usa el mismo origen desde el que se abrió la página. El servidor de la aplicación recibe el texto, comprueba que sea apropiado para esa operación, agrega las instrucciones que controla el equipo y envía otra solicitud al servicio de inferencia. Después interpreta la respuesta y construye un objeto pequeño que la interfaz sabe representar. A este intermediario lo llamamos BFF, por backend para el frontend. Su razón de existir en nuestro caso es adaptar un servicio general a una decisión concreta de la pantalla.

La segunda solicitud puede apuntar a `http://127.0.0.1:11434/api/chat`. Cada parte cuenta algo. El primer segmento indica el protocolo. La dirección numérica es una dirección de retorno de la propia máquina, también conocida como loopback. El número que sigue identifica el puerto en el que un programa escucha. El resto identifica la operación. La palabra «propia» se presta a confusión. Se refiere al entorno de red del proceso que inicia esa segunda solicitud. Para fijar la idea, señalá con el dedo la caja que contiene la línea de código que ejecuta ese fetch. Esa caja es el punto de referencia.

En el primer ensayo, el servidor de Next y Ollama corren en tu notebook. El servidor puede usar la dirección de retorno para hablar con Ollama. En el segundo ensayo, abrís la interfaz desde el teléfono y usás una dirección de desarrollo que llega al servidor de la notebook mediante un entorno de prueba autorizado. El teléfono manda el texto a Next y Next sigue hablando con su propio servicio local. El modelo corre en la notebook. Si alguien pregunta si los datos se quedaron en el teléfono, la respuesta es que viajaron hasta la computadora de desarrollo. Todavía importa qué red usaste y qué información registró el servidor.

En el tercer ensayo subís una aplicación a un proveedor de alojamiento. Ahora la ruta de servidor se ejecuta en infraestructura del proveedor. Su dirección de retorno se refiere a ese entorno. Tu notebook puede estar encendida, con Ollama funcionando magníficamente, y la solicitud del servidor remoto fallará porque ahí nadie escucha en ese puerto. En un contenedor, incluso dos programas que comparten la misma máquina física pueden tener entornos de red separados. Si tu primera reacción es buscar cómo hacer pública la instalación de tu escritorio, frená y dibujá el recorrido. Estás cambiando quién puede acceder al servicio, cuánto tiempo se espera que esté disponible y quién debe mantenerlo. Para el laboratorio vamos a conservar la inferencia en la misma computadora que el proceso de prueba.

Hay una cuarta posibilidad interesante para alguien que viene de frontend. Algunos motores permiten ejecutar modelos directamente en el navegador, por ejemplo mediante tecnologías que aprovechan la capacidad de cálculo gráfico del dispositivo. En ese diseño, la descarga de los pesos, la compatibilidad, el almacenamiento disponible y la competencia por recursos con la propia interfaz se convierten en decisiones de experiencia de usuario. Aunque las dos opciones se describan como ejecución local, pedirle trabajo a un servicio que ya corre en la notebook es muy distinto de iniciar un motor dentro de una pestaña. En este capítulo usaremos el servicio porque nos permite ver las fronteras de la aplicación y medir la inferencia independientemente del renderizado.

Volvamos al texto que acompaña al botón. Alguien propone escribir «Tus datos nunca salen de tu equipo». Para sostener esa frase hay que seguir el contenido por todas sus copias posibles. ¿A dónde manda los errores la aplicación? ¿Hay una herramienta de análisis que recibe el valor del campo? ¿Se conserva el borrador en una cuenta sincronizada? ¿Se usa un modelo descargado o una opción remota? ¿Qué ocurre si el modelo está apagado? En una revisión de diseño, reemplazaría la frase por una descripción acotada al recorrido que pudimos comprobar. Por ejemplo, «El análisis se ejecuta en esta computadora» cuando la instalación es realmente de escritorio y el análisis usa el motor local. Si el entorno cambia, esa descripción también tiene que cambiar.

Para practicar, dibujá las tres cajas y escribí debajo de cada una el dato que necesita. El navegador conoce el borrador, la selección y el foco. El servidor necesita el texto a interpretar, las categorías habilitadas y un identificador para enlazar la solicitud con su resultado. El motor recibe las instrucciones y el fragmento elegido. No necesita el nombre de Julia, el contenido del portapapeles anterior ni todo el historial del proyecto. Esta forma de reducir la información también baja la cantidad de texto que debe procesar el modelo. Una decisión de privacidad acaba de producir una posible mejora de rendimiento que podremos medir.

## 13.3. Lo que pesa una idea cuando se convierte en números

Cuando descargás un modelo de lenguaje, una parte importante de lo que guardás son números aprendidos durante el entrenamiento. Los llamamos parámetros. En una red neuronal, grupos de esos números participan en transformaciones matemáticas que toman una representación y producen otra. En el volumen anterior seguimos la atención y la predicción de la próxima pieza de texto. Ahora miremos el mismo proceso desde la memoria que hay que reservar para hacerlo funcionar. La primera cuenta se puede hacer con una calculadora de bolsillo y sirve para detectar presupuestos imposibles antes de instalar nada.

Tomemos un modelo hipotético con mil quinientos millones de parámetros. En muchas etiquetas de modelos vas a ver esa cantidad abreviada con una B, por billion en inglés. En castellano hablamos de mil millones. Si cada parámetro se almacenara usando dieciséis bits, necesitaríamos dos bytes por parámetro porque un byte reúne ocho bits. Multiplicá mil quinientos millones por dos. El resultado es tres mil millones de bytes. Si dividís por mil millones obtenés tres gigabytes decimales. Si dividís por mil veinticuatro elevado al cubo obtenés unos dos coma setenta y nueve gibibytes. Esta diferencia de unidades explica parte de las discrepancias que aparecen cuando comparás una ficha comercial, una herramienta de diagnóstico y una captura del sistema operativo.

Supongamos ahora que disponés de cuatro bits por parámetro. La cuenta ideal da setecientos cincuenta millones de bytes. Cuatro veces menos espacio para ese conjunto de números. La técnica que permite representar valores con un conjunto más reducido de niveles se llama cuantización. Para verla en una escala familiar, recordá qué sucede al pasar una imagen con un degradado muy suave a una paleta con pocos colores. Dos tonos cercanos pueden terminar representados con el mismo color. A veces apenas lo notás y otras veces aparece una banda en una zona que era importante para la composición. La analogía sirve para entender la pérdida de resolución. La posición de una banda en una imagen es visible directamente, mientras que la consecuencia de redondear un peso se propaga por muchas operaciones y suele requerir pruebas para detectarla.

Hagamos una cuantización muy pequeña a mano. Tenemos cuatro valores, menos cero coma noventa, menos cero coma diecisiete, cero coma cero ocho y cero coma ochenta y uno. Elegimos representar múltiplos de cero coma veinticinco. Redondeando al múltiplo más cercano obtenemos menos uno, menos cero coma veinticinco, cero y cero coma setenta y cinco. El tercer valor desapareció y el cuarto se movió seis centésimas. Si los cuatro valores participaran por igual en una suma, su suma original sería menos cero coma dieciocho y la reconstruida, menos cero coma cincuenta. En una red real hay muchísimos valores, distintas escalas y operaciones que pueden amplificar o compensar diferencias. Esta pequeña cuenta alcanza para ver por qué el tamaño del archivo y la calidad de una decisión son dos mediciones independientes.

En implementaciones reales los valores suelen organizarse en bloques. Podés guardar una escala para un grupo y códigos cortos que indiquen el nivel de cada elemento. Las escalas ocupan espacio. Algunos grupos pueden conservar una representación más precisa que otros. También hay metadatos, información del vocabulario y detalles del formato. Por eso, si una etiqueta menciona cuatro bits, la multiplicación que hicimos es una orientación sobre los pesos ideales. El tamaño de la descarga y la memoria de todo el proceso merecen sus propias columnas. GGUF es un formato de archivo usado para distribuir modelos con sus datos y metadatos. Una etiqueta como Q4_K_M describe una variante concreta de cuantización que podés encontrar en ese ecosistema. Comparar un formato de archivo con una cantidad de bits es parecido a comparar el contenedor de una imagen con su profundidad de color.

Hay un efecto de producto que suele pasar inadvertido. Imaginá dos variantes de un modelo que entienden bien el español formal. La más pequeña resuelve «buscar pedido por número» y falla ante «tenés el de la semana pasada, el que vino con la caja rota». Si probaste solamente especificaciones redactadas por el equipo de diseño, las dos variantes parecen equivalentes. Cuando llegan mensajes dictados desde un teléfono, una empieza a forzar categorías con demasiada frecuencia. La evaluación tiene que incluir el lenguaje de quienes van a usar la herramienta. Para construir esa colección podemos redactar casos ficticios inspirados en observaciones y revisarlos con el equipo, evitando copiar conversaciones privadas.

También conviene distinguir una arquitectura pequeña desde el entrenamiento de una variante cuantizada de una arquitectura más grande. En la primera cambiamos cuántos parámetros y capas participan, entre otras decisiones de diseño del modelo. En la segunda intentamos representar con menos precisión una parte de los parámetros ya aprendidos. Dos descargas de tamaño parecido pueden tener comportamientos y necesidades de ejecución bastante distintos. Si comparás modelos que cambian ambas cosas a la vez, vas a saber cuál te sirvió más en esa prueba. Para atribuir la diferencia específicamente a la cuantización necesitás mantener el resto de las condiciones tan parecido como sea posible.

Volvé a la hipótesis de Lumbre. Si la tarea consiste en devolver una de cuatro operaciones, ¿cuánto vale obtener una argumentación literaria de tres párrafos? Probablemente muy poco en la primera interacción. En cambio, interpretar con prudencia una frase ambigua tiene un impacto inmediato porque determina qué resultados se muestran y cuánto trabajo de corrección le queda a Julia. Esta observación cambia la manera de leer una ficha técnica. Buscaremos un candidato que podamos ejecutar con comodidad y que resuelva el conjunto de casos acordado. El número de parámetros nos ayuda a estimar recursos. La utilidad la determina lo que sucede después del clic.

## 13.4. Una computadora que también tiene que dibujar la pantalla

**Figura 62 · Presupuesto de memoria**

![Probá el modelo con las aplicaciones que usa el equipo durante una jornada normal.](graficos/62.svg)

Probá el modelo con las aplicaciones que usa el equipo durante una jornada normal.

Mientras estás haciendo una prueba, tu computadora puede tener abierto el archivo de diseño, el entorno de desarrollo, la videollamada, algunas pestañas con documentación y el navegador que muestra Lumbre. Si cerrás todo para que la demostración funcione, obtenés una medida interesante del mejor escenario disponible. La situación de uso de Julia incluye varias de esas aplicaciones al mismo tiempo. El recurso que ocupa el modelo lo comparte con el trabajo al que pretende ayudar. Para tomar una decisión de producto vale la pena repetir las mediciones durante una jornada parecida a la real, con contenido de prueba y sin grabar datos privados de las otras aplicaciones.

La memoria de trabajo de propósito general suele llamarse RAM. Muchas tarjetas gráficas tienen su propia memoria, conocida como VRAM. En otras arquitecturas hay memoria unificada, donde el procesador central y el gráfico pueden acceder a una reserva compartida. Más allá de los detalles físicos, la primera pregunta es dónde van a estar los datos que necesita cada operación. Si una parte del cálculo se realiza en un procesador y los datos están disponibles en otro espacio, trasladarlos puede costar tiempo. Al leer «tengo dieciséis gigas» en una descripción de equipo, todavía nos falta saber qué memoria describe, cuánta hay disponible y qué otras tareas la están usando.

El procesador central, o CPU, puede realizar operaciones con grupos de números mediante instrucciones vectoriales. Nombres como AVX2 identifican familias de instrucciones admitidas por ciertos procesadores. El procesador gráfico, o GPU, puede ejecutar muchas operaciones similares en paralelo. Eso resulta especialmente útil al transformar matrices. Una matriz es una disposición rectangular de números y es una de las formas que usamos para representar las transformaciones de una red neuronal. El rendimiento final depende de las operaciones disponibles, de cómo las implementa el motor y de la velocidad a la que puede alimentar de datos a esas unidades. Dos equipos con la misma capacidad de memoria pueden mostrar tiempos muy distintos.

Hay otro consumidor importante de memoria que aparece recién al conversar. Imaginá que Lumbre ya leyó el pedido de Julia y está generando la respuesta. Para producir la siguiente pieza de texto necesita tener en cuenta partes de la secuencia anterior. En muchas arquitecturas de Transformer, el motor conserva resultados intermedios de la atención que va a reutilizar. Se conocen como claves y valores, y el mecanismo de conservarlos se llama caché KV. Si recordás una consulta de datos en React que evitaba calcular algo dos veces, conocés el intercambio básico. Conservamos información durante un tiempo para ahorrar trabajo después. En este caso la información se produce en distintas capas para las posiciones de una secuencia y su tamaño puede crecer bastante.

Podemos estimar el orden de magnitud con una arquitectura ficticia de atención completa. Supongamos veinticuatro capas, cuatro cabezas de claves y valores por capa, ciento veintiocho elementos por cabeza y dos bytes por elemento. Para una posición necesitamos dos conjuntos, uno de claves y otro de valores. Multiplicamos dos por veinticuatro por cuatro por ciento veintiocho por dos. Da cuarenta y nueve mil ciento cincuenta y dos bytes por posición, equivalentes a cuarenta y ocho kibibytes. Para cuatro mil noventa y seis posiciones serían ciento noventa y dos mebibytes por secuencia. Para dieciséis mil trescientas ochenta y cuatro serían setecientos sesenta y ocho. En esta cuenta cuadruplicar la longitud cuadruplicó la reserva estimada. Otras arquitecturas, precisiones de caché y estrategias de asignación cambian la cuenta. La ficha de nuestro modelo de prueba tiene su propia configuración.

¿Por qué nos importa esto cuando diseñamos el campo donde se pega un pedido? Porque muchas veces la primera reacción ante una respuesta mediocre es enviar más información. Agregamos la documentación de todos los componentes, después un historial de conversaciones y después una descripción de cada token de diseño. La longitud de contexto mide cuántas piezas de la secuencia puede considerar el sistema en una operación según la configuración elegida. Las instrucciones, el mensaje actual, los ejemplos y el espacio para la respuesta tienen que convivir dentro de ese presupuesto. Aumentarlo puede elevar el consumo de memoria incluso cuando la caja de texto visible en pantalla sigue midiendo cuatro líneas.

Hacé un inventario del pedido original. Hay una operación de búsqueda, dos posibles claves para buscar, una ambigüedad entre resultados y una condición de continuidad de la tarea. Para identificar la primera operación alcanza con la consigna y una definición de las categorías. Para elegir el patrón de interfaz necesitamos además una descripción de los componentes disponibles. Para generar código compatible necesitamos las propiedades públicas de esos componentes, sus versiones y las convenciones del repositorio. Si dividimos el trabajo en etapas, podemos retrasar la lectura del material pesado hasta tener una selección concreta. Ese principio va a ser central cuando estudiemos recuperación de información.

La división trae un costo. Cada etapa puede introducir otra espera y otra posibilidad de equivocarse. Si el catálogo tiene solamente seis componentes y sus descripciones caben en el espacio disponible, quizás lo mejor sea entregarlas todas juntas. Podés estimar qué opción conviene midiendo la duración del recorrido entero y cuántos resultados útiles llegan al final. Una arquitectura discreta que toma una buena decisión con pocos datos puede sentirse mucho más rápida que una arquitectura donde cada pieza, por separado, tiene números excelentes y la persona tiene que confirmar cinco pantallas.

Una última pregunta para la revisión de diseño. ¿Qué pasa si Julia abre dos pestañas y Pablo comparte la máquina de inferencia desde un entorno de pruebas? Si el motor atiende varias secuencias, tiene que administrar el espacio para cada una, compartir lo que pueda y poner otras peticiones en espera cuando corresponda. El tamaño de los pesos puede permanecer estable mientras crece la memoria dedicada a las conversaciones activas. La prueba de una sola persona sirve para empezar. Para prometer una experiencia compartida vamos a necesitar medir también qué pasa en la fila.

## 13.5. La primera respuesta de un modelo que corre en tu equipo

Podés recorrer el resto del capítulo de dos formas. Si estás leyendo desde el teléfono, seguí los datos del ejemplo y tratá de predecir qué va a mostrar la interfaz. Si tenés una computadora disponible, instalá Ollama desde su sitio oficial para tu sistema operativo, revisá el espacio libre antes de descargar modelos y usá Node.js en una versión reciente que incluya fetch. Para ejecutar los ejercicios TypeScript del laboratorio elegí Node 22.18 o una versión posterior compatible. Todos los textos del experimento son inventados. El ejercicio numérico de la sección siguiente funciona sin instalar un modelo ni usar credenciales de un proveedor.

El primer paso consiste en comprobar si tenés el programa instalado y si el servicio está disponible. En la terminal, una instrucción por vez, consultamos la versión y la lista de modelos. Una lista vacía con sus encabezados es un resultado útil. Significa que ya podés hablar con el servicio y todavía no descargaste un modelo. Un mensaje del sistema que indica que desconoce el comando apunta a la instalación o a la ruta de los ejecutables. Un mensaje de conexión fallida indica que hay que revisar si la aplicación está iniciada. La distinción es la misma que hacemos en una interfaz cuando separamos una lista vacía de una petición fallida.

```sh
ollama --version
ollama list
```

Si usás la aplicación de escritorio, abrila y volvé a consultar la lista. Si tu instalación requiere iniciar el servicio manualmente, podés ejecutar `ollama serve` en otra terminal y dejarla abierta mientras probás. Si el servicio ya está activo, intentar iniciarlo otra vez en el mismo puerto puede producir un error. Para trabajar estrictamente con las funciones locales, la documentación explica cómo configurar la variable de entorno `OLLAMA_NO_CLOUD=1` para el proceso del servidor y reiniciarlo. Esa configuración afecta al servicio. La aplicación web que escribas tiene sus propias conexiones y hay que revisarlas por separado.

Para que podamos hablar de una misma referencia elijo una variante pequeña de Qwen 2.5, con la etiqueta de mil quinientos millones de parámetros. La elección sirve para hacer una prueba acotada en español. Antes de elegir un modelo para un producto comercial revisá su licencia, sus condiciones de uso, sus capacidades y su rendimiento sobre tu tarea. La primera instrucción descarga el archivo del registro y requiere conexión. La segunda permite ver la ficha de lo que efectivamente quedó instalado. Guardá la identificación que devuelve la lista, la variante y el nivel de cuantización para poder repetir la prueba. Con el tiempo una etiqueta puede apuntar a una versión distinta.

```sh
ollama pull qwen2.5:1.5b
ollama show qwen2.5:1.5b
ollama list
```

Ahora creá un archivo llamado `intencion.mjs`. La extensión indica que Node lo tratará como un módulo de JavaScript, lo cual nos permite esperar una promesa en el nivel superior del archivo. Vamos a usar la misma interfaz HTTP que después podría llamar nuestro BFF. El esquema describe la forma que esperamos recibir. Pedimos un objeto con una propiedad obligatoria y un conjunto cerrado de valores. El contenido del sistema incluye la política de clasificación y el mensaje de usuario contiene el pedido. En el ejemplo dejamos la red limitada al servicio de la propia máquina y fijamos un tiempo máximo de espera para que la terminal recupere el control si algo falla.

```js
const acciones = ["buscar", "elegir", "consultar", "aclarar"]
const esquema = {
  type: "object",
  properties: { intencion: { type: "string", enum: acciones } },
  required: ["intencion"],
  additionalProperties: false
}
const consigna = [
  "Clasificá la primera operación explícita del pedido.",
  "buscar localiza algo, elegir selecciona entre opciones ya visibles,",
  "consultar inspecciona un dato de un elemento ya identificado.",
  "Si es ambiguo usá aclarar. Respondé según este esquema JSON.",
  JSON.stringify(esquema)
].join(" ")

async function medir(texto) {
  const inicio = performance.now()
  const r = await fetch("http://127.0.0.1:11434/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(60000),
    body: JSON.stringify({
      model: "qwen2.5:1.5b",
      stream: false,
      format: esquema,
      options: { temperature: 0, num_ctx: 2048, num_predict: 64 },
      messages: [
        { role: "system", content: consigna },
        { role: "user", content: texto }
      ]
    })
  })
  if (!r.ok) throw new Error("Servicio HTTP " + r.status)
  const datos = await r.json()
  const objeto = JSON.parse(datos.message.content)
  if (objeto === null || typeof objeto !== "object" ||
      Object.keys(objeto).length !== 1 ||
      !acciones.includes(objeto.intencion)) {
    throw new Error("Respuesta fuera de contrato")
  }
  return {
    intencion: objeto.intencion,
    ms: Math.round(performance.now() - inicio),
    cargaMs: datos.load_duration / 1e6,
    lecturaMs: datos.prompt_eval_duration / 1e6,
    salidaMs: datos.eval_duration / 1e6,
    entrada: datos.prompt_eval_count,
    salida: datos.eval_count
  }
}
const frase = process.argv.slice(2).join(" ") ||
  "Quiero encontrar un pedido por apellido"
for (let i = 0; i < 3; i++) console.log(await medir(frase))
```

Ejecutá el archivo y después probá una segunda frase que cambie la operación. En el segundo caso vale la pena discutir si todas las personas del equipo habrían clasificado el pedido del mismo modo antes de leer la salida del programa.

```sh
node intencion.mjs
node intencion.mjs "Tengo dos cuentas abiertas y quiero elegir una"
ollama ps
```

El código contiene dos lecturas de JSON que al principio pueden parecer redundantes. La primera interpreta el cuerpo de la respuesta HTTP del servicio. Ahí vienen el mensaje, los tiempos y otros detalles de la ejecución. Dentro del mensaje hay una cadena de caracteres con la salida del modelo. La segunda lectura convierte esa cadena en el objeto que usaremos en la aplicación. Es como recibir una caja con una etiqueta de envío y encontrar adentro una carta que tiene su propio formato. Si el servicio responde bien pero el contenido está incompleto, la primera lectura puede funcionar y la segunda fallar. En un prototipo de terminal dejamos que el error detenga la ejecución. En una interfaz necesitamos ofrecer otra ruta para completar la tarea.

Elegimos recibir la respuesta entera de una vez mediante la opción de transmisión desactivada. Para cuatro categorías, mostrarle a Julia un fragmento de una palabra mientras se genera el resto podría crear una falsa impresión de certeza. La interfaz sólo necesita el resultado validado. También pedimos una temperatura de cero para reducir la variación en la elección de las siguientes piezas y limitamos la cantidad de piezas que se pueden generar. Esas opciones ayudan a acotar la prueba. Registrar varias corridas sigue siendo importante porque una transición de versión, un cambio en el motor o una diferencia en el cálculo pueden alterar la salida.

Ahora observá una distinción que va a acompañarte todo el volumen. Una respuesta puede cumplir el esquema exactamente y resultar equivocada. Si la frase dice «mostrame la fecha de entrega del pedido que ya tengo abierto» y el servicio devuelve buscar, llega uno de los valores admitidos. El software puede procesarlo sin dificultad. La persona esperaba consultar. Ya tenemos dos pruebas diferentes. Una verifica que el objeto pueda entrar al programa y otra que la interpretación ayude a completar la tarea. La primera se puede escribir mirando el contrato. Para la segunda necesitamos ejemplos con un resultado esperado y una explicación de por qué lo esperamos.

## 13.6. Cómo leer un segundo de espera

Pongamos una corrida ficticia sobre la mesa. El cronómetro del programa marca dos mil seiscientos milisegundos. El servicio informa mil ochocientos de carga, doscientos de procesamiento de la entrada y cuatrocientos para generar ocho piezas de salida. Quedan doscientos milisegundos por explicar si comparamos el tiempo exterior con la suma de esas fases. Podrían participar la espera en una cola, transferencias, planificación u otros costos del programa. La diferencia entre dos relojes no alcanza para atribuir una causa. El primer paso es nombrar qué intervalo mide cada uno y qué eventos quedan afuera.

Los campos de duración de esta API se expresan en nanosegundos. Como un milisegundo contiene un millón de nanosegundos, dividimos por un millón para obtener una unidad útil en una conversación de producto. Para calcular la velocidad de generación dividimos la cantidad de piezas de salida por la duración de esa fase en segundos. En el ejemplo son ocho piezas en cuatro décimas de segundo, es decir veinte por segundo. Si la siguiente corrida genera la misma cantidad al mismo ritmo pero evita casi toda la carga, Julia va a sentir una mejora enorme aunque el indicador de piezas por segundo permanezca idéntico.

Un arranque en frío es una ejecución que necesita preparar recursos que todavía no están disponibles. Un arranque en caliente reutiliza parte de esa preparación. El significado exacto depende de la capa que estés estudiando. Acá nos interesa principalmente si el motor tiene el modelo residente en memoria, algo que podés observar con `ollama ps`. Puede haber además una parte del pedido que el motor ya procesó y puede reutilizar. Al enviar tres veces el mismo texto, esa reutilización puede influir en el tiempo de lectura. Compará una repetición exacta con variaciones de longitud similar antes de atribuir toda la mejora a la carga de pesos. Si estás haciendo la prueba en tu propia máquina y querés descargar el modelo de memoria entre corridas, utilizá `ollama stop qwen2.5:1.5b` cuando no haya otras tareas que dependan de él. El archivo sigue instalado.

La métrica que elijas debería representar la espera que tiene importancia en la tarea. Para un asistente que redacta una explicación larga, ver las primeras palabras puede permitir empezar a leer. Para nuestra clasificación necesitamos la intención completa y validada. En una siguiente versión, quizás Julia valore recién el momento en que aparece una ficha con una fuente que puede abrir. Podemos medir los tres acontecimientos con marcas diferentes. Llegó el primer contenido, quedó lista la interpretación y apareció una opción utilizable. Los límites de cada medición tienen que estar presentes en la discusión de diseño.

Imaginá una reunión en la que alguien muestra una media de novecientos milisegundos y otra persona menciona que el producto tarda tres segundos. Podemos investigar esa aparente contradicción con cinco observaciones inventadas. Cuatro personas esperan quinientos milisegundos y una espera dos mil quinientos. La suma es cuatro mil quinientos y la media es novecientos. Si el caso lento siempre ocurre al abrir la aplicación por primera vez antes de una reunión, justo esa persona tiene menos margen para esperar. La media la representa de una manera pobre. Ordenar los valores y mirar la posición central nos da la mediana, que en este caso es quinientos. Para estudiar experiencias lentas también usamos percentiles altos.

El siguiente ejemplo usa una definición explícita de percentil por el método de rango más cercano. Ordenamos la serie de menor a mayor, multiplicamos la cantidad de observaciones por la proporción que nos interesa y redondeamos hacia arriba para elegir una posición empezando en uno. Como los índices de JavaScript comienzan en cero, restamos uno al acceder al arreglo. En una muestra tan pequeña el percentil noventa y cinco coincide con el máximo. Eso ayuda a entender la cuenta y resulta insuficiente para estimar cómo se comportará toda una población. Cuando compares tableros de dos herramientas, revisá si usan la misma definición y si incluyen las peticiones que terminaron por tiempo agotado.

[Abrir el ejemplo completo de TypeScript](laboratorios/13.mts) · Para correrlo con Node desde esta carpeta usá `node --experimental-strip-types laboratorios/13.mts`.

```ts
import assert from "node:assert/strict"

function percentil(ms: number[], p: number) {
  if (!ms.length || !(p > 0 && p <= 1) ||
      ms.some(t => !Number.isFinite(t) || t < 0)) {
    throw new RangeError("Muestra o proporción inválida")
  }
  const ordenados = [...ms].sort((a, b) => a - b)
  return ordenados[Math.ceil(ms.length * p) - 1]
}

const tiempos = [500, 2500, 500, 500, 500]
assert.equal(percentil(tiempos, 0.5), 500)
assert.equal(percentil(tiempos, 0.95), 2500)
assert.equal(tiempos[1], 2500)
assert.throws(() => percentil([], 0.5))
assert.throws(() => percentil([NaN], 0.5))
console.log("La mediana es 500 ms y el p95 de la muestra es 2500 ms")
```

Queda otra trampa. Una función que descarta todas las respuestas lentas a los dos segundos puede mejorar el percentil de las respuestas exitosas mientras aumenta el abandono. Para evitarlo, registrá por separado cuántas personas empezaron la operación, cuántas llegaron a una ficha, cuántas eligieron el camino manual, cuántas cancelaron y cuántas recibieron un error. Definí cómo tratás una misma persona que reintenta y llega a una ficha después del segundo intento. Para medir el servicio te conviene contar las dos solicitudes. Para medir el éxito de la tarea te conviene conservar una historia de principio a fin.

Si la aplicación tarda lo suficiente para que Julia se ponga a escribir otra cosa, la marca más importante puede ser la edición del borrador. Desde ese instante el resultado de la primera petición ya pertenece a otra versión del trabajo. Podemos resolverlo con una decisión de interacción que va a exigir una pequeña máquina de estados. El capítulo de inferencia termina entrando en un territorio conocido para cualquier persona que haya depurado efectos y promesas en React.

## 13.7. Quién es dueño de la respuesta cuando cambia el pedido

**Figura 63 · Una respuesta llega tarde**

![Una respuesta antigua debe respetar la elección manual más reciente.](graficos/63.svg)

Una respuesta antigua debe respetar la elección manual más reciente.

Volvamos a la mesa de trabajo. Julia escribe «buscar cliente», toca el botón y enseguida recuerda que el personal de atención ya ve un listado de clientes. Borra lo escrito y reemplaza el texto por «elegir entre dos teléfonos de la misma persona». La respuesta inicial llega después de la corrección. En la interfaz aparecen la palabra buscar y una lupa al lado del nuevo pedido. Durante un segundo Julia duda de si escribió mal su instrucción. El servicio contestó exactamente lo que le preguntaron. El problema surgió cuando el programa decidió a qué borrador pertenecía esa respuesta.

Si estás acostumbrado a pasar estado entre componentes, pensá en un padre que contiene el texto y dos hijos. Un hijo recibe el texto y una función para comunicar cambios. El otro recibe la interpretación vigente y una función para corregirla. La fuente de verdad sobre qué texto está activo tiene que quedar al alcance de quien decide si una respuesta todavía corresponde a ese texto. Si el segundo hijo conserva por su cuenta el último resultado exitoso, puede seguir mostrándolo después de que el padre reciba una edición. El estado de la aplicación permite representar una combinación que contradice el significado de la pantalla.

Hay dos estrategias de producto razonables. La primera conserva una tarjeta con el resultado previo y la identifica con el fragmento exacto que lo originó. Le permite a Julia comparar dos versiones y volver a una anterior. Pide espacio, una manera de recorrer versiones y una política de conservación. La segunda invalida la sugerencia cada vez que cambia el texto. Mantiene juntos el borrador y una sola interpretación vigente. La elegimos para el primer prototipo porque estamos estudiando una operación corta. En una herramienta de exploración creativa donde comparar variantes es parte del trabajo, la primera podría resultar más apropiada.

Necesitamos una forma de identificar la versión que originó cada solicitud, incluso cuando el texto vuelve a ser el mismo. Imaginá la secuencia «buscar», «elegir», «buscar». Una comparación literal entre el primer pedido y el último devolvería verdadero. Durante ese tiempo podría haber cambiado el contexto del proyecto. Podemos usar un contador que se incrementa al editar, pedir una nueva interpretación o seleccionar una opción manual. El resultado que vuelve trae consigo, en la función que lo espera, el número que tenía al salir. Si al regresar encuentra otro número, ya perdió el derecho de modificar la vista.

En React, una referencia creada con useRef conserva un valor entre renders sin provocar otra actualización visual al modificarlo. Nos viene bien para la versión de la operación. El texto y el estado visible sí participan del render y van en useState. Un controlador de cancelación permite avisarle a fetch que ya no necesitamos la respuesta. Cancelar el consumo en el navegador puede liberar trabajo allí. La detención de la inferencia remota depende del recorrido de esa señal y de cómo esté implementado cada servicio. La comprobación de la versión protege la interfaz incluso cuando la tarea termina de todos modos.

El siguiente fragmento muestra la parte central de un componente cliente. La función pedir representa la llamada al BFF y debe validar su respuesta antes de resolver la promesa. Recibe una señal de cancelación y necesita un plazo máximo en la implementación real. Dejamos esa dependencia en las propiedades del componente para poder reemplazarla por un simulador lento durante una prueba. Al leer el código, prestá atención a los lugares donde cambiamos el contador. Hay una acción que a menudo queda afuera de los ejemplos y que para Julia es decisiva, la corrección manual.

```tsx
"use client"
import { useEffect, useRef, useState } from "react"

type Accion = "buscar" | "elegir" | "consultar" | "aclarar"
type Vista =
  | { fase: "edicion" | "espera" | "error" }
  | { fase: "lista", accion: Accion, origen: "modelo" | "persona" }

type Props = {
  pedir: (texto: string, signal: AbortSignal) => Promise<Accion>
}

export function Intencion({ pedir }: Props) {
  const [texto, escribir] = useState("")
  const [vista, ver] = useState<Vista>({ fase: "edicion" })
  const turno = useRef(0)
  const actual = useRef<AbortController | null>(null)
  function invalidar() {
    turno.current += 1
    actual.current?.abort()
    actual.current = null
  }
  useEffect(() => () => {
    turno.current += 1
    actual.current?.abort()
  }, [])

  async function sugerir() {
    invalidar()
    const id = turno.current
    const control = new AbortController()
    actual.current = control
    ver({ fase: "espera" })
    try {
      const accion = await pedir(texto, control.signal)
      if (id === turno.current) ver({ fase: "lista", accion, origen: "modelo" })
    } catch {
      if (id === turno.current) ver({ fase: "error" })
    } finally {
      if (id === turno.current) actual.current = null
    }
  }

  return <div>
    <label>¿Qué quiere hacer la persona?
      <textarea value={texto} onChange={e => {
        invalidar()
        escribir(e.target.value)
        ver({ fase: "edicion" })
      }} />
    </label>
    <button type="button" onClick={sugerir}
      disabled={!texto.trim() || vista.fase === "espera"}>
      Sugerir intención
    </button>
    <p role="status">
      {vista.fase === "espera" && "Interpretando el pedido…"}
      {vista.fase === "error" && "No pudimos interpretarlo. Podés elegir abajo."}
      {vista.fase === "lista" &&
        (vista.origen === "persona" ? "Elegiste " + vista.accion :
          vista.accion === "aclarar" ? "¿Qué operación querés priorizar?" :
          "Sugerencia del modelo, " + vista.accion)}
    </p>
    <fieldset>
      <legend>Elegí la operación</legend>
      {(["buscar", "elegir", "consultar"] as const).map(accion =>
        <button type="button" key={accion}
          aria-pressed={vista.fase === "lista" && vista.accion === accion
            && vista.origen === "persona"}
          onClick={() => {
            invalidar()
            ver({ fase: "lista", accion, origen: "persona" })
          }}>{accion}</button>)}
    </fieldset>
  </div>
}
```

Hay una distinción visual que preparamos deliberadamente. El botón de una operación aparece presionado solamente cuando la persona la eligió. Una sugerencia automática todavía necesita revisión. Si se la mostráramos con el mismo estado que una elección confirmada, en la siguiente pantalla sería difícil explicar quién tomó esa decisión. Una versión de producción debería reforzar el estado presionado con estilos de contraste y una señal adicional al color. Si el patrón final es una selección única persistente, probá también un grupo de botones de opción nativos. Ofrecen un comportamiento de teclado conocido y pueden simplificar el desarrollo.

Probá la interacción con el teclado mientras simulás una respuesta tardía. Al activar un botón que se deshabilita durante la espera, ciertos recorridos pueden perder el punto de referencia del foco. Observá qué sucede en los navegadores y tecnologías de asistencia que usa tu público. Podés optar por mantener el botón enfocable con un estado de indisponibilidad anunciado y una comprobación en el controlador que impida envíos duplicados. La diferencia entre estas soluciones se decide recorriendo la tarea. En ambos casos, mantener disponible la elección manual evita que una clasificación de tres palabras bloquee todo el trabajo.

## 13.8. Un experimento donde el modelo tiene permiso para perder

El viernes proponemos una prueba antes de decidir si el producto necesita inferencia. Preparamos doce situaciones redactadas para este ejemplo. Algunas describen un objeto que todavía hay que encontrar. Otras presentan opciones visibles o un registro ya abierto. Incluimos frases en las que falta el objeto de la acción y pedidos con más de una intención. El objetivo es encontrar fallas de interpretación y del recorrido. Para saber si la función mejora estadísticamente el trabajo de una organización harían falta un diseño de estudio, una muestra y un análisis acordes con esa pregunta. Estas doce situaciones sirven para descubrir problemas y aprender a medirlos.

Antes de ejecutar nada, dos integrantes del equipo clasifican los pedidos por separado y explican su criterio. Considerá «quiero ver el otro». Si acabamos de mostrar dos pedidos, la frase puede indicar elegir una alternativa conocida. Si llega como primer mensaje aislado, queda sin referente. Separamos la versión con contexto de la versión sin contexto y dejamos escrito qué información vio el modelo. Comparar su respuesta sin contexto con la de un evaluador que imaginó una pantalla completa sería medir una diferencia en la información disponible. La regla de evaluación tiene que aclarar qué suposiciones admite.

Tomemos otra frase, «me mostrás el último pago de la cuenta abierta». La palabra último puede sugerir búsqueda por fecha. Si la pantalla ya muestra una cuenta identificada y el producto ofrece la operación de consultar el último pago como un dato disponible, consultar es una interpretación defendible. Si el flujo requiere abrir un buscador de movimientos, la operación podría cambiar. Encontrar estos casos temprano permite revisar el catálogo de intenciones. A veces dos categorías que parecen obvias en una pizarra necesitan una distinción adicional en el producto o conviene fusionarlas para evitar que la persona tenga que aprender cómo está organizado nuestro backend.

Diseñamos una variante manual y una asistida. En la primera, Julia elige la operación, ve las fichas disponibles y abre una para resolver el pedido. En la segunda, puede pegar el párrafo y pedir una sugerencia, luego revisarla o reemplazarla con los mismos controles manuales. Mantenemos constantes el catálogo, la calidad de las fichas y la forma de abrirlas. Si mejoráramos además la presentación de la segunda versión, una preferencia por ella podría deberse a una descripción más clara o a un cambio de jerarquía. La idea es aislar el efecto de la ayuda tanto como permita la situación.

En las sesiones alternamos qué versión se ve primero y usamos problemas equivalentes para reducir la ventaja de recordar la respuesta. Registramos el momento en que la persona entiende la consigna, el comienzo de su acción, la aparición de la ficha y una señal de que resolvió la necesidad. En este ejemplo, pedimos que señale una propiedad documentada del componente que respalde su elección. Si abre una ficha y la cierra inmediatamente porque no sirve, el clic figura como parte del recorrido. El éxito queda pendiente. Una entrevista breve al terminar ayuda a entender si la persona corrigió el sistema con confianza o llegó a la respuesta a pesar de una duda que todavía conserva.

Ahora supongamos resultados inventados para practicar la lectura. Con el flujo manual, diez de doce tareas terminan en una ficha defendible. Con el asistido, once de doce. En el asistido, ocho sugerencias se aceptan y cuatro se corrigen. Tres de las cuatro correcciones llevan al resultado buscado. Es tentador anunciar que el modelo logró once aciertos. La cuenta correcta obliga a distinguir lo que hizo la persona. Ocho recorridos funcionaron sin corrección y otros tres se recuperaron gracias a la interfaz. También necesitamos inspeccionar esas ocho aceptaciones. Una persona puede elegir la ficha correcta pese a haber aceptado antes una categoría equivocada si el buscador ofrece resultados amplios.

Agreguemos duración a la historia. En pedidos breves el camino manual tarda unos seis segundos y el asistido, nueve. En solicitudes largas, redactadas previamente, copiar y revisar una interpretación acorta el recorrido de cuarenta a veintidós segundos en algunos casos. La primera decisión de diseño que probaría consiste en mantener las categorías disponibles desde el inicio y ofrecer el análisis del texto como segunda puerta de entrada para quien ya trae un pedido escrito. La longitud del mensaje puede ser una pista para presentar la ayuda, pero imponer un salto automático a partir de cierta cantidad de caracteres podría resultar molesto. Antes de automatizar el cambio, observemos si las personas descubren la opción cuando la necesitan.

Hay un costo menos visible que conviene investigar. Si Lumbre entiende mal cuatro pedidos, Julia puede empezar a redactar solicitudes para complacer al sistema. Quizás escriba «buscar» al comienzo de cada párrafo para asegurar la clasificación. Esa adaptación cambia la calidad aparente de las respuestas y desplaza trabajo hacia la persona. Prestá atención a las ediciones previas al envío y preguntá qué motivó cada una. Si estaba reformulando una frase que un compañero habría entendido perfectamente, quizá una elección manual accesible le habría ahorrado el trabajo. El producto puede mejorar incluso si el número de invocaciones al modelo disminuye.

## 13.9. Laboratorio de Ideas · La ficha que defenderías en una entrevista

Reservá una hoja o una página de tu archivo de diseño. En la primera zona escribí el pedido de atención al cliente con el que empezamos y dibujá el momento anterior al clic. En la segunda, representá la espera con una salida manual disponible. En la tercera, diseñá una sugerencia ambigua. En la última, mostrale al equipo cómo quedaría la elección después de una corrección. Hacé una variante estrecha donde aparezca el teclado del teléfono. Asegurate de que la sugerencia y la posibilidad de actuar sigan siendo comprensibles cuando sólo queda visible una parte de la pantalla. Guardá una explicación breve de qué dato cambia entre cada par de imágenes.

Ahora construí el ensayo con independencia de la instalación de Ollama. La función del próximo bloque reemplaza la dependencia pedir del componente. La primera petición tarda más que la segunda y el simulador ignora intencionalmente la cancelación. Así podemos comprobar si el contador de versiones protege el resultado ante un servicio que sigue trabajando. Los números de espera están elegidos para que puedas observar el efecto en pantalla. Repetí el ensayo varias veces con un intervalo corto entre las dos acciones y después aumentá la duración de la primera respuesta si necesitás tiempo para manejar el teclado.

```tsx
let llamadas = 0
async function simular(_texto: string, _signal: AbortSignal): Promise<Accion> {
  const inicial = llamadas++ % 2 === 0
  await new Promise(resolve => setTimeout(resolve, inicial ? 6000 : 300))
  return inicial ? "buscar" : "elegir"
}

export function Prueba() {
  return <Intencion pedir={simular} />
}
```

Escribí el primer pedido, solicitá la interpretación y editá enseguida el campo. Pedí la segunda interpretación. Cuando aparezca elegir, esperá a que pasen los seis segundos del primer intento. El estado debería seguir mostrando la segunda sugerencia. Volvé a iniciar una solicitud lenta y usá el botón consultar mientras está pendiente. El mensaje tiene que seguir reconociendo tu elección después de la llegada de la respuesta. Para una tercera prueba, reemplazá la devolución de la función por un error y comprobá si todavía podés completar el recorrido a mano. Cada una de estas pruebas demuestra una propiedad distinta de la experiencia.

Si tenés instalado el motor, ejecutá también el programa de terminal. Anotá el modelo y la variante, la versión del programa, la cantidad de contexto configurada, si estaba cargado antes de empezar, el tiempo de la primera ejecución y los tiempos de las siguientes. Compará una frase breve, una descripción con dos tareas y una oración sin referente. Para cada una escribí tu intención esperada antes de enviar el texto. Si la salida difiere, guardá la explicación de la discrepancia. Podés encontrar una instrucción incompleta, una categoría mal elegida o una limitación del modelo. La acción siguiente depende de ese diagnóstico.

Un desafío final consiste en interpretar este informe. El prototipo A tarda cuatro segundos en responder la primera vez y medio segundo en los siguientes nueve pedidos. El prototipo B tarda un segundo en todos los pedidos. Los dos resuelven el mismo conjunto de categorías con idéntica calidad. ¿Cuál le recomendarías a un equipo que abre la herramienta una sola vez por reunión? ¿Y a alguien que revisa diez pedidos seguidos con el motor residente? Antes de seguir, tratá de hacer las dos cuentas y anotá el supuesto que habría que comprobar para que tu decisión siga siendo válida mañana.

Para la persona que encuentra el motor frío una vez por reunión, B ahorra tres segundos en ese encuentro. Para el bloque de diez pedidos, A consume cuatro segundos más nueve medios segundos, ocho segundos y medio en total. B consume diez. La ventaja acumulada de A empieza después del séptimo pedido, porque al séptimo ambos suman siete segundos. Esa cuenta supone que el modelo permanece disponible entre operaciones, que los pedidos son comparables y que la espera de la primera acción tiene el mismo valor para la persona que la espera de las siguientes. Si Julia abandona al tercer segundo de la primera interacción, las nueve respuestas rápidas nunca llegan a existir para ella.

Para armar una pieza de portfolio, presentá una captura de los dos caminos, una pequeña cronología con el instante de edición y el momento de la respuesta antigua, y una tabla de tus propias mediciones con sus condiciones. Distinguí la prueba con el simulador de la que hiciste con inferencia real. Si sólo pudiste hacer la primera, describí exactamente la propiedad comprobada. Una buena defensa técnica podría empezar así. «La aplicación conserva la última elección de quien diseña incluso si una respuesta anterior llega tarde. Lo comprobé invirtiendo el orden de llegada. Me falta medir el tiempo de interpretación en las máquinas que usa el equipo». La frase le da a quien entrevista una manera concreta de discutir tu trabajo.

Nos queda la pregunta original de Julia. Una vez que entendimos que quiere buscar clientes y distinguir homónimos, ¿dónde están los componentes que ya resuelven esa interacción? Hasta ahora los imaginamos dentro de un catálogo pequeño. En un equipo de producto real hay nombres históricos, paquetes con varias versiones, documentación escrita en dos idiomas, patrones en revisión y piezas retiradas que todavía aparecen en capturas viejas. Para que una recomendación tenga valor, tenemos que aprender a representar esa colección, consultarla y distinguir una coincidencia prometedora de una ficha que podemos usar. En el próximo capítulo vamos a construir esa memoria documental con MongoDB.

## Lecturas para profundizar

- [Ollama y la ejecución local](https://docs.ollama.com/faq). Revisá cómo se configura el servicio, qué funciones usan la nube y cómo consultar los modelos cargados.
- [Ficha de Qwen 2.5 de 1.5B](https://ollama.com/library/qwen2.5:1.5b). Contrastá la cantidad de parámetros y la cuantización con lo que informa tu instalación.
- [Longitud de contexto en Ollama](https://docs.ollama.com/context-length). Compará el contexto activo con el presupuesto que necesita tu tarea.
- [Mensajes de chat](https://docs.ollama.com/api/chat). Identificá qué pertenece al mensaje y qué describe la ejecución.
- [Salidas estructuradas](https://docs.ollama.com/capabilities/structured-outputs). Probá un esquema cerrado y registrá por separado los errores de significado.
- [Mediciones de uso](https://docs.ollama.com/api/usage). Comprobá las unidades de cada duración antes de armar tu gráfico.
