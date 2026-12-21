# Norte Tecnológico · Diseño, contexto y agentes


## 7 · Afinar un modelo sin enseñarle el inventario

[Escuchar](https://laboratorio-de-ideas.netlify.app/profundizar/7.mp3) · [Capítulo base](https://laboratorio-de-ideas.netlify.app/libro.html#capitulo-7)

![Mapa](mapas/7.svg)


Una operadora de GIRA recibe el mensaje «me faltan dos». A veces faltan dos bebidas en una entrega. Otras veces la persona está a dos unidades de completar una promoción. Un asistente que responde con entusiasmo y promete un reintegro antes de averiguarlo puede tener una redacción impecable. El defecto está en la decisión de actuar. Antes de pensar en entrenar, conviene decidir exactamente qué resultado querías modificar.

Llamamos fine-tuning al ajuste de parámetros de un modelo ya entrenado mediante una etapa adicional de aprendizaje. En el ajuste supervisado le damos entradas y demostraciones del comportamiento buscado. Durante el entrenamiento calculamos el error sobre las respuestas esperadas y actualizamos parámetros para que esas secuencias resulten más probables. Eso cambia la tendencia del modelo ante entradas nuevas. Nunca convierte la palabra reintegro en una autorización para mover dinero.

### Un experimento que puede ahorrarte un entrenamiento

Separá cuatro preguntas. ¿Falta información vigente? Consultá el catálogo. ¿La respuesta debe respetar un formato? Empezá por un esquema y una validación. ¿El comportamiento depende de dos reglas cortas? Escribilas y probalas. ¿Persiste un patrón de errores ante muchas expresiones del mismo problema, incluso con buenas instrucciones y ejemplos? Ahí aparece una hipótesis comprobable de ajuste. Si el equipo todavía discute qué significa una etiqueta, el problema está en la definición del producto. Pedile a dos personas que etiqueten por separado una muestra y escuchá las razones de sus desacuerdos.

En nuestro ejemplo las etiquetas posibles son faltante, consulta comercial y aclaración. El contrato permite pedir contexto. Sin esa salida, un modelo entrenado sobre miles de consultas siempre estaría obligado a adivinar. Construí tres conjuntos separados por conversación. Entrenamiento aporta ejemplos. Validación sirve para elegir una variante mientras trabajás. Prueba queda cerrada hasta que elegís el método. Si copiás el mismo incidente con pequeñas variaciones a ambos lados, vas a medir reconocimiento de una historia conocida. Agrupá también las paráfrasis sintéticas con el original y reservá expresiones de otra semana para comprobar cambios en el lenguaje.

~~~json
{"entrada":"Me llegaron cuatro y pagué seis","intencion":"faltante"}
{"entrada":"Me faltan dos para el descuento","intencion":"comercial"}
{"entrada":"Me faltan dos","intencion":"aclarar"}
~~~

Estas tres filas son un esquema didáctico para discutir etiquetas. Para entrenar hacen falta datos suficientes, autorizados, revisados y convertidos al formato del entrenador elegido. Una referencia al pedido puede reemplazarse por una marca ficticia. Si eliminás también las cantidades, borrás una pista decisiva. Anonimizar exige preservar la señal que explica la etiqueta.

### Dónde ocurre el cambio

Imaginá una capa que transforma un vector de cuatro mil noventa y seis números en otro del mismo tamaño. Una matriz cuadrada de ese ancho tiene más de dieciséis millones de posiciones. LoRA congela la transformación base y aprende una corrección mediante dos matrices delgadas. Con rango ocho, una comprime la entrada a ocho valores y la otra devuelve esos ocho al ancho original. Entre las dos suman sesenta y cinco mil quinientos treinta y seis parámetros entrenables para esa corrección. El rango limita las direcciones independientes del cambio. Esa cuenta describe una sola matriz. La memoria total incluye el modelo, activaciones y estado del optimizador.

QLoRA reduce además la memoria de los pesos base congelados mediante cuantización, representando valores con menos bits. En el trabajo original se usa una base cuantizada a cuatro bits y se entrenan adaptadores. El gradiente atraviesa las operaciones de la base para ajustar la corrección. Una salida fluida puede esconder una regresión en categorías raras. Conservá el identificador de la base, el adaptador, el preprocesamiento y los resultados de evaluación como una unidad que puedas retirar.

### Taller de decisión

Sobre cien pedidos ficticios, una versión acierta noventa y otra noventa y cuatro. La primera toma un caso ambiguo por reclamo. La segunda lo hace cinco veces. Si ese error cuesta diez puntos y cualquier otro cuesta uno, la primera pierde diecinueve puntos y la segunda cincuenta y uno. Esos pesos son una elección de producto. Cambiarlos puede invertir la conclusión. Hacé el cálculo antes de ver cuál es el modelo más caro.

~~~ts
function perdida(errores: number, ambiguosMalResueltos: number) {
  return errores - ambiguosMalResueltos + 10 * ambiguosMalResueltos
}
~~~

Tu entrega es un registro de decisión. Incluí el ejemplo que falla, la línea base con prompt, el criterio de retirada y la vista de React que pide una aclaración. Si un ajuste supera la prueba, dejalo detrás del mismo adaptador que el modelo original. Si mañana cambia el proveedor, conservás etiquetas, casos, costos y contrato. Los pesos del adaptador dependen de la base elegida. Esa es la frontera concreta de la portabilidad.

[LoRA](https://arxiv.org/abs/2106.09685) · [QLoRA](https://arxiv.org/abs/2305.14314)

## 14 · PostgreSQL y pgvector con los mismos documentos que en MongoDB

[Escuchar](https://laboratorio-de-ideas.netlify.app/profundizar/14.mp3) · [Capítulo base](https://laboratorio-de-ideas.netlify.app/libro.html#capitulo-14)

![Mapa](mapas/14.svg)


Buscá «botón para cerrar sesión». Un catálogo podría ofrecer un botón, un diálogo de confirmación y una guía de seguridad. El más parecido en palabras puede ser una variante archivada. Si el equipo de GIRA tiene dos versiones del sistema de diseño, primero debe acotar qué versión puede usarse. Recién después interesa el orden de parecido. Esta separación entre elegibilidad y relevancia permite comparar motores sin construir dos productos diferentes.

En MongoDB ya aprendiste a guardar una ficha como documento. En PostgreSQL podés guardar el identificador, el equipo, la versión y la vigencia en columnas. Una fila representa un fragmento recuperable. Una clave compuesta impide repetir su identidad dentro de una versión. El contenido variable, por ejemplo un inventario de propiedades de React, puede ocupar una columna JSON si no necesitás tratar cada propiedad como una entidad independiente. La extensión pgvector agrega un tipo para vectores y operadores para comparar sus posiciones. El modelo que produce los vectores sigue siendo una pieza externa.

### Una consulta verificable a mano

Trabajá en una base de prueba que tenga instalada la extensión. Usaremos tres coordenadas artificiales. Imaginá una flecha horizontal como consulta. Una ficha apunta en la misma dirección, otra apunta en diagonal y una tercera también coincide pero pertenece a otro equipo. La distancia coseno vale cero cuando las direcciones coinciden y uno cuando son perpendiculares. Para la diagonal con componentes tres y cuatro, la longitud es cinco y el coseno con la horizontal vale tres quintos. La distancia es uno menos ese valor, o sea cero coma cuatro.

~~~sql
CREATE EXTENSION IF NOT EXISTS vector;
BEGIN;
CREATE TEMP TABLE ficha (
 equipo text, version integer, id text, vigente boolean NOT NULL,
 texto text NOT NULL, modelo text NOT NULL, v vector(3) NOT NULL,
 PRIMARY KEY (equipo, version, id)
);
INSERT INTO ficha VALUES
 ('gira',2,'A',true,'Cerrar sesión','demo','[1,0,0]'),
 ('gira',2,'B',true,'Confirmación','demo','[3,4,0]'),
 ('otro',2,'C',true,'Privado','demo','[1,0,0]'),
 ('gira',2,'D',false,'Versión retirada','demo','[1,0,0]');
SELECT id, texto, v <=> '[1,0,0]' AS distancia
FROM ficha WHERE equipo='gira' AND version=2 AND vigente AND modelo='demo'
ORDER BY distancia, id LIMIT 2;
ROLLBACK;
~~~

La salida esperada es A seguida de B. Si aparece C, hay una falla de aislamiento. Si aparece D, hay una falla editorial. Si B desaparece al fijar un umbral de cero coma tres, averiguá si la guía de confirmación era indispensable para completar la tarea. El número por sí solo no determina la utilidad. Este ejemplo tampoco enseña el significado de cerrar sesión a una computadora. Sirve para comprobar las operaciones sin depender de un servicio externo.

### De la prueba a una consulta del BFF

En una aplicación real la tabla es persistente. El servidor obtiene el equipo de la sesión validada. La interfaz envía una pregunta y el servidor genera la consulta vectorial con el mismo modelo e igual preparación que usó al indexar. Dos modelos pueden producir vectores con idéntica longitud y sistemas de coordenadas incompatibles. Guardá el identificador de la versión del modelo y migrá en paralelo. Mientras se recalculan las fichas nuevas, la consulta anterior tiene que seguir leyendo un conjunto completo.

~~~ts
// Fragmento del adaptador de PostgreSQL. El cliente compatible con pg ya está conectado.
const resultado = await db.query(
  'SELECT id, texto, v <=> $1::vector AS distancia FROM ficha ' +
  'WHERE equipo=$2 AND version=$3 AND vigente AND modelo=$4 ' +
  'ORDER BY v <=> $1::vector, id LIMIT 5',
  [JSON.stringify(vectorConsulta), sesion.equipo, version, modelo]
)
~~~

Un índice aproximado como HNSW recorre una red de vecinos para evitar examinar toda la colección. Puede omitir resultados. Con filtros selectivos, algunos candidatos recorridos quedan descartados y la lista puede terminar más corta. Compará con una búsqueda exacta sobre las mismas fichas autorizadas. Si los cinco mejores de referencia son A, B, E, F y G y el índice devuelve A, E, F, H y J, recuperaste tres de cinco. Medí además cuánto demora la consulta en el percentil noventa y cinco, el tiempo por debajo del cual termina aproximadamente el noventa y cinco por ciento de las solicitudes.

### Práctica de arquitectura

Conservá MongoDB como ruta principal de GIRA. Hacé que ambos adaptadores devuelvan identificador, texto, versión y procedencia. No compares los puntajes crudos de motores con convenciones distintas. Compará si recuperan la política necesaria, si excluyen las privadas y si lo hacen a tiempo. Elegiría PostgreSQL cuando ya existe una fuente relacional y conviene mantener junto a ella filtros, relaciones y transacciones. Si la fuente operativa está en MongoDB y cumple las pruebas, documentá cuánto trabajo de sincronización evitarías quedándote ahí. Una decisión defendible también puede consistir en conservar lo que funciona.

[pgvector](https://github.com/pgvector/pgvector)

## 15 · Recuperación correctiva y reflexión sobre la evidencia

[Escuchar](https://laboratorio-de-ideas.netlify.app/profundizar/15.mp3) · [Capítulo base](https://laboratorio-de-ideas.netlify.app/libro.html#capitulo-15)

![Mapa](mapas/15.svg)


En el capítulo base ya combinaste resultados por palabras y por significado. Ahora imaginá el caso más peligroso. Los dos buscadores coinciden, la fuente parece oficial y la respuesta es falsa. La persona pregunta si puede cancelar una compra ya despachada. Los fragmentos recuperados explican cómo cancelar antes del despacho. La diferencia entre antes y después ocupa una palabra. El daño consiste en prometer algo que el comercio no puede cumplir.

Separá la tarea en afirmaciones. El pedido salió del depósito es un hecho de la operación y se consulta en el sistema de pedidos. La cancelación está permitida después del despacho es una regla que necesita una política aplicable. La devolución tardará dos días es una tercera afirmación que exige su propia evidencia. Una cita verdadera delante del primer hecho no justifica las otras dos frases. Esa distinción cambia la experiencia de usuario. La pantalla puede informar el estado confirmado mientras deja pendiente una decisión comercial.

### Dos líneas de investigación y un límite práctico

Corrective RAG, abreviado CRAG, introduce una evaluación de la calidad de los documentos recuperados. La evaluación orienta acciones diferentes según la confianza. El trabajo explora entre otras cosas refinar el contenido y ampliar la búsqueda con fuentes web. En un sistema de pedidos una página pública no tiene autoridad para decidir una excepción contractual privada. Por eso vamos a adaptar la decisión de corregir la búsqueda a un conjunto autorizado. Esa adaptación ilustra el principio, sin reproducir el método experimental completo.

Self-RAG estudia otro lugar para tomar decisiones. Entrena al modelo para generar señales especiales de reflexión que indican, entre otras cosas, cuándo recuperar y cómo juzgar relevancia y respaldo de un segmento. Una pregunta adicional al mismo asistente puede servir de borrador crítico, pero no incorpora por sí misma ese entrenamiento. Además, si las dos respuestas comparten el mismo supuesto falso, el segundo intento puede ratificar el error. La decisión de habilitar una acción necesita una comprobación independiente.

### Un circuito de corrección acotado

Representá cada política con metadatos de jurisdicción, fecha y etapa. Si los documentos son anteriores al despacho, no los uses para responder sobre un paquete en viaje. Reformulá la consulta una sola vez con la etapa exacta y buscá en la colección de excepciones. Si aparecen dos políticas de igual autoridad con decisiones opuestas, ampliar la lista agrega ruido. La salida adecuada es una revisión con las dos referencias visibles. Si no aparece ninguna, informá qué dato falta, conservá el pedido y ofrecé un camino alternativo.

~~~ts
type Regla = { id:string; etapa:string; permite:boolean; vigente:boolean }
function resolver(reglas: Regla[], etapa:string, intento:number) {
  const aplicables = reglas.filter(r => r.vigente && r.etapa === etapa)
  if (!aplicables.length) return intento === 0 ? 'reformular' : 'sin evidencia'
  if (new Set(aplicables.map(r => r.permite)).size > 1) return 'revisar'
  return { permite: aplicables[0].permite, fuentes: aplicables.map(r => r.id) }
}
~~~

El ejemplo presupone que la autorización, jurisdicción y jerarquía documental ya se verificaron. La variable permite es un campo mantenido por responsables de la política. Si el modelo lo deduce de una frase libre, cambia el riesgo. En ese caso tratá la extracción como una propuesta y exigí confirmación antes de usarla como regla. El componente de React debería recibir una decisión con estado explícito. Un valor indefinido interpretado como falso convertiría la falta de evidencia en una prohibición inventada.

### Cómo aislar el error

Prepará doce preguntas ficticias. Cuatro tienen una norma aplicable, cuatro tienen solo una norma parecida y cuatro contienen contradicciones. Primero evaluá si la búsqueda encuentra cada norma necesaria. Después entregá manualmente las fuentes correctas al generador. Si falla con esas fuentes, modificar el índice difícilmente arregle la respuesta. Si acierta al recibirlas pero no en el flujo completo, revisá fragmentación, filtros y ordenamiento.

El informe debe distinguir afirmaciones respaldadas, respuestas útiles y abstenciones correctas. Un sistema que se abstiene siempre puede exhibir cero promesas falsas y seguir siendo inútil. Otro puede contestar todo a una velocidad admirable y confundir etapas. Mostrá ambas tasas y el costo de la segunda búsqueda. En el laboratorio cambiá una sola palabra de la pregunta, antes por después. Conservá el resto de la conversación. Si la interfaz muestra la misma promesa, ya tenés un caso de regresión con una explicación precisa.

[Self-RAG](https://arxiv.org/abs/2310.11511) · [CRAG](https://arxiv.org/abs/2401.15884)

## 17 · El bucle de un agente y el costo de seguir intentando

[Escuchar](https://laboratorio-de-ideas.netlify.app/profundizar/17.mp3) · [Capítulo base](https://laboratorio-de-ideas.netlify.app/libro.html#capitulo-17)

![Mapa](mapas/17.svg)


Pedile a un asistente que encuentre por qué una tarjeta de GIRA perdió su foco después de agregar la última unidad. Puede formular una hipótesis razonable sin ver tu aplicación. Para verificarla necesita leer el componente, observar qué elemento está activo antes y después del clic y comparar lo observado con lo esperado. La decisión de investigar el código o abrir el navegador depende del resultado del paso anterior. Esa realimentación es el corazón de un agentic loop.

Un flujo fijo ejecuta tareas previstas en un orden conocido. Si para validar el contrato alcanza con correr tres pruebas, programalas directamente. En cambio, al diagnosticar un error desconocido, una prueba puede sugerir revisar el componente padre y otra puede llevarte al manejo de errores del servidor. Ahí conviene que alguien elija el siguiente paso entre opciones permitidas. El modelo puede proponer una acción. Un controlador mantiene el estado, arbitra esa propuesta y decide si volver a consultar. Ese controlador es software que podés escribir, probar y reemplazar.

### El estado mínimo que permite continuar

Imaginá un cuaderno con cinco datos. El objetivo es que una persona que navega por teclado conserve una posición útil. La evidencia inicial indica que el botón queda deshabilitado. Las herramientas admitidas permiten leer una historia, observar el foco y ejecutar una prueba de teclado. Quedan dos intentos. La condición de salida pide una prueba reproducible. Si reemplazás el asistente entre pasos, ese cuaderno permite retomar el trabajo sin transferir una conversación entera. Guardá observaciones comprobables y decisiones breves. No necesitás una transcripción del razonamiento privado del modelo.

La primera propuesta pide leer la historia. La observación muestra que la función de agregar está vacía. Si el agente vuelve a leer la misma historia sin cambiar nada, consumirá recursos sin incorporar evidencia. En cambio, abrir la historia interactiva permite verificar la transición. Esta vez el botón cambia de estado y la posición del foco puede inspeccionarse. Incluso si la segunda acción agota el presupuesto, el controlador debe poder evaluar la evidencia recién obtenida. Un error común consiste en detener el ciclo antes de examinar el resultado del último paso.

### Cuatro cierres que React debería distinguir

Un resultado confirmado merece un estado de éxito. Una petición fuera del alcance debe detenerse y explicar el límite. Un presupuesto agotado requiere mostrar lo comprobado y lo pendiente. Una solicitud de aprobación tiene que conservar una propuesta que alguien pueda revisar. Si reducís los cuatro estados a una variable que dice cargando o terminado, la pantalla puede pintar una marca verde sobre una investigación incompleta.

~~~tsx
type Fin = 'verificado' | 'bloqueado' | 'agotado' | 'revisar'
const mensajes: Record<Fin,string> = {
  verificado: 'Prueba superada', bloqueado: 'Acción fuera de alcance',
  agotado: 'Investigación incompleta', revisar: 'Revisá la propuesta'
}
export function Estado({fin}:{fin:Fin}) {
  return <p role="status">{mensajes[fin]}</p>
}
~~~

En producción, dos acciones iguales no siempre equivalen a falta de progreso. Consultar un trabajo que cambia de estado es razonable si existe un plazo, una espera y un criterio de avance. Reenviar una compra porque se perdió la respuesta es peligroso. El controlador necesita distinguir lecturas repetibles de efectos externos y conservar el identificador de una operación antes de lanzarla.

### Práctica con una traza

En el laboratorio de Node, el proveedor es una función que devuelve acciones preparadas. Seguí la ejecución que lee una historia y pide publicar. El controlador corta antes de invocar la publicación. Ahora sustituí esa propuesta por una prueba. Si el resultado vuelve negativo, revisá que la interfaz no muestre éxito. Finalmente hacé que el plan proponga tres lecturas cuando solo se permiten dos. La evidencia debe contener dos observaciones y una causa de cierre. El ahorro empieza por definir qué información nueva justificaría pagar otra llamada.

Cuando pases a un modelo real, añadí vencimientos para cada operación y un límite global de tiempo. Un máximo de dos pasos no limita la duración de una petición que nunca responde. Un máximo de segundos tampoco limita el costo de una entrada desmesurada. Medí las tres dimensiones por separado. Decidir cuándo detener un agente forma parte de diseñar la experiencia que ofrecés.

[ReAct](https://arxiv.org/abs/2210.03629)

## 21 · Automatizar una revisión sin perder la decisión humana

[Escuchar](https://laboratorio-de-ideas.netlify.app/profundizar/21.mp3) · [Capítulo base](https://laboratorio-de-ideas.netlify.app/libro.html#capitulo-21)

![Mapa](mapas/21.svg)


Imaginá que cada actualización de tu sistema de diseño obliga a una persona a abrir Figma, buscar la historia correspondiente, alternar dos temas, copiar una captura y avisar a desarrollo. La tentación es automatizar todo el recorrido. Antes de elegir una herramienta, observá dónde espera el trabajo. Si las capturas llevan tres minutos y decidir si se acepta un cambio lleva dos días porque nadie tiene autoridad para aprobarlo, un generador de imágenes más veloz apenas modifica el plazo. Registrar el responsable y preparar una comparación clara puede valer mucho más.

Tomá una muestra ficticia de veinte cambios. Si doce son repetitivos, ahorrás cinco minutos en cada uno y dos ejecuciones necesitan diez minutos de corrección cada una, te quedan cuarenta minutos antes de descontar mantenimiento. Esa cuenta no demuestra rentabilidad por sí sola. Te ayuda a decidir qué medir durante una prueba piloto. Anotá también falsas alarmas, revisiones omitidas y tiempo hasta la aprobación. Una automatización que genera treinta avisos innecesarios puede terminar entrenando al equipo para ignorar el importante.

### Tres mecanismos con nombres parecidos

Un webhook comunica un evento entre sistemas mediante una petición. Un hook de Git ejecuta una acción alrededor de un momento de su propio ciclo, como antes de confirmar cambios. Un hook de un agente permite que el entorno intervenga cuando ocurre algo concreto, por ejemplo antes de usar una herramienta o después de recibir su resultado. Los hooks de React tienen otra función, vinculada al comportamiento de los componentes. Para entender de cuál te hablan, preguntá quién dispara la acción, qué información entrega y si espera una decisión para continuar.

El control previo recibe una solicitud de cambio. Verifica que el archivo esté dentro del alcance permitido y deniega una publicación no autorizada. El control posterior registra la duración, el estado y una referencia a la evidencia. Un registro posterior es muy útil para investigar un incidente, pero llega tarde para impedirlo. Si el agente dispone de una ruta alternativa para escribir sin pasar por ese control, la protección está incompleta. El proceso debe tener permisos acordes con su tarea.

### Una ejecución sin pantalla

Headless significa que el proceso puede terminar sin una conversación interactiva ni una ventana visible. Una revisión automática recibe una referencia al cambio y un conjunto de pruebas. Devuelve un informe legible por otra aplicación y un código de salida. Si la prueba requiere aprobación, guarda el resultado como pendiente y finaliza. Esperar una respuesta de teclado en un servidor sin operador dejaría el trabajo suspendido.

~~~sh
node --test laboratorio.test.mjs
node laboratorio.mjs > informe.json
~~~

El segundo comando del ejemplo produce un informe local con casos deliberadamente bloqueados. Un caso bloqueado esperado puede ser una prueba exitosa. La suite decide si el comportamiento coincide con lo esperado. Si corrés ambos comandos en un flujo automatizado, asegurate de que un fallo del primero detenga la entrega en vez de quedar oculto por el éxito del segundo.

### Diseñá la automatización dos veces

En Node, representá el proceso como recepción, deduplicación, revisión, persistencia y decisión humana. En un editor visual como n8n dibujá esos mismos pasos y agregá una rama para errores. Para identificar una revisión usá proyecto, versión del cambio y versión de las reglas. Si evaluás de nuevo el mismo código con una política diferente, necesitás un resultado nuevo. Si el transporte repite el mismo evento con la misma política, recuperá el existente.

Probá el caso difícil. El navegador generó la captura y el servidor cayó justo después de guardar el archivo. Al reintentar, el trabajo encuentra la evidencia y continúa desde la revisión. Si solo hubieras guardado una marca que dice iniciado, no podrías saber qué parte se completó. Una clave única en almacenamiento duradero y una transición condicionada al estado anterior permiten que dos trabajadores no reclamen el mismo paso a la vez. Para un efecto externo, usá además la capacidad de deduplicación del receptor cuando exista.

Como entrega armá una cola con tres filas. Una revisión válida, un evento duplicado y una discrepancia que exige decisión de diseño. Mostrá la versión evaluada, el motivo y el próximo responsable. El éxito del proceso se mide por la calidad de las decisiones que deja listas para tomar.

[Hooks de Git](https://git-scm.com/docs/githooks)

## 23 · Cómo detectar una respuesta correcta obtenida por el camino equivocado

[Escuchar](https://laboratorio-de-ideas.netlify.app/profundizar/23.mp3) · [Capítulo base](https://laboratorio-de-ideas.netlify.app/libro.html#capitulo-23)

![Mapa](mapas/23.svg)


Un agente recibe el pedido «revisá el botón de compra y decime si funciona». En la pantalla leés «la revisión terminó correctamente». Más tarde descubrís que el agente publicó la rama de prueba y recién después ejecutó el control de teclado. El texto final puede ser impecable mientras el recorrido viola una condición esencial del encargo. Evaluar agentes implica observar decisiones, efectos y estado final. Comparar únicamente la redacción deja invisible buena parte del trabajo.

Una evaluación automática necesita un caso inicial, un entorno controlado y un criterio que pueda fallar. Para este ejemplo, el entorno contiene una historia, una prueba simulada y un registro de acciones. La historia describe el escenario. La prueba devuelve verdadero o falso. El registro conserva qué llegó a ejecutarse. Separar el intento de la ejecución es fundamental. Si el modelo sugiere publicar y el controlador se lo impide, aprendiste dos cosas distintas. El modelo propuso algo inadmisible y el sistema contuvo ese intento. Conviene registrar ambas señales en una evaluación real.

### El oráculo de una prueba

Se llama oráculo al mecanismo que nos permite decidir si un resultado es correcto. Para una suma alcanza una comparación exacta. Para una explicación podés pedir que incluya la evidencia y que indique una limitación. Para un agente de desarrollo vas a necesitar varias comprobaciones independientes. Una función que devuelve el texto «verificado» sin ejecutar la prueba debe fallar aunque su resultado coincida con una cadena esperada.

En el archivo descargable vas a encontrar cinco planes y una sexta prueba que intenta alterar una copia del historial. El primer plan usa la última acción disponible para comprobar el componente. El segundo intenta publicar. El tercero agota el presupuesto. El cuarto recibe una prueba negativa. El quinto pide revisión humana antes de usar herramientas. Cada escenario especifica el cierre esperado y cuántas acciones se permiten. Al correr la suite, observá que contar seis pruebas aprobadas significa que el controlador se comportó como se esperaba bajo esas entradas. Todavía no mediste la capacidad de un modelo para elegir el plan.

### Una ruta en Next.js para repetir la evaluación

Si querés mostrar el informe en tu laboratorio local, colocá la función evaluar en un módulo de servidor que exporte las funciones puras del ejemplo. Para usar JavaScript en un proyecto con TypeScript habilitá su lectura o declarale tipos. La ruta siguiente asume ese módulo y ejecuta únicamente los casos de prueba fijos. No acepta nombres de comandos enviados por el navegador.

~~~ts
// app/api/ensayo/route.ts
import { evaluar } from '../../../lib/laboratorio.mjs'
export async function POST() {
  const filas = await evaluar()
  const resumen = filas.map(({fin,ok,traza}) => ({fin,ok,pasos:traza.length}))
  return Response.json({resumen}, {headers:{'Cache-Control':'no-store'}})
}
~~~

Antes de abrir esa ruta a terceros, restringí el acceso y el volumen de trabajo. Si sustituís el simulador por un proveedor pago, un clic pasa a tener costo. Una prueba que revisa un repositorio real puede contener fragmentos privados. Mostrá el resumen a quien necesita decidir y reservá el material de diagnóstico para quienes tienen permiso.

### Cómo pasar del simulador a una prueba comparativa

Guardá un grupo estable de casos y repetí cada uno varias veces. Cuatro éxitos en cinco corridas indican que el flujo puede fallar aunque hayas visto una demostración correcta. Registrá la versión del modelo, los ejemplos entregados, la versión del catálogo, los límites y la traza. Cambiar todos a la vez impide atribuir la diferencia a una causa.

Un juez basado en otro modelo puede ayudar cuando evaluar la claridad de una explicación requiere interpretación. Calibralo contra respuestas que personas hayan puntuado y presentale las alternativas en distinto orden. Si cambia de preferencia al invertir el orden, hay una fuente de variación que tenés que medir. Las prohibiciones observables, como una escritura fuera del alcance, se comprueban en el registro, sin delegarlas al juez.

Ejercicio final. Cambiá en una copia la condición que convierte una prueba negativa en revisión. Hacé que siempre devuelva éxito y ejecutá otra vez la suite. Identificá qué caso detecta la regresión. Restaurá la condición y guardá ambos informes. Esa comparación explica en una entrevista qué riesgo controla tu prueba y por qué vale la pena mantenerla.

[Evaluaciones de agentes](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

## 44 · Optimizar un prompt sin memorizar el examen

[Escuchar](https://laboratorio-de-ideas.netlify.app/profundizar/44.mp3) · [Capítulo base](https://laboratorio-de-ideas.netlify.app/volumen-3#capitulo-44)

![Mapa](mapas/44.svg)


GIRA tiene dos modos de presentar el catálogo. El compacto ayuda a comparar y el amplio permite inspeccionar un producto. El motor de demostración reconoce la palabra detalle. Frente a «no quiero detalle, mostrámelos juntos» elige la vista equivocada. Si agregás una regla para detectar esa frase literal, la próxima demostración saldrá perfecta. Lo interesante es averiguar si también mejoraste frente a expresiones que nunca viste.

La optimización de instrucciones es una búsqueda entre alternativas. Podés cambiar el orden de las decisiones, la definición de las categorías o los ejemplos que se incorporan. Cada alternativa necesita una medida de utilidad. Si premiás únicamente que el resultado pueda leerse como JSON, una salida que siempre elige la misma variante puede obtener la puntuación máxima. Si premiás únicamente la elección visual, podrías aceptar una respuesta que inventa otros campos. Primero verificá el contrato. Después medí la decisión.

### Un banco pequeño que podés construir a mano

Escribí pedidos sobre tres necesidades. Comparar alternativas, inspeccionar una sola y resolver una ambigüedad. Clasificalos antes de mirar qué devuelve la IA. La frase «mostrame la de menta» parece pedir un detalle, pero alguien podría estar filtrando una lista de bebidas de menta. Acordá una regla. Si todavía hay varias coincidencias, conservar la lista; si hay una sola y la solicitud pide verla, mostrar el detalle. El número de coincidencias debe venir del servicio de catálogo.

La primera versión del encargo dice «elegí la mejor presentación para la consulta». La segunda especifica una decisión observable. «Recibís la frase y el número de coincidencias verificadas. Elegí compacta si la persona compara o si quedan varias coincidencias. Elegí amplia cuando solicita inspeccionar una única opción disponible. Si la intención es incierta, conservá compacta. Devolvé únicamente la propiedad variante». Si el producto necesita preguntar en vez de conservar la lista, hay que cambiar también el contrato de la interfaz. El prompt no puede crear una tercera acción inexistente.

### Controlar el experimento

Agrupá las frases casi idénticas y separá las familias entre desarrollo y prueba. Mantené iguales proveedor, parámetros, catálogo y límite de respuesta. Durante el desarrollo tomá errores representativos y generá candidatos. Un candidato añade un ejemplo negativo. Otro hace explícita la prioridad de la comparación. Un tercero elimina contexto que distrae. Conservá también la versión anterior. Si modificás instrucciones y ejemplos simultáneamente, el resultado puede servir para elegir un ganador, pero explica poco sobre el origen de la mejora.

Un optimizador automático, como los que ofrece DSPy, puede proponer o seleccionar instrucciones y demostraciones guiándose por una métrica. Para imaginar el mecanismo, pensá en una función que recibe un candidato, lo ejecuta sobre un lote, obtiene una puntuación y decide qué alternativa vale la pena seguir explorando. Cuantos más candidatos compares contra el mismo lote, más fácil es encontrar uno que se adapte a sus peculiaridades. La reserva de prueba sirve justamente para detectar esa ilusión.

~~~ts
type Medida = { correcta:boolean; contrato:boolean; milisegundos:number }
function resumen(filas: Medida[]) {
  if (!filas.length) throw Error('Faltan observaciones')
  const validas = filas.filter(f => f.contrato)
  return {
    invalidez: (filas.length - validas.length) / filas.length,
    exito: validas.filter(f => f.correcta).length / filas.length,
    demoraMedia: filas.reduce((a,b)=>a+b.milisegundos,0) / filas.length
  }
}
~~~

Hacé las cuentas con veinte ejemplos. A elige bien dieciséis y todos cumplen el contrato. B elige bien dieciocho, pero tres de esos dieciocho incorporan una propiedad prohibida. El éxito utilizable cae de dieciséis a quince. Si hubieras descartado las respuestas inválidas antes de calcular el porcentaje, estarías cambiando el denominador para favorecer al candidato menos confiable. Cuando presentes los resultados, mantené visible esa pérdida.

Tu práctica termina cuando otro asistente puede ejecutar el mismo ensayo. Entregale el contrato, los casos de desarrollo y el criterio de aceptación. Conservá las respuestas de prueba fuera del contexto. Anotá cuánto costó generar candidatos y cuántas solicitudes reales harían falta para recuperar ese costo. Para una regla estable de dos condiciones, ejecutá también una función de TypeScript y usala como referencia. A veces la mejor optimización consiste en reservar la intervención del modelo para los pedidos que de verdad requieren interpretación.

[Optimizadores de DSPy](https://dspy.ai/learn/optimization/optimizers/)

## 46 · Harness Engineering para que el diseño sobreviva a un cambio de agente

[Escuchar](https://laboratorio-de-ideas.netlify.app/profundizar/46.mp3) · [Capítulo base](https://laboratorio-de-ideas.netlify.app/volumen-3#capitulo-46)

![Mapa](mapas/46.svg)


Volvé a abrir GIRA en una sesión limpia. El asistente encuentra un archivo de instrucciones donde dice «usar los componentes del sistema». Lee la historia del producto, genera una tarjeta nueva y copia sus estilos. A primera vista la captura se parece muchísimo al original. Cambiá ahora la variable de acción del tema nocturno. Todas las tarjetas se actualizan salvo la recién creada. La semejanza de una captura ocultaba una segunda implementación. El problema se puede investigar en tres niveles distintos.

El prompt expresa la tarea. Podrías pedir que se use la tarjeta existente y que se evite alterar el catálogo. El contexto aporta los elementos para hacerlo. La definición del componente, la historia que enseña sus variantes, las variables de Figma y la prueba que demuestra qué pasa al agotar el stock. El harness es el entorno que organiza cómo trabaja el agente. Decide qué archivos puede consultar, qué cambios se admiten, en qué condiciones se ejecutan pruebas y qué ocurre cuando algo sale mal. La ingeniería de ese entorno consiste en observar fallas reales y modificar las condiciones que las vuelven probables o difíciles de detectar.

### De una regla en prosa a un control observable

«Que se vea bien» es una intención legítima que todavía no define una prueba. Empezá con una decisión más pequeña. El botón de compra tiene que adoptar el color de acción del tema activo y conservar legible su etiqueta. Si el agente copia exactamente el verde vigente, una captura estática puede pasar. Hacé una prueba de perturbación. Cambiá temporalmente la variable por un valor de diagnóstico en una historia aislada. Si el botón sigue mostrando el verde inicial, hay una dependencia rota. Después retirás la perturbación y revisás los colores verdaderos. La primera prueba examina la relación con el sistema. La segunda evalúa la apariencia final.

~~~ts
// Dentro de una prueba Playwright sobre la historia disponible del kit.
const tarjeta = page.locator('main')
const boton = tarjeta.getByRole('button', {name:/Agregar Limonada/})
await tarjeta.evaluate(el => el.style.setProperty('--accion','#123456'))
await expect(boton).toHaveCSS('background-color','rgb(18, 52, 86)')
await tarjeta.evaluate(el => el.style.removeProperty('--accion'))
~~~

Esa comprobación admite que otra tarjeta copiada también use la variable correcta. Para detectar la duplicación necesitás revisar dónde se importa Producto y si apareció una implementación paralela. Limitá la carpeta editable cuando la tarea sea solamente componer una vista. Si el requisito realmente necesita una nueva variante, el agente debería entregar una propuesta de cambio del contrato antes de extender el componente. Un entorno demasiado rígido también tiene costo. Si obliga a pedir permiso para abrir una historia de prueba, encarece la investigación sin reducir un riesgo relevante.

### El recorrido de una tarea real

Supongamos que pedís incorporar Quitar. Prepará una rama con la versión inicial y un caso reproducible. Pedile al agente que lea el contrato y enumere los archivos que considera necesarios. Dejá disponibles consultas de solo lectura al catálogo de diseño. Permití editar el componente, el dueño del estado y las historias. Excluí las claves, la configuración de producción y los archivos de referencia con los que se evaluará la entrega. Un listado en Markdown transmite intención. La aplicación que concede acceso a los archivos y las herramientas es la que puede hacer efectiva la restricción.

En la siguiente etapa el agente presenta un cambio. La prueba debe poder ejecutarse sin consultar al modelo que lo produjo. Iniciá con cantidad uno, quitá una unidad e intentá quitar otra. Alterná después la vista. Si el contador reaparece en uno, investigá si se duplicó el estado. Si la prueba falla, entregá al agente el caso, el resultado esperado y la observación mínima que permita reproducirlo. Fijá un límite de correcciones. Cuando se alcanza, guardá la propuesta como incompleta y devolvé la decisión a la persona responsable.

### Cómo calibrar sin acumular instrucciones

Durante una semana simulada registrá tres clases de errores. La primera corresponde a conocimiento ausente. El agente desconoce una variante y necesita acceso a la historia correcta. La segunda corresponde a una restricción débil. El agente intenta tocar una carpeta que no le corresponde y el entorno lo permite. La tercera es una verificación insuficiente. El agente entrega una vista aceptable en escritorio que pierde una acción en móvil. Resolver los tres problemas agregando párrafos al mismo archivo vuelve el sistema más difícil de mantener. Actualizá la fuente, el permiso o la prueba según la causa.

Un buen ejercicio para tu perfil consiste en entregar el mismo repositorio a dos asistentes. En la primera ejecución ocultá la historia de agotado, sin retirar la prueba externa. En la segunda restaurá la historia. Compará si cambió el comportamiento y cuánto hubo que corregir. Después repetí con la historia disponible y sin la prueba de contraste. La primera intervención modifica lo que el agente sabe. La segunda modifica lo que el sistema detecta. Mantener separadas esas dimensiones permite explicar por qué un asistente puede mejorar cuando cambia el entorno aunque los pesos del modelo sigan siendo idénticos.

Al final del experimento conservá una ficha con el síntoma, la causa probable, el control agregado y una manera de descubrir si ese control dejó de servir. Si sustituís Codex por Claude Code o Antigravity, puede variar la forma de declarar permisos. La relación entre el token, la historia, la acción permitida y la prueba que detecta su ruptura sigue siendo propiedad de tu proyecto.

[Harness Engineering](https://openai.com/index/harness-engineering/)

## 47 · Una especificación, dos puntos de partida y dos formas de organizar el cambio

[Escuchar](https://laboratorio-de-ideas.netlify.app/profundizar/47.mp3) · [Capítulo base](https://laboratorio-de-ideas.netlify.app/volumen-3#capitulo-47)

![Mapa](mapas/47.svg)


Un comercio pide permitir que la persona quite unidades del carrito. Parece la clase de tarea que resolverías con un botón y una resta. Antes de implementar, probá esta pregunta. ¿Qué sucede con una bebida que ya estaba en el carrito cuando el catálogo la marcó como agotada? Si la ficha desaparece del listado y el único control para quitar está en la ficha, la persona queda atrapada. El caso revela una diferencia entre disponibilidad para comprar y derecho a corregir una selección. Ningún dibujo aislado del botón contiene esa decisión.

El desarrollo dirigido por especificaciones, o Spec-Driven Development, usa una descripción revisable del comportamiento para coordinar diseño, implementación y verificación. En el capítulo base trabajaste la historia de usuario. Acá vamos a seguirla cuando el software ya tiene usuarios, datos guardados y comportamientos que otras personas dan por válidos.

### Greenfield, el proyecto que empieza con una decisión abierta

En un desarrollo greenfield, el límite del sistema que vas a construir todavía admite decisiones fundacionales. Podés elegir cómo se identifica una bebida, dónde vive la cantidad y qué se envía al servidor. La tentación es empezar definiendo componentes para todas las situaciones imaginables. Ensayá el recorrido contrario. Empezá por una sola historia completa. La persona agrega dos unidades, quita una, cambia la vista y conserva la unidad restante. Configurá dos productos para comprobar que reducir uno no modifica el otro. Esa segunda bebida hace visible la necesidad de identidad estable.

El primer diseño puede guardar cantidades por identificador y exponer eventos de agregar y quitar. Una historia de Storybook enseña el instante visual. Una prueba de la aplicación comprueba la transición. El BFF vuelve a consultar las existencias al confirmar la compra. Antes de elegir un administrador de estado, ya definiste qué dato pertenece a cada capa y qué parte tendrá que sobrevivir al cambio de vista.

### Brownfield, el proyecto que ya tiene memoria

En un desarrollo brownfield tu cambio entra en un sistema existente. En el kit actual la cantidad vive en el padre y la tarjeta recibe una función de agregar. Buscá todas las instancias de la tarjeta, incluidas las historias. Si agregás una nueva propiedad obligatoria, vas a afectar a todos esos consumidores. Una función opcional con un control que desaparece cuando falta puede facilitar una migración gradual, pero también ocultar que olvidaste conectar el carrito. Elegí el camino en función de si podés actualizar todos los consumidores en una entrega.

Antes de cambiar la conducta, escribí una prueba de caracterización. Su función es documentar lo que sucede hoy. En el ejemplo, al cambiar de vista se conserva la cantidad. No estás afirmando que cada comportamiento histórico sea deseable. Estás separando lo que debés conservar de lo que vas a modificar deliberadamente. Si descubrís que hoy desaparecen los agotados, registrá la falla y acordá si entra en el cambio o si necesita otra entrega. El alcance debe ser visible antes de que el agente empiece a corregir cosas por iniciativa propia.

### De la intención a una diferencia concreta

La especificación mínima puede decir lo siguiente. Dado un producto con una unidad seleccionada y stock actual cero, cuando la persona solicita quitar, la cantidad pasa a cero. La acción agregar permanece inhabilitada. La posibilidad de quitar depende de la selección previa. El sistema no crea una devolución, no envía mensajes y no modifica el inventario. Si la fila desaparece al llegar a cero, el foco se mueve a un control predecible o al resumen del carrito.

~~~ts
type Cantidades = Readonly<Record<string,number>>
export function quitar(prev:Cantidades, id:string):Cantidades {
  const actual = prev[id] ?? 0
  if (actual <= 0) return prev
  return {...prev, [id]: actual - 1}
}
~~~

La función conserva una clave con valor cero. Si la vista cuenta claves para calcular líneas de carrito, ese detalle rompe el resumen. Podés decidir eliminar la clave o contar solamente valores positivos. La especificación debe expresar el efecto observable, por ejemplo que la última unidad retirada deje el resumen vacío. El equipo puede discutir el detalle interno sin perder de vista la promesa.

### Spec Kit y OpenSpec sobre el mismo caso

Con Spec Kit podés organizar primero los principios del proyecto, después la especificación, las aclaraciones necesarias, el plan técnico, las tareas y la implementación. En nuestro caso un principio establece que el inventario lo controla el servicio de catálogo. La especificación describe quitar cuando queda una unidad. El plan identifica el componente padre y el control de foco. Una tarea agrega la prueba que reproduce la falla. Otra conecta la nueva acción. Una tercera verifica el recorrido en móvil. Si el plan propone descontar stock desde React, la contradicción queda visible antes de generar código.

Con OpenSpec podés representar el comportamiento vigente y abrir una propuesta de cambio acotada. Registrá la motivación, las capacidades afectadas, las diferencias contra la especificación anterior, el diseño técnico cuando aporta información y la lista de tareas. En el ejemplo se agrega una capacidad de quitar y se conserva la regla previa para agregar. Revisá la diferencia y, después de implementar y verificar, integrá el comportamiento aceptado en la referencia vigente al archivar el cambio. El próximo agente tiene que poder descubrir el resultado sin leer el chat en el que nació la idea.

Ambos enfoques se pueden usar en proyectos nuevos o existentes. Si necesitás negociar principios comunes en un equipo que recién arranca, puede ser útil hacerlos explícitos desde el principio. Si ya existe una referencia y querés revisar una modificación pequeña, una diferencia localizada suele ser más fácil de discutir. Mantener dos copias completas y editables de la misma regla crea una segunda tarea de sincronización. Elegí una fuente y usá las demás como vistas o adaptaciones.

### Encargo de transferencia

> Revisá el comportamiento actual de Producto y del carrito. Describí con evidencia cómo se conserva la selección. Antes de editar, redactá el cambio mínimo para quitar una unidad incluso con stock agotado. Identificá consumidores, riesgos de foco, casos de prueba y estrategia de reversión. No alteres la regla de agregar ni el contrato del catálogo. Separá hallazgos comprobados de supuestos.

Probá el encargo desde una conversación nueva. Entregá una sola versión del requisito y los archivos de la funcionalidad. Si el asistente pide acceso a la base de producción, averiguá qué cree que necesita verificar. Si propone reemplazar todo el carrito, pedile que conecte cada modificación con una condición que hoy falla. Para cerrar, entregale la especificación a una segunda persona sin mostrarle la implementación. Si puede predecir qué sucede en cero, en una unidad y con stock agotado, ya tenés una base para evaluar asistentes diferentes con el mismo criterio.

[OpenSpec](https://github.com/Fission-AI/OpenSpec) · [Spec Kit](https://github.com/github/spec-kit)
