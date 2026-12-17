# Capítulo 14. El componente existe, pero nadie lo encuentra

## 14.1. Escuchá cómo piden una pantalla

«Necesito que el pibe pueda seguir armando el pedido aunque se haya quedado sin señal». Anotá la frase sin corregirla. Es la forma en que una diseñadora de GIRA explica lo que vino a buscar a Lumbre, el asistente que permite encontrar y evaluar piezas de un sistema de diseño. Le pedís que te muestre cómo lo resolvería hoy. Abre la biblioteca de componentes, tipea «señal», borra, escribe «offline», cambia de pestaña y prueba con «error». Después de unos segundos agarra una captura de otra aplicación y empieza a dibujar un rectángulo amarillo.

Vos sabés que hay una pieza publicada para esos casos. Se llama PersistentNotice. Figura en la familia de mensajes de estado, tiene variantes para distintas superficies y admite una acción opcional. En la descripción dice «Comunica una condición que se mantiene en el tiempo sin interrumpir la tarea». La diseñadora comparte el criterio de uso con quien escribió esa definición. Entre ambas personas prácticamente no comparten palabras. En esa distancia aparece una oportunidad para la búsqueda semántica, que permite ordenar resultados según la cercanía de lo que expresan.

Ahora mirá de vuelta la escena. La búsqueda también fracasa si la pieza vive en una página privada, si la biblioteca que abrió la diseñadora corresponde a otra plataforma o si alguien la nombró bien y la guardó como parte de un prototipo que nunca se publicó. Cada problema exige una intervención diferente. Antes de contratar un servicio de inteligencia artificial conviene poder contestar dónde vive la pieza, qué información la describe y quién tiene autoridad para decir que se puede usar. Una base de datos te ayuda a hacer operativas esas decisiones. Le das una estructura a la información, la guardás de manera persistente y definís operaciones para recuperarla y modificarla.

Imaginá una investigación chica con datos inventados para practicar. Entrevistás a seis personas y cada una resuelve dos búsquedas. En cuatro de los doce intentos llegan a una pieza adecuada sin pedir ayuda. En tres encuentran una alternativa retirada y en cinco abandonan. Para decidir qué vas a medir, escuchás los comentarios cuando abren un resultado. «Ah, pero esta me tapa el carrito» te dice bastante más sobre la tarea que el clic que acaba de quedar registrado. El clic puede significar que una miniatura llamaba la atención. Necesitás saber si la elección sirve.

Definí éxito como elegir en dos minutos una pieza vigente que cumpla las restricciones de la consigna y explicar por qué encaja. Prepará de antemano las alternativas aceptables con alguien del equipo del sistema de diseño. Una consigna puede admitir varias. Si dos personas que revisan discrepan, guardá el desacuerdo y revisá el criterio antes de evaluar la aplicación. Cuatro aciertos sobre doce son tu punto de partida para ese ejercicio. La muestra sirve para encontrar fricciones y construir mejores pruebas. Para estimar la frecuencia de un problema en toda la organización haría falta otro diseño de investigación.

Hay un dato visual que cambia el trabajo de ingeniería. Cuando le mostrás una hoja con tres capturas, la diseñadora elige enseguida la que deja visible el total del pedido. En el catálogo actual, las tres son recortes del aviso aislado sobre gris. Al borrar el contexto para lograr una presentación prolija, borraste la diferencia que le permitía elegir. Probá una segunda imagen a escala de pantalla, con un carrito ficticio debajo. Describí en palabras qué queda disponible y en qué parte del recorrido aparece el aviso. Esa descripción sirve para quien escucha la interfaz y para quien busca por intención. La alternativa textual de la imagen y el resumen de búsqueda pueden tener extensiones distintas porque cumplen tareas distintas.

Hacé una pausa y dibujá en papel el resultado que te gustaría recibir. Podría tener un título comprensible, el nombre técnico para copiar, un ejemplo de uso, una condición que lo desaconseje, una vista previa y un enlace a la versión documentada. Intentá señalar con el dedo de dónde sale cada dato. Si para completar «disponible en web» dependés de la memoria de una persona, encontraste una deuda editorial. Si la miniatura y el ejemplo salen de versiones distintas, encontraste una deuda de mantenimiento. Tu boceto acaba de convertirse en una herramienta para descubrir requisitos de datos.

Separá la pregunta que permite aproximaciones de las condiciones que tienen que cumplirse siempre. «Que me avise y me deje seguir» admite interpretaciones y grados de parecido. «Disponible en la biblioteca web que puedo consultar» establece un límite. Además, que un aviso deje seguir editando no implica que GIRA guarde el pedido sin conexión. Esa capacidad depende del producto. Si los datos de la ficha mezclan ambos compromisos, Lumbre va a recomendar una posibilidad que el frontend tal vez no implemente.

Al terminar esta primera observación ya podés escribir un criterio de aceptación para desarrollo. Al buscar una condición persistente en la biblioteca web, la persona debería poder comparar las piezas publicadas que tiene permitido leer, reconocer si bloquean el carrito y abrir la documentación que respalda esa afirmación. Si ninguna sirve, debería poder volver a la biblioteca sin perder la frase original. Guardá ese criterio. Lo vamos a usar para juzgar las decisiones de almacenamiento, el código del servidor y la jerarquía de la pantalla.

## 14.2. De una biblioteca de diseño a una colección de documentos

**Figura 64 · Anatomía de una ficha**

![Una imagen parecida puede pertenecer a una versión que ya se retiró.](graficos/64.svg)

Una imagen parecida puede pertenecer a una versión que ya se retiró.

Pensá en una ficha de especificaciones que viaja con la pieza. Tiene campos con nombre y valor. El nombre técnico es texto, la posibilidad de cerrar el aviso es una condición verdadera o falsa y la cantidad máxima de acciones es un número. La vista previa puede agrupar una ruta de imagen y una descripción. En MongoDB llamamos documento a una unidad de información de este estilo. Una colección reúne documentos, por ejemplo las fichas de un catálogo. Una base de datos agrupa colecciones y puede albergar además las revisiones, las publicaciones y las evaluaciones del mismo producto.

Si venís de React, reconocerás el parecido con un objeto que le pasarías como propiedades a un componente. Para escribir un ejemplo vamos a usar JSON, una notación de intercambio de datos que admite objetos, arreglos y valores simples. MongoDB almacena una representación binaria llamada BSON que también admite tipos específicos, entre ellos fechas y ciertos identificadores. Al pasar información a la interfaz vas a tener que decidir cómo representar esos tipos. Una fecha de publicación, por ejemplo, puede viajar como una cadena con zona horaria definida y adoptar un formato local recién cuando la mostrás.

Leé el siguiente documento como si estuvieras revisando el contenido de una tarjeta antes de aprobarla. Es una muestra editorial ampliada. Más adelante usaremos un subconjunto de estos campos para que puedas cargar las primeras fichas con un único programa.

```json
{
  "_id": "gira:web:persistent-notice",
  "biblioteca": "gira",
  "plataforma": "web",
  "nombre": "PersistentNotice",
  "titulo": "Aviso persistente",
  "estado": "publicado",
  "revision": 3,
  "uso": "Informa que se perdió la conexión y deja editar el carrito.",
  "limite": "Requiere otra solución si la tarea debe detenerse.",
  "bloquea": false,
  "alias": ["aviso fijo", "sin señal"],
  "vista": {
    "ruta": "/ejemplos/aviso-3.webp",
    "alt": "El aviso queda encima de los productos y el total sigue visible."
  }
}
```

El campo especial `_id` identifica al documento dentro de su colección. Si al insertar un documento común lo omitís, el controlador suele generar un identificador de tipo ObjectId. En este ejercicio le asignamos una cadena estable que también podemos reconocer en una prueba. Imaginá que el equipo rebautiza la pieza como InlineStatus. Conservar el identificador permite que los favoritos sigan funcionando. Un identificador con palabras legibles trae la tentación de cambiarlo junto con el título. Tratalo como un código permanente o elegí desde el principio un identificador opaco si los nombres cambian seguido.

Fijate que la revisión está separada. Conservamos una ficha actual por combinación de biblioteca, plataforma y pieza, y la versión cambia dentro de esa ficha. Si necesitás reconstruir una decisión tomada hace seis meses, el número solo te va a decir que algo cambió. Para leer el contenido anterior tenés que conservar una copia en una colección histórica o enlazar un documento inmutable en el sistema editorial. Acordá cuál de esos dos lugares responde ante una disputa. Un enlace a la portada siempre actual de la documentación pierde la evidencia cuando cambia el contenido.

La guía de modelado de MongoDB propone mirar qué datos se consultan juntos. Aplicalo a la vista previa. Siempre que abrís una ficha necesitás la ruta y la descripción de la misma imagen. Incrustar ambos valores dentro de la ficha te deja leerlos juntos y actualizarlos en una sola escritura sobre ese documento. En cambio, si cada apertura genera un evento de análisis, agregar miles de eventos al final de la ficha la haría crecer con cada visita. Podés guardarlos en otra colección con una referencia al identificador de la pieza y una política de retención adecuada.

La decisión también puede ser gráfica. Supongamos que todas las piezas usan el mismo violeta y que mañana cambia la identidad visual. Si guardaste el valor hexadecimal repetido en cada documento, vas a tener que localizar y corregir todas las copias. Si guardaste una referencia al token de color, una clave como `surface.notice` que el tema traduce a un valor concreto, podés cambiar el tema una vez. Hay una excepción interesante. Una captura histórica debería conservar el violeta con el que se aprobó la versión anterior. Ahí la copia fechada cumple una función deliberada.

MongoDB permite que documentos de la misma colección tengan campos diferentes. Un aviso puede tener duración y un selector puede tener opciones. La flexibilidad facilita introducir una nueva familia, aunque también deja entrar errores si nadie verifica la forma de cada documento. Una pieza antigua sin el campo `bloquea` plantea un buen examen. Si el frontend convierte cualquier ausencia en falso, acaba de afirmar que se puede seguir trabajando sin contar con evidencia. En la tarjeta podés decir «Interacción pendiente de verificar». En una búsqueda restringida a piezas que permiten seguir, exigí un falso explícito.

Decidí qué reglas defendés en cada lugar. Un tipo de TypeScript ayuda a quien programa a detectar un uso equivocado durante el desarrollo. Un importador tiene que revisar los valores que recibe en tiempo de ejecución, porque un archivo exportado desde otra herramienta puede incumplir ese tipo. Un validador en la colección puede exigir que los campos críticos estén presentes aunque escriba otro proceso. Finalmente, la revisión humana puede detectar que la frase «permite seguir» contradice una captura que muestra toda la pantalla deshabilitada. Ninguno de esos controles sabe hacer el trabajo completo de los demás.

Antes de seguir, probá cambiar la plataforma de la ficha. Si en Android cambia la interacción, la vista y la disponibilidad, dos fichas vinculadas por una identidad común pueden ser más fáciles de mantener que una ficha llena de excepciones. Si lo único que cambia es el enlace de instalación, tal vez alcance con un pequeño arreglo de destinos. Anotá qué consulta se simplifica y qué actualización se vuelve más difícil en cada caso. Esa explicación vale más en una revisión de arquitectura que defender un formato por costumbre.

## 14.3. Qué elegirías si ya tuvieras una base SQL

Cuando empezás a hablar de MongoDB, alguien del equipo suele preguntar si hay que mover la base actual. Para contestar bien necesitás separar el tipo de problema de la herramienta que acabás de aprender. SQL es un lenguaje que permite definir, consultar y modificar datos en sistemas como PostgreSQL. En el modelo relacional organizás la información en tablas con filas y columnas, y podés expresar relaciones entre sus filas mediante claves. Una clave primaria identifica una fila y una clave foránea exige que el valor al que apuntás exista en otra clave adecuada. La base puede rechazar una escritura que dejaría un vínculo inválido.

Llevá esa idea a Fraternity App, un producto ficticio para gestionar cuotas. Tenés personas asociadas, cuotas de distintos períodos y pagos que pueden cubrir una parte de una o varias cuotas. Si dos personas registran movimientos al mismo tiempo, te importa conservar la relación entre cada imputación y el pago correspondiente. También necesitás poder responder cuánto se aplicó en un período y qué saldo queda por asociado. Las relaciones y las consultas transversales aparecen en el centro del problema. En un equipo que ya usa PostgreSQL, tendría mucho sentido empezar por ese modelo y diseñar cuidadosamente las transacciones que protegen los movimientos relacionados.

Ahora volvé a Lumbre. Podrías construir un catálogo relacional perfectamente razonable. Una tabla guarda las piezas, otra guarda sus publicaciones por plataforma y una tercera registra los alias para distintos equipos. La consulta combina filas con una operación que se llama unión o `JOIN`. Le indicás qué campos vinculan las tablas y qué condiciones tienen que cumplir las filas. Este ejemplo SQL reducido crea dos tablas y muestra la consulta que usaría una pantalla de publicaciones web. Presupone una base PostgreSQL vacía y deja la carga de datos afuera para que puedas estudiar las restricciones.

```sql
CREATE TABLE pieza (
  id text PRIMARY KEY,
  nombre text NOT NULL
);

CREATE TABLE publicacion (
  pieza_id text REFERENCES pieza(id),
  biblioteca text NOT NULL,
  plataforma text NOT NULL,
  revision integer NOT NULL CHECK (revision > 0),
  estado text NOT NULL CHECK (estado IN ('publicado', 'retirado')),
  PRIMARY KEY (pieza_id, biblioteca, plataforma)
);

SELECT p.nombre, v.revision
FROM pieza AS p
JOIN publicacion AS v ON v.pieza_id = p.id
WHERE v.biblioteca = 'gira'
  AND v.plataforma = 'web'
  AND v.estado = 'publicado'
ORDER BY p.nombre, p.id;
```

Intentá imaginar tres errores de importación. Una publicación apunta a una pieza inexistente. Otra trae una revisión negativa. La tercera repite la combinación de pieza, biblioteca y plataforma que ya ocupaba una fila. La referencia, la condición de revisión y la clave primaria compuesta detectan respectivamente esos tres problemas. Si necesitás varias revisiones históricas en esa misma tabla, vas a tener que cambiar la clave y resolver cómo identificás la vigente. Es una oportunidad para leer la sección de restricciones de PostgreSQL con una pregunta de producto concreta.

El término NoSQL agrupa familias de bases que organizan la información de distintas maneras, entre ellas documentos, pares de clave y valor, columnas anchas y grafos. Saber que una tecnología entra en esa categoría te dice poco acerca de cómo implementa las escrituras o qué garantías ofrece. MongoDB admite índices únicos, validación y transacciones que pueden incluir varios documentos. PostgreSQL permite guardar estructuras JSON y con extensiones adecuadas también puede resolver consultas vectoriales. Te conviene comparar el costo de resolver tus operaciones más importantes bajo las condiciones reales de tu equipo.

En el modelo documental de Lumbre agrupamos la mayoría de los datos que usa una tarjeta y aceptamos repetir el nombre en varias plataformas si hace falta. La lectura frecuente se simplifica. Cuando cambia el nombre, alguien tiene que actualizar las copias o aceptar que cada publicación conserve el nombre vigente en su momento. Una referencia a otra colección tampoco impone por sí misma la integridad de una clave foránea. Si permitís retirar una pieza mientras otras la recomiendan, tenés que decidir cómo vas a detectar y resolver esos vínculos. Podés hacerlo en el flujo de publicación, durante una revisión programada y al momento de mostrar la referencia.

Imaginá una reunión de quince minutos para tomar la decisión. Llevá tres recorridos escritos en tarjetas. El primero abre una publicación con su ejemplo y sus restricciones. El segundo actualiza el nombre de una familia en treinta destinos. El tercero calcula cuántas piezas de cada equipo tienen una dependencia retirada. Marcá cuántas veces ocurre cada uno y qué pasa si falla. El recorrido menos frecuente puede ser el más importante si una equivocación deja a toda la organización copiando una dependencia obsoleta. No sumes puntos como si cada operación pesara lo mismo.

Para nuestro ejercicio elegimos MongoDB porque queremos trabajar con fichas de formas variables y ensayar búsquedas sobre ellas dentro de Atlas, el servicio administrado que usamos para alojar la base. La decisión evita tener que sincronizar por cuenta propia una segunda plataforma de búsqueda en este prototipo. Todavía vamos a tener que considerar cuánto tarda un índice en reflejar una publicación. Si tu equipo ya mantiene bien otro motor, prepará primero una prueba pequeña con las mismas consignas y medí qué mejora justificaría introducir otra herramienta. Incluí en la cuenta quién va a cuidar las copias de seguridad y atender los incidentes cuando vos estés en otra tarea.

## 14.4. Guardar, editar y encontrar sin inteligencia artificial

Empecemos por la parte de Lumbre que tiene que seguir funcionando aunque se caiga el servicio de embeddings. Una persona abre la biblioteca web, recorre una lista alfabética y entra en una ficha que conoce por nombre. Para eso necesitás hablar con la base desde el servidor. Node.js ejecuta JavaScript fuera del navegador. El paquete oficial `mongodb` aporta un controlador, una biblioteca que sabe conectarse y traducir llamadas de tu programa al protocolo de MongoDB. El navegador recibe los datos preparados para la pantalla y nunca necesita conocer la cadena de conexión.

En Atlas prepará un proyecto de práctica y un despliegue compatible con MongoDB Vector Search y con las consultas exactas que usaremos más adelante. Revisá las condiciones de uso y los costos del despliegue que elijas. Creá un usuario de base con permisos acotados a la práctica, habilitá el acceso desde la dirección de red que vas a utilizar y obtené la cadena de conexión para el controlador de Node. El usuario de base y la cuenta que abre la consola cumplen funciones distintas. Si preferís separar responsabilidades, una persona con permisos de administración puede crear los índices y la aplicación de consulta puede usar una identidad de solo lectura.

En una carpeta nueva prepará un proyecto con una versión reciente de Node, por ejemplo la serie 24. Instalá el controlador y creá un archivo local llamado `.env` con la variable `MONGODB_URI` y la cadena de conexión completa. Mantenelo fuera del control de versiones y de las capturas de tu portfolio. Si copiás una plantilla con marcadores para usuario y contraseña, reemplazalos con las credenciales de la práctica y respetá la codificación que pide la cadena para caracteres especiales. Estas instrucciones de terminal preparan el entorno y ejecutan el archivo que aparece a continuación, una vez que lo hayas guardado.

```bash
npm init -y
npm install mongodb
node --env-file=.env catalogo.mjs
```

Guardá el próximo ejemplo completo como `catalogo.mjs`. Usa una colección de ensayo separada para que puedas cambiar el documento sin afectar el laboratorio vectorial. La primera operación crea la ficha únicamente si todavía no existe. Después prepara un índice para el listado y devuelve solo los campos que necesita una fila. La conexión se cierra incluso si una operación falla.

```js
import { MongoClient } from "mongodb"

const uri = process.env.MONGODB_URI
if (!uri) throw new Error("Falta MONGODB_URI")
const cliente = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 })

try {
  await cliente.connect()
  const fichas = cliente.db("lumbre").collection("ensayo")
  const id = "gira:web:persistent-notice"
  await fichas.updateOne(
    { _id: id },
    { $setOnInsert: {
      biblioteca: "gira", plataforma: "web", estado: "publicado",
      revision: 1, nombre: "PersistentNotice", titulo: "Aviso persistente"
    } },
    { upsert: true }
  )
  await fichas.createIndex({
    biblioteca: 1, plataforma: 1, estado: 1, nombre: 1, _id: 1
  })
  const filas = await fichas.find(
    { biblioteca: "gira", plataforma: "web", estado: "publicado" },
    { projection: { nombre: 1, titulo: 1, revision: 1 } }
  ).sort({ nombre: 1, _id: 1 }).limit(12).toArray()
  console.table(filas)
} finally {
  await cliente.close()
}
```

Leé la primera llamada en voz alta. Buscá por identidad y, si falta el documento, insertalo con estos datos iniciales. La opción `upsert` permite insertar cuando la búsqueda no encuentra coincidencias y `$setOnInsert` reserva esos valores para el momento de creación. Ejecutá el archivo dos veces. Deberías seguir viendo una sola fila. Esa propiedad se llama idempotencia cuando repetir una operación produce el mismo efecto relevante que realizarla una vez. En un importador te salva de duplicar una ficha cuando una conexión se corta y desconocés si el primer intento llegó a completarse.

La segunda parte prepara un índice compuesto. Es una estructura auxiliar que ordena claves de varios campos para facilitar ciertas consultas. Pensá en una guía organizada por biblioteca, dentro de cada biblioteca por plataforma y luego por estado. Una vez fijados esos valores, los nombres quedan ordenados y el identificador desempata dos piezas con el mismo nombre. El número uno indica orden ascendente. El costo aparece al escribir, porque la base también tiene que mantener esa estructura, y en el espacio que ocupa. Con una sola ficha resulta perfectamente razonable que el motor prefiera leer toda la colección.

El método `find` devuelve un cursor, una manera de recorrer resultados sin exigir que todos viajen juntos a tu programa. La proyección define los campos que pedís. El identificador se incluye de forma predeterminada en esta proyección de inclusión. Al convertir el cursor en un arreglo ya fijaste un límite de doce, de modo que el servidor de la aplicación no intenta cargar un catálogo entero. Si querés comprobar cómo resolvió MongoDB la consulta, sustituí `toArray()` por `explain("executionStats")` y revisá los documentos examinados, las claves examinadas y los resultados devueltos. Hacé esa prueba con datos representativos antes de atribuirle velocidad al índice.

Probá ahora una situación que suele aparecer tarde en un diseño. Dos editoras abren la revisión uno. Una cambia el título y la otra corrige la descripción a partir de la pantalla vieja. Si las dos guardan el objeto entero, la última escritura puede borrar el trabajo anterior. Podés condicionar la actualización al número que la editora vio al abrir. Insertá este fragmento parcial dentro del bloque `try` del programa anterior, después de listar los resultados.

```js
const cambio = await fichas.updateOne(
  { _id: id, revision: 1 },
  { $set: { titulo: "Aviso que permanece visible" }, $inc: { revision: 1 } }
)
if (cambio.matchedCount === 0) {
  console.log("Volvé a leer la ficha antes de aplicar la edición.")
}
```

La comprobación y el incremento ocurren dentro de una escritura atómica sobre un documento. Si volvés a correr el archivo, el filtro deja de coincidir. Una coincidencia ausente también puede significar que la ficha desapareció. Volvé a consultar con los permisos actuales antes de decidir qué mostrar. En React conservá el borrador en el estado del formulario y ofrecé comparar los cambios si la ficha sigue accesible. El mensaje «Volvé a cargar» acompañado de un botón que borra veinte minutos de escritura convertiría una buena decisión de persistencia en una experiencia frustrante.

## 14.5. Cómo se parece una frase a otra

**Figura 65 · De la frase al vector**

![El texto del catálogo y la consulta necesitan representaciones compatibles.](graficos/65.svg)

El texto del catálogo y la consulta necesitan representaciones compatibles.

Volvamos a la diseñadora que buscaba algo para seguir armando un pedido. Imaginá que por un rato dejás de lado el vocabulario y organizás las piezas impresas sobre una mesa. Movés hacia la derecha las que permanecen visibles y hacia arriba las que exigen resolver una situación antes de continuar. Un aviso fijo y discreto termina bien a la derecha y cerca del borde inferior. Un diálogo que pide confirmación queda arriba. Una notificación que desaparece enseguida y no interrumpe la tarea queda cerca de la esquina inferior izquierda. Acabás de representar una decisión de diseño mediante dos coordenadas.

Ahora sumá una propiedad difícil de ubicar en ese papel, la necesidad de ofrecer una acción de recuperación. Podrías levantar las piezas con pequeños soportes de distintas alturas. Ya tenés tres dimensiones. Para agregar otras doce empezás a quedarte sin recursos físicos, pero en el programa alcanza con guardar más números en una lista y respetar el orden. Llamamos vector a esa lista ordenada cuando la usamos para operaciones matemáticas como medir cercanía. Con dos dimensiones podés dibujarla como una flecha desde el origen hasta el punto que elegiste sobre la mesa.

Un embedding de texto es una representación numérica que produce un modelo para una entrada. El modelo aprendió regularidades durante su entrenamiento y, según cómo se lo haya preparado, puede acercar formas diferentes de expresar necesidades relacionadas. Es tentador interpretar cada coordenada como una propiedad que podrías rotular en Figma. En modelos reales la información suele repartirse entre muchas dimensiones. La primera posición del vector no tiene por qué representar permanencia y la segunda difícilmente signifique interrupción. Las coordenadas que inventamos sirven para entender las operaciones y para probar código sin depender de una API.

Hay distintas maneras de medir la cercanía. La distancia euclidiana responde a la intuición de cuánto mide el segmento que une dos puntos. La similitud del coseno mira el ángulo entre las flechas. Si apuntan en la misma dirección, el coseno vale uno, aunque una sea más larga que la otra. Si son perpendiculares, vale cero. Si apuntan a direcciones opuestas, vale menos uno. Para calcularlo multiplicás las coordenadas correspondientes y sumás esos productos. Después dividís por el producto de las longitudes de ambas flechas. La longitud se obtiene tomando la raíz cuadrada de la suma de los cuadrados de sus coordenadas.

Tomá una consulta de juguete con valores tres y cuatro. Su longitud es cinco. Una ficha con valores uno y cero tiene longitud uno. El producto de las coordenadas correspondientes suma tres, así que la similitud es tres quintos. Otra ficha con valores cero y uno obtiene cuatro quintos. La segunda queda primera. Una tercera con valores seis y ocho obtiene uno porque apunta exactamente en la dirección de la consulta. Si ambas coordenadas de una ficha fueran cero, la división quedaría indefinida. Rechazar ese vector evita que un problema de datos termine como un orden arbitrario en la interfaz.

El siguiente programa completo te deja practicar sin cuentas ni dependencias. Guardalo como `vecinos.ts` y corré `node --experimental-strip-types vecinos.ts`. Además de la operación matemática, probamos que una versión retirada y una ficha de otra biblioteca queden afuera aunque tengan la mejor dirección posible. El programa declara su propia función de prueba y lanza un error si algo sale distinto de lo esperado.

[Abrir el ejemplo completo de TypeScript](laboratorios/14.mts) · Para correrlo con Node desde esta carpeta usá `node --experimental-strip-types laboratorios/14.mts`.

```ts
type Candidata = {
  id: string
  biblioteca: string
  estado: string
  vector: number[]
}

function coseno(a: number[], b: number[]): number {
  if (!a.length || a.length !== b.length || ![...a, ...b].every(Number.isFinite)) {
    throw new Error("Coordenadas inválidas")
  }
  const na = Math.hypot(...a)
  const nb = Math.hypot(...b)
  if (!na || !nb || !Number.isFinite(na * nb) || na * nb === 0) {
    throw new Error("Norma inválida")
  }
  return a.reduce((suma, x, i) => suma + x * b[i], 0) / (na * nb)
}

function buscar(q: number[], fichas: Candidata[], biblioteca: string) {
  return fichas
    .filter(f => f.biblioteca === biblioteca && f.estado === "publicado")
    .map(f => ({ id: f.id, similitud: coseno(q, f.vector) }))
    .sort((a, b) => b.similitud - a.similitud || a.id.localeCompare(b.id))
}

function exigir(ok: boolean) {
  if (!ok) throw new Error("Falló una prueba de búsqueda")
}

const fichas: Candidata[] = [
  { id: "A", biblioteca: "gira", estado: "publicado", vector: [1, 0] },
  { id: "B", biblioteca: "gira", estado: "publicado", vector: [0, 1] },
  { id: "C", biblioteca: "gira", estado: "retirado", vector: [6, 8] },
  { id: "D", biblioteca: "otra", estado: "publicado", vector: [3, 4] }
]
const filas = buscar([3, 4], fichas, "gira")
exigir(filas.map(f => f.id).join(",") === "B,A")
exigir(Math.abs(filas[0].similitud - 0.8) < 1e-10)
exigir(buscar([3, 4], fichas, "vacia").length === 0)
for (const v of [[0, 0], [1], [NaN, 2]]) {
  let rechazo = false
  try { coseno([3, 4], v) } catch { rechazo = true }
  exigir(rechazo)
}
console.log("Pruebas correctas", filas)
```

Leé el orden de las operaciones. Primero acotamos la colección a la biblioteca y al estado admitidos. Después calculamos una similitud por ficha, ordenamos de mayor a menor y usamos un identificador para desempatar. La comparación de cuatro quintos acepta una diferencia diminuta porque las computadoras representan muchos números decimales de forma aproximada. Si cambiás la consulta por uno y cero, invertís las primeras posiciones y la prueba original falla. Ese fallo te obliga a pensar si cambió la entrada o si rompiste una regla.

Hay un detalle que vale una conversación con diseño. La ficha B obtiene cero coma ocho en nuestra cuenta y sería muy sencillo pintar un anillo verde con el texto «80 % segura». Ese número describe la relación geométrica entre dos flechas bajo una métrica elegida. Todavía nadie evaluó qué proporción de las recomendaciones sirve para una tarea real. Además, MongoDB Vector Search expresa su puntuación en una escala de cero a uno que depende de la función de similitud. Un coseno crudo y el valor devuelto por el servicio pueden diferir. Mostrar el anillo implicaría prometer una interpretación estadística que no mediste.

En la pantalla de Lumbre probá otra cosa. Poné «Permite editar el carrito mientras dure el aviso» en la primera línea útil y «No resuelve el guardado sin conexión» donde se vea antes de copiar. Ofrecé abrir una vista previa y un enlace a la guía de la versión. Reservá los números para una herramienta de diagnóstico donde se vea qué modelo y qué consulta los produjeron. Cuando alguien quiera entender por qué apareció una pieza, vas a poder empezar por el texto que se comparó y las condiciones que la dejaron entrar.

Para cerrar el ejercicio, imaginá dos frases casi idénticas. «Necesito bloquear el carrito hasta recuperar conexión» y «Necesito evitar bloquear el carrito hasta recuperar conexión». Comparten casi todas las palabras y pueden quedar cerca en el espacio aprendido. Si la interacción es determinante, ofrecé un control explícito como «Debe permitir seguir editando» y consultá el campo validado. Pedirle a la geometría que resuelva cada negación es una apuesta innecesaria cuando el producto puede obtener una condición precisa con una sola selección.

## 14.6. Qué texto mandás a convertir en números

En una revisión del catálogo aparece una sorpresa. Las primeras cuarenta fichas empiezan con la misma bienvenida, dos párrafos sobre la marca y una lista de enlaces a recursos generales. La descripción del comportamiento ocupa apenas una línea al final. Una persona que hojea la documentación aprende a saltarse ese encabezado. Un programa que toma todo el contenido disponible y lo envía al modelo incorpora también ese material compartido. Podrías terminar acercando páginas por la introducción que tienen en común y diluyendo las diferencias que te interesan.

Diseñá una plantilla editorial pequeña y versionada. Para cada ficha reuní el título funcional, el nombre técnico, la situación en la que aparece y el efecto que tiene sobre la tarea. Sumá alias cuando las entrevistas indiquen que el equipo usa otra denominación. Conservá las advertencias como información visible y probá si incluirlas en el texto vectorizado mejora la búsqueda. Una advertencia extensa sobre cuándo usar un diálogo podría acercar la ficha de un aviso a consultas que buscan precisamente diálogos. Vas a querer detectar ese resultado antes de generalizar una plantilla a toda la biblioteca.

Hacé una prueba de lectura con dos descripciones. La primera dice «Componente flexible y moderno para comunicar información al usuario». La segunda dice «Mientras el teléfono esté sin señal, muestra una franja fija sobre el carrito y deja cambiar cantidades». La primera podría servir para decenas de piezas. La segunda te permite reconstruir una escena, dibujarla y discutir qué sucede con los controles. Si la ficha sirve para otros recorridos, agregá un ejemplo distinto que comparta el mismo principio, como un formulario que sigue editable mientras hay cambios pendientes de guardar. Así evitás que el ejemplo de delivery se convierta en la única forma de encontrar una pieza general.

El trabajo de diseño gráfico también entra por una vía menos obvia. En una exportación automática desde un archivo de diseño, «Frame 438» puede convertirse en el único texto que describe una composición. Revisá las capas y observá la relación entre la señal, el área que cambia y las acciones disponibles. Escribí lo que una persona necesita reconocer en la imagen. Un modelo de embeddings de texto solo procesa el texto que recibe. Si el archivo tiene un ícono excelente y la ficha no describe qué comunica, esa información visual queda fuera de la comparación. Evaluar embeddings multimodales, capaces de representar más de una modalidad, sería otro experimento con otros costos y controles.

Cuando el catálogo supera unas pocas entradas necesitás saber cuándo regenerar los vectores. Una regla simple consiste en construir siempre el texto en el mismo orden, conservar una versión de la plantilla y registrar el modelo y la longitud de salida. Podés calcular una huella del texto, una cadena compacta que cambia cuando cambia la entrada, para detectar qué fichas requieren trabajo. Si corregís solo una ruta de imagen que nunca enviás al modelo, no hace falta volver a pagar la representación. Si cambia el comportamiento descrito, publicá el texto nuevo y su representación de manera coordinada para evitar que una búsqueda recupere la descripción anterior y muestre la nueva.

Pensá cómo lo explicaría una persona que administra la biblioteca. «Edité la ficha, la vista previa está aprobada y todavía se está preparando la búsqueda». Son tres momentos que el panel editorial puede distinguir. Un proceso de fondo puede tomar la revisión pendiente, calcular su vector y escribirlo únicamente si la revisión de partida sigue vigente. Es la misma condición de concurrencia que probaste con dos editoras. Si llegó una corrección mientras se calculaba, descartá la salida atrasada y volvé a procesar la revisión actual. La publicación anterior puede seguir visible mientras tanto, salvo que se haya retirado por un motivo que exige ocultarla enseguida.

Para el próximo ejercicio vamos a usar `text-embedding-3-small` mediante la API de OpenAI y su longitud predeterminada de 1536 coordenadas. La guía de embeddings explica que este modelo también permite pedir una dimensión menor. Eso obliga a configurar el índice con la misma cantidad y repetir la decisión en cada consulta. Dos modelos que devuelven 1536 números pueden ubicar conceptos de maneras incompatibles. Comprobar la longitud detecta una parte de los errores. Guardar y verificar la identidad del modelo y la preparación de los textos cubre otra.

Si en el capítulo anterior probaste modelos locales, podés adaptar esa experiencia a la misma arquitectura. Generá los vectores del catálogo y de las preguntas con el modelo elegido siguiendo sus instrucciones para documentos y consultas. Algunos modelos esperan prefijos diferentes según la tarea. Creá un campo y un índice separados para la prueba, incluso cuando la dimensión coincida. Volvé a evaluar las consignas en castellano y compará tiempo, costo y calidad. Recién después decidí qué versión queda activa. Conservar el índice anterior durante la transición permite volver atrás si aparece una regresión.

También importa dónde viajan los datos. En el ejemplo remoto salen hacia un proveedor tanto los textos editoriales como la frase de búsqueda. Una persona puede pegar un brief con nombres, datos de clientes o un plan de lanzamiento confidencial. Empezá con ejemplos ficticios y revisá qué contenido está autorizado a salir antes de conectar información de trabajo. En la interfaz explicá qué parte del brief se usa y ofrecé buscar con una versión resumida que la persona pueda revisar. Si decidís mantener el procesamiento local, verificá por separado dónde viven la base, las trazas y las copias de los documentos. Ejecutar el modelo en tu máquina resuelve solo una parte de ese recorrido.

## 14.7. Construí un índice vectorial en Atlas

Vamos a construir una versión de Lumbre que puedas interrogar desde la terminal. Partimos del proyecto de Node y del archivo de entorno que usaste para el listado alfabético. Agregá una variable `OPENAI_API_KEY` con una clave de proyecto habilitada para generar embeddings. Estas llamadas pueden tener costo. El ejercicio prepara cinco textos en una solicitud y convierte una pregunta en cada búsqueda. Si querés trabajar sin servicios externos, podés completar la práctica local de la última sección con el programa de coseno y reservar la integración para cuando tengas un entorno habilitado.

Usaremos la base `lumbre` y una colección nueva llamada `fichas_demo`. Reservala para estos ejemplos. El script de carga reemplaza los documentos que coinciden con sus cinco identificadores, así que no lo apuntes a un catálogo real. Dos fichas representan controles de la experiencia. Una versión retirada repite palabras de la consulta y una publicación de otra biblioteca describe una solución atractiva. Si cualquiera de ellas aparece al buscar dentro de GIRA, tenemos un defecto que merece prioridad aunque el resto de la lista parezca acertado.

Primero guardá el módulo completo `vectores.mjs`. Centraliza la elección del modelo, la longitud y la llamada al servicio para que la carga y la búsqueda usen la misma configuración. La entrada es una lista de textos. La respuesta incluye un índice de posición por elemento y lo usamos para mantener la correspondencia entre cada ficha y su vector. El programa interrumpe la operación ante una respuesta incompleta. Eso evita un error silencioso bastante incómodo de depurar, que consiste en asignar a cada ficha el vector de la siguiente.

```js
export const modelo = "text-embedding-3-small"
export const dimensiones = 1536
export const indice = "usos_v1"

export async function representar(textos) {
  const key = process.env.OPENAI_API_KEY
  if (!key || !textos.length || textos.some(t => !t.trim())) {
    throw new Error("Revisá la clave y los textos")
  }
  const respuesta = await fetch("https://api.openai.com/v1/embeddings", {
    method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({ model: modelo, input: textos, encoding_format: "float" }),
    signal: AbortSignal.timeout(20000)
  })
  if (!respuesta.ok) throw new Error("Embeddings HTTP " + respuesta.status)
  const { data } = await respuesta.json()
  if (!Array.isArray(data) || data.length !== textos.length) {
    throw new Error("Respuesta incompleta")
  }
  return data.sort((a, b) => a.index - b.index).map((fila, i) => {
    const v = fila.embedding
    if (fila.index !== i || !Array.isArray(v) || v.length !== dimensiones ||
        !v.every(Number.isFinite) || Math.hypot(...v) === 0) {
      throw new Error("Vector inválido en la posición " + i)
    }
    return v
  })
}
```

El archivo siguiente se llama `preparar.mjs`. Leé primero los ejemplos editoriales. El cuadro de confirmación obliga a decidir, el mensaje breve desaparece y el aviso persistente deja seguir. Como vamos a estudiar el comportamiento con una sola plataforma, fijamos web en la construcción de todas las fichas. La variable `bloquea` expresa una propiedad revisada a mano. El último campo guarda una limitación que vamos a mostrar en pantalla. En esta versión elegimos calcular el vector solo con el nombre, el título y el uso. Anotá esa decisión para probar otra plantilla en una segunda vuelta.

```js
import { MongoClient } from "mongodb"
import { representar, modelo, dimensiones, indice } from "./vectores.mjs"

const datos = [
  ["aviso", "gira", "publicado", "PersistentNotice", "Aviso persistente",
    "Sin señal, una franja fija deja seguir editando el carrito.", false,
    "No guarda cambios sin conexión."],
  ["dialogo", "gira", "publicado", "ConfirmDialog", "Confirmación",
    "Interrumpe el pedido y exige confirmar antes de descartar el carrito.", true,
    "No permite editar mientras está abierto."],
  ["breve", "gira", "publicado", "Toast", "Mensaje breve",
    "Confirma que se agregó un producto y desaparece en segundos.", false,
    "No indica una condición persistente."],
  ["viejo", "gira", "retirado", "OfflineBar", "Barra anterior",
    "Permite seguir armando el pedido sin señal.", false,
    "Versión retirada."],
  ["otra", "club", "publicado", "ClubNotice", "Aviso del club",
    "Deja continuar la tarea mientras dure la pérdida de conexión.", false,
    "Uso interno del club."]
]
const documentos = datos.map(([_id, biblioteca, estado, nombre, titulo, uso,
  bloquea, limite]) => ({
  _id, biblioteca, estado, nombre, titulo, uso, bloquea, limite,
  plataforma: "web", revision: 1, modelo, plantilla: 1
}))
const uri = process.env.MONGODB_URI
if (!uri) throw new Error("Falta MONGODB_URI")
const cliente = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 })
try {
  await cliente.connect()
  const c = cliente.db("lumbre").collection("fichas_demo")
  const vectores = await representar(documentos.map(d =>
    [d.nombre, d.titulo, d.uso].join("\n")
  ))
  await c.bulkWrite(documentos.map((d, i) => ({
    replaceOne: {
      filter: { _id: d._id },
      replacement: { ...d, vector: vectores[i] },
      upsert: true
    }
  })))
  if (!(await c.listSearchIndexes(indice).toArray()).length) {
    await c.createSearchIndex({
      name: indice,
      type: "vectorSearch",
      definition: { fields: [
        { type: "vector", path: "vector", numDimensions: dimensiones,
          similarity: "cosine" },
        ...["biblioteca", "plataforma", "estado", "bloquea", "modelo", "plantilla"]
          .map(path => ({ type: "filter", path }))
      ] }
    })
  }
  console.log("Documentos preparados", documentos.length)
  console.log(await c.listSearchIndexes(indice).toArray())
} finally {
  await cliente.close()
}
```

Ejecutá `node --env-file=.env preparar.mjs`. El controlador agrupa las escrituras con `bulkWrite` y reemplaza por identidad. El lote reduce intercambios con la base, aunque una interrupción puede dejar solo una parte aplicada. En este conjunto de prueba podés repetir la preparación para reponer los documentos conocidos. Eso vuelve a generar los embeddings y puede volver a generar cargos. Si lo llevás a un catálogo de miles de fichas, registrá cuáles tuvieron éxito y reintentá solo las que faltan usando la huella del contenido que discutimos antes.

Prestá atención a los dos sentidos de la palabra índice. En el listado alfabético usamos `createIndex` para ordenar claves. Acá llamamos a `createSearchIndex` con tipo `vectorSearch` y una definición que declara dónde leer las coordenadas, cuántas esperar y cómo compararlas. Los campos marcados como filtros permiten acotar la consulta dentro de la propia etapa vectorial. Si más adelante agregás un filtro por idioma, vas a necesitar datos de idioma y una definición de índice que lo contemple. Sumá esa dependencia al trabajo de diseño cada vez que dibujes un selector nuevo.

Crear el índice inicia un trabajo que puede demorar. Abrí el panel de índices de búsqueda en Atlas y esperá a que la definición esté lista para consultas. La lista que imprime el programa también permite revisar el nombre y el estado. Si el entorno no da permisos para administrar índices desde el controlador, podés pedir a quien gestiona el proyecto que cree el índice vectorial en la colección indicada con el nombre `usos_v1` y el contenido del objeto `definition` ya expandido como JSON. Para obtener ese JSON podés asignar el objeto de configuración a una variable e imprimir `JSON.stringify(configuracion.definition, null, 2)` antes de la llamada de creación.

El script solo comprueba si el nombre ya existe. Si lo corrés de nuevo después de modificar la dimensión o los filtros, el índice existente conservará su definición. Para un ensayo distinto elegí otro nombre y verificá que la consulta use el nuevo índice. Ante una lista vacía, comprobá por separado que los cinco documentos estén presentes, que el vector sea un arreglo de la longitud esperada, que el nombre y la ruta coincidan y que el índice haya incorporado las escrituras. Una consulta que todavía no ve la última carga no alcanza para concluir que la biblioteca carece de soluciones.

## 14.8. Devolver resultados que la interfaz pueda defender

**Figura 66 · La lista que vuelve a React**

![Una lista vacía debe distinguirse de una consulta fallida.](graficos/66.svg)

Una lista vacía debe distinguirse de una consulta fallida.

Guardá el último programa de la integración como `consultar.mjs` en la misma carpeta. Lo vamos a ejecutar con una frase entre comillas. La biblioteca y la plataforma se fijan en el servidor para esta demostración de un único catálogo. La condición de seguir editando también queda fija porque estamos probando esa consigna concreta. En una aplicación con varias organizaciones, el servidor determinaría las bibliotecas permitidas a partir de la sesión y comprobaría la selección contra ellas. La frase escrita por la persona tiene una sola función aquí, producir el vector de consulta.

```js
import { MongoClient } from "mongodb"
import { representar, modelo, indice } from "./vectores.mjs"

const frase = process.argv.slice(2).join(" ").trim()
if (!frase || frase.length > 500) throw new Error("Usá entre 1 y 500 caracteres")
const uri = process.env.MONGODB_URI
if (!uri) throw new Error("Falta MONGODB_URI")
const cliente = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 })
try {
  await cliente.connect()
  const c = cliente.db("lumbre").collection("fichas_demo")
  const [queryVector] = await representar([frase])
  const filtro = {
    biblioteca: "gira", plataforma: "web", estado: "publicado",
    bloquea: false, modelo, plantilla: 1
  }
  const resultados = await c.aggregate([
    { $vectorSearch: {
      index: indice, path: "vector", queryVector,
      filter: filtro, exact: true, limit: 3
    } },
    { $match: filtro },
    { $project: {
      nombre: 1, titulo: 1, uso: 1, limite: 1, revision: 1,
      puntaje: { $meta: "vectorSearchScore" }
    } }
  ], { maxTimeMS: 5000 }).toArray()
  console.table(resultados)
} finally {
  await cliente.close()
}
```

Ejecutá `node --env-file=.env consultar.mjs "Me quedé sin señal y quiero seguir eligiendo productos"`. La operación `aggregate` recibe una secuencia de etapas. La primera, `$vectorSearch`, busca vecinos del vector de la pregunta dentro de las condiciones que le pasaste. La siguiente comprueba las condiciones en los documentos recuperados. La última proyecta una respuesta pequeña y agrega el puntaje a partir de los metadatos de búsqueda. Ese puntaje resulta útil para observar el experimento en la terminal. Cuando prepares la respuesta pública de la interfaz podés quitarlo junto con cualquier detalle interno que no aporte a la decisión.

Con las cinco fichas cargadas y el índice actualizado deberían quedar dos candidatas, `aviso` y `breve`. La versión retirada, el aviso del club y el diálogo incumplen al menos una condición. El límite de tres establece un máximo. El orden de las dos elegibles es el resultado que querés evaluar, así que registralo aunque te sorprenda. Si la primera es el mensaje breve, ya sabés que las restricciones funcionaron y que queda trabajo en la representación del uso o en la manera de ordenar. Si aparece el diálogo, revisá primero el filtro y el tipo del campo que guardaste.

¿Por qué verificamos dos veces algunas condiciones? Imaginá que el catálogo tiene cien fichas del club y dos de GIRA. Si recuperás primero los tres vecinos globales y después descartás los del club, podés quedarte sin resultados aunque las dos fichas de GIRA sean útiles. Aplicar las condiciones durante la búsqueda evita esa pérdida. La segunda comprobación sirve para descartar documentos cuyo estado actual ya cambió respecto de lo que reflejaba el índice. Ante permisos cambiantes también necesitás consultar la autoridad vigente antes de entregar contenido sensible y volver a validar al abrir o copiar. Una comprobación posterior puede reducir el número de filas y la interfaz debe tolerarlo.

Con `exact: true` pedimos una búsqueda exhaustiva de vecinos sobre los vectores indexados que participan en la consulta. En una colección chica podés usarla para construir una referencia. Cuando el volumen crece conviene ensayar una búsqueda aproximada, que puede explorar una parte del espacio para ganar tiempo a cambio de perder algún vecino. Una estructura habitual conecta vectores cercanos en un grafo con varios niveles. En los niveles superiores permite dar saltos grandes y en los inferiores afina la exploración alrededor de la consulta. Ese método se conoce por la sigla HNSW.

Para experimentar con la búsqueda aproximada, reemplazá `exact: true` por `numCandidates: 60` y mantené el límite de tres. Ese número define un parámetro de exploración y acá sirve para practicar la sintaxis. Con cinco documentos no vas a poder elegir un buen valor para producción. En una muestra grande probá varios valores, mantené los filtros y la consulta constantes y medí cuántos vecinos de la referencia aparecen. Si la consulta exacta devuelve cinco identificadores y la aproximada recupera cuatro de esos cinco, el solapamiento respecto de la referencia es de cuatro quintos. Usá la cantidad efectivamente recuperada por la exacta como denominador y tratá aparte los conjuntos vacíos.

Podrías lograr coincidencia perfecta entre ambos métodos y seguir recomendando el mensaje breve. La comparación con la búsqueda exacta evalúa cuánto perdiste al acelerar la exploración. La comparación con las elecciones válidas que definió el equipo evalúa si esa geometría te sirve para diseñar. Mantené los dos resultados en columnas separadas de tu registro de pruebas. Agregá el tiempo total que experimenta la persona, incluyendo la generación del vector, porque reducir diez milisegundos en la base tiene poco impacto si la espera principal ocurre en otro servicio.

Pasá ahora a React. Un error frecuente consiste en guardar solo un arreglo de resultados y deducir que un arreglo vacío significa que nada coincide. Antes de iniciar la búsqueda también tenés un arreglo vacío. Si el servicio se corta y limpiás el arreglo, otra vez aparece vacío. El siguiente fragmento parcial propone una unión discriminada de TypeScript, una forma de indicar con una etiqueta qué datos existen en cada estado. La pantalla puede leer esa etiqueta para decidir qué acción ofrecer.

```ts
type Tarjeta = {
  _id: string
  nombre: string
  titulo: string
  uso: string
  limite: string
  revision: number
}

type Vista =
  | { tipo: "inicio" }
  | { tipo: "buscando", frase: string, intento: number }
  | { tipo: "lista", frase: string, filas: Tarjeta[] }
  | { tipo: "vacia", frase: string }
  | { tipo: "error", frase: string, reintentable: boolean }
```

Si cada cambio dispara una consulta, guardá el número del intento más reciente y descartá respuestas que correspondan a intentos anteriores. Podés además cancelar solicitudes pendientes con `AbortController`. El caso que vale probar es una primera respuesta lenta que llega después de una corrección rápida. Al escribir «sin señal» y enseguida «sin stock», la segunda frase debe seguir acompañada por su propia lista. Anunciá el cambio de cantidad en una región de estado accesible sin desplazar el foco del campo. Mantené la jerarquía de título, ejemplo y límite incluso si la miniatura tarda en cargar. Son detalles que terminan de conectar la consulta con el criterio de aceptación que escribiste al principio.

## 14.9. Laboratorio de búsqueda y decisiones de publicación

Reservá una sesión para defender la primera versión de Lumbre frente a una persona de diseño y otra de desarrollo. Tu objetivo es mostrar qué puede garantizar el catálogo cuando alguien llega con un problema de interacción. Vas a trabajar con una referencia que puedas calcular a mano, una prueba de comportamiento con datos ficticios y una revisión de la tarjeta. Si tenés acceso a Atlas podés agregar la ejecución remota para obtener evidencia del orden real. Conservá por separado los resultados simulados y los que observes.

### Una referencia que puedas explicar sin abrir la consola

En una hoja trazá dos ejes. Esta vez el horizontal representa cuánto importa que la señal permanezca visible y el vertical cuánto importa que desaparezca pronto. Estamos simplificando una propiedad en dos preferencias para que sea fácil inspeccionar el ángulo. El aviso persistente apunta a uno y cero. El mensaje breve apunta a cero y uno. La primera consigna asigna cuatro al primer eje y tres al segundo. La segunda invierte esos valores. Dibujá las dos direcciones antes de correr nada y escribí arriba de cada una qué pieza debería ganar.

Recuperá el archivo `vecinos.ts`. Al final, después de las pruebas originales, agregá el siguiente fragmento parcial y ejecutá otra vez el mismo comando. La ficha retirada se alinea exactamente con la primera consulta. La del club se alinea con la segunda. Esto te permite detectar si alguien elimina un filtro durante una refactorización, que es un cambio en la organización interna del código con el que se pretende conservar su comportamiento.

```ts
const ensayo: Candidata[] = [
  { id: "aviso", biblioteca: "gira", estado: "publicado", vector: [1, 0] },
  { id: "breve", biblioteca: "gira", estado: "publicado", vector: [0, 1] },
  { id: "viejo", biblioteca: "gira", estado: "retirado", vector: [4, 3] },
  { id: "otra", biblioteca: "club", estado: "publicado", vector: [3, 4] }
]
const fija = buscar([4, 3], ensayo, "gira")
const efimera = buscar([3, 4], ensayo, "gira")
exigir(fija.map(f => f.id).join(",") === "aviso,breve")
exigir(efimera.map(f => f.id).join(",") === "breve,aviso")
console.log(fija, efimera)
```

Las dos listas tienen los mismos identificadores elegibles y cambia el orden. En ambos casos los puntajes crudos son cuatro quintos y tres quintos. Si querés comprobar que la prueba protege algo, cambiá temporalmente la condición de estado en el filtro por una que acepte también fichas retiradas. La primera prueba que depende de esa regla debería fallar. Reponé la condición y verificá que el programa complete la ejecución. Ese ida y vuelta te permite presentar evidencia de una propiedad concreta incluso si no conectaste ningún modelo.

Ahora anotá una limitación del ensayo. Elegiste las coordenadas después de entender la tarea. El modelo real tiene que producirlas a partir de una frase que puede usar palabras imprevistas. El ejercicio verifica el cálculo y la política de selección. Para evaluar la interpretación del lenguaje necesitás entradas independientes del diseño de los vectores. Esta diferencia justifica el paso siguiente.

### Tres consignas para contrastar con una persona

Prepará tres papeles y dáselos de a uno a alguien que no haya leído las fichas. En el primero escribí «El teléfono pierde señal en el supermercado y quiero seguir cambiando las cantidades hasta que vuelva». En el segundo, «Agregué una lata de tomate y quiero una confirmación que se vaya sola». En el último, «Necesito que el carrito se sincronice entre dos teléfonos sin internet». Pedile que escriba su propia consulta y que explique qué tendría que ver para confiar en el resultado. Dejale disponible la opción de declarar que ninguna pieza alcanza.

Para la primera consigna esperamos el aviso persistente y para la segunda el mensaje breve. La tercera pide una capacidad de sincronización que ninguna de las dos fichas documenta. Es muy probable que una búsqueda por cercanía igual devuelva vecinos. Si mostraste los resultados como «Soluciones recomendadas» y la persona elige una pieza para resolver la sincronización, revisá la promesa del encabezado. Podés ensayar «Piezas relacionadas» y hacer visible el límite de cada ficha. Registrá si la persona distingue el comportamiento de la interfaz de la capacidad técnica que falta.

Si tenés la integración, ejecutá las tres frases con `consultar.mjs` y guardá los identificadores en orden junto con el modelo, la plantilla y la fecha del ensayo. Después probá las reformulaciones de la persona invitada. El programa conserva el requisito de permitir seguir editando. Si querés ensayar la confirmación obligatoria de una acción destructiva, quitá esa condición del filtro en una copia de la consulta y anotá el cambio. Vas a tener un universo elegible distinto y ya no corresponde comparar los dos órdenes como si midieran únicamente un cambio de modelo.

Anotá en qué segundo se toma cada decisión y qué frase o elemento de la imagen la motiva. Si la persona mira el color amarillo y concluye que el aviso dura para siempre, probá una captura en escala de grises junto con una etiqueta de duración. Si confunde el título funcional con el identificador que tiene que importar, cambiá el tratamiento tipográfico del nombre técnico y acercale la acción de copiar. Tu evidencia puede señalar un problema de expresión visual aunque el primer resultado sea exactamente el esperado.

### Una prueba de espera con la misma consigna

En una copia del prototipo, prepará dos promesas que representen consultas con distintas demoras. A la primera asignale dos segundos y a la segunda medio segundo. Lanzá la búsqueda de pérdida de señal y, un instante después, la de confirmación breve. Mientras esperás, ensayá qué pasa con el espacio de la vista previa. Si al llegar la imagen se mueve el botón que la persona estaba por tocar, reservá desde el principio el espacio que corresponde a la proporción de la captura. La estabilidad de la pantalla también forma parte de encontrar bien una pieza.

Repetí la secuencia con el teclado y dejá el foco sobre el campo. Cuando termine la segunda consulta, escuchá si el lector de pantalla anuncia una sola actualización útil. Cuando termine la primera, comprobá que siga visible el mensaje breve y que tampoco se anuncie el resultado descartado. Podés retirar las animaciones durante esta prueba para concentrarte en el orden de los eventos. Documentá las dos duraciones como demoras artificiales. El valor de la prueba está en poder reproducir una condición que, con una red rápida, tal vez aparezca una vez cada cien intentos y te cueste explicar en una reunión.

### Desafío de mantenimiento

El equipo de GIRA acaba de retirar la versión web del aviso persistente. Una diseñadora dejó abierta una pestaña con la lista de ayer y hoy quiere copiar la pieza. Al mismo tiempo se está preparando una revisión nueva que todavía no aprobó el equipo de accesibilidad. Diseñá qué ve la persona, qué consulta hace el servidor y qué pasa con el enlace guardado en favoritos. Sumá una condición incómoda. La biblioteca del club mantiene un aviso casi idéntico y su documentación está restringida a integrantes del club.

Intentá resolverlo antes de leer la propuesta. Escribí el texto del botón, el mensaje del estado y el valor que usarías para identificar la revisión abierta. Después preguntate qué pasa si la red se corta justo cuando la persona intenta copiar. Esa última prueba suele revelar si el flujo considera la información de ayer como una sugerencia o como una autorización vigente para una operación de hoy.

Una solución posible envía al servidor el identificador y el número de revisión visibles al presionar «Verificar y copiar». El servidor obtiene el ámbito desde la sesión y consulta el documento actual con ese ámbito, la plataforma, el estado publicado y la revisión solicitada. Si coincide, devuelve el dato de instalación autorizado. Si dejó de coincidir, verifica qué puede informar dentro de la misma biblioteca. Cuando la política permite mostrar el historial, el favorito puede abrir una explicación de retiro sin ofrecer una copia nueva. Cuando el acceso ya no corresponde, una respuesta general de indisponibilidad evita revelar la existencia de documentación ajena.

La revisión pendiente permanece fuera del conjunto publicado y el aviso del club queda fuera del ámbito permitido. Si se interrumpe la red, conservá la frase y ofrecé volver a verificar. Una pantalla que ya mostró información no puede quitarle a la persona el conocimiento de lo que vio. Este flujo protege la entrega de datos nuevos y la vigencia de la acción que controla Lumbre. Si el equipo necesita impedir el uso de un paquete retirado dentro de una compilación, tendrá que añadir un control en esa etapa de desarrollo.

### Qué llevás a tu portfolio

Prepará una página con la frase inicial, el recorte de la pantalla que ocultaba el contexto y la nueva vista previa con el total visible. Al lado incluí una ficha anotada que explique por qué la plataforma se filtra y el uso se compara por similitud. Mostrá la prueba de la versión retirada, una consulta que haya fallado y la decisión que tomaste después de observarla. Si solo hiciste la parte local, escribí con claridad que las coordenadas son manuales. Si hiciste sesiones con personas, informá la cantidad y el criterio de éxito sin transformar una muestra pequeña en una promesa general.

Queda una pregunta interesante para la próxima etapa. Una vez que Lumbre encuentra las fichas correctas, alguien va a pedirle que explique por qué una de ellas sirve en su recorrido y qué evidencia respalda esa elección. Encontrar dos documentos cercanos todavía deja abierto qué pasajes conviene leer, cómo resolver diferencias entre versiones y cuándo conviene admitir que falta una respuesta. En el próximo capítulo vamos a construir ese recorrido desde la búsqueda hasta una explicación que la persona pueda comprobar.

## Lecturas para profundizar

- [Modelado de datos en MongoDB](https://www.mongodb.com/docs/manual/data-modeling/) para revisar qué datos conviene agrupar según la tarea.
- [Restricciones en PostgreSQL](https://www.postgresql.org/docs/current/ddl-constraints.html) para practicar claves y reglas de integridad.
- [Índices con el controlador de MongoDB para Node.js](https://www.mongodb.com/docs/drivers/node/current/indexes/) para comparar índices comunes y de búsqueda.
- [Embeddings de OpenAI](https://developers.openai.com/api/docs/guides/embeddings) para estudiar la entrada y las dimensiones de salida.
- [Definición de índices vectoriales](https://www.mongodb.com/docs/vector-search/indexes/vector-search-type/) para revisar los campos de la definición en Atlas.
- [Consultas de vecinos en MongoDB Vector Search](https://www.mongodb.com/docs/vector-search/query/aggregation-stages/vector-search-stage/) para profundizar en búsquedas exactas y aproximadas.
