# Capítulo X. ¿Quién decide el próximo paso?

*Agentes, habilidades reutilizables, memoria y orquestación del trabajo en aplicaciones de inteligencia artificial*

## 10.1. El botón que desapareció después de hacer bien su trabajo

La operadora de GIRA está preparando pedidos. Tiene las dos manos cerca del teclado y prefiere recorrer la lista sin tocar el mouse. Acaba de revisar una botella que estaba separada para un cliente. Presiona Enter sobre el botón «Marcar como preparado». El servidor acepta el cambio. El pedido desaparece de la lista de pendientes, exactamente como se había acordado con el equipo de producto. La operadora presiona Tab para continuar con el pedido siguiente y el foco aparece en el encabezado de la página, cuarenta filas más arriba de donde estaba trabajando.

El equipo de soporte recibe un mensaje de seis palabras. «Se me pierde el lugar siempre». La diseñadora intenta reproducir el incidente con tres pedidos y un mouse. El contenido se desplaza apenas unos píxeles y puede seguir trabajando sin dificultad. El desarrollador revisa la petición HTTP y encuentra una respuesta exitosa. El responsable de calidad abre Storybook, coloca un botón en estado de carga y verifica que vuelva a estar disponible después de completar la operación. Cada persona inspeccionó una porción del producto con una herramienta razonable. El problema sigue ocurriendo todas las noches.

Suponé que contás con un asistente de programación capaz de leer archivos, ejecutar una aplicación de prueba y operar un navegador. Le entregás el mensaje de la operadora junto con una copia del proyecto y le pedís que investigue. Intentá anticipar cuál debería ser su primera acción. ¿Buscaría todos los archivos que contienen la palabra «lugar»? ¿Abriría el componente de botón? ¿Reproduciría el flujo con el teclado? ¿Pediría una aclaración sobre el momento en que se pierde la posición? Cada alternativa implica una hipótesis diferente y cada observación puede cambiar la conveniencia de las siguientes.

Si al abrir la aplicación encontramos que la selección desaparece incluso antes de completar el pedido, nos interesa investigar el montaje de los componentes. Si la pérdida coincide con la llegada de una respuesta tardía, tenemos motivos para inspeccionar la coordinación de solicitudes. Si la fila sigue visible, pero aparece un mensaje sobre ella y el lector de pantalla pierde la referencia, conviene revisar cómo se comunica el cambio. La dificultad reside en elegir una acción útil cuando todavía desconocemos buena parte del problema. Para eso vamos a estudiar una arquitectura en la que un programa puede consultar un modelo, observar las consecuencias de una operación y elegir cómo continuar.

En el capítulo anterior separamos la propuesta de una llamada y su ejecución. Ahora vamos a insertar una pregunta entre una llamada y la próxima. ¿Qué aprendimos de la operación que acabamos de realizar y qué decisión podemos tomar gracias a ese resultado? El mecanismo que conecta ambas operaciones es tan importante como las herramientas disponibles. Un sistema puede tener acceso a veinte herramientas y gastar diez minutos consultando el mismo archivo. También puede disponer de tres capacidades modestas y resolver un incidente en dos pasos porque conservó la evidencia adecuada.

### El primer minuto de una investigación

Armemos una reproducción pequeña que puedas seguir de oído. Hay tres pedidos pendientes, identificados como A, B y C. Cada fila contiene un botón con el nombre accesible «Preparar pedido» seguido de su identificador. La operadora enfoca B y lo activa. El servicio confirma B. La vista filtrada queda con A y C. El elemento del documento que antes recibía el teclado pertenecía a una fila que acaba de desmontarse. El navegador pierde ese destino. Aunque el pedido C termine ocupando exactamente los píxeles donde estaba B, la posición visual y la identidad del elemento enfocado son dos propiedades distintas.

Recordá cómo usás `key` en una lista de React. Una clave estable ayuda a reconciliar las entidades que sobreviven a un cambio. Si A y C conservan sus identificadores, React puede relacionarlos con sus versiones anteriores. Aun así, B ha dejado de existir en esa vista. Hay que decidir qué destino representa la continuación de la tarea. El equipo propone enfocar el pedido siguiente cuando exista, el anterior si desapareció el último y el encabezado de la lista vacía si se completó el único pedido. El encabezado puede recibir foco programáticamente mediante `tabIndex={-1}` sin sumarse al recorrido habitual de Tab. Son decisiones de este producto y necesitan validarse con quienes lo usan.

Probá una variación. La operadora confirma B y, mientras el servidor responde, decide ir al campo de búsqueda. Escribe una dirección. Dos segundos después llega la confirmación del pedido. Si ejecutamos siempre la regla «después de B, enfocar C», le quitamos el teclado en mitad de la escritura. Una solución aceptable en la primera prueba se convierte en una interrupción en la segunda. Nuestra regla necesita recordar si la persona ya eligió otro destino. Esa memoria es tan relevante para el resultado como la información del inventario o la respuesta del servidor.

La tarea que le entregaremos al sistema de IA consiste en investigar la causa, proponer una modificación en una copia de trabajo y reunir evidencia para que alguien evalúe el cambio. Más adelante volveremos a la operadora. Por ahora conservá tres observaciones. La acción de negocio se completó, el elemento enfocado fue retirado y el próximo destino depende de lo que ocurrió durante la espera. Esas observaciones van a servirnos para distinguir una investigación que avanza de una secuencia de movimientos que solamente consume tiempo.

## 10.2. Un flujo fijo, un agente y las decisiones que vale la pena delegar

**Figura 52 · Flujo fijo y decisión agéntica**

![En el flujo fijo se conoce el paso siguiente. El agente elige a partir de las observaciones disponibles.](graficos/52.svg)

En el flujo fijo se conoce el paso siguiente. El agente elige a partir de las observaciones disponibles.

Una manera de automatizar la revisión de una interfaz consiste en escribir una secuencia de pasos que conocemos de antemano. Arrancamos la aplicación con datos de prueba, esperamos a que la lista esté disponible, enfocamos el segundo botón, lo activamos, resolvemos la solicitud simulada y comprobamos dónde quedó el foco. Si el resultado esperado es el botón C y encontramos el cuerpo del documento, registramos un fallo. Este procedimiento puede ejecutarse en cada cambio del repositorio y producir un resultado comparable. A esta organización del trabajo se la suele llamar *workflow* o flujo de trabajo.

Un flujo puede incluir decisiones, reintentos, ramas y tareas paralelas. Por ejemplo, si el servicio de prueba todavía está iniciándose, podemos esperar hasta que responda dentro de una ventana establecida. Si el proyecto contiene dos temas visuales, podemos ejecutar el mismo escenario en ambos. La característica relevante es que el equipo definió por anticipado cómo se seleccionan las operaciones. Incluso podemos insertar una llamada a un LLM para resumir los errores conservando el recorrido general bajo control del programa.

Ahora cambiá el encargo. Recibimos treinta reclamos escritos de maneras diferentes. Algunos contienen una grabación, otros identifican una pantalla y varios apenas dicen que la aplicación «salta». Nos interesa investigar la causa probable de cada incidente. Es difícil establecer por anticipado el orden de todas las combinaciones de inspecciones que podrían resultar útiles. Un agente basado en un modelo de lenguaje puede intervenir eligiendo cuál de las herramientas disponibles conviene utilizar a continuación, a partir de la tarea, del estado registrado y de los resultados que acaba de observar. El programa que lo rodea determina qué peticiones acepta y bajo qué condiciones continúa.

Podés imaginarlo mediante una función de decisión. Una función recibe la situación actual y devuelve una acción sugerida. En el campo de los agentes se utiliza la palabra *política* para describir cómo se seleccionan acciones a partir de la información disponible. Una política puede implementar reglas, utilizar un modelo aprendido o combinar ambas estrategias. Cuando el modelo produce varias alternativas posibles, la elección puede variar entre ejecuciones. Para evaluar si esta variación nos sirve tendremos que examinar algo más que la calidad literaria de la respuesta.

### El lugar exacto donde entra la decisión

Construyamos dos versiones del mismo recorrido. En la primera, el equipo programa que ante cualquier pérdida de foco se ejecute la batería completa de doce escenarios de teclado. Cada escenario tarda dos segundos y suponemos que se ejecutan uno después del otro. La batería tarda veinticuatro segundos, además del costo de preparar la aplicación. En una segunda versión, el modelo puede elegir entre comprobar el desmontaje de la fila, revisar las claves, observar peticiones pendientes o solicitar más información. Supongamos que selecciona dos pruebas de dos segundos y utiliza tres segundos para decidir y describir sus resultados. La exploración inicial tomó siete segundos.

Podría parecer que encontramos una mejora de diecisiete segundos. Antes de aceptarla, preguntate qué entrega cada versión. El primer sistema examinó doce condiciones y el segundo examinó dos. Si el objetivo de la ejecución era certificar que los doce escenarios siguen funcionando, acabamos de reducir la cobertura. Si el objetivo era obtener una reproducción útil del incidente para dirigir la investigación, esos siete segundos pueden ser valiosos. Comparar tiempos requiere mantener constante el trabajo que consideramos terminado. Una parte importante de la ingeniería de agentes consiste en elegir una unidad de éxito que tenga sentido para el producto.

En nuestro laboratorio vamos a combinar ambas estrategias. Durante la investigación, el agente elige una inspección según la evidencia disponible. Al proponer un cambio, el programa ejecuta una serie de pruebas de aceptación previamente acordadas. El modelo puede sugerir pruebas adicionales si descubre una situación nueva. Las pruebas mínimas se conservan bajo control del proyecto. De esta manera la exploración tiene flexibilidad y la evaluación mantiene una referencia estable. El equipo puede comparar dos implementaciones distintas sobre la misma batería aunque hayan llegado a ellas por recorridos diferentes.

### Qué significa observar

Imaginá que una herramienta de navegador responde «listo» después de activar el botón B. Hay muchas cosas que podrían haberse completado. El navegador pudo haber localizado el elemento, enviado los eventos de teclado, iniciado la solicitud o esperado a que la interfaz terminara de actualizarse. Si la herramienta entrega una única palabra para todos esos acontecimientos, el modelo tiene pocas posibilidades de distinguirlos. Definir el resultado de una herramienta exige pensar en las decisiones que ese resultado deberá habilitar.

Una observación más útil podría indicar que B tenía el foco antes de la activación, que se recibió una confirmación para B, que la lista visible pasó de tres pedidos a dos y que el elemento activo terminó siendo el cuerpo del documento. También podemos conservar el identificador de la ejecución y el momento relativo de cada observación. Con esos datos resulta posible proponer una hipótesis concreta sobre el desmontaje. Si el servidor nunca respondió, la investigación debería tomar otro rumbo. La calidad del siguiente paso depende en gran medida de los hechos que pudimos registrar en el paso anterior.

La literatura sobre agentes incluye trabajos como ReAct, de Yao y colaboradores, que estudian cómo intercalar el procesamiento lingüístico con acciones sobre un entorno. Vas a encontrar una coincidencia de nombres curiosa con la biblioteca React. Una pertenece a una línea de investigación sobre agentes y la otra al desarrollo de interfaces. Para este libro alcanza con recordar el patrón de interacción. Una solicitud produce un cambio o una consulta, el entorno devuelve información y el sistema puede revisar su siguiente elección. En la traza del producto vamos a conservar operaciones observables, resultados y criterios verificables. Eso permite investigar el comportamiento sin depender de una explicación privada del proceso interno del modelo.

## 10.3. Convertir un pedido ambiguo en un contrato que podamos evaluar

La frase «arreglá el botón» funciona entre dos personas que acaban de presenciar el mismo incidente. Si trabajaron juntas durante meses, probablemente compartan una cantidad considerable de conocimiento sobre el producto. Cuando trasladamos esa frase a una aplicación de IA debemos reconstruir parte de ese contexto. Una manera práctica de empezar consiste en separar lo que queremos conseguir, las operaciones que autorizamos, la evidencia necesaria y las condiciones bajo las cuales preferimos detener el trabajo. Vamos a llamar contrato de tarea a este acuerdo explícito para el ejercicio.

El objetivo es que una operadora pueda seguir preparando pedidos mediante el teclado después de completar uno. Las operaciones habilitadas permiten consultar componentes, ejecutar escenarios con datos ficticios y proponer cambios sobre la vista de pendientes en una copia de trabajo. Quedan fuera del encargo las operaciones sobre pedidos reales, los cambios de configuración global y la publicación de una nueva versión. La evidencia necesaria incluye el estado inicial, la acción realizada, el destino final del foco y la cantidad de solicitudes para completar el pedido. La tarea debe detenerse si el entorno de prueba carece del servicio simulado o si la investigación agota sus recursos.

Fijate en la diferencia entre definir el objetivo mediante el nombre de una función y definirlo mediante una tarea observable. Podríamos tener una prueba que confirme que `focusNextRow` fue llamada exactamente una vez. El problema es que esa función puede resolver una referencia obsoleta, intentar enfocar un elemento deshabilitado o ejecutarse antes de que React termine de incorporar la fila correspondiente al documento. La prueba puede pasar aunque la operadora vuelva al principio de la página. La prueba que observa el destino real desde el navegador tiene una relación más directa con la experiencia que queremos proteger.

### Cinco historias que obligan a precisar la consigna

La primera historia es la que ya conocemos. La lista contiene A, B y C, la persona activa B y conserva el foco dentro de esa operación hasta que llega la confirmación. El siguiente destino esperado es C. La segunda conserva la misma lista, pero la persona completa C. En este caso acordamos volver a B. La tercera comienza con un único pedido A. Después de completarlo, la lista presenta un encabezado que comunica que ya no hay pendientes. Ese encabezado es el próximo destino del teclado. Si escuchás el capítulo, intentá recordar las tres secuencias como tres movimientos diferentes, avanzar, retroceder y salir de la lista.

En la cuarta historia la operadora completa B y pasa al campo de búsqueda antes de recibir la respuesta. Debe conservar el cursor en ese campo. En la quinta el servicio rechaza la operación de manera definitiva y B continúa en la lista. El texto del error tiene que quedar asociado de forma comprensible a la tarea y debe existir una posibilidad de reintentar cuando corresponda. Si la persona permaneció en la operación, queremos que pueda continuar desde B. Si movió el foco a otro lugar, seguimos respetando su elección.

¿Dónde pondrías el requisito de comunicar que el pedido se completó? Para una persona que observa la pantalla, la desaparición de la fila puede ofrecer una pista suficiente en una lista corta. Para alguien que utiliza tecnología de asistencia puede ser útil recibir una actualización breve, por ejemplo «Pedido B preparado. Quedan dos pendientes». Un mensaje de estado programáticamente identificable permite comunicar determinados cambios sin exigir que el foco se desplace hasta el aviso. Un equipo debe comprobar cómo interactúan ese anuncio y la lectura del nuevo destino. Si se repite tres veces el identificador del pedido, la solución puede entorpecer una tarea que se realiza cientos de veces.

Ya podés imaginar la importancia que tiene el conocimiento de diseño dentro de este proceso. Una condición de accesibilidad puede modificar la estructura de los componentes, la información que devuelve una herramienta de prueba y las decisiones que deberá tomar el sistema de IA. Un componente visualmente impecable tiene todavía un recorrido temporal que merece ser diseñado. Antes del evento existe una intención. Durante la espera la persona puede cambiar de objetivo. Al finalizar debe poder interpretar el resultado y continuar desde un lugar razonable.

### Una hipótesis que se deja refutar

Supongamos que la primera inspección devuelve el siguiente diagnóstico breve. «La lista utiliza el índice como clave y eso provoca la pérdida del foco». Es una hipótesis técnicamente plausible, pero la plausibilidad todavía deja abierta la causa real. La siguiente herramienta lee el archivo y encuentra que la lista ya utiliza el identificador persistente del pedido. ¿Qué debería hacer nuestro agente? Lo correcto es retirar esa explicación y buscar otra compatible con lo observado. Si sigue modificando las claves porque fue la primera idea que apareció, la investigación termina organizada alrededor de defender una propuesta.

Podemos representar la situación mediante una pregunta contrastable. «¿Desaparece el elemento activo exactamente cuando se confirma la operación y se retira la fila?». La inspección registra el identificador del control activo antes de la confirmación y vuelve a leerlo después de que la interfaz haya alcanzado el estado esperado. Repetimos la misma prueba simulando un rechazo que conserva la fila. Si en ambos casos perdemos el foco, la hipótesis del desmontaje exclusivo deja de explicar todo el problema. Quizá el botón se reemplaza por un indicador de carga en cuanto presionamos Enter. Acabamos de diseñar un experimento en el que el resultado puede corregir la dirección de la investigación.

Probá escribir tres condiciones de aceptación para un botón que agrega un producto al carrito. Después preguntate si esas condiciones se podrían cumplir aunque el carrito terminara con una cantidad incorrecta. Una respuesta razonable debería observar tanto la experiencia inmediata, por ejemplo que la persona pueda seguir usando el catálogo, como el resultado persistente, por ejemplo que una sola activación agregue exactamente una unidad. La separación entre representación y efecto vuelve a aparecer, ahora como criterio explícito para evaluar el trabajo de un agente.

## 10.4. El estado de una ejecución y la diferencia entre intentar y conseguir

Imaginá que estás observando la consola del sistema mientras el agente investiga el incidente. Aparece una línea que dice «Aplicar corrección para restaurar el foco». Después se interrumpe la conexión. Al volver a abrir la herramienta, el agente tiene que decidir si conviene repetir ese paso, intentar ejecutar pruebas o pedir ayuda. Para cualquiera de esas decisiones hace falta saber qué representaba exactamente la línea que quedó registrada.

Podía tratarse de una propuesta generada por el modelo, una operación que el programa aceptó, una solicitud enviada al editor o una confirmación de que el archivo cambió. Incluso si el archivo cambió, todavía falta saber qué versión tenemos delante y si la modificación produjo el comportamiento esperado. Cuando empezás a desarrollar sistemas con acciones externas, esta distinción se vuelve tan importante como distinguir en React un formulario modificado de un formulario guardado.

Podemos empezar con una secuencia de acontecimientos. El modelo propone leer la vista de pedidos. El anfitrión comprueba que ese archivo está dentro del área de trabajo autorizada. La herramienta lee una versión identificada como revisión diecisiete. El modelo propone una modificación basada en esa versión. El editor comprueba que el archivo continúa en la revisión diecisiete y devuelve una revisión dieciocho. El navegador ejecuta la batería sobre la dieciocho. Cada operación tiene una entrada, un resultado y una relación con una versión determinada.

### La historia y la fotografía actual

Un patrón que probablemente ya conocés por los reductores de React consiste en describir acontecimientos y calcular cómo cambia el estado cuando llega cada uno. Un evento representa algo que ocurrió. Un reductor recibe la fotografía actual y un evento y produce una nueva fotografía. Si conservamos la secuencia de acontecimientos relevantes, podemos reconstruir etapas anteriores o explicar por qué la interfaz muestra cierto resultado. Necesitamos registrar también las respuestas externas que participaron en las transiciones. Volver a consultar mañana el inventario real podría devolver cantidades diferentes de las que observamos hoy.

Considerá esta secuencia de tres eventos. Primero se solicita una prueba para la revisión diecisiete. Después una persona guarda la revisión dieciocho. Finalmente llega un resultado exitoso de la prueba anterior. Si nuestro estado contiene solamente un booleano denominado `passed`, resulta tentador asignarle verdadero y pintar la nueva versión de verde. Acabamos de trasladar una afirmación correcta a un objeto diferente. La prueba confirmó la revisión diecisiete. La revisión dieciocho sigue sin evaluar.

Una representación más útil almacena la revisión de trabajo y el identificador exacto de la revisión evaluada junto con el resultado. El indicador de éxito se deriva de la coincidencia de ambas versiones y del cumplimiento de los criterios. En escenarios concurrentes conviene incluir también el identificador de ejecución y el conjunto de casos utilizados. Si cambiamos la batería para incorporar un escenario de teclado adicional, una revisión ya aprobada con cuatro pruebas todavía necesita pasar la quinta. Una referencia de evidencia responde varias preguntas a la vez. Qué se examinó, con qué criterio y durante qué ejecución.

### Cuando la respuesta se pierde después del cambio

Volvamos por un momento al servidor de pedidos. La operadora envía la solicitud para completar B. El servicio la recibe, realiza el cambio y envía una respuesta. La conexión se interrumpe antes de que la aplicación la reciba. Para el cliente ocurrió un error de comunicación. Para el servidor la operación pudo concretarse. Repetir inmediatamente el pedido puede tener consecuencias si el servicio también descuenta inventario o genera una notificación por cada solicitud.

Una estrategia consiste en que el cliente conserve un identificador de operación y que el servidor implemente un contrato de idempotencia. La idea es que repetir una misma intención identificada produzca el efecto lógico acordado una sola vez, dentro de las condiciones que establece el servicio. El servidor debe coordinar la identificación, la aplicación del cambio y la conservación del resultado. Si dos solicitudes llegan juntas, comprobar primero y registrar mucho después podría permitir que ambas pasen. Hay que diseñar el mecanismo de concurrencia y el alcance temporal del identificador. Una cadena aleatoria agregada al cuerpo de la solicitud adquiere sentido cuando el servidor la interpreta y respeta el acuerdo.

En el agente que modifica archivos podemos utilizar una estrategia relacionada. Si se interrumpe una operación sobre la revisión diecisiete, consultamos el contenido actual antes de repetir. Tal vez el cambio ya está aplicado. Tal vez otra persona editó las mismas líneas. La herramienta de escritura puede exigir que la revisión esperada coincida con la actual y devolver un conflicto cuando difieren. Ante ese resultado necesitamos revisar la situación de nuevo. Persistir en ejecutar la misma instrucción antigua únicamente aumenta la cantidad de intentos.

### Qué debería mostrar React mientras ocurre todo esto

Una vista de seguimiento útil podría presentar «Investigando la pérdida de foco», luego «Cambio aplicado en la copia de trabajo» y finalmente «Cuatro de cinco casos aprobados». Cada texto tendría que proceder de un acontecimiento verificable. Si la conexión se interrumpe durante la modificación, una frase adecuada sería «Estamos comprobando si el cambio llegó a aplicarse». Mostrar «Error al guardar» puede inducir a repetir una operación que sí tuvo efecto. Mostrar «Cambio guardado» puede ser igualmente incorrecto.

El lugar de anclaje del estado también importa. Un evento de usuario puede iniciar una ejecución en el servidor. Un efecto de React puede suscribirse a su progreso y cancelar la suscripción cuando el componente se desmonta. Si iniciar nuevamente la ejecución dependiera de cada montaje de la vista, navegar hacia atrás y volver a entrar podría repetir un trabajo costoso. Al separar el inicio de la tarea de la observación de su progreso podemos recargar la interfaz, conservar el identificador y volver a consultar una ejecución ya existente. Más adelante vamos a aprovechar esa misma separación para construir un simulador que se pueda examinar desde el navegador.

## 10.5. De una corrección aislada a una habilidad reutilizable

Después de solucionar el incidente de GIRA, recibís otro informe en Fraternity App. Una persona revisa comprobantes mediante el teclado. Cuando acepta uno, la fila desaparece y el foco se pierde. Hay otra pantalla donde se retiran participantes de una lista de espera y un panel de administración donde se archivan consultas. En las cuatro situaciones desaparece el elemento que contenía la acción. Los componentes, las rutas y algunas reglas de negocio son diferentes. La manera de investigar el problema tiene una estructura compartida.

Este es un momento interesante para pensar en una *skill*. El término se usa de diferentes maneras según el entorno de desarrollo. En el formato abierto Agent Skills, una habilidad puede organizarse como un directorio que contiene un archivo `SKILL.md` con metadatos e instrucciones, acompañado de referencias, recursos y scripts opcionales. La aplicación que admite ese formato puede utilizar una descripción breve para determinar si el procedimiento resulta relevante y consultar el material adicional cuando hace falta. Esta carga progresiva permite mantener fuera del contexto inicial documentos extensos que solamente interesan durante ciertas tareas.

Para construir nuestra primera habilidad, empezá por contarle a un compañero qué señales deberían llevarlo a utilizarla. «Revisar accesibilidad» es una descripción muy amplia. Puede referirse al contraste de una etiqueta, a la estructura de una tabla, a los subtítulos de un video o al orden de lectura. «Investigar pérdidas de foco cuando una acción elimina, reemplaza o mueve el control activo dentro de una lista» permite reconocer una familia concreta de problemas. Si el reclamo consiste en que la descripción de un icono resulta confusa y el elemento permanece en su posición, probablemente convenga consultar otro procedimiento.

Un archivo inicial de nuestro laboratorio podría contener este texto. La primera parte usa un formato de metadatos llamado YAML. El resto puede leerse como una guía escrita para otro desarrollador.

```markdown
---
name: revisar-foco-en-listas
description: Investiga pérdidas de foco cuando una acción retira o reemplaza una fila activa.
---

# Revisión del foco

Registrá el pedido activo, su posición y el control enfocado antes de la acción.
Reproducí el caso con datos ficticios y teclado.
Observá el destino después del cambio y comparalo con el criterio de producto.
Probá fila intermedia, última fila, lista vacía, rechazo y cambio de intención.
Conservá la revisión evaluada y el resultado de cada escenario.
Si falta una regla sobre el destino, devolvé la pregunta específica.
```

La herramienta de navegador aporta la posibilidad de operar una página. La habilidad aporta una manera de investigar y relacionar observaciones. El agente puede elegir cuándo aplicar ese procedimiento. El programa anfitrión establece qué operaciones estarán disponibles. Si el entorno carece de navegador, el procedimiento puede ayudar a preparar casos y revisar código, pero debemos conservar pendiente la comprobación de la interacción real. Tener instrucciones para inspeccionar un comportamiento y disponer de evidencia de que se lo inspeccionó son dos hechos distinguibles en el producto.

### Cómo probar la habilidad antes de confiarle trabajo

Prepará una pequeña colección de informes. Tres describen pérdidas de foco al retirar filas. Uno habla de un botón sin nombre accesible y otro de un botón que apenas se distingue sobre el fondo. Agregá un sexto caso ambiguo que diga «la pantalla salta». Para cada informe anotá qué esperás observar. En los tres primeros, la aplicación debería poder elegir el procedimiento de foco. En los casos de nombre y contraste sería preferible orientar la revisión hacia esas propiedades. En el último podría convenir pedir un dato antes de iniciar una batería costosa.

Después evaluá la segunda mitad del recorrido. Una habilidad correctamente elegida puede estar mal ejecutada. Si el agente solamente prueba la fila intermedia y declara que la tarea terminó, el problema se encuentra en la cobertura o en el criterio de finalización. Si ejecuta los cinco casos y siempre acepta como destino el control siguiente aun cuando la operadora se desplazó a otro campo, tenemos un problema de interpretación de los criterios. Separar la selección del procedimiento de su ejecución permite corregir la causa específica en vez de agregar instrucciones indiscriminadamente.

Imaginá ahora que la organización decide que después de retirar la última fila debe recibir el foco un menú de acciones masivas. En otra aplicación ese menú ni siquiera existe. Para seguir reutilizando la habilidad conviene que el procedimiento pregunte por la regla local y que la respuesta viva en la especificación del producto. Podemos compartir la manera de observar, comparar y registrar. Las decisiones que dependen del negocio deben conservar su contexto particular. Es el mismo criterio con el que diseñarías un componente reutilizable que recibe ciertas propiedades sin incorporar en su interior el conocimiento de todas las pantallas que lo utilizan.

## 10.6. Memoria de trabajo, memoria persistente y derecho a cambiar de idea

**Figura 53 · Memoria de una tarea**

![Una preferencia persistente y un resultado temporal tienen distinta vigencia. Revisá el origen antes de reutilizarlos.](graficos/53.svg)

Una preferencia persistente y un resultado temporal tienen distinta vigencia. Revisá el origen antes de reutilizarlos.

Una operadora comenta durante la investigación «cuando termino un pedido prefiero ir al siguiente». La semana siguiente abre una pantalla de devoluciones. En esa pantalla, después de aprobar un caso necesita imprimir un documento asociado al que acaba de procesar. Si nuestro asistente guardó la primera frase como una regla absoluta sobre sus preferencias y la aplica en todas partes, acaba de transformar un comentario útil en una fuente de errores. Para recordar bien una decisión necesitamos conservar su alcance.

Podemos distinguir varias formas de memoria mediante una pregunta sencilla. ¿Qué debería conservar el sistema si interrumpimos esta tarea y regresamos al día siguiente? La lista de hipótesis investigadas probablemente interesa mientras el incidente siga abierto. La preferencia de idioma puede ser útil en muchas sesiones. La política vigente sobre restauración del foco pertenece al proyecto y debe poder actualizarse cuando el equipo cambie de criterio. La observación de que hoy había tres pedidos visibles caduca en cuanto la cola cambia.

Llamaremos memoria de trabajo a la información que el sistema utiliza para avanzar durante una ejecución. Puede contener el objetivo, las acciones realizadas, la evidencia pendiente, la versión actual del código y las próximas comprobaciones autorizadas. Parte de esa memoria podría guardarse en una base de datos para sobrevivir a un reinicio. La función que cumple dentro de la tarea es lo que motiva el nombre. Una información puede persistir físicamente durante varios días y seguir siendo relevante únicamente para un incidente determinado.

La memoria que se reutiliza entre tareas requiere otras decisiones. Podemos conservar una preferencia que la persona eligió explícitamente, una resolución que el equipo aprobó o una descripción de un incidente anterior. Estas tres piezas tienen distintos grados de autoridad. Una preferencia individual puede orientar la forma de presentar una solución. Una regla aprobada puede definir cómo debe funcionar una pantalla. Una historia previa proporciona una hipótesis que conviene probar. Si las tres aparecen dentro del contexto como párrafos anónimos, el modelo tendrá dificultades para distinguirlas.

### Una ficha de memoria para el caso de GIRA

En lugar de guardar únicamente «enfocar siempre el siguiente», registremos que el equipo de producto acordó una regla para la vista de pedidos pendientes, que la regla se aplica después de una confirmación exitosa, que contempla qué hacer cuando desaparece el último elemento y que solo corresponde intervenir si la persona permaneció en la operación. Incluyamos una referencia a la decisión y una revisión. Cuando el asistente recupere esa ficha podrá explicar en qué pantalla aplica y cómo comprobar su vigencia. Si después trabajamos sobre devoluciones, la coincidencia de vocabulario puede ayudar a localizar antecedentes, pero el alcance de la decisión nos obliga a verificar la regla de esa otra pantalla.

El capítulo de recuperación documental nos permite imaginar una implementación. Al construir una solicitud podemos seleccionar primero los registros permitidos para el proyecto y para quien inició la consulta. Después identificamos aquellos relacionados con la tarea y comprobamos si existe una versión más reciente. Finalmente preparamos para el modelo una representación compacta con procedencia y alcance. El registro de una decisión puede vivir fuera de la ventana de contexto durante meses. Entra en una consulta concreta cuando tenemos motivos para considerarlo pertinente.

Supongamos que tras doce pasos el historial de herramientas ya contiene miles de líneas. Decidimos resumir el recorrido para conservar espacio. Dos frases posibles serían «falló el foco en B» y «en la revisión dieciocho, después de confirmar B, el foco cayó en el cuerpo del documento únicamente cuando la persona permaneció sobre el botón». La segunda conserva condiciones que pueden cambiar la solución. Un buen resumen de trabajo debería permitir que otra ejecución sepa qué observamos, qué sigue incierto y qué operación conviene evitar repetir. Podemos comprobarlo entregándole el resumen a otro integrante del equipo y observando qué decisiones toma.

### La memoria que necesita una interfaz

Si el producto permite guardar preferencias, la persona necesita una manera comprensible de inspeccionarlas, corregirlas y retirarlas. Pensá qué sucede cuando elimina una preferencia de la pantalla principal, pero una copia continúa disponible en el índice que alimenta al asistente. La interfaz comunica un cambio y el comportamiento posterior parece ignorarlo. Para resolverlo necesitamos coordinar la fuente principal, los materiales derivados y la caché utilizada durante la recuperación. Una estrategia es conservar un identificador y una versión, y comprobarlos contra el registro vigente antes de volver a utilizar la preferencia.

Hagamos una prueba de oído. El historial de una investigación afirma que el archivo tenía la revisión diecisiete. El editor indica que ahora tiene la veintidós. El resumen de la conversación sostiene que todas las pruebas pasaron y el sistema de pruebas vincula ese resultado a la revisión dieciocho. ¿Qué podés informar sobre la veintidós? Sabés que es la versión actual. Todavía desconocés si supera los escenarios. La siguiente operación útil consiste en verificarla o recuperar evidencia que corresponda específicamente a esa revisión. Esta pequeña pregunta distingue una aplicación que conserva información de una que sabe cuándo volver a comprobarla.

## 10.7. Orquestar trabajo en paralelo sin perder el control de la versión

La palabra orquestación aparece con mucha frecuencia cuando estudiamos aplicaciones de inteligencia artificial. Para darle un significado concreto, imaginá que tenés que coordinar el trabajo de tres personas sobre el incidente de GIRA. Una conoce el diseño y puede revisar la especificación del teclado. Otra puede ejecutar la reproducción en el navegador. La tercera conoce la implementación de la lista y puede revisar qué información conserva el componente al recibir una respuesta. Las tres pueden comenzar casi al mismo tiempo si disponen de los materiales necesarios.

Una cuarta tarea consiste en decidir qué cambio proponer. Para resolverla sería útil conocer la regla del producto, la evidencia de la reproducción y el funcionamiento del componente. Esa tarea depende de las anteriores. Después necesitamos editar el proyecto y ejecutar pruebas sobre el resultado. Podríamos representar el trabajo mediante un grafo en el que cada punto describe una operación y cada flecha establece una dependencia. La orquestación se ocupa de decidir qué puede empezar, qué tiene que esperar, qué ocurre cuando algo falla y qué resultados tienen que combinarse para producir una entrega coherente.

Vamos a trabajar con tiempos inventados para aprender a estimar el beneficio. Revisar la especificación requiere cuatro segundos, ejecutar la reproducción consume once y analizar el archivo lleva siete. Si lo hacemos en serie transcurren veintidós segundos antes de discutir la solución. Si los tres trabajos pueden avanzar simultáneamente sin demoras adicionales, necesitamos esperar al más lento, once segundos. Agreguemos dos segundos de coordinación, cinco para editar y nueve para comprobar el resultado. El recorrido paralelo dura veintisiete segundos. El recorrido secuencial, suponiendo que prescindimos de esos dos segundos de coordinación adicional, requiere treinta y seis. Ganamos nueve segundos y seguimos necesitando casi la misma cantidad de trabajo individual.

La cadena de dependencias que determina el tiempo mínimo de finalización recibe el nombre de camino crítico. Si optimizamos la lectura de la especificación para que tarde un segundo, el recorrido paralelo todavía espera once por la reproducción. En este ejemplo una mejora de tres segundos apenas modifica el tiempo que percibe la persona. Reducir la reproducción de once a ocho segundos sí mueve el límite, siempre que ninguna otra tarea pase a demorar más. Esta intuición se transfiere directamente al frontend cuando varias consultas deben completarse antes de habilitar una acción.

### Cuando dos buenos cambios se estorban

Supongamos que dos agentes reciben la misma copia de la revisión diecisiete. Uno modifica el botón para conservar el foco durante la carga. El otro reemplaza ese botón por un componente compartido que ya resuelve ciertos aspectos de accesibilidad. Ambas propuestas parecen razonables por separado. Si el segundo escribe sobre el resultado del primero utilizando una copia desactualizada, podríamos perder la corrección inicial. Incluso si Git consigue combinar las líneas sin conflictos textuales, el comportamiento final todavía necesita una comprobación conjunta.

En el laboratorio vamos a utilizar una regla simple. Permitimos que varias inspecciones lean la misma revisión identificada. Después un coordinador reúne las observaciones, selecciona una propuesta y asigna una única operación de escritura para ese componente. Si decidimos explorar dos alternativas, cada una se prepara en una copia independiente. Cuando elegimos una o combinamos ambas, la versión resultante atraviesa la batería de pruebas. Es una elección de diseño que reduce la cantidad de estados intermedios que tenemos que resolver durante el aprendizaje.

¿Hace falta utilizar un agente distinto para cada inspección? Revisá qué información obtiene cada operación y qué decisión debe tomar. Una función puede leer la revisión actual de un archivo. Un navegador automatizado puede registrar el control activo. Un modelo podría servir para comparar la observación con una especificación extensa o para formular una hipótesis sobre una combinación de fallos. Crear tres conversaciones con instrucciones similares y copias completas de todo el repositorio aumenta el costo de contexto y puede producir tres interpretaciones del mismo material. La separación aporta valor cuando permite explorar perspectivas diferentes, aislar trabajos independientes o manejar contextos especializados que de otra manera resultarían difíciles de combinar.

### La revisión tiene que conservar las discrepancias

La persona que inspeccionó el archivo encuentra un problema con el reemplazo del botón durante la carga. La que ejecutó el navegador informa que la pérdida sucede después de retirar la fila. Tenemos dos hallazgos aparentemente contradictorios. Una posibilidad es que ambas hayan usado revisiones diferentes. Otra es que existan dos fallos, uno cuando se inicia la solicitud y otro al terminar. También puede suceder que el primer cambio resulte tan breve que la inspección manual lo haya pasado por alto.

Un buen coordinador puede transformar el desacuerdo en una comprobación. Capturamos el foco antes de iniciar el pedido, durante una espera controlada y después de resolverla. Si al comienzo y durante la espera el foco permanece en B, pero cae después de retirarlo, encontramos evidencia de un problema localizado en la transición final. Si ya se pierde durante la carga, necesitaremos examinar las dos etapas por separado. Esta es una de las ventajas más interesantes de preservar los resultados originales de cada herramienta. Un resumen que fuerza rápidamente una explicación única podría eliminar precisamente la observación que hacía falta para diseñar la siguiente prueba.

## 10.8. Presupuesto, límites y condiciones para terminar

**Figura 54 · Presupuesto de un agente**

![Si la comprobación falla y se agotaron los intentos, el resultado debe señalar qué sigue pendiente.](graficos/54.svg)

Si la comprobación falla y se agotaron los intentos, el resultado debe señalar qué sigue pendiente.

Vamos a imaginar que el agente ya detectó que el foco se pierde al desaparecer una fila. Genera una corrección y ejecuta las pruebas. Falla el caso de lista vacía. Genera otra modificación, vuelve a ejecutar y falla el mismo caso. El sistema puede repetir el ciclo durante mucho tiempo si su único objetivo es continuar hasta que todas las pruebas pasen. Antes de entregar una tarea de este tipo conviene definir cuánto trabajo estamos dispuestos a realizar y qué evidencia consideramos progreso.

En nuestro ejemplo establecemos un máximo de seis operaciones de herramienta y un máximo de dos propuestas de cambio. La primera inspección cuenta como una operación. Aplicar una propuesta en la copia de trabajo cuenta como otra. Ejecutar el conjunto de pruebas cuenta como una tercera. Si falla un caso, podemos aplicar una segunda propuesta y volver a ejecutar. Nos queda una operación para consultar información adicional si el recorrido lo requiere. Estos números responden al tamaño de nuestro ejercicio. Para elegir un límite en un producto conviene estudiar los tiempos y resultados de tareas representativas, junto con el impacto de interrumpir una investigación antes de llegar a una solución.

También podemos establecer un límite de tiempo total. Imaginá que cada acción normalmente demora un segundo, salvo una herramienta de navegador que podría quedarse esperando un servicio caído durante un minuto. Limitar el número de pasos deja abierto ese caso. Conviene definir cuánto puede tardar una operación y cuánto tiempo resta para el conjunto. Si la ejecución tiene cinco segundos disponibles y la herramienta admite una espera de treinta, el coordinador debería tener en cuenta el límite restante. Cuando la tecnología lo permite, una señal de cancelación puede propagarse a las operaciones que siguen activas.

Cancelar la espera del navegador y detener el trabajo en un servicio remoto son acontecimientos diferentes. Cuando la persona toca Detener durante una operación que pudo modificar información, conviene registrar la solicitud de cancelación y averiguar qué efectos llegaron a confirmarse. En una investigación sobre una copia de código podemos conservar el último cambio para que alguien lo inspeccione. En el caso de una compra, la interfaz tendría que comprobar si el pedido se creó antes de proponer volver a enviarlo. El mensaje «Cancelación solicitada» puede representar fielmente una etapa en la que todavía estamos esperando una confirmación.

### Aprender a detectar que estamos dando vueltas

Una medida sencilla de progreso en nuestra batería es el conjunto de casos pendientes. La primera versión falla en los cinco. La segunda resuelve cuatro. La tercera resuelve el último, pero vuelve a fallar en el primero. Si solo contamos fallos, las dos últimas parecen iguales. Si conservamos sus identificadores, podemos reconocer una regresión. Incluso podríamos asignar especial importancia a determinados casos. Una modificación que reduce tres errores cosméticos y provoca un segundo pedido accidental puede resultar inaceptable aunque mejore el número total.

Otra señal es la repetición de una acción con los mismos argumentos sobre una fuente que sigue en la misma revisión. Leer tres veces el mismo componente sin ningún cambio intermedio puede indicar que faltan datos, que la herramienta devuelve un fragmento insuficiente o que el agente perdió la referencia a una lectura anterior. Una política razonable podría entregar el resultado ya obtenido y pedir una consulta más específica. Hay operaciones donde repetir sí cambia la información disponible, por ejemplo consultar un trabajo asíncrono que todavía está procesándose. Para ellas conviene espaciar las consultas y establecer una espera máxima. La naturaleza de la operación determina qué significa repetir.

### Qué significa entregar algo incompleto

El equipo decidió que la investigación debe detenerse después de dos cambios. Para entonces conseguimos resolver el caso intermedio, el último y la lista vacía. Todavía se pierde el cursor si la persona empieza a escribir en la búsqueda durante una respuesta tardía. Un informe útil identifica el entorno, la revisión, los casos aprobados, el escenario que sigue fallando y la secuencia necesaria para reproducirlo. Si el quinto caso nunca se ejecutó porque se cayó el navegador, corresponde distinguirlo del fallo comprobado. Esta precisión permite que una persona retome el trabajo sin repetir toda la investigación.

En una interfaz podríamos mostrar tres grupos, comprobaciones exitosas, problemas reproducidos y pruebas pendientes. El estado global de la tarea debería conservar una razón de finalización, por ejemplo objetivo alcanzado, presupuesto agotado, falta de información o intervención del usuario. El término «finalizada» por sí solo mezcla resultados incompatibles. Una ejecución puede haber terminado y dejar una aplicación que todavía requiere trabajo. Identificar cuál de las dos cosas estamos comunicando es una decisión de experiencia de usuario tan concreta como elegir el texto de un botón.

## 10.9. Laboratorio de Ideas · Un coordinador que podés ejecutar paso a paso

Vamos a construir un pequeño simulador en TypeScript. Su objetivo es que puedas separar la decisión sobre la próxima acción del código que comprueba el resultado. En esta primera versión reemplazamos el modelo por una política determinista, una función que elige siempre la misma acción para un estado determinado. De esta manera vas a poder repetir la ejecución, introducir deliberadamente una equivocación y observar qué parte del sistema la detecta. El simulador trabaja en memoria con identificadores de foco. Para comprobar el comportamiento de React en un navegador todavía será necesario realizar las pruebas de integración que discutiremos al final.

Tenemos tres versiones posibles de la solución. La primera pierde el foco cuando se retira la fila. La segunda restaura el destino calculado, incluso cuando la operadora se movió a buscar otro pedido. La tercera respeta esa nueva intención. Vamos a representar una fila intermedia, una última fila, una lista que se vacía, una persona que eligió el buscador y un rechazo del servidor. Cada historia incorpora su destino esperado. Conservamos los datos de evaluación separados de la función que produce los resultados.

Copiá los dos bloques siguientes, en orden, en un archivo llamado `agente.ts`. El ejemplo utiliza sintaxis de TypeScript que se puede eliminar antes de ejecutar el código. En un entorno con Node.js 24 podés probarlo mediante `node agente.ts` sin instalar bibliotecas adicionales.

```ts
type Version = 0 | 1 | 2
type Caso = {
  nombre: string
  siguiente: string
  movio: boolean
  rechazo: boolean
  esperado: string
}

const casos: Caso[] = [
  {nombre: "medio", siguiente: "C", movio: false, rechazo: false, esperado: "C"},
  {nombre: "ultimo", siguiente: "B", movio: false, rechazo: false, esperado: "B"},
  {nombre: "vacio", siguiente: "titulo", movio: false, rechazo: false, esperado: "titulo"},
  {nombre: "cambio", siguiente: "C", movio: true, rechazo: false, esperado: "buscar"},
  {nombre: "rechazo", siguiente: "C", movio: false, rechazo: true, esperado: "B"}
]

function observar(v: Version, c: Caso): string {
  if (c.rechazo) return c.movio ? "buscar" : "B"
  if (v === 2 && c.movio) return "buscar"
  if (v === 0) return c.movio ? "buscar" : "documento"
  return c.siguiente
}

type Informe = { version: Version, fallas: string[] }
type Accion = "probar" | "restaurar" | "respetar"

function elegir(informe: Informe | null): Accion {
  if (!informe) return "probar"
  return informe.fallas.includes("cambio") ? "respetar" : "restaurar"
}
```

Antes de seguir, recorré la función `observar` con la historia denominada «cambio». La revisión cero devuelve «buscar», porque la operadora ya se alejó del botón y la aplicación original deja intacto ese movimiento. La revisión uno devuelve C, porque el primer intento de corrección restaura el foco de manera incondicional. La revisión dos vuelve a devolver «buscar». Acabamos de construir una regresión deliberada. Una persona que se limite a contar cuántos errores quedaron pendientes después del primer cambio podría pasar por alto que se rompió una situación que antes funcionaba.

El siguiente bloque administra las revisiones. Cada vez que se aplica una propuesta descartamos el informe como evidencia vigente y conservamos en la traza los resultados anteriores. Para simplificar, el coordinador acepta solamente las propuestas conocidas y puede aplicar dos correcciones. La política recibe una copia del informe. El código del coordinador conserva la responsabilidad de decidir cuándo una ejecución puede considerarse aprobada.

```ts
function investigar(
  presupuesto: number,
  decidir: (i: Informe | null) => Accion = elegir
) {
  if (!Number.isSafeInteger(presupuesto) || presupuesto < 0) {
    throw new Error("Presupuesto inválido")
  }
  let version: Version = 0
  let cambios = 0
  let informe: Informe | null = null
  const traza: string[] = []
  const terminar = (motivo: string) => ({motivo, version, informe, traza})

  for (let paso = 0; paso < presupuesto; paso++) {
    const accion = decidir(structuredClone(informe))
    if (accion === "probar") {
      const fallas = casos.filter(c => observar(version, c) !== c.esperado)
                          .map(c => c.nombre)
      informe = {version, fallas}
      traza.push("Prueba v" + version + " · " + (fallas.join(", ") || "OK"))
      if (fallas.length === 0) return terminar("aprobada")
      continue
    }
    if (accion !== "restaurar" && accion !== "respetar") {
      return terminar("acción desconocida")
    }
    if (!informe || informe.version !== version) {
      return terminar("falta evidencia")
    }
    if (cambios >= 2) return terminar("límite de cambios")
    version = accion === "restaurar" ? 1 : 2
    cambios++
    traza.push("Cambio a v" + version)
    informe = null
  }
  return terminar("presupuesto agotado")
}

function verificar(ok: boolean) {
  if (!ok) throw new Error("Revisá la traza")
}

const completa = investigar(6)
console.log(completa)
verificar(completa.motivo === "aprobada" && completa.traza.length === 5)
verificar(completa.traza[2].endsWith("cambio"))
verificar(investigar(4).informe === null)
verificar(investigar(4).motivo === "presupuesto agotado")
verificar(investigar(2, () => "restaurar").motivo === "falta evidencia")
verificar(investigar(3, () => "probar").motivo === "presupuesto agotado")
```

La primera ejecución necesita cinco pasos. La prueba inicial detecta las fallas de medio, último y vacío. La política propone restaurar. La segunda prueba detecta la regresión llamada cambio. La política propone respetar la intención y la tercera prueba confirma los cinco casos. Detenete en lo que sucede cuando el presupuesto vale cuatro. Tenemos la última versión de la función, pero el informe está vacío. Si como lectores inspeccionamos el código, podemos anticipar el resultado. El coordinador todavía carece de la observación que exige el contrato. Esta diferencia aparece todos los días en equipos que reciben una modificación convincente antes de que termine la integración continua.

Podés reemplazar la política por una función que siempre devuelva «probar». El programa gasta su presupuesto observando tres veces la misma versión. Reemplazala después por una función que siempre quiera modificar el archivo. El coordinador la detiene antes del primer cambio porque falta evidencia. Estos dos ensayos te permiten estudiar una propiedad que interesa especialmente cuando incorporamos un LLM. La calidad del decisor puede variar mientras conservamos condiciones que verificamos con código ordinario.

Para incorporar un modelo real tendrías que adaptar la decisión a una operación asíncrona, describir las acciones habilitadas y validar la estructura de la propuesta recibida. También tendrías que mantener el presupuesto de tiempo y de llamadas al modelo. El tipo `Accion` orienta al desarrollador durante la construcción del programa. La respuesta que llega desde un servicio remoto necesita un control durante la ejecución. Si la solicitud falla, el coordinador debe decidir si puede volver a intentarlo y cómo conservar la evidencia disponible. Una buena primera comparación sería observar cuántas decisiones amistosas con el presupuesto toma el modelo respecto de esta política sencilla sobre variantes nuevas del incidente.

## 10.10. Una prueba en React y una historia para contar en una entrevista

Vamos a transformar el simulador en una pequeña experiencia de aprendizaje. En el primer panel de la pantalla colocá la cola de pedidos. En el segundo, una lista ordenada de los acontecimientos. Cada vez que la persona seleccione una revisión, mostrale qué ocurriría con los mismos casos de prueba. Una forma sencilla de empezar consiste en ejecutar `investigar` al tocar un botón y conservar el resultado junto con un índice de reproducción. El control «Paso siguiente» avanza por la traza ya calculada. La pantalla debe identificar que reproduce una simulación. En un producto conectado a un servicio remoto, avanzar por un registro y ejecutar la acción nuevamente tendrían consecuencias muy distintas.

La primera prueba de navegador debería preparar una lista con A, B y C y un servicio de prueba cuya respuesta podamos retener. Buscá el botón de B por su rol y su nombre accesible, asignale el foco y presioná Enter. Comprobá que el servicio recibió una solicitud para B. Antes de resolverla, inspeccioná el control activo. Después confirmá B, esperá que desaparezca de la lista y verificá el foco sobre C. Repetí el caso colocando el cursor en el campo de búsqueda durante la espera. Ahora la comprobación final debe encontrar ese campo todavía activo. En Playwright podés utilizar una aserción como `await expect(busqueda).toBeFocused()` y esperar también el cambio de la lista. Si verificás únicamente el foco antes de que llegue la respuesta, la prueba puede pasar demasiado pronto.

Existe otra sutileza. Enfocar directamente un control es práctico para aislar cómo se comporta después de la activación. Una prueba complementaria debería recorrer el camino desde el control anterior mediante Tab. Quizás el botón pueda recibir foco programático, pero haya quedado fuera del orden de navegación habitual. También conviene comprobar los anuncios y la experiencia con las tecnologías de asistencia pertinentes. El simulador matemático, la interacción automatizada y la revisión con personas responden preguntas diferentes. Una suite de pruebas bien diseñada deja claro qué propiedad se está comprobando en cada etapa.

### Un ejercicio resuelto para evaluar al agente

Imaginá que repetimos diez veces la misma tarea con dos políticas de investigación. La primera entrega ocho soluciones que pasan las pruebas y dos que quedan sin demostrar. Utiliza cuarenta operaciones en total. La segunda entrega nueve soluciones que pasan y una que agota el presupuesto. Utiliza setenta y dos operaciones. Si miramos la proporción de ejecuciones aprobadas, obtenemos ochenta y noventa por ciento. Si distribuimos todas las operaciones consumidas entre las soluciones aceptadas, la primera necesita cinco operaciones por solución y la segunda ocho. Estamos incluyendo también el trabajo invertido en los intentos fallidos.

¿Cuál implementarías? Antes de elegir, mirá qué casos quedaron pendientes, cuánto cuesta cada clase de operación y qué riesgo tiene presentar un resultado incorrecto. Si una herramienta tarda cien veces más que otra, contar llamadas puede ocultar una diferencia importante. Con diez intentos sobre un único escenario solamente tenemos una observación inicial. Prepará variantes en las que la lista se reordena, aparecen dos confirmaciones seguidas o desaparece el próximo destino mientras esperamos. Reservá algunas para evaluar después de modificar la política. Registrá además el tiempo total y las ejecuciones que intentaron una acción fuera del alcance habilitado. Una respuesta que llega rápidamente a un estado de éxito falso merece tratarse como un fallo.

Cuando lleves este proyecto a una entrevista, empezá por mostrar la diferencia entre la versión cero y la uno con el campo de búsqueda enfocado. Dejá que la otra persona vea cómo una corrección aparentemente razonable le roba el cursor. Mostrá después la traza de cuatro pasos que termina con una solución sin comprobar. Cambiá el presupuesto a cinco y permití que aparezca la evidencia. En unos minutos habrás presentado una necesidad de usuario, una decisión de estado en React, una regresión de interacción, un coordinador de herramientas y un criterio de evaluación reproducible. Si todavía utilizás la política determinista, explicalo con precisión y señalá dónde entraría el modelo.

Hay una última pregunta que vale la pena responder antes de pasar de capítulo. Si entregáramos el repositorio a otro asistente mañana, ¿cómo conseguiríamos que descubriera a tiempo la importancia del campo de búsqueda? Podríamos dejarle el informe original, un ejemplo de la regresión, una historia de Storybook y la batería de aceptación. Elegir cuál de esos materiales incorporar, en qué momento y con qué propósito es parte del trabajo que vamos a hacer a continuación. En el capítulo XI vamos a estudiar cómo construir el contexto que necesita un sistema de inteligencia artificial para participar en el diseño de una interfaz y cómo convertir tus propios criterios de diseño en instrucciones y pruebas que puedas volver a utilizar.

## Lecturas para profundizar

- [Yao y colaboradores, ReAct](https://arxiv.org/abs/2210.03629). Identificá qué observaciones del entorno cambian la elección de la próxima acción.
- [Anthropic, Building effective agents](https://www.anthropic.com/research/building-effective-agents). Compará la coordinación secuencial, el trabajo en paralelo y la selección dinámica de herramientas.
- [Agent Skills, especificación del formato](https://agentskills.io/specification). Revisá el archivo de instrucciones, los metadatos y las referencias opcionales.
- [React, extracción de la lógica de estado a un reductor](https://react.dev/learn/extracting-state-logic-into-a-reducer) y [separación de eventos y efectos](https://react.dev/learn/separating-events-from-effects). Aplicá ambas ideas a la diferencia entre iniciar una investigación y consultar su avance.
- [W3C, patrón de botón](https://www.w3.org/WAI/ARIA/apg/patterns/button/) y [mensajes de estado](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html). Contrastá el destino del teclado con la manera de comunicar el resultado.
- [Playwright, comprobaciones de interacción y espera automática](https://playwright.dev/docs/actionability). Investigá qué condiciones se comprueban al operar un elemento y cuáles siguen siendo responsabilidad de tus pruebas.
- [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents). Estudiá la relación entre el recorrido de una ejecución y el resultado que finalmente consigue.
