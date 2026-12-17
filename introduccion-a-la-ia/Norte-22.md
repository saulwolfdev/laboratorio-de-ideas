# Capítulo 22. ¿Quién va a poder ver esto?

## 22.1. La captura que nadie quería compartir

Sol está preparando una devolución para el equipo de GIRA. Tiene abierto Lumbre, el asistente que recomienda componentes del sistema de diseño a partir de un pedido de producto. Acaba de comparar dos maneras de mostrar que una entrega se demoró. Le interesa guardar la segunda, que conserva el horario prometido y muestra debajo una nueva estimación. En la esquina superior derecha encuentra un botón que dice «Guardar». Lo toca y aparece una animación preciosa. Un tilde verde se dibuja de izquierda a derecha y enseguida se desvanece. Sol se queda quieta. Después mira a la investigadora y le pregunta si los demás ya pueden ver la captura.

En la prueba, todos los datos son inventados. La imagen que Sol pegó para explicar el problema incluye un domicilio, un teléfono y una nota sobre cómo entrar al edificio. La diseñadora sabe que en un proyecto real tendría que cuidar esa información. También sabe que otras veces usó el mismo botón para guardar algo privado. Cuando le pedís que te muestre dónde buscaría la captura, abre su historial personal. La encontrás en una colección compartida con el equipo de operaciones. El tilde decía la verdad sobre el resultado técnico y dejaba abierta la única pregunta que importaba en ese momento.

Seguí la mirada de Sol un poco antes. El encabezado de la pantalla decía «Mis consultas». El avatar era el suyo. En la columna izquierda había una lista de conversaciones recientes que reconocía como propias. La única señal del destino compartido era un pequeño símbolo junto al nombre de una carpeta, lejos del botón. Si trabajás en diseño gráfico, seguramente ya viste una forma de intervenir. La proximidad organiza relaciones. Un destino ubicado al lado de la acción se interpreta como parte de su significado. El mismo destino en una barra lateral parece información sobre dónde estás parado.

Si venís de producto, quizás te llame la atención otra cosa. ¿Para qué se incluye la captura cuando alguien guarda una recomendación? Sol quería conservar un criterio de diseño. Una ficha con el nombre del componente, la versión y una explicación breve habría alcanzado. Si desarrollás la interfaz, abrí el objeto que viaja al tocar el botón. En nuestra historia, el controlador reutiliza el objeto de conversación entero porque ya contiene todo lo que hace falta para reconstruir la vista. Ahí se encuentran tres decisiones que probablemente se tomaron en reuniones distintas. Para resolver el problema tenés que volver a juntarlas.

Tomemos una medida de partida. En una ronda ficticia de ocho sesiones, siete participantes guardaron una recomendación sin pedir ayuda. Antes de recibir información del equipo, apenas tres pudieron anticipar correctamente quién la vería y qué incluía. Entre los cinco restantes, dos pensaron que el destino era privado y tres esperaban que la imagen quedara afuera. Conservá los números absolutos. Con ocho personas podés descubrir interpretaciones que merecen una revisión urgente. Todavía sabés poco sobre la frecuencia de esas interpretaciones en toda la población que va a usar Lumbre.

Para la próxima ronda escribí la consigna de otra manera. Pedile a cada participante que deje una recomendación disponible para una compañera de operaciones y que conserve la captura únicamente en su consulta. Antes de ejecutar la acción, preguntale qué espera que ocurra. Una vez terminada, dale la oportunidad de verificar el resultado desde una segunda cuenta de prueba. Registrá la predicción, la operación realizada y lo que esa cuenta efectivamente puede consultar. Si alguien acierta por casualidad después de dudar entre dos destinos, anotá la duda. Vas a necesitar esa observación para decidir si la solución funciona en una jornada con interrupciones.

El caso agrega una dificultad propia de trabajar con modelos generativos. Aunque quites el archivo adjunto, la explicación que propone Lumbre puede reproducir parte del domicilio porque lo vio al interpretar la captura. También puede aparecer en el título que resume la conversación o en una descripción alternativa pensada para quien usa un lector de pantalla. Revisar los archivos enviados cubre una parte del recorrido. Para entender qué salió de la consulta privada tenés que tratar los contenidos derivados con el mismo cuidado que los originales hasta que sepas cómo se construyeron.

En este capítulo vamos a cambiar el contrato del producto. Guardar en privado va a conservar una selección en el espacio personal. Agregar a una colección compartida va a crear una ficha acotada con datos del catálogo que el grupo ya puede consultar. La primera versión va a dejar afuera los comentarios libres. Es una renuncia concreta. Sol va a perder la posibilidad de transmitir algunos matices con un solo gesto. A cambio, puede saber con precisión qué comparte. Más adelante vas a estudiar cómo decidir si vale la pena recuperar esa capacidad.

Antes de abrir el editor, probá formular una promesa que puedas comprobar desde ambas cuentas. La que nos va a guiar dice que una persona habilitada puede agregar una ficha de catálogo a una colección determinada, después de revisar su contenido y su audiencia, mientras la decisión siga vigente. Cada sustantivo de esa oración exige una definición técnica. Cada verbo requiere una señal que Sol pueda reconocer. Incluso el tiempo verbal importa cuando una pestaña puede quedar abierta toda la tarde.

## 22.2. Dibujá el recorrido de un dato

**Figura 88 · Viaje de una captura**

![Reducir lo que se comparte empieza por la selección que ofrece la pantalla.](graficos/88.svg)

Reducir lo que se comparte empieza por la selección que ofrece la pantalla.

Arrancá con una hoja y elegí un dato que te incomodaría encontrar fuera de contexto. En nuestro ejemplo va a ser la nota de acceso al edificio. Escribí dónde nace, qué parte del sistema la recibe, para qué la necesita y cuándo puede desaparecer. Hacé una segunda pasada preguntando qué copias o transformaciones podrían sobrevivir. Si alguna flecha termina en «la IA», abrila. Quizás haya un servicio que extrae texto de la captura, otro que genera una representación numérica para buscar documentos y un tercero que redacta la recomendación. Cada servicio puede tener condiciones de acceso y conservación distintas.

Este ejercicio se llama inventario de datos cuando lo hacés de forma sistemática. Para que te sirva durante el diseño, agregale una columna mental a cada paso. Preguntate qué perdería la persona si eliminás ese dato antes de llegar ahí. El nombre de la calle podría ser útil para ubicar un problema en un mapa. Para elegir entre dos componentes de demora alcanza con saber que hay una dirección extensa y una indicación adicional. En la maqueta podés reemplazar el texto por una muestra ficticia de longitud comparable. Conservás la dificultad tipográfica que necesitabas observar y evitás distribuir un domicilio real.

El momento en que hacés el reemplazo cambia el resultado. Si el navegador envía la captura completa para que un servicio remoto detecte y tape los datos, ese servicio ya recibió el original. Si ofrecés un recorte local antes de subirla, la persona puede excluir el encabezado completo. Para que esa promesa sea cierta, el archivo que se transmite tiene que contener únicamente el resultado recortado. Una máscara dibujada en la pantalla puede dejar el archivo intacto. Probá el flujo con una imagen ficticia, abrí el archivo recibido en el entorno de prueba y compará sus dimensiones y contenido con la vista previa.

Pensá ahora en dos versiones del mismo recorte. En una, el texto está convertido en píxeles. En la otra, la persona subió un documento que conserva capas editables y una descripción de la imagen. El equipo puede elegir aceptar solamente un formato que sepa procesar y explicar esa restricción junto al selector de archivos. Una limitación bien ubicada evita que Sol invierta diez minutos en preparar algo que después va a tener que rehacer. También te obliga a ofrecer una forma accesible de describir el problema sin subir una imagen, por ejemplo mediante campos para el estado, la longitud del texto y el espacio disponible.

A esa práctica de pedir, usar y conservar lo indispensable para una finalidad concreta se la suele llamar minimización. Aplicala también a la consulta que enviás al modelo. Para recomendar un patrón de estado, Lumbre puede trabajar con un resumen armado a partir de opciones elegidas por la persona. El resumen diría que hay una entrega demorada, que existe un horario anterior y que la próxima estimación todavía puede cambiar. Desde diseño podés ofrecer una previsualización editable de esos hechos. Desde ingeniería podés construir el pedido con campos enumerados y valores acotados. Ambas decisiones reducen la distancia entre lo que la interfaz anuncia y lo que el servicio recibe.

Queda la pregunta de quién opera cada servicio. Una frontera de confianza es el punto donde pasás a depender de otra identidad, otra política o un entorno administrado por alguien distinto. Hay una entre el navegador y tu servidor, aunque ambos tengan el mismo logotipo. Hay otra cuando el servidor de Lumbre consulta a un proveedor externo. También puede haberla dentro de tu organización si el equipo que administra las métricas tiene acceso a datos que el equipo de investigación prometió reservar. Ubicar estas fronteras te ayuda a formular preguntas específicas sobre acceso, retención, uso posterior y eliminación.

En GIRA, imaginá que compras aprobó un proveedor para procesar textos de catálogo, pero el equipo todavía está revisando qué puede hacer con imágenes de investigación. Podés ofrecer un recorrido que funcione con el catálogo y dejar el análisis de capturas deshabilitado para ese proyecto. La pantalla debería explicar qué entrada sigue disponible y qué resultado permite conseguir. No alcanza con agregar una casilla para que Sol acepte un tratamiento que el proyecto no habilitó. La decisión institucional y la elección de quien usa la herramienta responden a preguntas diferentes.

Al terminar el inventario, volvé a la nota del edificio. En el recorrido reducido nunca salió del dispositivo. En una consulta autorizada que sí admite imágenes, tal vez siga presente en el archivo privado y en una respuesta derivada. Asignale a cada copia una persona responsable, una condición de eliminación y una forma de comprobarla. Incluí los trabajos pendientes y los respaldos en la conversación con infraestructura. Si una restauración puede volver a poner en circulación contenido retirado, necesitás un procedimiento para reaplicar las bajas antes de reabrir el acceso. Recién con ese mapa vas a poder escribir un mensaje honesto para «Eliminar consulta».

## 22.3. De quién es el espacio que estás viendo

Sol trabaja para dos organizaciones. Durante la mañana compara componentes de GIRA y por la tarde diseña el seguimiento de cuotas de Fraternity App. Las dos tienen una colección llamada «Estados pendientes». Si la interfaz conserva el mismo color y la misma posición para ambas, es fácil confundirlas. Una solución gráfica razonable combina el nombre de la organización, un identificador visual reconocible y el nombre de la colección cerca de la ficha. Cuando achicás el ancho de pantalla, protegé el nombre que permite distinguirlas. Truncar justo esa parte devuelve el problema que querías resolver.

Ahora imaginá que la identidad visual resulta impecable y, sin embargo, al cambiar de organización aparece durante medio segundo una recomendación de la anterior. Puede ser una respuesta que llegó tarde. El componente de React conservó una petición en curso y escribió el resultado cuando el árbol ya mostraba otro proyecto. Puede ser también una entrada de caché reutilizada porque ambos pedidos contenían las palabras «estados pendientes». Una caché guarda resultados anteriores para evitar trabajo repetido. Si dos situaciones distintas reciben la misma clave, el ahorro puede costarte la separación entre espacios.

La separación que buscamos se suele llamar aislamiento entre organizaciones o inquilinos. Un inquilino es una unidad que comparte infraestructura con otras y conserva su propio ámbito de datos y permisos. Para Lumbre vamos a distinguir organización, proyecto y colección. Una cuenta puede pertenecer a varias organizaciones y tener derechos diferentes dentro de cada una. Además, una colección puede restringirse a un grupo dentro del proyecto. La pertenencia a GIRA, por sí sola, alcanza para muy pocas decisiones.

Autenticar es establecer con qué identidad estás tratando. Autorizar es resolver si esa identidad puede realizar cierta operación sobre un recurso concreto en las condiciones actuales. El servidor obtiene la identidad de una sesión verificada. La selección del navegador expresa qué proyecto se desea abrir. Con esas dos piezas el servidor consulta la pertenencia vigente y decide si puede entregar los datos solicitados. Si falta una pieza o el servicio de permisos está indisponible, la operación protegida queda sin ejecutar. Para producto conviene diferenciar una interrupción temporal de una restricción estable cuando se pueda hacer sin revelar información reservada.

La guía de autorización de OWASP, una comunidad dedicada a la seguridad de aplicaciones, recomienda verificar el acceso en cada pedido y otorgar únicamente los privilegios necesarios. Traducilo a la ficha de Sol. Puede leer una norma del catálogo, comentar en su espacio personal y agregar fichas a una colección de operaciones. Ninguna de esas relaciones implica que pueda editar la norma original o cambiar quién integra operaciones. Si mañana deja de colaborar con ese grupo, el próximo pedido debe reconocer el cambio aunque el navegador todavía muestre el botón anterior.

Con MongoDB podés expresar parte del alcance en el filtro de la consulta. Este fragmento parcial supone un servicio que ya verificó la sesión y calculó el conjunto vigente de catálogos habilitados para la lectura en ese proyecto. La proyección indica qué campos necesitás recuperar. Usá identificadores ya validados y del tipo que espera tu colección. El ejemplo trabaja con cadenas.

```ts
async function buscarFicha(alcance: AlcanceVerificado, id: string) {
  return componentes.findOne(
    {
      _id: id,
      organizacion: alcance.organizacion,
      proyecto: alcance.proyecto,
      catalogo: { $in: alcance.catalogosLegibles },
      estado: "vigente"
    },
    {
      projection: {
        _id: 1, nombre: 1, version: 1, criterio: 1
      }
    }
  )
}
```

Leé la consulta en voz alta. Pedís una ficha vigente de ese proyecto y esa organización, incluida en alguno de los catálogos habilitados. Del resultado extraés cuatro campos. Si el conjunto de catálogos está vacío, ningún documento satisface esa condición. En un producto con restricciones por documento tendrías que incorporarlas también. Una proyección limita el material que circula, mientras que un filtro restringe qué documentos pueden participar. Necesitás pensar ambas cosas también cuando la respuesta es una cuenta total, una lista de sugerencias o una vista previa.

Para una búsqueda semántica, donde ordenás candidatos según la cercanía de sus representaciones numéricas, llevá las restricciones compatibles al filtro previo de la búsqueda. Si el índice que usás no puede expresar una regla, evaluá separar índices por ámbito o acotar primero el conjunto de otra manera autorizada. Verificá la vigencia de los permisos y de la fuente antes de pasar contenido al modelo. Los cambios en los índices pueden hacerse visibles en otro momento que los cambios del documento original. Descartar una recomendación en React llega demasiado tarde si su texto ya entró en una respuesta generada.

Volvamos a la caché. Una clave puede incluir organización, proyecto, identidad, versión de permisos, versión del catálogo y parámetros de la consulta. Calculala con valores establecidos en el servidor, comprobá el acceso antes de reutilizar el resultado y definí cómo invalidarlo cuando cambie la pertenencia. Quizás el primer lanzamiento pueda prescindir por completo de guardar respuestas privadas entre pedidos. Medí el tiempo que perdés con esa elección. Es más fácil defender una demora adicional de dos décimas de segundo cuando podés compararla con el trabajo que implicaría garantizar una invalidación correcta.

En el navegador, tratá el cambio de espacio como el final de una sesión de trabajo de esa vista. Limpiá resultados, borradores temporales y selecciones que pertenezcan al ámbito anterior según la política del producto. Cancelá las solicitudes pendientes cuando sea posible y descartá respuestas cuya generación de vista haya quedado atrás. Una generación es un número que aumenta con cada cambio, incluso si Sol vuelve al primer proyecto. Eso evita que una respuesta de la primera visita se confunda con una respuesta de la tercera. El servidor sigue siendo responsable de decidir qué se puede leer.

## 22.4. Qué puede decidir el asistente

En una reunión, alguien propone que Lumbre lea el pedido, elija la mejor ficha y la agregue donde corresponda. En la demostración parece cómodo. Para entender el costo, separá los verbos. Leer requiere acceso al material de entrada. Elegir requiere comparar alternativas con evidencia. Agregar cambia un recurso compartido. Resolver dónde corresponde puede exigir conocer un acuerdo de trabajo que se discutió esa misma mañana y todavía no figura en ningún documento. Si aceptás el paquete entero, estás atribuyéndole al sistema capacidades que ni siquiera describiste.

OWASP agrupa bajo el concepto de autonomía excesiva varios problemas que vienen de ofrecer demasiadas funciones, permisos demasiado amplios o demasiado margen para actuar sin revisión. En esta versión de Lumbre, el modelo va a recibir candidatos habilitados para la consulta y va a devolver una propuesta de selección. Un servicio separado prepara la vista previa con datos actuales del catálogo. La acción de agregar vive en un recorrido que requiere una decisión de Sol. Podés cambiar el modelo mañana sin renegociar quién tiene autoridad para modificar la colección.

El material recuperado puede contener frases imperativas. Una guía vieja puede decir que siempre hay que publicar cierto patrón al cerrar una investigación. Es información que quizás sirva para explicar una costumbre del equipo. Como dato documental, carece de autoridad para cambiar los permisos de una sesión. La expresión «inyección de instrucciones» describe el riesgo de que un modelo interprete texto recibido como datos en calidad de órdenes que alteran su comportamiento. Separar claramente las fuentes al construir el pedido ayuda a orientar la lectura. La protección decisiva en este recorrido consiste en que el modelo carece de acceso a la operación de publicación.

Diseñá la salida más chica que resuelva el trabajo. Si hay tres fichas candidatas, alcanza con elegir un identificador de esa lista o expresar que falta evidencia. El servidor puede validar el resultado y reconstruir el nombre, la versión y el criterio desde la fuente habilitada. La explicación libre, si la ofrecés en la consulta privada, sigue un circuito distinto. Este fragmento parcial muestra cómo validar una selección ya decodificada desde JSON. El tipo desconocido obliga a comprobar la forma del valor antes de usarlo.

```ts
type Eleccion = { estado: "sin_evidencia" } |
  { estado: "elegida", id: string }

function interpretar(valor: unknown, candidatos: ReadonlySet<string>): Eleccion {
  if (typeof valor !== "object" || valor === null || Array.isArray(valor)) {
    throw new Error("formato")
  }
  const datos = valor as Record<string, unknown>
  const cantidad = Object.keys(datos).length
  if (datos.estado === "sin_evidencia" && cantidad === 1) {
    return { estado: "sin_evidencia" }
  }
  if (datos.estado === "elegida" && cantidad === 2 &&
      typeof datos.id === "string" && candidatos.has(datos.id)) {
    return { estado: "elegida", id: datos.id }
  }
  throw new Error("eleccion_invalida")
}
```

La distinción entre «sin evidencia» y «elección inválida» tiene consecuencias de diseño. En el primer caso, podés pedir un dato que falta o abrir el catálogo para explorar. En el segundo, hubo un problema para interpretar la salida. Ofrecé recuperar los candidatos disponibles y evitá atribuirle el problema a la calidad del pedido de Sol. Aceptar una selección válida tampoco demuestra que sea una buena recomendación. Para eso vas a necesitar medir qué tan bien responde al criterio de uso, tema que vamos a trabajar en el próximo capítulo.

Considerá además qué ocurre cuando falla una dependencia. Si el modelo demora demasiado, el presupuesto de tiempo puede agotarse y dejar disponible la exploración manual. Si se agota la cuota del proyecto, una respuesta clara puede explicar cuándo volverá a estar disponible la función. Reservá límites de tiempo, tamaño, cantidad de candidatos y número de llamadas por operación. Al fijarlos, mirá cuánto cuesta una consulta habitual y qué tareas quedarían excluidas. Un límite que descarta siempre los documentos de accesibilidad porque son largos introduce un sesgo que el equipo tendría que conocer.

En el recorrido de Sol hay un detalle todavía más delicado. Que operaciones pueda leer la ficha de catálogo no implica que tenga derecho a saber que se está investigando una demora en determinada zona. La selección misma comunica algo. El conjunto de datos compartidos queda acotado y, aun así, hace falta que Sol evalúe si quiere comunicar esa asociación. Ésa es una tarea razonable para la supervisión humana porque depende de intención y contexto. Pedirle que compruebe los permisos internos de una base de datos sería trasladarle una responsabilidad para la que carece de herramientas.

## 22.5. Una decisión que se pueda revisar

**Figura 89 · Una confirmación tiene alcance**

![Una autorización anterior puede perder vigencia si cambia el contenido.](graficos/89.svg)

Una autorización anterior puede perder vigencia si cambia el contenido.

Prepará dos impresiones de la misma pantalla. En la primera, dibujá el componente recomendado con todo el detalle que usarías en una presentación de diseño. Abajo, en cuerpo chico, agregá el nombre de la colección. En la segunda, usá la escala tipográfica más grande para «Agregar a Estados pendientes» y poné debajo «GIRA · Operaciones». El componente aparece más abajo en el tamaño que tendrá dentro de la colección. Mostrá cada hoja durante unos segundos a personas distintas y pediles que cuenten qué estaban a punto de hacer. Escuchá si describen una decisión sobre el componente o una decisión sobre su destino.

El ejercicio revela un problema frecuente en las revisiones. La parte de la pantalla que más nos gusta diseñar puede competir con la parte que requiere atención. Para Sol, la calidad de la elección se discutió en la vista anterior. En este momento necesita reconocer la ficha, entender quién podrá verla y decidir si la agrega. Una miniatura sobria con el nombre y la versión puede darle suficiente continuidad. Si hay diferencias entre la propuesta privada y la ficha compartida, mostrá el contenido final completo. No obligues a calcularlo restando elementos mentalmente.

La palabra «equipo» merece una revisión especial. Puede significar las cuatro personas que participaron de la reunión o las ochenta que integran operaciones. En GIRA vamos a mostrar el nombre del grupo y, si la política permite consultar ese dato, su cantidad actual de integrantes. Supongamos que el acceso de la colección es dinámico. Las personas que se incorporen después al grupo también podrán leer las fichas anteriores. Una línea breve como «También la verán quienes se sumen a Operaciones» cambia la decisión de alguien que tenía en mente un grupo cerrado. Si el producto permite compartir por enlace, esa modalidad necesita una descripción propia.

Separá el contenido compartido de lo que permanece privado con una afirmación verificable. En nuestra pantalla podría decir «Se agrega la ficha del catálogo. Tu captura y tu conversación quedan en la consulta privada». Esto implica que la ficha visible para el grupo tampoco incluye un vínculo que conceda acceso al historial. Si la aplicación registra la autoría y la muestra junto al resultado, incluila en la vista previa. Sol merece saber que su nombre va a quedar asociado a la elección aunque no escriba un comentario.

La guía de autorización de transacciones de OWASP ayuda a pensar el momento de la confirmación. Una persona necesita reconocer los datos significativos de la operación. El sistema debe vincular la confirmación con esos datos y controlar que sigan vigentes al ejecutar. Para Lumbre, un cambio de colección, de versión de ficha o de alcance de la audiencia exige preparar una nueva revisión. Podés asignar una revisión numérica a la política de audiencia y aumentarla ante cada cambio relevante. Especificá con el equipo si la incorporación de un integrante modifica esa revisión o si el compromiso consiste en compartir con un grupo dinámico conocido.

El verbo de la acción importa tanto como el título. Probá «Agregar ficha» al lado de «Volver sin agregar». Si la colección ya contiene esa versión, la vista puede ofrecer «Ver ficha en la colección» y resolver la intención sin sumar una copia. La opción de volver debería conservar la consulta privada. Cuando cancelar cuesta perder el trabajo, el diseño empuja a seguir incluso a quien tiene dudas. Una forma de verificarlo es pedirle a alguien que cambie de opinión a mitad del recorrido y observe cuánto esfuerzo tiene que hacer para recuperar el punto de partida.

A veces el equipo elige un cuadro de diálogo modal, una superficie que mantiene la interacción dentro de sus límites mientras está abierta. La guía de patrones de accesibilidad del W3C describe cómo manejar el foco, el nombre accesible y la navegación por teclado. Si el contenido resulta largo o incluye varias secciones que conviene recorrer, quizás sea mejor una página de revisión. En un diálogo breve, asegurate de que el foco inicial permita leer la decisión, que Tab y su recorrido inverso se mantengan adentro y que Escape tenga un resultado previsible. Al cerrar, devolvé el foco al elemento que abrió la revisión o al destino lógico si ese elemento dejó de existir.

En la primera implementación vamos a usar una página. El siguiente componente parcial de React recibe una vista preparada por el servidor. Los nombres de los campos ayudan a ver qué parte tiene que llegar resuelta. El componente padre controla la navegación, el estado de la solicitud y la recuperación del foco. Los textos se muestran como contenido de React y la ficha se representa con elementos conocidos de la interfaz.

```tsx
type Revision = {
  id: string
  organizacion: string
  coleccion: string
  audiencia: string
  nombre: string
  version: string
  criterio: string
  autoria: string
}

function Revisar({ vista, enviando, volver, confirmar }: {
  vista: Revision
  enviando: boolean
  volver: () => void
  confirmar: (id: string) => void
}) {
  return (
    <section aria-labelledby="titulo-revision">
      <h2 id="titulo-revision">Agregar a {vista.coleccion}</h2>
      <p>{vista.organizacion} · {vista.audiencia}</p>
      <article>
        <h3>{vista.nombre} · {vista.version}</h3>
        <p>{vista.criterio}</p>
        <p>Agregada por {vista.autoria}</p>
      </article>
      <p>Tu captura y tu conversación quedan en la consulta privada.</p>
      <button disabled={enviando} onClick={volver}>Volver sin agregar</button>
      <button disabled={enviando} onClick={() => confirmar(vista.id)}>
        Agregar ficha
      </button>
      <p role="status">{enviando ? "Agregando ficha…" : ""}</p>
    </section>
  )
}
```

El texto de audiencia lo compone el servidor a partir de la política vigente y debe cubrir también las incorporaciones futuras cuando corresponda. Fijate que el controlador de confirmación recibe el identificador de la revisión. El navegador no tiene que volver a armar la ficha a partir de lo que está dibujado. Al deshabilitar los botones durante el envío, revisá qué sucede con el foco en los navegadores que usan tus participantes. Definí una salida del estado de espera. Si se pierde la conexión, mantener dos botones apagados para siempre deja a Sol sin ninguna manera de entender qué pasó.

Todavía queda una decisión de frecuencia. Si cada exploración privada abre una interrupción con el mismo aspecto que la revisión de una publicación, la gente aprende a descartarlas juntas. Reservá esta pausa para el cambio de audiencia. En las operaciones locales y reversibles podés ofrecer una confirmación liviana con una forma efectiva de deshacer. Cuando algo ya fue visto por otras personas, retirarlo puede limitar el acceso futuro. Evitá prometer que desapareció de todo lugar donde alguien pudiera haberlo copiado.

## 22.6. La tarde en que cambió la colección

Sol prepara la revisión antes de almorzar. A las dos, una responsable de operaciones incorpora a un grupo externo a la colección. A las tres, Sol vuelve a su escritorio y toca «Agregar ficha». La vista que tiene delante describe la situación del mediodía. El servidor tiene que reconocer que la operación que ahora podría ejecutar es distinta de la que Sol alcanzó a revisar. Ésta es una diferencia entre el momento de verificar una condición y el momento de usarla. Puede aparecer incluso cuando nadie hizo nada fuera de lo previsto.

Definamos una revisión como un registro temporal del lado del servidor. Contiene una identidad, una organización, una colección, una versión de su audiencia, una ficha inmutable con su versión, una fecha de vencimiento y un estado. La identidad indica quién puede confirmar. La fecha limita cuánto tiempo aceptamos esa decisión en este diseño. La ficha inmutable permite reconstruir lo mostrado aunque el catálogo publique una edición nueva. Si el producto exige compartir solamente la última edición disponible, habrá que volver a verificar esa condición al confirmar.

Hay dos clases de cambio que suelen confundirse. Si cambió la audiencia y Sol sigue habilitada, podés ofrecer una comparación breve y pedir otra decisión. Si perdió el permiso de ver la colección, exponer la nueva audiencia podría revelar información que ya dejó de estar disponible para ella. En ese caso alcanza con indicar que no se pudo agregar la ficha y ofrecer volver a la consulta si todavía tiene acceso. Ordená las verificaciones para que la explicación específica llegue únicamente a quien está habilitado para recibirla.

En MongoDB, una escritura sobre un documento es atómica. Esto quiere decir que sus cambios se aplican como una unidad. El manual explica cómo incluir el valor esperado de un campo en el filtro para que una operación concurrente no sobreescriba silenciosamente una condición que ya cambió. Podés usar esa propiedad para practicar con una colección chica que guarda en el mismo documento sus integrantes habilitados, su revisión de audiencia y una lista acotada de fichas. Este modelo didáctico supone que la pertenencia efectiva para escribir se mantiene ahí y que las versiones de catálogo elegidas siguen habilitadas en ese ámbito durante la operación.

```ts
const resultado = await colecciones.updateOne(
  {
    _id: revision.coleccion,
    organizacion: sesion.organizacion,
    editores: sesion.persona,
    audienciaVersion: revision.audienciaVersion,
    "fichas.operacion": { $ne: revision.id },
    "fichas.clave": { $ne: revision.ficha.clave }
  },
  {
    $push: {
      fichas: {
        operacion: revision.id,
        clave: revision.ficha.clave,
        autor: sesion.persona
      }
    }
  }
)
```

El fragmento es parcial. Recibe una revisión del servidor cuya identidad y vigencia ya se comprobaron. Una coincidencia agrega una referencia con la clave de la edición y el autor. Si la lista de editores o la versión de audiencia cambian en ese documento antes de escribir, el filtro deja de coincidir cuando corresponde. Si otra petición ya agregó la misma clave, tampoco hay coincidencia. Por eso, al leer un resultado con cero coincidencias, evitá anunciar enseguida que venció la revisión. Tendrías que consultar el estado autorizado para distinguir qué sucedió.

El ejemplo deja fuera el consumo atómico de la revisión y la comprobación del vencimiento en el instante de escritura. También deja fuera cambios de permisos que residan en documentos distintos. Al distribuir esas decisiones entre colecciones, necesitás diseñar cómo se coordinan. Una posibilidad es usar una transacción, un grupo de operaciones que se confirman o se descartan juntas, con escrituras condicionales sobre los registros de control cuya vigencia importa. Leer un permiso dentro de una transacción y escribir en otro lugar todavía puede dejar una carrera con una revocación concurrente. Acordá un punto común de escritura con el proceso que revoca y probá ambos órdenes de ejecución.

Conviene decidir qué volumen soporta el esquema antes de adoptarlo. Una lista embebida que crece indefinidamente complica tanto la actualización como la lectura de una colección popular. Si esperás miles de fichas, podés guardarlas en documentos separados y definir una restricción de unicidad sobre la combinación de organización, colección y edición. Eso controla la duplicación de fichas. Aparte vas a necesitar reconocer el intento de Sol para responder si una solicitud repetida corresponde a la misma operación. El mismo contenido puede aparecer por dos intenciones independientes.

### Cuando se pierde el recibo

Imaginá que la ficha se agregó y el ascensor cortó la conexión del teléfono antes de que llegara la respuesta. En React vence el tiempo de espera. Para Sol, la aplicación está en un estado de resultado desconocido. Presentar un error definitivo puede hacer que vuelva a publicar. Presentar un éxito inventa un dato que todavía no tenés. Ofrecele una acción de consulta del estado, asociada a la revisión original, y explicá qué está pendiente. Un texto posible sería «Perdimos la conexión mientras agregábamos la ficha. Comprobá si quedó en la colección».

La idempotencia es la propiedad por la cual repetir la misma operación tiene el mismo efecto final que ejecutarla una vez. En este recorrido usamos un identificador estable por intención y conservamos el resultado de manera durable durante el plazo de reintentos. Si el primer pedido se completó, una consulta autorizada puede recuperar su recibo. Si sigue pendiente, el servicio puede continuar la misma operación bajo las condiciones que correspondan. Si Sol perdió acceso, el identificador por sí solo jamás debería alcanzar para leer un recibo reservado. El período durante el cual se aceptan reintentos tiene que ser coherente con el tiempo durante el cual se reconoce una operación anterior.

Decidí también qué significa retirar una ficha. Si Sol la retira y un pedido demorado vuelve a llegar, reconocer el intento original evita que la ficha reaparezca. Para eso el registro de operaciones debe sobrevivir al retiro durante la ventana acordada. Podés conservar un identificador y un estado mínimo sin retener la consulta privada. El ejemplo embebido anterior pierde esa memoria si borrás la entrada completa. Ésta es una buena razón para documentar el límite del ejemplo en la revisión de arquitectura, sobre todo si el equipo planea sumar una opción de deshacer.

Ahora escribí las respuestas de la interfaz con los verbos en el tiempo correcto. Mientras se espera, «Estamos agregando la ficha». Cuando llega el recibo, «Se agregó a Estados pendientes», con una forma de verla. Si la audiencia cambió antes de agregar, «Cambió quién puede ver la colección. Revisá el destino otra vez». Con conexión incierta, «Comprobar estado». Leé cada frase al lado del dato que la justifica. Si no podés señalar ese dato, encontraste una promesa que el sistema todavía no está en condiciones de hacer.

## 22.7. Qué queda después de cerrar la ventana

**Figura 90 · Qué queda tras cerrar la vista**

![Explicá qué puede borrar la persona y qué conserva el servicio.](graficos/90.svg)

Explicá qué puede borrar la persona y qué conserva el servicio.

Una semana más tarde, alguien de soporte recibe una consulta. Sol recuerda haber agregado una ficha pero ahora no la encuentra. El equipo necesita distinguir entre una revisión que venció, una publicación que otra persona retiró y un cambio de acceso. El camino fácil sería registrar toda la conversación con cada solicitud. Antes de hacerlo, intentá resolver el caso con un relato mínimo de los hechos. Anotá cuándo se preparó la revisión, si la escritura se confirmó y si hubo un retiro posterior. Para ninguna de esas preguntas necesitaste volver a leer la nota del edificio.

Un registro de auditoría reúne acontecimientos que permiten reconstruir decisiones y responsabilidades. Puede incluir un identificador de operación, un identificador interno de quien actuó, el ámbito, el tipo de acción, la hora del servidor y un resultado de un conjunto conocido. Elegí los campos según las consultas que debés poder responder. Una referencia interna a la persona sigue siendo información que puede vincularse con ella. Usar un código en vez del nombre reduce exposición casual, pero si alguien puede reconstruir la relación, necesitás seguir cuidando ese dato.

Distinguí ese registro de las métricas de experiencia. Para saber cuántas revisiones vencen por semana quizás alcance un contador agregado por versión de interfaz. Para investigar por qué una persona dejó de entender el alcance del grupo, tal vez necesites una sesión de investigación con material ficticio y consentimiento adecuado. Abrir el historial completo de todas las consultas en una herramienta de análisis mezcla finalidades que exigen decisiones distintas. La guía de registros de OWASP recomienda prestar particular atención a los datos sensibles, las credenciales y el acceso a los propios registros.

Este fragmento parcial propone construir un evento de experiencia a partir de campos permitidos. La función recibe un resultado que el servidor ya clasificó. El valor que sale se arma de forma explícita. Así evitás que un campo agregado mañana al objeto de consulta aparezca automáticamente en la medición.

```ts
type Resultado = "agregada" | "vencida" | "cambio_audiencia" |
  "sin_acceso" | "ya_existia"

function eventoRevision(resultado: Resultado, demoraMs: number) {
  const demora = demoraMs < 1000 ? "breve" :
    demoraMs < 5000 ? "media" : "larga"
  return {
    evento: "revision_resuelta",
    interfaz: "revision_2",
    resultado,
    demora
  }
}
```

Para esta medición, el tiempo se agrupa en tres intervalos arbitrarios. Si necesitás calcular el percentil noventa y cinco con precisión, ese resumen va a resultar insuficiente. Tal vez convenga mantener una distribución agregada con intervalos más finos. El tipo de TypeScript ayuda durante el desarrollo, aunque un dato externo requiere validación en ejecución. Comprobá que la demora sea finita y positiva o cero antes de clasificarla. Definí además si estás midiendo la respuesta del servidor o el momento en que Sol percibe que la acción terminó. En una conexión inestable pueden contar historias diferentes.

Las copias más difíciles de encontrar suelen aparecer en servicios auxiliares. Una herramienta de seguimiento de errores podría conservar el cuerpo de una solicitud. Una grabación de sesión podría incluir el texto de la consulta. Una vista previa de enlace podría reproducir el título privado en una notificación. Reuní a quienes mantienen esas integraciones y recorré un caso sintético reconocible. Buscá el contenido ficticio en los destinos autorizados de prueba, incluyendo fallas de validación y errores inesperados. Una ruta exitosa que filtra los datos con cuidado puede convivir con una ruta de error que adjunta el objeto completo.

Hay un aspecto visual en esa revisión. Imaginá la notificación sobre la pantalla bloqueada de un teléfono. ¿Hace falta que aparezca el nombre de la investigación? Quizás alcance con «Tu revisión está lista» y un vínculo que requiera abrir la sesión correspondiente. Si una miniatura del componente expone la identidad de una campaña pendiente de lanzamiento, usar un símbolo genérico puede ser una decisión de privacidad. Trabajá también el texto alternativo, la vista de tareas recientes y el título de pestaña. Cada superficie tiene su propia audiencia probable.

### Recibir un aviso de exposición

Supongamos que el equipo encuentra una captura ficticia en una colección de ensayo donde tendría que haber solamente referencias. Antes de seguir probando, suspendé la ruta de publicación afectada en ese entorno y preservá los registros mínimos que permitan reconstruir el hecho con acceso restringido. Verificá qué operación lo produjo, cuáles fueron los destinos y qué evidencia existe de lecturas posteriores. Diferenciá que un archivo haya quedado disponible de que alguien efectivamente lo haya abierto. La ausencia de un evento de lectura puede significar que nunca instrumentaste esa lectura.

Si se tratara de información real, activá el procedimiento de incidentes de tu organización con las personas responsables de seguridad, privacidad y comunicación. Registrá qué se sabe, qué falta verificar y qué medida ya redujo la exposición. Evitá copiar el contenido sensible en una conversación general para pedir ayuda. La comunicación a las personas afectadas y cualquier obligación aplicable requieren evaluar el contexto con los responsables adecuados. Como diseñador podés ayudar a que un aviso explique el alcance conocido, la acción tomada y dónde conseguir asistencia sin agregar más exposición.

El cierre técnico incluye una prueba que antes faltaba. Por ejemplo, prepará una consulta con una captura y un título sintéticos, guardá la ficha y verificá el documento persistido, el resultado leído desde la segunda cuenta y el evento de medición. Si el error apareció en una integración, incorporá también el destino de esa integración a la prueba. Documentá de qué manera se confirma la eliminación o la restricción de acceso a las copias previas. Corregir el próximo guardado deja pendiente todo lo que ya estaba compartido.

## 22.8. Laboratorio de una confirmación interrumpida

Vamos a llevar la historia de Sol a un programa que puedas ejecutar sin red ni base de datos. El objetivo es practicar el orden de las decisiones. Trabajaremos con una colección, una audiencia que puede cambiar y una única ficha disponible para todo el grupo. La cuenta puede perder el permiso de edición sin perder el de lectura. En ese caso vamos a permitir que consulte el recibo de una operación propia ya completada, mientras conserve acceso a la colección. Una revisión pendiente va a exigir permiso de edición vigente. Es una política explícita del ejercicio.

Antes de copiar el programa, hacé cuatro predicciones. ¿Qué devuelve un pedido que llega exactamente al vencimiento? ¿Qué pasa si cambia la audiencia mientras Sol almuerza? ¿Y si vuelve a confirmar después de una respuesta perdida? ¿En qué momento una cuenta de otro espacio puede conocer el resultado de Sol? Para la última pregunta, escribí qué respuesta genérica esperás que vea. El programa trabaja con un reloj simulado para que puedas mover el tiempo sin esperar y repetir cada caso con los mismos valores.

Guardá el bloque completo en `revision.ts` y ejecutá `node --experimental-strip-types revision.ts` con una versión de Node que admita esa opción. El programa usa objetos en memoria, sin concurrencia ni persistencia. Los identificadores legibles se eligieron para facilitar la lectura. En una aplicación, el servidor conserva las revisiones y construye la sesión a partir de información verificada. Acá ambas cosas entran como parámetros para que puedas observarlas.

[Abrir el ejemplo completo de TypeScript](laboratorios/22.mts) · Para correrlo con Node desde esta carpeta usá `node --experimental-strip-types laboratorios/22.mts`.

```ts
type Sesion = {
  persona: string
  org: string
  lee: boolean
  edita: boolean
}
type Coleccion = {
  id: string
  org: string
  audiencia: number
  fichas: Set<string>
}
type Revision = {
  id: string
  persona: string
  org: string
  destino: string
  audiencia: number
  clave: string
  vence: number
  recibo?: "agregada" | "existente"
}

function confirmar(s: Sesion, c: Coleccion, r: Revision, ahora: number) {
  if (!s.lee || s.persona !== r.persona || s.org !== r.org ||
      c.org !== r.org || c.id !== r.destino) return "sin_acceso"
  if (r.recibo) return r.recibo
  if (!s.edita) return "sin_acceso"
  if (ahora >= r.vence) return "vencida"
  if (r.audiencia !== c.audiencia) return "revisar"
  r.recibo = c.fichas.has(r.clave) ? "existente" : "agregada"
  c.fichas.add(r.clave)
  return r.recibo
}

const sol: Sesion = { persona: "sol", org: "gira", lee: true, edita: true }
const grupo: Coleccion = {
  id: "ops", org: "gira", audiencia: 4, fichas: new Set()
}
const preparar = (id: string): Revision => ({
  id, persona: sol.persona, org: sol.org, destino: grupo.id,
  audiencia: grupo.audiencia, clave: "demora-v2", vence: 100
})
function probar(actual: unknown, esperado: unknown) {
  if (actual !== esperado) throw new Error(String(actual) + " != " + esperado)
}
const primera = preparar("r1")
grupo.audiencia++
probar(confirmar(sol, grupo, primera, 70), "revisar")
const segunda = preparar("r2")
probar(confirmar(sol, grupo, segunda, 100), "vencida")
const tercera = preparar("r3")
probar(confirmar({ ...sol, edita: false }, grupo, tercera, 80), "sin_acceso")
probar(grupo.fichas.size, 0)
probar(confirmar(sol, grupo, tercera, 81), "agregada")
probar(confirmar({ ...sol, edita: false }, grupo, tercera, 110), "agregada")
probar(confirmar({ ...sol, org: "otra" }, grupo, tercera, 110), "sin_acceso")
probar(confirmar({ ...sol, lee: false }, grupo, tercera, 111), "sin_acceso")
probar(confirmar(sol, grupo, preparar("r4"), 90), "existente")
probar(grupo.fichas.size, 1)
console.log("Revisión comprobada")
```

Al correrlo deberías leer «Revisión comprobada». Si una expectativa falla, la ejecución se detiene en la primera diferencia. Mirá la secuencia de la tercera revisión. Cuando Sol pierde el permiso de editar antes de la escritura, el conjunto sigue vacío. Cuando confirma con permiso, se incorpora una clave y queda un recibo dentro de la revisión. El siguiente pedido llega después del vencimiento y con permiso de lectura únicamente. Recupera el hecho histórico de que la operación se completó. El vencimiento limita la posibilidad de iniciar el cambio y la política de acceso al recibo se controla por separado.

Fijate en la diferencia entre repetir la tercera revisión y preparar una cuarta para la misma ficha. El primer caso devuelve el resultado original. El segundo informa que la edición ya estaba presente. En ambos hay una sola ficha, algo que garantiza también el conjunto de JavaScript. Si te limitaras a contar entradas al final, podrías pasar por alto un error en el mensaje. El orden de las pruebas te permite distinguir la experiencia de quien recibió un resultado incierto de la de quien llegó a una colección ya actualizada.

Los números del reloj se dan por llamada para cubrir escenarios independientes. Si querés recrear una historia estrictamente cronológica, mové el intento de la cuarta revisión al instante posterior a la escritura exitosa y antes de las consultas tardías. Después sumá un caso que pierda la lectura mientras conserva abierta una revisión. Usá una ficha nueva para que el resultado sea visible en el tamaño del conjunto si la prueba falla. Verificá además que el registro de esa revisión siga sin recibo.

### Qué significa que dos revisiones sean la misma

Hay una suposición escondida en el programa. Cada vez que llamás a la función para consultar el resultado de la tercera revisión le pasás el mismo objeto en memoria. Por eso la función encuentra el recibo. Probá crear una copia de la revisión antes de confirmar y, después del éxito, usá esa copia en otra llamada con un tiempo todavía válido. Aunque el identificador coincida, la copia conserva su estado anterior. La función va a responder que la ficha ya existía. Esta vez acabás de reproducir la diferencia entre compartir una referencia en memoria y leer dos versiones de un registro.

Si querés acercar el ejercicio al funcionamiento de un servicio, guardá las revisiones en un mapa indexado por identificador. Hacé que la función pública reciba solamente el identificador y la sesión, resuelva la revisión desde el mapa y busque la colección correspondiente en un segundo mapa. Si la revisión no existe o queda fuera del ámbito autorizado, elegí una respuesta que evite revelar datos reservados. Recién después delegá en la función anterior. Repetí la prueba enviando dos veces el identificador de la tercera revisión. Ahora ambas llamadas usan el mismo registro y recuperan el mismo resultado.

Todavía podés perder esa memoria al reiniciar el programa. En un equipo que trabaja con varias instancias de Node, dos pedidos consecutivos pueden llegar a procesos distintos aunque el primero siga funcionando. Por eso el próximo paso de integración requiere un almacenamiento compartido y una estrategia de coordinación. En la presentación de tu ejercicio, diferenciá con claridad la propiedad que comprobaste dentro de un proceso de la que queda pendiente de verificar cuando interviene la infraestructura.

### Del programa a una sesión de prueba

Armá una maqueta con una consulta privada, una página de revisión y cuatro posibles desenlaces. Prepará una segunda vista que represente lo que ve alguien de operaciones. Podés usar dos ventanas con datos locales y elegir el desenlace a mano mientras moderás. En el primer ensayo, mostrá una revisión con el grupo original y, al confirmar, informá que cambió la audiencia. Pedile a la persona que siga trabajando como lo haría en una entrega real. Observá si vuelve a mirar el destino, si identifica qué cambió y si puede abandonar la acción sin perder su consulta.

En el segundo ensayo, simulá una conexión interrumpida después de completar el agregado. Cuando la persona consulte el estado, mostrale el recibo. Anotá si intenta empezar de cero y en qué momento interpreta que la ficha quedó disponible. Para el tercer ensayo prepará una pérdida de acceso a la colección. Comprobá que el mensaje evite enumerar integrantes o fichas de un espacio que ya quedó fuera de alcance. En el cuarto, presentá una edición que ya estaba agregada. Observá si la persona distingue quién tomó la decisión anterior cuando la política permite mostrar la autoría.

Para que el ensayo sea reproducible, guardá el texto exacto de la consigna, el estado inicial de cada cuenta y el evento que disparás en cada pantalla. Alterná el orden entre participantes cuando quieras explorar la influencia del aprendizaje. Si el primer escenario enseña a comprobar el estado, una mejora en el segundo puede venir de esa explicación. En una prueba moderada conviene anotar cuándo interviniste y separar los recorridos completados con ayuda de los que se resolvieron sin ella.

En el prototipo de React podés representar el desenlace con una unión discriminada, un tipo donde cada alternativa lleva una etiqueta que permite saber qué datos trae. En este fragmento parcial, el recibo tiene lugar únicamente en la alternativa que lo necesita. Los estados que requieren otra revisión obligan a obtenerla antes de volver a confirmar.

```ts
type Pantalla =
  | { paso: "revision", vista: Revision }
  | { paso: "enviando", operacion: string }
  | { paso: "incierto", operacion: string }
  | { paso: "actualizar", causa: "vencida" | "audiencia" }
  | { paso: "restringido" }
  | { paso: "resuelto", recibo: "agregada" | "existente", destino: string }
```

Este tipo pertenece al ejemplo de interfaz, donde `Revision` describe una vista pública para la persona autorizada. En el programa de consola usamos el mismo nombre para un registro interno. Si integrás los dos, renombrá las estructuras como `VistaRevision` y `RegistroRevision` y escribí una transformación explícita entre ellas. La frontera que trazaste al inventariar los datos aparece ahora en el código. Una revisión interna podría incluir atributos que jamás deberían enviarse al navegador.

La maqueta deja una pregunta abierta sobre la concurrencia real. Para probarla en una integración controlada, prepará dos solicitudes legítimas de confirmación de la misma intención y dejá que se procesen en paralelo contra una base de ensayo. Verificá una sola escritura efectiva, recibos compatibles y una sola notificación si el sistema las emite. Repetí con una revocación coordinada antes de la escritura y con una revocación posterior. Documentá el orden efectivo de los cambios en el servidor. El orden en que llegan las respuestas al navegador puede ser distinto del orden en que quedaron registradas las decisiones.

## 22.9. Desafío de diseño para una nota personal

Operaciones entiende cuál es la ficha pero sigue preguntando por qué conviene usarla. Sol pide recuperar una parte de su explicación privada. En tres conversaciones ficticias, una persona menciona que necesita justificar la elección frente a desarrollo, otra quiere conservar un ejemplo de texto largo y la tercera necesita documentar un desacuerdo entre dos áreas. El pedido inicial parece una función sencilla de comentarios. Los tres motivos sugieren contenidos con audiencias y riesgos bastante distintos.

Tu desafío consiste en proponer una primera ampliación que ayude a justificar la elección sin compartir la conversación ni la captura. Trabajá con el caso del horario previsto y la estimación nueva. Tenés que mostrar qué elige Sol, qué puede ver operaciones, qué sucede si cambia el criterio de catálogo antes de confirmar y qué se conserva para investigar un resultado incierto. Escribí una solución antes de leer la propuesta. Si elegís texto libre, explicá cómo vas a revisar su contenido y qué ocurre cuando una persona incluye información que no corresponde al grupo.

### Una solución posible

Empezaría por entrevistar a quienes implementan el componente. Les pediría que muestren una decisión reciente que haya quedado trabada por falta de justificación. Supongamos que el problema habitual consiste en determinar si se conserva la promesa original cuando cambia el horario. La ficha vigente admite dos usos y la duda aparece al elegir entre ellos. En ese contexto, agregaría una selección opcional de motivo tomada del mismo catálogo aprobado para operaciones. Una opción diría «Conservar el horario acordado junto a la nueva estimación». La otra cubriría el caso donde todavía no existe una estimación confiable.

La selección tendría una alternativa explícita para seguir sin motivo. Si ninguna opción describe el caso, Sol podría volver a la consulta y guardar su razonamiento privado. Evitaría que una opción venga marcada por defecto. Estamos atribuyendo una justificación a una persona y esa atribución merece una decisión reconocible. En la vista previa mostraría el texto completo junto a la autoría y lo ubicaría debajo del nombre del componente, antes de la confirmación. En la pantalla compartida conservaría ese orden de lectura. El rótulo «Motivo elegido por Sol» permite distinguir la selección de una norma general del sistema de diseño.

En el servidor guardaría una referencia al motivo y a su edición, validada contra las opciones admitidas para esa ficha y ese grupo. La revisión quedaría vinculada a esa elección. Si se publica una versión nueva del criterio que invalida la anterior, la operación pendiente vuelve a revisión con el cambio explicado. Si únicamente cambia el orden visual de las opciones, el identificador estable permite conservar la selección. Coordinar esas reglas entre diseño y desarrollo evita pedir decisiones nuevas por cambios que carecen de significado para la persona.

La ampliación obliga a repensar la unicidad. Hasta ahora una ficha podía aparecer una sola vez en la colección. ¿Qué pasa si dos personas eligen motivos diferentes? Para la primera entrega mantendría una ficha única y permitiría asociar elecciones individuales en un conjunto aparte, con su propia autoría y su propio control de acceso. La revisión diría «Agregar motivo a una ficha existente» cuando corresponda. Si el producto decide que solo puede haber una justificación oficial, necesitaría un recorrido de edición y una autoridad para resolver desacuerdos. Sobrescribir el motivo anterior durante un guardado corriente ocultaría un cambio importante.

La prueba técnica más útil prepara dos elecciones distintas para la misma ficha y verifica que ambas queden asociadas a sus autores sin duplicar la ficha. Sumá un reintento de una elección después de perder la respuesta. El recibo debe identificar la operación sobre el motivo, porque encontrar la ficha en la colección ya no alcanza para saber si se completó lo que Sol pidió. Conservá el mínimo registro de operación que permita responder esa pregunta y verificá que la analítica agregada siga sin recibir el texto de la consulta.

Esta solución deja pendientes el ejemplo de texto largo y el desacuerdo entre áreas. Para el primer problema podés explorar muestras tipográficas ficticias mantenidas por el sistema de diseño. Para el segundo, averiguá quiénes deberían participar de la discusión antes de elegir una superficie compartida. Un mismo campo libre podría resolver ambos en apariencia y mezclar conversaciones que conviene llevar por caminos distintos. Anotá las necesidades pendientes en el informe con una señal concreta que justifique retomarlas, por ejemplo decisiones que siguen bloqueadas aun después de agregar los motivos.

### Qué mostrar en tu portfolio

Contá el caso desde la pregunta que hizo Sol cuando desapareció el tilde. Mostrá una reproducción con material ficticio de la pantalla original y la nueva jerarquía del destino. Acompañalas con una secuencia donde cambia la audiencia y otra donde se pierde el recibo. Al lado de cada desenlace, explicá qué dato permitió mostrar ese mensaje y qué decisión todavía podía tomar la persona. Incluí una prueba de consola que haya obligado a cambiar el diseño. Quien lea tu caso va a poder seguir la relación entre una observación de investigación y una condición del servidor.

Volvé a la medida de partida. Informá cuántas personas anticiparon tanto el contenido como la audiencia, cuántas lograron completar el encargo y cuántas necesitaron ayuda para comprobar un resultado. Mantené aparte los resultados de las pruebas de aislamiento y de concurrencia. Una sola lectura fuera de alcance justifica detener esa entrega aunque todas las personas hayan entendido perfectamente la pantalla. Identificá las cifras simuladas como tales y reservá las afirmaciones sobre mejoras reales para cuando tengas evidencia de uso.

Queda una inquietud que aparece recién cuando el recorrido funciona. Sol logró compartir exactamente la ficha que quería con el grupo correcto. ¿Era la ficha indicada para explicar una demora sin una nueva estimación confiable? Para responder vas a necesitar revisar qué encontró Lumbre, cómo interpretó esas fuentes y qué pudo resolver finalmente el equipo de operaciones. Ése va a ser el punto de partida del próximo capítulo.

## Lecturas para profundizar

- [OWASP. Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) para revisar las decisiones de acceso por recurso y por solicitud.
- [OWASP. Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) para discutir qué funciones, permisos y autonomía necesita el asistente.
- [OWASP. Transaction Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) para estudiar cómo vincular una decisión con los datos significativos de la operación.
- [W3C. Dialog Modal Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) para comprobar el foco y la navegación en una revisión modal.
- [MongoDB. Atomicity and Transactions](https://www.mongodb.com/docs/manual/core/write-operations-atomicity/) para entender el alcance de una escritura condicional.
- [OWASP. Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) para elegir qué registrar y cómo proteger los registros.
