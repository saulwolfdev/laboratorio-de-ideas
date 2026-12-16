# Capítulo XI. ¿Qué necesita saber una IA para diseñar con vos?

*Ingeniería de prompts, construcción del contexto y automatización del diseño de interfaces*

## 11.1. Una pantalla perfecta durante tres segundos

A primera vista, el trabajo está terminado. La tarjeta de diciembre tiene el ancho correcto, el importe coincide con el archivo de diseño y el botón está alineado con el resto de los controles de Fraternity App. Superponés una captura del navegador a la referencia de Figma, bajás la opacidad de la capa superior y buscás alguna diferencia. Una línea de texto parece desplazada un píxel. Acercás la vista. Es el suavizado de la tipografía. La persona que implementó la pantalla con ayuda de un agente tardó doce minutos en llegar hasta acá. Una semana atrás el mismo equipo habría necesitado una mañana. Antes de cerrar la tarea, decidís abrirla desde el teléfono.

Estás en el lugar de Elena. Ves que hay una transferencia recibida y una cuota pendiente. Tocás «Solicitar revisión». El texto del botón cambia a «Enviando» y, durante tres segundos, la pantalla sigue comportándose como esperabas. Después aparece un mensaje rojo. «No pudimos enviar tu solicitud. Intentá nuevamente». Tocás el botón. Esta vez recibís una confirmación. Cuando la persona encargada de resolver el caso abre la bandeja de trabajo encuentra dos pedidos para la misma transferencia y la misma cuota. Uno de los operadores empieza a revisar el primero mientras otro ya le está pidiendo a Elena información adicional por el segundo.

Volvamos a esos tres segundos. El primer pedido había llegado al servidor. La aplicación consiguió guardarlo, pero el teléfono perdió la conexión antes de recibir la confirmación. Para el navegador, dos historias muy diferentes habían terminado con el mismo acontecimiento observable. El pedido podía haberse perdido antes de llegar o podía estar guardado y haber perdido la respuesta en el camino de vuelta. Alguien había decidido traducir ambas historias a una afirmación inequívoca de fracaso. Esa frase, que quizás nadie revisó con la misma atención que la tipografía, convirtió la incertidumbre de la red en una invitación a repetir el pedido.

Trabajaremos con este incidente ficticio hasta el final del capítulo. Hay una razón para volver al caso de Elena después de haber estudiado modelos de lenguaje, recuperación de documentos y agentes. Ya disponés del vocabulario tecnológico para encargarle a una IA que construya toda la tarjeta. Ahora vamos a estudiar qué conocimiento se necesita para juzgar si la tarjeta merece llegar a manos de una persona. En el trabajo cotidiano, buena parte de ese conocimiento vive repartido entre las personas de diseño, ingeniería, soporte y producto. A veces queda registrado en una conversación antigua. Otras veces sobrevive en la costumbre de alguien que revisa cada cambio antes de publicarlo.

Si venís del diseño gráfico, probablemente reconozcas una situación familiar. Dos piezas pueden compartir tipografía, color, retícula y tratamiento fotográfico y comunicar cosas completamente distintas según el orden de lectura. Mover la fecha de un evento junto a la apertura de puertas puede hacer que alguien la confunda con la fecha de venta de entradas. En diseño de interacción, el tiempo agrega otra dimensión a esa responsabilidad. La frase «Solicitud recibida» tiene consecuencias distintas antes y después de una confirmación del servidor. El contenido, la posición y el momento de aparición forman una unidad que la captura de una sola pantalla apenas alcanza a documentar.

### El trabajo que hiciste sin registrarlo

Sentate mentalmente frente a un repositorio recién abierto. Te piden corregir el incidente. Es probable que busques primero dónde vive el componente, sigas la función del botón hasta la operación de red y revises qué devuelve el servicio cuando ya existe un pedido. Tal vez abras otra pantalla que permite solicitar un cambio de talle. Si encontrás que esa pantalla también envía formularios, querrás saber si resolvió el problema antes. En algún momento vas a preguntarte si el equipo llama «recibido» al dinero, al comprobante o al pedido de revisión. Te tomaste varios minutos para reconstruir cosas que una descripción como «mejorá el manejo de errores» deja enteramente a criterio de quien la recibe.

Imaginá que mientras trabajás alguien toma nota de cada pregunta que te hacés. Al terminar la jornada separa esas preguntas en tres grupos. En el primero quedan las que podrían responderse consultando archivos, como las variantes que admite el botón. En el segundo aparecen las que necesitan un experimento, como saber dónde termina el foco del teclado cuando cambia la tarjeta. En el tercero quedan decisiones todavía abiertas, como determinar si una misma persona puede pedir dos revisiones independientes de un movimiento. Cada grupo exige una intervención distinta. Podemos darle al agente acceso al código, ofrecerle una herramienta para probar la interfaz y pedirle que deje documentada la decisión que pertenece al equipo.

Esa separación es el punto de partida de nuestra automatización. Cuando el equipo decida que cada vínculo entre movimiento y cuota admite una única revisión abierta, podremos escribir un ejemplo que lo demuestre y buscar dónde se hace cumplir. Cuando desarrollemos la capacidad de consultar un pedido existente, podremos incorporarla al recorrido de recuperación. Hasta entonces, una interfaz responsable tendrá que explicar lo que efectivamente puede comprobar. Mientras escuchás, hacé una pausa y preguntate qué palabra cambiarías primero en la frase roja. Mi primera intervención sería reemplazar «No pudimos enviar» por «Todavía no pudimos confirmar si recibimos tu solicitud». Esa modificación abre una pregunta técnica muy concreta. ¿Cómo hacemos para averiguarlo?

## 11.2. Escribir una consigna que permita distinguir dos soluciones

**Figura 55 · De un pedido a una especificación**

![Una tarea de UI se vuelve comprobable cuando se especifican estados, componentes y criterios de aceptación.](graficos/55.svg)

Una tarea de UI se vuelve comprobable cuando se especifican estados, componentes y criterios de aceptación.

Un prompt es una entrada que orienta el comportamiento de un modelo. Puede ser una pregunta, una instrucción, una combinación de ejemplos o una descripción de la tarea acompañada por materiales. Cuando hablamos de ingeniería de prompts en un equipo de producto, nos interesa poder diseñar esas entradas, observar sus consecuencias y mejorarlas con evidencia. Un buen punto de partida consiste en imaginar dos entregas distintas que parecen cumplir el pedido. Si una de ellas puede perjudicar a la persona y la consigna admite ambas, acabamos de descubrir una decisión que conviene expresar.

Hacé el ensayo con este pedido. «Implementá la tarjeta de revisión de pagos siguiendo el diseño. Agregá estados de carga, éxito y error». Una implementación coloca una animación sobre el botón y vuelve al formulario después de cualquier excepción. Otra conserva el identificador de la operación e intenta averiguar qué pasó cuando pierde la respuesta. Ambas ofrecen carga, éxito y error. El lenguaje que usamos para describir la pantalla parece preciso porque reconoce estados habituales de React. La ambigüedad está en el significado que le atribuimos a cada uno.

Para mejorar la consigna vamos a trabajar desde el desenlace hacia atrás. Al final de la interacción necesitamos que Elena pueda explicar si existe una revisión abierta y qué debería hacer a continuación. Queremos que el equipo reciba como máximo una revisión abierta por el mismo movimiento y la misma cuota. Para afirmar que existe una solicitud necesitaremos una referencia válida que llegue del servicio. Para asegurar que puede comenzar otra, necesitaremos que el servicio permita esa acción. Para el intervalo en el que todavía desconocemos el resultado, necesitamos una representación visible de esa incertidumbre. Ya tenemos las primeras condiciones de aceptación, es decir, observaciones que nos permiten decidir si una entrega cumple el objetivo.

Hay una diferencia entre pedirle al agente que «contemple todos los casos» y darle un caso que lo obligue a razonar sobre una frontera. Los ejemplos elegidos con esa intención se vuelven especialmente útiles cuando se parecen mucho entre sí. En el primer ejemplo el servidor rechaza una referencia mal formada antes de registrar el pedido. En el segundo, el servidor registra el pedido y se pierde la respuesta. En ambos ejemplos la persona sigue frente a la misma cuota, pero la acción correcta cambia. Ofrecer ambos le permite al modelo distinguir qué propiedad es decisiva. También permite que otro desarrollador examine la decisión y proponga un contraejemplo.

### Una primera consigna para el repositorio

> Investigá el flujo «Solicitar revisión» del detalle de cuota. Elena necesita saber si su solicitud llegó y cómo continuar sin duplicarla. Empezá por localizar la vista, la función que la conecta con el servicio y las historias del componente. Mostrá la evidencia que encontraste para distinguir una confirmación, un rechazo definitivo y una respuesta perdida. Si falta una operación para consultar el resultado, señalá esa dependencia y usá un servicio simulado exclusivamente en las pruebas. Conservá el importe de la cuota y la referencia del movimiento al modificar la interfaz. Reutilizá los controles del sistema de diseño. Prepará una prueba en la que se pierde la respuesta después de que el servidor registra la solicitud. La persona debe poder averiguar qué ocurrió sin crear otra revisión. Informá qué cambiaste, qué ejecutaste y qué sigue sin comprobarse.

Leé la consigna por segunda vez prestando atención a los verbos. Localizar exige acceso a archivos. Distinguir exige comprender el contrato. Conservar introduce condiciones sobre el cambio. Preparar una prueba requiere la posibilidad de simular una red y observar la interfaz. Informar obliga a separar los resultados obtenidos de las tareas pendientes. Podés utilizar esta lectura para revisar cualquier consigna que escribas. Cuando encuentres un verbo importante, preguntate cómo podría una persona verificar que esa acción sucedió. «Optimizá» adquiere un significado mucho más útil cuando sabés qué duración vas a medir, en qué dispositivo y bajo qué condiciones.

En la bibliografía vas a encontrar la expresión *few-shot prompting*. Consiste en mostrarle al modelo una pequeña cantidad de ejemplos de la transformación deseada. Para nuestra tarjeta podríamos dar tres parejas de acontecimiento y frase. Ante una confirmación con referencia válida, «Recibimos tu solicitud R-21». Ante el rechazo definitivo de una referencia inválida, «Revisá el número del comprobante». Ante la pérdida de la respuesta, «Todavía no pudimos confirmar el envío». Reservá un cuarto caso para comprobar qué aprendió a distinguir. El servicio de consulta falla mientras la aplicación intenta recuperar el estado del pedido. En esa situación sigue vigente la incertidumbre original.

Una salida que cumple los tres ejemplos y falla en el cuarto nos da material para investigar. Quizá el modelo asoció la palabra «falla» con un rechazo en todos los escenarios. Quizá nuestro contrato llama simplemente «error» a cualquier inconveniente y ni siquiera una persona podría reconstruir qué ocurrió. Antes de agregar ejemplos sin límite, revisá qué información recibe el modelo. Si el programa eliminó la distinción que le estamos pidiendo reconocer, corresponde corregir esa pérdida en el lugar donde se produjo.

Para cerrar el ejercicio, intentá reducir la consigna a una sola oración que conserve la decisión más importante. La mía sería «Cuando se pierda la confirmación de un pedido de revisión, conservá su identidad y permití consultar su estado antes de ofrecer un envío nuevo». Es una oración útil para el título de una tarea. El texto extenso sigue siendo necesario para implementar y evaluar la solución. Una de las primeras habilidades que conviene adquirir consiste en reconocer qué nivel de detalle necesita cada momento del trabajo.


## 11.3. El contexto que convierte una instrucción en una tarea posible

Imaginemos que entregamos la consigna anterior a dos equipos. El primero recibe una captura de la vista y el archivo que contiene el componente. El segundo recibe esos materiales, el contrato de la operación, un ejemplo parecido dentro de la misma aplicación y tres pruebas que fallan. Las instrucciones son idénticas. La posibilidad de comprobar una implementación es muy distinta. Llamamos ingeniería de contexto al trabajo de decidir qué información y capacidades estarán disponibles para el modelo en cada momento, cómo se obtendrán y qué haremos cuando dejen de ser relevantes o confiables.

En un repositorio de frontend, el primer desafío es encontrar el límite real de un cambio. Sigamos la ruta del pedido. La pantalla obtiene el movimiento seleccionado. Una tarjeta arma la información que ve Elena. Un hook mantiene los estados de la interacción. Un cliente HTTP convierte respuestas del BFF en datos de la aplicación. El BFF consulta un servicio que crea y recupera solicitudes. El archivo de diseño define cómo organizar visualmente el contenido. Una historia de Storybook reproduce el caso de la cuota pendiente. Para explicar por qué se duplica un pedido, resulta más útil seguir esa cadena que leer veinte componentes llamados Button.

Pensemos en una práctica sencilla para construir el contexto. Empezá con una pregunta de investigación y pedile al agente que cite el origen de cada respuesta. ¿Qué dato identifica una solicitud antes de recibir su número oficial? Si el cliente genera una clave local antes del envío, localizá dónde se crea y cuánto tiempo sobrevive. Si el número oficial aparece exclusivamente en la respuesta perdida, anotá esa limitación. ¿Qué relación existe entre una cuota y una revisión? Seguí los tipos y verificá si el servicio permite varias revisiones históricas. ¿Qué diferencia existe entre una operación rechazada y una operación cuyo resultado seguimos desconociendo? Buscá la transformación que se aplica cuando falla la conexión.

La investigación produce materiales de distinta calidad. Un comentario de hace dos años dice que cada cuota admite una sola revisión. Una prueba reciente crea dos, una cerrada y una abierta. El comportamiento observado sugiere que la restricción se aplica a las abiertas, pero todavía podría tratarse de una prueba que utiliza datos imposibles. Acá sirve una disciplina que conocés del trabajo editorial. Para cada afirmación importante conservá la fuente, su alcance y la fecha o versión que le corresponde. Si una conclusión proviene de una inferencia, dejala identificada como hipótesis hasta contrastarla con el servicio y con la decisión vigente del equipo.

### Un presupuesto que también organiza la atención

Vamos a asignar un presupuesto ficticio de doce mil tokens para una intervención. Reservamos tres mil para la respuesta y dos mil para resultados de pruebas que todavía no tenemos. Quedan siete mil para iniciar la tarea. Dedicamos mil al objetivo y los casos de aceptación, mil quinientos a la vista y al hook, mil al contrato de red, mil doscientos a la tarjeta existente y sus variantes, ochocientos a un ejemplo de recuperación y otros mil quinientos a las historias y pruebas pertinentes. Sumá esos valores. Acabamos de agotar las siete mil unidades sin incluir la biblioteca completa ni el historial de las conversaciones del equipo.

Este cálculo sirve para ensayar una decisión. Si la primera ejecución de pruebas devuelve cinco mil tokens de salida, ¿qué material conviene conservar en el siguiente turno? Revisá primero si hay un error de compilación que impide ejecutar todas las pruebas. En ese caso la línea de diagnóstico, el tipo implicado y el fragmento afectado tienen prioridad sobre decenas de fallos derivados. El informe completo puede permanecer disponible como artefacto consultable. Si la compilación pasó y falla una aserción sobre la segunda llamada al servicio, conservá la secuencia de acciones y la traza de red de ese caso. El contexto que necesita el agente cambia cuando cambia la pregunta.

Hay otra fuente de errores que recién aparece cuando la tarea se extiende. El agente lee una versión del hook, modifica la firma de una función y prepara una historia basándose en la versión que había leído al comienzo. Las dos versiones pueden convivir dentro del historial y parecer igualmente razonables. Por eso conviene volver a consultar los contratos que cambiaron antes de implementar el siguiente paso. Una nota de progreso útil menciona qué cambió, qué prueba demuestra ese cambio y qué decisión permanece abierta. Copiar en cada turno una larga explicación de intenciones tiende a desplazar la evidencia que necesitamos para continuar.

Pensemos también en los datos que jamás fueron necesarios para esta tarea. La tarjeta puede reproducirse con una identidad ficticia, importes inventados y un número de operación de laboratorio. Enviar comprobantes reales o una exportación de la tesorería agregaría información ajena al experimento. Una buena preparación del contexto empieza por definir la mínima situación capaz de reproducir el defecto. Si para demostrar una respuesta perdida alcanza con una función que guarda un objeto y después lanza una excepción, tenemos un entorno que otro desarrollador puede ejecutar sin acceso a las cuentas de nadie.

Al terminar esta etapa, deberías poder contarle el problema a una persona que acaba de incorporarse al equipo y señalarle cinco lugares concretos donde empezar. Esa es una buena prueba para evaluar el contexto de un agente. Si la nueva integrante tiene que adivinar qué servicio decide el estado de una revisión, probablemente también le hayamos dejado al modelo una decisión que podría haberse resuelto leyendo mejor el proyecto.

## 11.4. Leer Figma como una descripción parcial de un sistema

Abrí mentalmente el archivo de diseño. Hay un marco de 390 píxeles de ancho, dos tarjetas y una barra inferior. La tarjeta de diciembre ocupa 358 píxeles. El importe está alineado a la derecha y el nombre del concepto a la izquierda. La distancia desde el borde de la pantalla hasta la tarjeta es de dieciséis píxeles. Tu primera tarea consiste en descubrir qué parte de esas medidas representa una decisión estable y qué parte es consecuencia del tamaño de la muestra que estás observando.

Podrías implementar una tarjeta de ancho fijo igual a 358 píxeles. En la captura original coincidiría perfectamente. También podrías hacer que ocupe el ancho disponible dentro de un contenedor con dieciséis píxeles de margen a cada lado. Cuando el teléfono tenga 320 píxeles disponibles, la segunda solución dejará 288 para la tarjeta. La primera se extenderá más allá del espacio previsto. En una vista de escritorio tal vez se necesite un ancho máximo para conservar una línea de lectura cómoda. Una sola captura admite todas esas interpretaciones. Para deducir el comportamiento necesitamos observar restricciones, relaciones entre capas y ejemplos con otras dimensiones.

En Figma, la disposición automática permite describir cómo se acomodan los elementos, cuánto espacio se reserva y qué componentes se adaptan al contenido o al contenedor. Esas relaciones pueden orientar una implementación con flexbox o grid. La correspondencia depende del caso. Una fila con dos grupos separados puede funcionar con distribución flexible. Una colección de importes que deben alinearse entre varias filas podría necesitar una grilla compartida. La pregunta que orienta la decisión es qué elementos deberían mantenerse alineados cuando el contenido cambie. La geometría presente en la captura es una de las formas que puede adoptar esa relación.

Probemos una variación. El concepto original «Diciembre» se transforma en «Saldo de inscripción al encuentro de diciembre». El importe pasa a siete dígitos. Una persona aumenta el tamaño del texto. Si la etiqueta puede ocupar dos o tres líneas y el importe conserva el espacio mínimo necesario, el conjunto puede seguir funcionando durante cierto intervalo. En un contenedor más pequeño, una composición vertical quizá sea preferible. Un detalle importante de CSS es que un elemento flexible puede conservar un tamaño mínimo ligado a su contenido. Antes de agregar puntos suspensivos o reducir el tamaño de la fuente, inspeccioná qué elemento se niega a encogerse y qué información perdería la persona si lo truncaras.

### Qué pedirle al agente que consulte

Un archivo de Figma puede contener componentes principales, instancias, variantes, propiedades y variables. El componente principal define una estructura reutilizable. Una instancia es una aparición concreta de esa estructura con determinados valores. Una variante permite representar una alternativa prevista, por ejemplo un botón de énfasis secundario. Una propiedad puede permitir cambiar un texto o la presencia de un ícono. Para automatizar el paso al código interesa identificar cuál de esas decisiones ya tiene un equivalente en el repositorio.

Imaginá que la instancia se llama «Acción / Secundaria / Compacta» y que tu biblioteca React ofrece un componente llamado `Button` con dos propiedades, `variant` y `size`. Un desarrollador que conoce ambas bibliotecas podría proponer que la instancia corresponde a `variant="secondary"` y `size="sm"`. Antes de aceptar esa relación, revisaría si el botón compacto mantiene el tamaño del área interactiva, si admite contenido largo y si el estado ocupado ya forma parte del componente. El nombre ayuda a encontrar una correspondencia candidata. Una historia ejecutable permite comprobar el comportamiento que esa correspondencia promete.

Cuando la configuración de tu equipo lo permite, un servidor MCP de Figma puede entregar contexto del diseño a una aplicación compatible. Herramientas como Code Connect pueden documentar asociaciones entre componentes de diseño y sus implementaciones. Para estudiar el mecanismo te propongo una primera tarea deliberadamente acotada. Seleccioná únicamente la tarjeta, recuperá la información disponible de esa selección y pedí una lista de componentes reutilizables con las rutas que justifican cada correspondencia. Después contrastá una de las relaciones con una historia que puedas abrir en el navegador. Si falta acceso a Figma, podés practicar el mismo razonamiento con una ficha escrita de propiedades y medidas.

Una comparación especialmente reveladora consiste en entregar al agente primero una captura y después la estructura de la selección. Registrá qué pudo deducir en cada ronda. Con la captura quizá consiga una aproximación visual muy buena y elija un valor hexadecimal fijo para el fondo. Con la estructura puede descubrir una variable asociada a una superficie y una variante de tarjeta compartida por cinco pantallas. La segunda información resulta valiosa cuando la marca cambia de tema. Una prueba en la que activás el tema alternativo puede mostrar una diferencia invisible en la revisión inicial.

Hay decisiones que siguen abiertas incluso después de leer todas las capas. Un rectángulo con una flecha podría representar un enlace que cambia de página, un botón que despliega información o una acción que inicia una consulta. Necesitás comprender el propósito para elegir la semántica adecuada en HTML. Antes de generar el componente, escribí una frase que empiece con «Al activarlo, la persona podrá…». Si el equipo tiene dos finales distintos para esa oración, encontraste una discusión de producto que merece resolverse antes de que el código convierta una suposición en comportamiento.


## 11.5. Design tokens y la pregunta sobre quién puede cambiar un color

**Figura 56 · El viaje de un token de diseño**

![El nombre semántico conserva su propósito aunque cambie el color concreto entre temas.](graficos/56.svg)

El nombre semántico conserva su propósito aunque cambie el color concreto entre temas.

Supongamos que en la biblioteca tenemos un tono ámbar utilizado en alertas, promociones y elementos decorativos. El equipo descubre que el texto de una alerta cuesta leerlo sobre una superficie clara. Una persona oscurece el ámbar en la paleta global y corrige la alerta. Al día siguiente, el equipo comercial encuentra un color marrón en todos los distintivos de promoción. En el tema oscuro el texto de las alertas ahora tiene muy poco contraste. La intervención resolvió una combinación concreta y modificó otras que nadie había evaluado.

Un token de diseño es una decisión identificada mediante un nombre y un valor que podemos compartir entre herramientas y productos. Cuando el nombre describe una posición dentro de una paleta, por ejemplo «ámbar 900», hablamos a menudo de un token primitivo. Cuando describe una función, por ejemplo «texto de advertencia», hablamos de un token semántico. También podemos definir un nivel específico de componente, como «texto auxiliar de la tarjeta de revisión», que apunte a la función general. Cada nivel introduce una posibilidad de cambio independiente y una obligación de mantenimiento. Un botón que siempre comparte el tratamiento de una acción primaria quizá pueda utilizar directamente los nombres semánticos.

En este punto vale la pena recuperar lo que aprendimos sobre los modelos de lenguaje. La palabra token tiene dos usos en nuestro trabajo. Un token de diseño puede llamarse `--aviso-texto` y referirse a una decisión de color. Cuando incluimos esa cadena en un prompt, el tokenizador del modelo puede dividirla en varias piezas. El primer uso organiza decisiones del producto. El segundo organiza secuencias para el modelo. Si alguien te pide reducir la cantidad de tokens de una biblioteca, preguntá si se refiere al tamaño de su vocabulario visual o a lo que cuesta representar su documentación en el contexto de una consulta.

Vamos a construir una correspondencia breve en CSS. Una propiedad personalizada es un valor que se define con un nombre precedido por dos guiones y puede recuperarse mediante la función `var`. En este ejemplo los nombres de los roles permanecen estables mientras cambian sus valores según el tema. Los valores son elecciones didácticas para una alerta concreta.

```css
:root {
  --aviso-texto: #784400;
  --aviso-fondo: #fff3d6;
}

[data-tema="oscuro"] {
  --aviso-texto: #ffb74c;
  --aviso-fondo: #1d160b;
}

.revision-incierta {
  color: var(--aviso-texto);
  background-color: var(--aviso-fondo);
}
```

Con estos colores opacos, el contraste calculado según la luminancia relativa de WCAG es aproximadamente 7,25 a 1 en el tema claro y 10,35 a 1 en el oscuro. Si copiamos por error el texto del tema oscuro sobre el fondo claro, la relación baja a cerca de 1,57 a 1. Los tres casos usan la misma familia cromática. Solamente cambia la pareja que decidimos combinar. El contraste del texto depende del fondo sobre el que termina dibujado. Una capa translúcida, una imagen de fondo o una propiedad heredada pueden cambiar la combinación final. Por eso interesa revisar el resultado en el componente renderizado.

### La fuente de las decisiones

Ahora imaginá que el equipo mantiene simultáneamente las variables en Figma, un archivo JSON, una configuración de utilidades CSS y un documento de marca. Una actualización de color se aplica en dos de esos lugares y se olvida en los otros. La próxima vez que el agente recupere documentación encontrará valores contradictorios. Pedirle que «respete la guía» deja abierta una cuestión de gobierno del sistema. ¿Dónde se aprueba el valor y qué procedimiento distribuye la versión aprobada?

Una opción consiste en mantener una colección versionada de decisiones, con nombres, tipos, valores, descripciones y referencias a otros tokens. Un proceso de transformación produce los formatos que necesita cada plataforma. El Design Tokens Community Group publicó una especificación de intercambio que resulta útil para estudiar cómo representar esos datos y sus referencias. El soporte de una herramienta particular merece comprobarse con una exportación pequeña. Tomá un color, una dimensión y una referencia. Guardalos, transformalos y verificá qué información sobrevive cuando vuelven a la herramienta de destino.

Hay un error instructivo que podés provocar sin instalar nada. Imaginá que «texto de aviso» toma su valor de «mensaje de revisión», mientras que «mensaje de revisión» toma su valor de «texto de aviso». Cada referencia utiliza un nombre existente, pero al seguirlas volvemos al punto de partida sin haber encontrado un color. Un validador puede detectar estas dependencias circulares antes de generar el CSS. También puede comprobar que el destino de una referencia de color tenga el tipo esperado. Si una IA propone agregar un token nuevo, pedile que muestre primero qué necesidad concreta queda sin representar, qué alternativas examinó y qué componentes heredarán el cambio.

En una evaluación de diseño, probá mostrar primero las dos versiones de la alerta sin el texto. Una persona podría interpretar el ámbar como una advertencia, un recordatorio o una promoción. Devolvé la frase y comprobá si puede explicar qué pasó con su solicitud. El color ayuda a organizar la lectura. El contrato que conecta la frase con los hechos de la aplicación conserva una responsabilidad diferente. Vamos a construirlo en la sección siguiente.

## 11.6. Una interfaz especificada mediante acontecimientos

Cuando empezaste a trabajar con React probablemente utilizaste varias variables booleanas para controlar un formulario. Una indica si está enviando, otra si hay un error y una tercera si la operación terminó correctamente. Con tres interruptores independientes tenemos ocho combinaciones posibles. Si agregamos un cuarto para indicar que estamos recuperando una solicitud, llegamos a dieciséis. Antes de escribir un efecto nuevo, intentá explicar qué debería ver Elena cuando los cuatro valores son verdaderos. El esfuerzo de imaginar una interpretación para esa combinación ya nos advierte que el modelo de estado necesita revisión.

Podemos representar el ciclo de vida del pedido mediante un conjunto de variantes mutuamente excluyentes. TypeScript permite describirlas con una unión discriminada. Cada variante posee una propiedad común cuyo valor permite identificarla y un conjunto de datos específicos. Si la fase es confirmada, queremos disponer de la referencia oficial. Si la fase es incierta, necesitamos la clave con la que iniciamos el pedido. En el estado inicial conviene evitar que la vista confunda una referencia todavía inexistente con un texto vacío.

El servicio de este laboratorio acepta una clave de operación y permite consultarla posteriormente. Es una capacidad que elegimos para nuestro ejemplo. En una integración real hay que comprobar que el backend efectivamente la ofrece y con qué garantías. La clave se genera antes de comenzar la operación y permite reconocer el mismo intento lógico. La referencia oficial es el número con el que una persona podrá consultar la revisión. Aunque en ciertos productos podrían coincidir, en este ejercicio representan dos identidades diferentes.

```ts
type Estado =
  | { fase: "disponible" }
  | { fase: "enviando"; clave: string }
  | { fase: "incierta"; clave: string }
  | { fase: "consultando"; clave: string }
  | { fase: "confirmada"; referencia: string }
  | { fase: "rechazada"; motivo: string }

type Evento =
  | { tipo: "iniciar"; clave: string }
  | { tipo: "consultar" }
  | { tipo: "sinRespuesta"; clave: string }
  | { tipo: "confirmar"; clave: string; referencia: string }
  | { tipo: "rechazar"; clave: string; motivo: string }

function avanzar(estado: Estado, evento: Evento): Estado {
  if (evento.tipo === "iniciar") {
    if (estado.fase !== "disponible" && estado.fase !== "rechazada")
      return estado
    return { fase: "enviando", clave: evento.clave }
  }
  if (evento.tipo === "consultar") {
    return estado.fase === "incierta"
      ? { fase: "consultando", clave: estado.clave }
      : estado
  }
  if (!("clave" in estado) || estado.clave !== evento.clave)
    return estado

  switch (evento.tipo) {
    case "sinRespuesta":
      return { fase: "incierta", clave: estado.clave }
    case "confirmar":
      return { fase: "confirmada", referencia: evento.referencia }
    case "rechazar":
      return { fase: "rechazada", motivo: evento.motivo }
  }
}
```

Podés seguir la ejecución de oído. La pantalla empieza disponible. Elena inicia una solicitud con la clave A. Pasamos a enviando. La respuesta se pierde. Pasamos a incierta y seguimos conservando A. Un segundo evento de inicio con una clave B deja intacta la situación. La acción que habilitamos es consultar. Cuando llega una confirmación asociada con A, pasamos a confirmada y nos quedamos con la referencia oficial. Si recibimos por error una respuesta de otra clave, la ignoramos. Cada una de esas decisiones se puede discutir y probar de manera independiente del navegador.

La función que acabamos de escribir es pura. Recibe dos argumentos y devuelve el siguiente estado sin llamar a la red. En React podríamos utilizarla con `useReducer`. La operación de red queda en el código que coordina las acciones, y ahí aparece una precaución esencial. Que el reductor ignore un segundo evento no impide que el manejador haya enviado dos solicitudes antes de que la pantalla se actualice. La comprobación visual y la garantía del servicio deben diseñarse juntas. El servicio necesita reconocer reintentos de la misma operación y aplicar la restricción de negocio a dos pedidos distintos que compiten por la misma revisión abierta.

Incluso podemos encontrar un defecto en nuestro modelo simplificado. Si dos consultas sobre A se solapan y llega tarde el error de la primera, la comparación por clave de operación no alcanza para distinguir los intentos de lectura. Una estrategia consiste en permitir una sola consulta activa por operación. Otra añade un identificador de intento de lectura y admite resultados únicamente para el intento vigente. En la práctica guiada del final vamos a hacer visible esta limitación. Un buen ejercicio de automatización consiste en pedirle al agente una secuencia de eventos que contradiga una propiedad que considerábamos garantizada.

Para cerrar esta sección, examiná la palabra rechazada. La utilizamos cuando contamos con una respuesta definitiva del servicio que asegura que la operación no produjo la revisión y permite corregir el problema. Que la consulta todavía no encuentre un registro podría representar una demora de propagación. Si traducís cualquier ausencia momentánea a un rechazo, recuperás el problema inicial por un camino diferente. La precisión en los nombres del contrato ayuda a proteger la precisión de lo que lee la persona.


## 11.7. Storybook como banco de situaciones que se pueden repetir

Un integrante del equipo abre un ticket con una captura y escribe «A veces aparece esto». Hay una tarjeta, un texto partido y una advertencia sin botón de recuperación. La primera reacción es pedirle los pasos para llegar hasta esa pantalla. Hay que iniciar sesión con una cuenta que tenga una transferencia sin aplicar, seleccionar diciembre, interrumpir la conexión después de cierta operación y esperar a que falle un servicio. Para cuando logramos reproducir el caso ya invertimos una hora en llegar al punto donde empieza el trabajo de diseño.

Storybook permite desarrollar y observar componentes en situaciones aisladas. Cada historia describe una configuración que queremos poder volver a abrir. En el vocabulario de Storybook, los argumentos de una historia pueden proporcionar las propiedades que va a recibir el componente. Si la tarjeta recibe su estado y las funciones que se invocarán ante una interacción, podemos representar la situación incierta sin depender de que la red falle en el momento adecuado. Esta separación le da al equipo una forma de hablar de la misma experiencia aunque cada integrante utilice datos y entornos diferentes.

Para lograrlo, conviene definir qué sabe la tarjeta y qué responsabilidad conserva la pantalla que la contiene. La tarjeta presenta el concepto, el importe y la situación del pedido. Cuando Elena activa «Consultar estado», la tarjeta comunica la intención al componente que coordina el caso. Ese componente conoce la operación, determina si corresponde iniciarla e informa el resultado. Desde el punto de vista de la dirección del flujo de información, acabamos de volver a una de las primeras lecciones de React. El estado baja como propiedad y la intención sube a través de una función recibida.

Pensemos en una historia llamada «Confirmación perdida con concepto largo». Sus argumentos indican que la operación A está en estado incierto, que el nombre del concepto ocupa varias palabras y que el importe se expresa en pesos. Si el componente depende de un proveedor de tema o de idioma, podemos envolverlo en el entorno correspondiente mediante un decorador, una función que agrega el contexto necesario alrededor de la historia. Hay que elegir con cuidado qué dependencias reproducimos. Si la historia reemplaza precisamente el mecanismo que provoca el defecto, puede resultar demasiado cómoda para servir de prueba.

### La combinación que merece una historia propia

Tenemos seis variantes de estado, dos temas, tres anchos, dos longitudes de texto y dos configuraciones de idioma. Si generamos todas las combinaciones obtenemos ciento cuarenta y cuatro situaciones. Automatizar su creación resulta relativamente sencillo. Revisar ciento cuarenta y cuatro capturas cada vez que alguien modifica una sombra es otra historia. Para construir una colección útil, empezá por recorrer los seis estados con una configuración habitual. Después agregá las combinaciones que permitan interrogar decisiones concretas. Una alerta ámbar en modo oscuro comprueba el contraste. Un importe largo junto a una acción secundaria pone a prueba el ancho disponible. Una confirmación con referencia extensa permite observar si la persona consigue copiarla.

Hay situaciones que se pueden estudiar mirando una historia estática. Otras requieren una secuencia. Si abrimos directamente la historia de la solicitud confirmada, jamás vamos a saber dónde termina el foco cuando desaparece el botón anterior. Para investigar esa transición, el ejemplo necesita comenzar antes de la acción. Storybook ofrece funciones de interacción conocidas como `play` que permiten realizar pasos sobre la historia renderizada y verificar resultados observables. También podés preparar una pantalla de prueba dentro de la aplicación y recorrerla con Playwright si necesitás el enrutamiento, la sesión o la comunicación entre varias vistas.

Un ejercicio útil consiste en pedirle al agente dos historias que se vean exactamente iguales al abrirse y que deban terminar de manera diferente. En ambas, Elena acaba de perder la confirmación y tiene disponible la consulta de estado. En la primera, la consulta devuelve la referencia oficial. En la segunda, la consulta vuelve a perder la conexión. En el primer caso debe poder leer y conservar la referencia. En el segundo debe seguir disponible la misma operación de recuperación. Si el agente genera dos capturas finales sin reproducir las acciones, podés explicarle con precisión qué prueba quedó pendiente.

Ahora llevemos la colección de historias de vuelta al contexto de una tarea futura. El diseñador puede elegir una historia como referencia de comportamiento. Quien desarrolla puede examinar el contrato que la vuelve posible. El agente puede localizar otras variantes y observar cómo se organizan las dependencias. Una persona de soporte puede reproducir una situación con datos ficticios y explicar qué diferencia espera encontrar. Esa utilidad compartida aumenta cuando las historias tienen nombres que describen problemas del dominio. «Confirmación perdida» es más fácil de relacionar con un reclamo que «Variante seis».

En un repositorio con componentes mantenidos durante varios años vas a encontrar historias que representan comportamientos abandonados. Cuando una historia contradice al producto publicado, preguntá qué versión está documentando, cuándo se modificó y qué decisión explica la diferencia. Si descubrís que registra una regresión del producto, puede convertirse en una referencia para la corrección. Si representa una regla que dejó de existir, corresponde actualizarla. Incorporar historias automáticamente al contexto de un modelo hace que esta revisión editorial tenga consecuencias directas sobre el código que generará en el próximo cambio.

## 11.8. Revisar una interfaz con ojos, teclado, lector y pruebas

**Figura 57 · Revisión de una interfaz asistida**

![Una captura muestra apariencia. El teclado, el foco y las pruebas de estado aportan evidencia complementaria.](graficos/57.svg)

Una captura muestra apariencia. El teclado, el foco y las pruebas de estado aportan evidencia complementaria.

Vamos a revisar la tarjeta como si estuviéramos en una entrega de producto. La primera vuelta empieza con la pantalla quieta. Dejá el teléfono sobre la mesa y mirá el conjunto durante unos segundos. ¿Qué dato se destaca? Si la cifra de treinta y cinco mil pesos domina toda la composición y la confirmación del pedido aparece debajo del pliegue, Elena podría creer que no ocurrió nada después de tocar el botón. La solución podría consistir en conservar visible la cifra y darle al mensaje una posición estable junto a la acción que la persona acaba de realizar. Para evaluar ese cambio conviene preguntar qué entiende la persona que acaba de suceder.

En la segunda vuelta reducimos el ancho y ampliamos el texto. El criterio de redistribución de contenido de WCAG 2.2 utiliza como referencia, para contenido de desplazamiento vertical, un ancho equivalente a 320 píxeles CSS. Existen excepciones para partes que requieren una disposición bidimensional para comprenderse o utilizarse. Nuestra tarjeta ofrece una oportunidad clara de redistribuir los elementos. Probá qué sucede cuando el importe baja a otra línea, la referencia contiene una cadena larga y el botón ocupa el ancho disponible. Una regla que oculta el desbordamiento puede eliminar la barra de desplazamiento y dejar información esencial fuera de alcance.

La tercera vuelta se hace con el teclado. Llegá al detalle siguiendo la tabulación desde el control anterior. Observá si el indicador de foco se distingue y si una barra fija lo tapa. Activá la consulta y mantené la atención en el lugar donde estabas. Si el botón desaparece y el navegador deja la posición de navegación en el documento, el próximo movimiento puede llevarte lejos del resultado. Una estrategia es conservar el control durante la espera y gestionar cuándo vuelve a estar disponible. Si el cambio reorganiza por completo la tarea, puede resultar adecuado mover el foco a un encabezado del resultado que admita foco programático. Cada alternativa merece una prueba con la secuencia real.

La cuarta vuelta se concentra en las personas que reciben parte de la información mediante tecnologías de asistencia. Un mensaje de estado permite comunicar un resultado de la interacción sin exigir que el usuario vaya a buscarlo. El patrón de una región de estado presente antes del cambio y actualizada después de la respuesta puede ayudar a que un lector de pantalla anuncie la confirmación. El atributo `role="status"` proporciona una semántica apropiada para muchos mensajes informativos. Reservá las interrupciones urgentes para situaciones que realmente las necesiten. Si el mismo resultado se anuncia desde una región y además recibe foco inmediatamente, algunas combinaciones pueden terminar repitiéndolo.

En la quinta vuelta verificamos el contraste y la comprensión. Para texto corriente, el criterio de contraste mínimo de nivel AA de WCAG 2.2 establece en general una relación mínima de 4,5 a 1. Para texto grande establece 3 a 1, con condiciones y excepciones especificadas en el criterio. Hay requisitos diferenciados para determinadas señales visuales de componentes y elementos gráficos. El cálculo de la sección sobre colores resuelve una parte acotada de esta revisión. Todavía tenemos que observar si la advertencia se distingue cuando la persona no percibe la diferencia de tono. Un mensaje legible que dice «No podemos confirmar el envío» aporta información que un círculo amarillo aislado deja abierta.

### Lo que realmente demuestra una captura automatizada

Una comparación visual automatizada utiliza una imagen de referencia y otra producida por la ejecución actual. Playwright permite realizar este tipo de comparación sobre páginas o elementos. Para obtener resultados interpretables, procurá mantener estables el navegador, la plataforma de ejecución, las fuentes, el contenido y las animaciones. Si la pantalla incluye la hora actual, fijá un instante en el entorno de prueba. Si hay una transición deliberada, esperá una condición observable de finalización. Una demora arbitraria de dos segundos puede esconder un error en tu computadora y fallar en el servidor de integración.

Imaginá que el reporte marca una diferencia de cuatrocientas píxeles en una captura de un millón. Es apenas el 0,04 por ciento. Si esos píxeles representan el signo que distingue un saldo a favor de una deuda, quizás acabás de encontrar la diferencia más importante de toda la pantalla. Una tolerancia global puede ser razonable para ruido de renderizado y seguir siendo insuficiente para proteger un dato crítico. Agregá una aserción sobre el importe completo, su signo, su moneda y la etiqueta que explica a qué pertenece.

La revisión termina cuando podemos relacionar cada afirmación con una evidencia proporcionada. «El texto aparece» puede comprobarse con una consulta al documento. «El pedido fue registrado una sola vez» exige observar al servicio y sus efectos. «Una persona que utiliza un lector de pantalla consiguió entender el resultado» requiere una prueba apropiada con esa tecnología y, para conocer la experiencia real, con personas que la utilicen. Ninguna captura aislada permite adjudicarse todas esas conclusiones. Cuando un agente presente un informe de revisión, buscá esas diferencias de alcance antes de aceptar su veredicto.


## 11.9. Convertir una revisión cuidadosa en una automatización repetible

Después de completar dos o tres veces la revisión anterior, empezás a reconocer un procedimiento. Primero seguís la intención hasta la operación que la materializa. Después identificás los estados y los componentes reutilizables. Preparás algunas situaciones que puedan repetirse, introducís el cambio y evaluás su efecto. Podemos convertir ese procedimiento en una habilidad reutilizable del entorno de desarrollo, una de las formas de organización que estudiamos al hablar de skills. El esfuerzo interesante consiste en decidir qué parte puede expresarse como una instrucción, cuál puede implementarse como una operación determinista y cuál requiere juicio humano.

Tomemos la comprobación de contraste. Podemos pedirle a un agente que identifique las parejas de colores relevantes en cada estado. Una función convencional calcula la relación entre dos colores opacos con una definición matemática precisa. Una persona revisa después si el mensaje resulta comprensible, si la jerarquía es adecuada y si la alerta está ocupando demasiado espacio. Si dejamos las tres responsabilidades en una instrucción tan general como «evaluá el diseño», perdemos la oportunidad de comprobar un resultado numérico independientemente del criterio usado para decidir qué combinación analizar.

Otra forma de reconocer el límite es pensar en un cambio de proyecto. El procedimiento para comprobar una respuesta perdida es reutilizable en Fraternity App y en GIRA. El texto del mensaje y la operación de recuperación pertenecen a cada producto. En el primero queremos consultar una revisión administrativa. En el segundo podría tratarse de una reserva de inventario con vencimiento. La regla general pide conservar la identidad del intento y distinguir entre desconocer un resultado y haber recibido una negativa. Una ficha específica del proyecto define la duración de la reserva, los estados permitidos y los servicios disponibles.

### Una versión que podés incorporar a tu práctica

> Revisá el flujo indicado siguiendo una operación desde su control de inicio hasta el sistema que registra su resultado. Localizá el componente equivalente más cercano y una historia que lo documente. Registrá la versión del contrato que utilizaste. Identificá una transición que cambie la acción disponible para la persona. Construí un caso normal y otro donde se pierda la respuesta después del registro. Indicá qué espera ver la persona, qué puede comprobar el navegador y qué necesita confirmar el servicio. Ejecutá las comprobaciones disponibles. Conservá por separado los resultados medidos, las hipótesis y los puntos que requieren validación humana.

Una habilidad como esta puede acompañarse con un pequeño conjunto de estados ficticios, una función que compruebe el contrato y un formato de informe. El formato gana utilidad cuando permite reconstruir una intervención al día siguiente. Por ejemplo, «La revisión A quedó registrada. La primera respuesta se perdió. El navegador conservó A y realizó una consulta. El servicio registró una creación y una consulta. Verifiqué la referencia visible y falta comprobar el anuncio en el lector de pantalla». Cada frase comunica un hecho que alguien podría intentar reproducir.

Ahora necesitás evaluar si automatizar el procedimiento mejoró tu trabajo. Diseñemos una comparación pequeña. Elegí ocho tareas que ya puedas resolver manualmente, repartidas entre problemas visuales, estados de red, accesibilidad y reutilización de componentes. Conservá para cada tarea una versión inicial del repositorio. Ejecutá un grupo de pruebas con la consigna habitual y otro con la habilidad nueva. Mantené constantes, en la medida de lo posible, la versión del modelo, las herramientas, el tiempo asignado y los materiales disponibles. Cuando una ejecución produce un resultado diferente, repetila antes de construir una teoría sobre la causa.

Supongamos que la automatización anterior completa seis tareas y la nueva completa siete. El tiempo medio de preparación cae de doce a siete minutos. Cuando mirás los resultados individuales, descubrís que el caso perdido era justamente el de dos solicitudes concurrentes desde pestañas diferentes. También observás que la habilidad nueva agrega diez minutos de revisión de informes en cada tarea. El ahorro de cinco minutos iniciales resulta insuficiente si los informes necesitan diez minutos adicionales y el resto del proceso dura lo mismo. Medí el tiempo que transcurre hasta una decisión de aceptación informada, incluyendo la revisión y las correcciones.

Hay una consecuencia práctica para tu perfil profesional. Cuando construís un proceso que identifica un componente existente, reproduce un problema y deja una prueba que impedirá su regreso, estás haciendo visible una parte de tu experiencia de diseño e ingeniería. Podés mostrar esa capacidad en una entrevista aunque el equipo utilice un entorno de desarrollo diferente. Contá qué pasos automatizaste, qué observación te llevó a conservar una revisión manual y qué error te obligó a ajustar el procedimiento. El valor de esa historia aumenta cuando podés demostrar un límite concreto de tu solución.

## 11.10. Laboratorio de Ideas · La segunda solicitud que nunca debió existir

Vamos a llevar la investigación a un experimento que podés ejecutar en una computadora sin conectarte a un proveedor de IA. La pregunta del laboratorio es si sabemos distinguir un fallo de comunicación de una decisión definitiva del servicio. Recuperá el bloque de TypeScript de la sección 11.6 y colocá el siguiente a continuación en el mismo archivo. Las funciones de prueba utilizan un pequeño registro en memoria. El ejemplo trabaja con una única cuenta ficticia y una sola relación entre movimiento y cuota. El registro desaparece al terminar el programa.

```ts
function verificar(condicion: boolean, detalle: string) {
  if (!condicion) throw new Error(detalle)
}

const registro = new Map<string, string>()
let intentos = 0

function crear(clave: string, perderRespuesta: boolean) {
  intentos++
  if (!registro.has(clave))
    registro.set(clave, "R-" + (registro.size + 1))
  if (perderRespuesta) throw new Error("Se cortó la conexión")
  return registro.get(clave)!
}

function simular(): Estado {
  let estado: Estado = { fase: "disponible" }
  const clave = "A"
  estado = avanzar(estado, { tipo: "iniciar", clave })
  try {
    const referencia = crear(clave, true)
    estado = avanzar(estado, { tipo: "confirmar", clave, referencia })
  } catch {
    estado = avanzar(estado, { tipo: "sinRespuesta", clave })
  }

  verificar(estado.fase === "incierta", "Conservar la duda")
  verificar(registro.size === 1, "La escritura sucedió")
  const repeticion = avanzar(estado, { tipo: "iniciar", clave: "B" })
  verificar(repeticion === estado, "Ignorar un nuevo envío")

  estado = avanzar(estado, { tipo: "consultar" })
  const ajena = avanzar(estado, {
    tipo: "confirmar", clave: "B", referencia: "R-99"
  })
  verificar(ajena === estado, "Ignorar una confirmación ajena")
  const referencia = registro.get(clave)
  if (!referencia) throw new Error("Falta el caso de prueba")
  return avanzar(estado, { tipo: "confirmar", clave, referencia })
}

const final = simular()
verificar(final.fase === "confirmada" &&
          final.referencia === "R-1", "Recuperar la referencia")
verificar(intentos === 1, "Consultar sin volver a crear")
verificar(crear("A", false) === "R-1", "Misma clave, misma referencia")
verificar(registro.size === 1, "El reintento conservó el registro")
console.log(final, intentos, registro.size)
```

Antes de ejecutarlo, intentá anticipar los últimos dos números. Si pensaste en uno y uno, revisá las líneas que vienen después de `simular`. Durante la recuperación hicimos un solo intento de escritura. La prueba siguiente vuelve a invocar la función de creación deliberadamente con la misma clave. El contador de intentos llega a dos y la cantidad de registros permanece en uno. El estado confirmado conserva la referencia R-1. Esta diferencia entre operaciones solicitadas y efectos producidos es la razón por la que medimos ambas cantidades.

El simulador lanza un único tipo de excepción preparado de antemano. En un adaptador real conviene distinguir explícitamente las clases de fallo y validar el resultado que llega de la red. El mapa en memoria tampoco resuelve la concurrencia entre servidores. Para descubrir una limitación más simple, agregá al final una creación con la clave B. Vas a obtener una segunda referencia. Nuestra protección reconoce reintentos que comparten una clave. Dos dispositivos que generen claves distintas pueden registrar dos pedidos para el mismo par de movimiento y cuota. La regla de una única revisión abierta necesita una garantía adicional en el servicio y su almacenamiento.

### Resolver el problema del último resultado

Recordá la dificultad que dejamos pendiente en la sección 11.6. Iniciamos una consulta sobre A, después una segunda y recibimos primero el error de la lectura anterior. Representá el primer intento como A y uno, y el segundo como A y dos. Al comenzar una consulta guardá el número de lectura vigente junto a la clave de operación. Cuando llegue un resultado de lectura, comprobá que coincidan ambos identificadores. Si llega un error marcado como A y uno mientras la pantalla espera A y dos, conservá el estado actual. Si llega la confirmación de A y dos, presentá la referencia.

Hay una sutileza que merece un segundo experimento. Si permitís varias lecturas y una respuesta antigua contiene una confirmación válida mientras la más reciente falla, ignorar la respuesta antigua puede dejar a la persona esperando más tiempo. Para decidir si podemos aprovechar esa confirmación necesitamos conocer las reglas del dominio. Si el hecho de haber registrado la solicitud permanece verdadero para siempre, podemos conservar ese hecho histórico aunque el estado actual de la revisión siga sin actualizarse. Si la consulta pregunta si todavía está abierta, una confirmación antigua podría haber quedado desactualizada. La antigüedad de una respuesta se interpreta en relación con la afirmación que queremos realizar.

### La entrega de portfolio

Construí una pantalla con dos vistas sincronizadas. La primera muestra la tarjeta de Elena. La segunda conserva una línea temporal con los eventos y las operaciones del servicio. Incorporá un control para perder la próxima respuesta y otro para consultar el estado. Mostrá el número de intentos y de registros en lugares diferenciados. Cuando la persona que mira la demostración active la pérdida de respuesta, pedile que pronostique qué ocurrió antes de revelar la segunda vista. Esa pequeña pausa convierte la demostración en una explicación de arquitectura.

Para completar el ejercicio, entregale el problema original a un agente, primero con la captura y después con el modelo de estados, las historias y las pruebas que construiste. Conservá la primera diferencia que consideres importante. Podría ser una frase más precisa, una operación menos o un caso donde todavía se duplica la revisión. Pedile al agente que justifique el cambio señalando los archivos y resultados que utilizó. Mostrá una decisión tuya que haya corregido su propuesta. Esa es una manera concreta de demostrar cómo trabajás con IA desde el diseño hasta la verificación.

Al cerrar el archivo, volvamos a los tres segundos del comienzo. En ese intervalo aprendimos a distinguir dos historias que la pantalla confundía. Diseñamos una representación para cada una, le dimos al sistema una manera de consultar la diferencia y construimos una prueba para comprobar el resultado. En el capítulo XII vamos a ampliar la mirada al producto completo. ¿Cómo se distribuyen estas responsabilidades entre React, Next.js, el BFF, los modelos y los servicios para que otra persona pueda mantener el sistema cuando ya no estemos al lado de ella explicando cada decisión?

## Lecturas para profundizar

- [OpenAI · Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering). Contrastá las técnicas de ejemplos con las tres respuestas de tesorería.
- [Anthropic · Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents). Revisá cómo seleccionar materiales y herramientas en tareas largas.
- [Figma · Introducción al servidor MCP](https://developers.figma.com/docs/figma-mcp-server/). Identificá qué materiales puede aportar una selección de diseño.
- [Design Tokens Community Group · Format Module 2025.10](https://www.designtokens.org/tr/2025.10/format/). Estudiá tipos, referencias y dependencias circulares.
- [React · Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure). Aplicá las recomendaciones a los estados incompatibles del formulario.
- Storybook. [Construir historias](https://storybook.js.org/docs/writing-stories) y [probar interacciones](https://storybook.js.org/docs/writing-tests/interaction-testing). Compará una configuración fija con una secuencia de acciones.
- W3C. [Redistribución del contenido](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [contraste del texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [contraste de elementos gráficos](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) y [mensajes de estado](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html). Consultá el alcance y las excepciones de cada criterio.
- Playwright. [Comparaciones visuales](https://playwright.dev/docs/test-snapshots) y [localizadores](https://playwright.dev/docs/locators). Diseñá una prueba que detecte la desaparición de un signo aunque represente una fracción mínima de la captura.
