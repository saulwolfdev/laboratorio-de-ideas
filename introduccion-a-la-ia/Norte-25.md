# Capítulo 25. La tarjeta que se parecía demasiado al original

## 25.1. El minuto que se perdió después del clic

En una pantalla de Lumbre hay dos tarjetas casi idénticas. La primera recomienda un aviso persistente. La segunda, una notificación que desaparece después de unos segundos. A la derecha de cada título hay una pequeña flecha que apunta hacia abajo. Si venís de diseño gráfico, tal vez ya estés mirando el peso de la línea, el aire alrededor del ícono y la relación entre la altura de las mayúsculas y el centro óptico de la flecha. Guardá esas observaciones. Dentro de un rato vamos a necesitar esa sensibilidad para descubrir cómo dos dibujos impecables pueden empujar a una persona hacia una decisión equivocada.

Lumbre es un asistente que busca componentes en un sistema de diseño a partir de un pedido de producto. En esta escena ficticia, Clara está trabajando en GIRA, una aplicación de delivery. Necesita que quien arma un pedido sepa que el comercio cerró y pueda cambiar de local sin perder la dirección. Escribe lo que necesita, recibe las dos sugerencias y abre la primera. Ve una explicación extensa sobre avisos persistentes. Abre la segunda para comparar. La primera se pliega, el documento se acorta y la posición de la segunda cambia. Clara vuelve a abrir la anterior. Después de tres intentos saca una captura y la pega al costado de la ventana.

Pausá ahí. Si te hubieran pedido evaluar la generación automática de interfaz, probablemente habrías abierto la captura del diseño y la del navegador una al lado de la otra. Ambas mostrarían una tarjeta abierta y otra cerrada. El parecido podría ser extraordinario. Falta una pregunta que solamente apareció al ver trabajar a Clara. ¿Qué necesita conservar a la vista mientras explora la opción siguiente? Esa pregunta transforma la unidad de trabajo. Hasta hace un momento ibas a automatizar la producción de una tarjeta. Ahora tenés que especificar una relación entre varias.

En el equipo alguien encuentra la instrucción original que recibió el asistente de programación. Le pidieron un acordeón igual al del diseño. Un acordeón agrupa encabezados que permiten mostrar u ocultar secciones de contenido. Hay implementaciones que admiten varias secciones abiertas y otras que dejan abierta una sola. En el archivo de Figma, la composición elegida para la presentación tenía una abierta porque así entraban las dos en el encuadre. En el repositorio, el ejemplo más cercano correspondía a preguntas frecuentes con apertura exclusiva. Las dos referencias coincidían en una imagen y guardaban silencio sobre el comportamiento que interesaba.

Antes de tocar código, anotá la observación con cuidado. Clara alternó entre dos opciones, hizo una captura y la consultó mientras leía. Que quisiera comparar es una interpretación razonable. Podés preguntarle qué estaba buscando en el momento de la captura. Tal vez estaba copiando un identificador para mandarlo por chat. Si te dice que necesitaba cotejar qué pasaba al cambiar de página en ambos casos, ya tenés una pista para revisar también el contenido. Mostrar dos párrafos completos a la vez podría ayudar menos que acercar dos frases que expliquen la persistencia de cada aviso.

Imaginemos que recuperás ocho sesiones de prueba autorizadas y encontrás cinco tareas donde la persona consulta dos fuentes. En cuatro aparece alguna maniobra para mantener información disponible, desde abrir otra pestaña hasta anotar una condición en papel. Son números inventados para pensar. Conservá las otras tres sesiones en las que alcanzó con una fuente. Si abrís todas las fichas por defecto para resolver el problema de las cuatro, podrías aumentar el trabajo de lectura para quienes ya encontraban lo que necesitaban. El tamaño de la muestra alcanza para diseñar una prueba siguiente y deja abierta la frecuencia de ese comportamiento en la población.

Definí una tarea comparable para las dos propuestas. Pedile a la persona que elija un aviso para el cierre del comercio y señale en la documentación la condición que descarta la otra opción. Contá un acierto cuando la elección y la justificación sean correctas según una guía que acordaste antes. Registrá también tiempo hasta la justificación, abandonos y cambios de ventana. Si alguien resuelve bien usando dos ventanas porque trabaja así habitualmente, conservá el acierto. Convertir cada cambio de ventana en un fracaso introduciría tu preferencia por un flujo determinado dentro de la definición de éxito.

A la IA podés pedirle una primera pasada sobre notas anonimizadas. Dale identificadores de fragmentos y pedile que agrupe acciones observables, proponga más de una explicación para cada grupo y devuelva citas localizables. Comprobá las citas contra las notas. En este caso, un resumen que diga que cuatro personas pidieron un comparador estaría agregando una petición ausente. Marcá esa diferencia durante la revisión. Ese pequeño ejercicio entrena la misma habilidad que después vas a aplicar al leer código generado a partir de un diseño.

El acuerdo provisional queda escrito en lenguaje común. Cada ficha presenta una condición decisiva aunque esté cerrada. Abrir una explicación conserva abiertas las demás. Cerrar una explicación devuelve el espacio al documento y deja disponible el mismo control. El vínculo a la fuente vive dentro del detalle. Con ese acuerdo ya podés discutir con producto cuánto espacio merece el resumen, con diseño cómo hacer legible la relación entre condición y título, y con frontend dónde debe vivir el estado de apertura.

## 25.2. Preparar el archivo para que una máquina pueda preguntar bien

**Figura 97 · Del diseño al componente**

![Revisá la equivalencia entre una variante visual y el comportamiento implementado.](graficos/97.svg)

Revisá la equivalencia entre una variante visual y el comportamiento implementado.

Abrí un archivo de práctica y dibujá dos instancias de una misma ficha. Una instancia es una aparición concreta de un componente reutilizable. Cuando corregís la estructura en el componente principal, las instancias vinculadas pueden recibir el cambio y conservar personalizaciones compatibles. En la primera escribí «Aviso persistente» y debajo «Permanece mientras el comercio siga cerrado». En la segunda escribí «Notificación breve» y «Desaparece aunque el problema continúe». Alejate un poco de la pantalla. Si los dos títulos se destacan y las condiciones parecen notas legales, probá invertir parte de ese énfasis.

En una pieza impresa podés decidir que cierta frase empiece en la segunda línea para equilibrar dos bloques. En la interfaz conviene ensayar cómo se recompone si cambia el ancho o la persona amplía la letra. Armá un marco vertical con Auto Layout, el sistema de distribución de Figma que organiza elementos según dirección, tamaño y separación. Dale al texto el ancho disponible y permití que crezca en altura. Reservá para el ícono un espacio que no dependa de la longitud del título. Después reemplazá el nombre corto por «Aviso de indisponibilidad programada del comercio». Observá quién paga el costo de esa línea adicional.

Si el título invade la flecha, corregí la relación de tamaños. Si la condición queda debajo del borde, inspeccioná la altura fija de algún marco padre. Si te tienta cortar el texto con puntos suspensivos, leé solamente la parte que sobreviviría. En «Permanece después de navegar únicamente si se configuró en la página de destino», perder la última parte modifica la recomendación. Es una excelente prueba para pedirle a un modelo generador de ejemplos. Solicitale frases donde una negación o excepción cerca del final cambie el sentido y revisá que describan posibilidades auténticas del sistema antes de usarlas como documentación.

Prepará una variante cerrada y otra abierta. Una variante expresa una configuración prevista de un componente y permite nombrar qué cambia. Usá una propiedad de apertura y propiedades de texto para los contenidos editables. El foco de teclado merece una referencia visible que muestre el contorno y la separación respecto del borde. En la implementación, el navegador y las reglas de estilo pueden determinar cuándo aparece ese indicador. Crear una propiedad pública de React para cada ilustración que dibujaste en Figma obligaría a quien consume la ficha a coordinar interacciones que ya resuelve la plataforma.

Ahora agregá una composición con ambas fichas abiertas. Al lado, escribí qué pasa cuando cambian de orden al aplicar un criterio de clasificación. En Lumbre decidimos que una explicación abierta viaje con el componente. Al ejecutar una búsqueda nueva, en cambio, queremos empezar con las explicaciones cerradas porque la justificación responde a otro pedido. La misma pieza de catálogo puede reaparecer con una razón diferente. Una imagen estática deja lugar a las dos interpretaciones. Una nota breve sobre la identidad de los resultados evita que ese detalle quede librado al primer ejemplo que encuentre un generador de código.

Vamos a leer el archivo a través del servidor MCP de Figma. MCP es un protocolo que permite a un cliente de IA descubrir y usar herramientas que expone otro programa. En un cliente conectado y autorizado, comprobá cuáles están disponibles para tu archivo y tu modalidad de conexión. Copiá el enlace al marco de práctica desde Figma, con el elemento seleccionado. Un enlace con identificador de nodo acota el objeto que querés inspeccionar. El acceso efectivo depende de los permisos de la cuenta y del servidor. Trabajá con un ejemplo sin nombres de clientes ni información de pedidos reales.

El catálogo oficial de herramientas de Figma distingue varias lecturas útiles. Con `get_design_context` podés pedir contexto del elemento para orientar una implementación. Con `get_screenshot` obtenés una referencia visual. Con `get_variable_defs` podés inspeccionar variables y estilos usados en la selección. Si el marco es enorme, `get_metadata` puede ayudarte a localizar nodos más pequeños para consultar por separado. La respuesta concreta puede variar. Comprobá si recibiste nombres, valores resueltos o vínculos a componentes antes de construir una regla que dependa de ellos.

Probá este encargo con el enlace de tu marco y una copia local de la documentación del proyecto disponible en el cliente. El texto está pensado para una primera lectura que termina antes de modificar archivos.

```text
Leé el marco indicado, sus variables y una captura de referencia.
Separá propiedades observadas, reglas escritas e inferencias.
Ubicá en el catálogo del proyecto componentes que resuelvan
la apertura independiente. Para cada candidato citá archivo,
exportación y ejemplo de uso que hayas podido consultar.
Si falta evidencia, dejá la correspondencia pendiente.
Indicá qué cambia al abrir dos fichas y al reordenarlas.
Limitate a leer. Entregá preguntas y un plan de cambios.
```

Imaginá que la respuesta propone usar un componente llamado Disclosure, nombre habitual para un control que revela contenido. Buscá la exportación en la versión instalada, abrí el ejemplo citado y probá dos instancias. Si el equipo configuró Code Connect, una vinculación entre componentes de Figma y ejemplos del código real, aprovechá esa pista para localizar la implementación. Igual revisá las propiedades admitidas. Puede haber una asociación válida con una versión posterior de la biblioteca que tu aplicación todavía no consume.

Guardá en el pedido de cambio la referencia al nodo, la revisión del diseño que examinaste y la versión instalada del paquete. Anotá también qué decidiste vos. En nuestro caso, el dibujo aportó la jerarquía, la nota definió la independencia y el ejemplo de código mostró que existía un control reutilizable. Si el enlace cambia mañana, este registro permite reconstruir por qué elegiste una solución. Cuando falte conexión a Figma, podés practicar el mismo razonamiento con una exportación autorizada, la lista de variables y las notas de interacción, dejando asentado qué parte no pudiste comprobar.

## 25.3. Lo que significa un espacio de doce píxeles

Mirá la distancia entre el título y la condición, y después la distancia entre el último renglón y el enlace a la guía. Supongamos que ambas miden doce píxeles. El primer espacio agrupa dos piezas de información que necesitás leer juntas. El segundo separa una explicación de la posibilidad de verificarla en otra página. En la primera revisión de Lumbre los dos espacios coincidían. Cuando el equipo empezó a probar una vista compacta, quiso acercar el título y la condición sin arrimar demasiado el vínculo al párrafo anterior. Ahí apareció el problema de haber nombrado ambos espacios por su medida actual.

Un token de diseño es una decisión identificable por un nombre y un valor que las herramientas pueden transportar. Podés tener una escala de dimensiones que defina un paso de doce píxeles y dos nombres que expresen para qué se usa. Si ambos apuntan al mismo paso, comparten el valor sin perder su identidad. Esa referencia se llama alias. En una vista compacta podés cambiar la referencia del espacio interno del resumen y conservar la de la fuente. Si un asistente reemplaza los dos nombres por el número doce durante una exportación, el primer renderizado conserva la apariencia y la próxima modificación pierde información.

El siguiente fragmento usa la sintaxis de dimensiones y referencias del módulo de formato del Design Tokens Community Group, en su edición de octubre de 2025. Es un ejemplo de intercambio en JSON. La elección de nombres y la separación entre escala y usos pertenecen a este proyecto. Para emplearlo en el navegador necesitás una transformación que resuelva las referencias y genere las propiedades de CSS correspondientes.

```json
{
  "espacio": {
    "dos": { "$type": "dimension", "$value": { "value": 8, "unit": "px" } },
    "tres": { "$type": "dimension", "$value": { "value": 12, "unit": "px" } }
  },
  "ficha": {
    "resumen": { "$type": "dimension", "$value": "{espacio.tres}" },
    "fuente": { "$type": "dimension", "$value": "{espacio.tres}" }
  }
}
```

Antes de preparar una automatización, acordá en qué lugar se aprueba un cambio de valor. En este ejercicio, un archivo versionado contiene las decisiones aprobadas. Las variables de Figma sirven para explorar propuestas y reflejan la última publicación cuando la biblioteca se actualiza. Si en tu equipo el origen es una colección de Figma, describí el recorrido inverso y definí cómo queda registrada la revisión utilizada al generar código. Dos procesos que escriben cada uno sobre el resultado del otro pueden hacer que una corrección desaparezca en el siguiente ciclo de sincronización.

Una transformación para web tiene que decidir cómo nombrar las propiedades, qué unidades conservar y en qué selector declarar cada modo. Supongamos que convertimos los puntos de las rutas en guiones. Las rutas `ficha.resumen` y `ficha-resumen` podrían terminar en la misma propiedad. Hacé que el proceso detecte la colisión y muestre ambas rutas. Ordená las claves antes de escribir el archivo para que dos ejecuciones sobre la misma entrada produzcan diferencias fáciles de revisar. Si aparecen fechas de generación en cada línea, el historial de cambios va a ocultar la única distancia que importaba.

El siguiente ejemplo parcial de salida conserva referencias con propiedades personalizadas de CSS. Son valores con nombre que el navegador obtiene mediante la función `var`. Fijate dónde declaramos el modo compacto. Esperamos encontrar el atributo de densidad en la propia ficha o en un contenedor que le transmita el valor por herencia. Si volvés a declarar la propiedad del resumen directamente en la ficha, esa declaración local puede tapar el valor heredado. Por eso conviene probar también una ficha compacta dentro de una página de densidad habitual.

```css
:root {
  --espacio-dos: 8px;
  --espacio-tres: 12px;
  --ficha-resumen: var(--espacio-tres);
  --ficha-fuente: var(--espacio-tres);
}
[data-densidad="compacta"] {
  --ficha-resumen: var(--espacio-dos);
}
```

En color aparece otra dificultad. Dos textos pueden usar el mismo gris y cumplir funciones diferentes. Una leyenda secundaria permite bajar un poco el énfasis. Una excepción que invalida una elección necesita sobrevivir al escaneo rápido. Probá leer en voz alta «Este componente requiere una acción del usuario para cerrarse» con el tono de una nota al pie. Después mirá qué sucede cuando la frase gana peso y se acerca al título. El contraste medible establece un piso para distinguir las letras del fondo. La jerarquía depende además de la posición, la familia tipográfica, el tamaño, el ritmo y el espacio que comparten.

Si querés asistir esta revisión con IA, entregale una lista de usos con su ruta de origen, contexto y valor, y pedile que encuentre agrupaciones dudosas. Hacé una segunda pasada buscando el caso opuesto, nombres distintos que representan la misma decisión y evolucionan juntos. Para aceptar una unificación, buscá evidencia en cambios anteriores o preguntale a quien mantiene la identidad visual cuándo querría separarlos. Un modelo puede detectar que dos grises coinciden a lo largo de tres temas. La próxima campaña de marca todavía no figura en esos datos.

Hay una prueba de diseño particularmente económica. Cambiá temporalmente un único valor semántico por una separación exagerada en el entorno de desarrollo. Observá qué relaciones se alteran y restaurá el valor al terminar. Si también se mueve el encabezado general de la página, encontraste un uso inesperado que una comparación con la referencia original jamás habría revelado. Documentá el hallazgo con una captura anotada y una lista de consumidores. Ese material convierte una discusión abstracta sobre nombres en una decisión que puede entender quien mantiene la pantalla.

## 25.4. Ensayar respuestas imposibles antes de dibujarlas

La ficha necesita una condición breve, una explicación y una forma de consultar la fuente. La primera vez que el equipo prueba con datos del asistente, llega un resultado precioso. La segunda vez aparece el mismo nombre con una explicación vacía. La tercera llega una referencia a documentación retirada. Si tu prototipo necesitaba solamente dos textos y una flecha, ahora tenés que resolver quién decide si existe suficiente material para mostrarla. Un control que despliega un espacio vacío obliga a la persona a diagnosticar si hubo demora, si faltó información o si hizo algo mal.

Separá dos decisiones. El catálogo autorizado conoce el nombre vigente, la condición documentada y la ruta de la fuente. El modelo puede proponer qué registros mirar y qué relación tienen con el pedido. En este ejercicio vamos a admitir que elija una referencia a un fragmento aprobado para cada componente. La explicación visible sale de ese fragmento. Es una solución deliberadamente conservadora para un producto donde una sola palabra puede invertir una condición. Podés ensayar resúmenes libres en otra rama y medir con qué frecuencia pierden excepciones antes de cambiar el acuerdo.

Una unión discriminada de TypeScript permite describir distintas formas de un dato usando una propiedad común que identifica cada forma. Si la ficha tiene respaldo, incluye explicación y ruta. Si falta respaldo, tiene un motivo legible. Cuando el código consulta el discriminante, TypeScript puede precisar qué propiedades están disponibles. Los datos externos siguen necesitando comprobaciones durante la ejecución. Una anotación de tipos desaparece cuando se ejecuta JavaScript y carece de poder para corregir lo que respondió un servicio.

Guardá este programa completo como `fichas.mts` y ejecutalo con `node --experimental-strip-types fichas.mts` en una versión compatible de Node. Usa un catálogo pequeño ya filtrado para la persona que consulta. La función recibe una propuesta desconocida, conserva la primera aparición de cada componente conocido y exige que la referencia pertenezca a ese registro. La prueba incluye una sugerencia cruzada que parece razonable a primera vista.

[Abrir el ejemplo completo de TypeScript](laboratorios/25.mts) · Para correrlo con Node desde esta carpeta usá `node --experimental-strip-types laboratorios/25.mts`.

```ts
type Registro = {
  nombre: string
  condicion: string
  fuente: string
  texto: string
  ruta: string
}
type Base = { id: string; nombre: string; condicion: string }
type Ficha = Base & (
  | { estado: "documentada"; detalle: string; ruta: string }
  | { estado: "pendiente"; motivo: string }
)
const catalogo = new Map<string, Registro>([
  ["aviso", {
    nombre: "Aviso persistente",
    condicion: "Permanece mientras el comercio siga cerrado",
    fuente: "guia-7",
    texto: "La pantalla debe mantener el aviso hasta resolver la causa.",
    ruta: "/guias/aviso"
  }],
  ["breve", {
    nombre: "Notificación breve",
    condicion: "Desaparece aunque el problema continúe",
    fuente: "guia-9",
    texto: "Usala para confirmar acciones que ya terminaron.",
    ruta: "/guias/breve"
  }]
])

function presentar(entrada: unknown): Ficha[] {
  if (!Array.isArray(entrada)) throw new Error("Respuesta inválida")
  const vistas = new Set<string>()
  const salida: Ficha[] = []
  for (const item of entrada) {
    if (!item || typeof item !== "object" || typeof item.id !== "string") continue
    const id = item.id
    const registro = catalogo.get(id)
    if (!registro || vistas.has(id)) continue
    vistas.add(id)
    const { nombre, condicion, texto, ruta, fuente } = registro
    const base = { id, nombre, condicion }
    if (item.fuente === fuente && texto.trim() && ruta.trim()) {
      salida.push({ ...base, estado: "documentada", detalle: texto, ruta })
    } else {
      salida.push({ ...base, estado: "pendiente", motivo: "Falta verificar la fuente" })
    }
  }
  return salida
}

const resultado = presentar([
  { id: "aviso", fuente: "guia-7", ruta: "/otra" },
  { id: "breve", fuente: "guia-7" },
  { id: "breve", fuente: "guia-9" },
  { id: "retirado", fuente: "guia-1" },
  null
])
if (resultado.length !== 2 ||
    resultado[0].estado !== "documentada" ||
    resultado[0].ruta !== "/guias/aviso" ||
    resultado[1].estado !== "pendiente") throw new Error("Falló la presentación")
if (presentar([]).length !== 0) throw new Error("Lista vacía")
let rechazo = false
try { presentar({}) } catch { rechazo = true }
if (!rechazo) throw new Error("Faltó rechazar el formato")
console.log("Tres pruebas pasaron")
```

¿Por qué descartamos una aparición posterior que sí tiene la referencia correcta? Porque elegimos conservar el orden y hacer visible una inconsistencia en la primera propuesta. Es una política discutible. Si la recuperación puede traer varios fragmentos legítimos para un mismo componente, conviene agruparlos y seleccionar entre los que superen la verificación. Pedile a un colega que cambie esa política y escriba la prueba correspondiente. Observá qué consecuencia tiene sobre la interfaz. El mismo conjunto de datos pasa de mostrar una advertencia a habilitar una segunda explicación.

Queda una ambigüedad que vale la pena enfrentar antes de usar este código en una pantalla real. Si recibís tres identificadores desconocidos, la salida es idéntica a la de una consulta sin candidatos. En producción, conservá cantidades de entrada, registros descartados y motivos dentro del servicio. Una respuesta válida sin coincidencias puede sugerir cambiar la búsqueda. Una tanda enteramente inválida requiere avisar que falló la verificación y ofrecer recuperar el catálogo. También necesitás limitar el tamaño de entrada, validar las rutas al publicar la guía y controlar el acceso cuando se pide cada documento. Esas responsabilidades quedan fuera del programa de práctica.

La ficha pendiente debe explicar qué dato sí conocemos. Conservamos la condición porque proviene del registro aprobado. Si el catálogo también estuviera en duda, mostrar esa oración con la misma firmeza sería injustificado. Probá las dos escenas con una persona que no conozca la arquitectura y preguntale qué usaría para decidir. Si termina creyendo que «Falta verificar la fuente» describe un componente en revisión y descartándolo por inmaduro, ajustá el mensaje para ubicar la dificultad en la búsqueda de Lumbre. Una etiqueta corta puede trasladar el problema de un sistema a otro en la cabeza de quien lee.

En el archivo de diseño, agregá la ficha pendiente a la composición de comparación. Retirá la flecha cuando falte la explicación y evaluá la alineación que resulta. Podés reservar el espacio para evitar saltos si la ficha cambiará pronto, o recuperar el ancho para el nombre cuando el estado sea estable. Establecé una decisión para el caso frecuente y una prueba para el cambio en vivo. Si desaparece un control que tenía el foco de teclado, vas a necesitar un destino coherente. Esa es una razón concreta para separar el modelo de presentación de la organización del documento que veremos a continuación.

## 25.5. React y la identidad de una explicación

**Figura 98 · Identidad en una interfaz de IA**

![Al cambiar la selección también puede cambiar qué explicación corresponde.](graficos/98.svg)

Al cambiar la selección también puede cambiar qué explicación corresponde.

Llegó el momento de tomar una decisión que suele quedar escondida detrás del dibujo de una flecha. ¿Quién tiene que saber que una ficha está abierta? Si las explicaciones son independientes y ninguna otra parte de la aplicación necesita recordar su apertura, el elemento nativo `details` con un `summary` puede resolver buena parte de la interacción. El navegador maneja la apertura y el control se puede operar mediante teclado. Vale la pena prototiparlo primero. En nuestro ejemplo, el equipo agregó la posibilidad de conservar visibles solamente las fichas abiertas para leerlas juntas. Ahora la lista necesita conocer el conjunto.

En React se llama controlado a un componente cuyo valor relevante viene de afuera y cuyos eventos solicitan cambios a quien lo administra. Podemos darle a cada ficha un booleano que indique si está abierta y una función que avise cuando alguien activa el control. Quien mantiene la lista conserva un conjunto de identificadores. Con dos o veinte resultados, la pregunta sigue siendo si determinado identificador pertenece al conjunto. Para cerrar una ficha alcanza con quitarlo. Esta forma de modelar el estado permite que existan dos aperturas simultáneas sin tener que enumerar todas las combinaciones.

Probá razonar sobre el orden antes de leer el ejemplo. Abriste la segunda ficha y ordenaste alfabéticamente. El elemento que estaba segundo quedó primero. Si tu estado era una lista de verdaderos y falsos por posición, terminás leyendo otra explicación. Si guardaste el identificador de catálogo y usaste ese mismo dato como clave estable entre hermanos, podés reordenar la colección y mantener la relación. En un resultado donde un componente aparezca dos veces por plataforma, quizá necesites una clave compuesta que incluya la plataforma. Elegila según lo que signifique conservar una elección en ese producto.

En el fragmento parcial que sigue, `Ficha` es el tipo de la sección anterior. Usamos un botón nativo para mostrar la relación entre el control y el panel. Si tu biblioteca ya implementa esa relación, adaptá sus propiedades y sus pruebas. El ejemplo deja para después la opción de filtrar. Primero queremos confirmar que el modelo soporta la comparación básica. La función `useId` de React genera identificadores para asociar elementos en el documento. La clave que React usa para reconciliar una lista se obtiene del dato de negocio y tiene otro propósito.

```tsx
import { useId, useState } from "react"

type Props = {
  ficha: Ficha
  abierta: boolean
  alternar: () => void
}

export function Resultado({ ficha, abierta, alternar }: Props) {
  const titulo = useId()
  const panel = useId()
  return (
    <article className="ficha" aria-labelledby={titulo}>
      <div className="resumen">
        <h3 id={titulo}>{ficha.nombre}</h3>
        <p>{ficha.condicion}</p>
      </div>
      {ficha.estado === "pendiente" ? (
        <p>{ficha.motivo}</p>
      ) : (
        <>
          <button type="button" aria-expanded={abierta}
            aria-controls={panel} onClick={alternar}>
            {abierta ? "Ocultar" : "Ver"} explicación de {ficha.nombre}
            <span aria-hidden="true">{abierta ? " ▴" : " ▾"}</span>
          </button>
          <div id={panel} hidden={!abierta}>
            <p>{ficha.detalle}</p>
            <a href={ficha.ruta}>Consultar guía de {ficha.nombre}</a>
          </div>
        </>
      )}
    </article>
  )
}

export function Resultados({ fichas }: { fichas: Ficha[] }) {
  const [abiertas, cambiar] = useState(() => new Set<string>())
  function alternar(id: string) {
    cambiar(previas => {
      const copia = new Set(previas)
      if (copia.has(id)) copia.delete(id)
      else copia.add(id)
      return copia
    })
  }
  return (
    <section aria-label="Resultados">
      {fichas.map(ficha =>
        <Resultado key={ficha.id} ficha={ficha}
          abierta={abiertas.has(ficha.id)}
          alternar={() => alternar(ficha.id)} />
      )}
    </section>
  )
}
```

Hay una decisión visual importante en el código. El control ahora tiene texto visible y ocupa una línea propia en lugar de depender de una flecha al lado del título. En una pantalla amplia puede quedar más largo de lo necesario. Prototipá una versión donde la parte que menciona el nombre se oculte solamente en forma visual y permanezca en el nombre accesible. Compará cuánto se repite al escuchar una tarjeta completa y qué información queda disponible al recorrer solamente los botones. Volvé al archivo de Figma y reflejá la variante que elijas. Si dejás el dibujo inicial como única especificación, el próximo pedido automático podría deshacer el aprendizaje.

Prestá atención a la función que cambia el conjunto. React recibe una actualización que calcula el próximo valor a partir del anterior. Construimos una copia antes de agregar o quitar un identificador. Si modificáramos el objeto existente, una referencia usada para representar el estado previo cambiaría de significado y podríamos devolverle a React el mismo objeto. Dos clics rápidos son un buen ejercicio para seguir a mano. Empezá con un conjunto vacío, agregá aviso y después breve. Cerrá aviso. El conjunto final incluye solamente breve, y cada paso se puede reconstruir sin tocar los anteriores.

Para reiniciar la apertura al confirmar otra búsqueda, el padre puede renderizar `<Resultados key={consultaConfirmada.id} fichas={fichas} />`. Cambiar la clave vuelve a montar ese subárbol, lo que también reinicia otros estados locales y puede retirar del documento un elemento enfocado. Usá una identidad nueva al aceptar una consulta distinta. Si generás una clave por cada pulsación en el campo de búsqueda, vas a perder el trabajo de comparación mientras la persona todavía está corrigiendo el pedido. Mantené el campo y el mensaje de actividad fuera del subárbol reemplazado.

Volvamos al filtro de abiertas. Si ocultás las fichas cerradas en cuanto alguien pulsa el botón de cierre, el control que acaba de usar desaparece. Una opción es mantener una selección independiente para comparar y darle un control explícito a esa decisión. Otra es congelar la lista visible al entrar en la vista de lectura y dejar que las aperturas cambien en su interior. La diferencia afecta la expectativa sobre qué significa «Ver abiertas». En la primera entrega de Lumbre dejamos el filtro afuera. El trabajo que hicimos para entenderlo permite defender ese recorte y conservar una implementación sencilla de probar.

## 25.6. El recorrido que se escucha y el que se amplía

Poné las manos sobre el teclado y dejá el puntero fuera de la página. Avanzá con Tab hasta la primera explicación. Activala con la barra espaciadora. Avanzá una vez para llegar a la guía y otra para alcanzar el siguiente control. Usá Enter para abrir la segunda explicación. Volvé con Mayús y Tab hasta el primer botón y cerralo. Mientras hacés el recorrido, fijate en qué momento necesitás buscar el foco con la vista. Si tenés que reconstruir dónde estabas por el color de una línea casi invisible, anotá el punto concreto del recorrido donde te perdiste.

Hay tres informaciones que la interfaz debe transportar por caminos diferentes. El nombre del control te dice qué vas a accionar. El estado expandido indica si el contenido está visible. La relación entre control y panel identifica qué parte del documento cambia. En el ejemplo, el texto dentro del botón aporta el nombre, el atributo `aria-expanded` comunica el estado y `aria-controls` referencia el identificador del panel. El atributo `hidden` retira el detalle cerrado de la presentación habitual y del recorrido de tabulación. Evitá reglas generales que impongan una propiedad de visualización a todos los paneles, porque podrían volver a mostrar uno que marcaste como oculto.

Con un lector de pantalla, probá navegar por encabezados, luego por botones y finalmente en lectura continua. Cada estrategia pone a prueba una parte diferente del documento. El encabezado de nivel tres presupone que la sección vive debajo de un título de nivel dos. Si la ficha se reutiliza en otro lugar, acordá cómo adaptar esa jerarquía. Prestá atención a si el triángulo decorativo se anuncia y a si dos enlaces suenan distinguibles fuera de contexto. Registrá combinación de navegador, tecnología de asistencia y sistema operativo. Las palabras exactas que escuchás pueden cambiar entre configuraciones.

Una respuesta automática a veces intenta solucionar la incertidumbre anunciando cada modificación con una región viva. Esa región es una parte del documento cuyas actualizaciones pueden comunicarse mediante tecnologías de asistencia sin mover el foco. Para una búsqueda asíncrona puede servir una zona estable con `role="status"` que reciba «Encontramos dos componentes» cuando termina la operación. En cambio, al abrir un panel mediante su botón ya existe una señal de cambio de estado. Si además se lee todo el contenido como anuncio, la persona puede perder el hilo. Probá el ritmo con una secuencia rápida de aperturas y escuchá qué mensajes se acumulan.

Ahora mantené abierta la explicación, colocá el foco en su enlace e imaginá que la fuente deja de estar disponible durante una actualización. Una opción del producto es mantener la ficha visible con un mensaje actualizado y mover el foco a su encabezado cuando desaparece el enlace enfocado. Ese encabezado puede admitir foco programático mediante `tabIndex={-1}` sin sumar otra parada habitual al recorrido. Para decidir si corresponde moverlo, necesitás conocer dónde estaba justo antes del cambio. Si la persona ya estaba escribiendo en la búsqueda, interrumpirla sería un error. Prepará una prueba para ambas posiciones antes de automatizar esa recuperación.

Las pautas WCAG 2.2 ofrecen criterios precisos que ayudan a discutir detalles. Para texto habitual, el criterio 1.4.3 de nivel AA pide una relación de contraste de al menos 4,5 a 1, con excepciones definidas. Para texto grande admite 3 a 1. El criterio 1.4.11 trata el contraste de información visual necesaria para identificar ciertos controles y estados frente a colores adyacentes, con un mínimo de 3 a 1 y sus propias excepciones. Medí pares concretos y revisá el fondo sobre el que terminan compuestos. Una transparencia sobre blanco puede producir un resultado muy distinto sobre una superficie teñida.

El tamaño de los objetivos también merece precisión. El criterio 2.5.8 de nivel AA toma como referencia veinticuatro por veinticuatro píxeles CSS y contempla excepciones, entre ellas una de espaciado bajo condiciones específicas. En nuestra ficha elegimos un botón con una altura mínima mayor para facilitar el uso táctil. Verificá el rectángulo activable real en el navegador. Un ícono rodeado de espacio que pertenece al contenedor puede seguir teniendo un área interactiva diminuta. Ensayá una pulsación cerca del borde y comprobá qué recibe el evento.

Este CSS parcial acompaña los ejemplos previos. El contorno usa el color del texto, así que necesitás verificarlo también contra la superficie exterior al botón. Los márgenes de los párrafos se reinician en el resumen para que la distancia visible responda a la decisión de espaciado. El vínculo usa su propia separación. Mirá qué ocurre al cambiar la densidad del contenedor.

```css
.ficha {
  min-inline-size: 0;
  overflow-wrap: anywhere;
  padding: 1rem;
}
.ficha .resumen {
  display: grid;
  gap: var(--ficha-resumen);
}
.ficha :is(h3, p) { margin: 0; }
.ficha button {
  max-inline-size: 100%;
  min-block-size: 2.75rem;
  margin-block: 0.75rem;
  font: inherit;
  white-space: normal;
  overflow-wrap: anywhere;
}
.ficha a {
  display: inline-block;
  margin-block-start: var(--ficha-fuente);
}
.ficha :is(button, a):focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
}
```

Probá el flujo a un ancho equivalente a 320 píxeles CSS y comprobá también el aumento del tamaño del texto al doble. Son verificaciones diferentes. Para evaluar la redistribución del contenido de una página de desplazamiento vertical podés partir de un área de 1280 píxeles CSS de ancho y ampliar al cuatrocientos por ciento, comprobando el ancho efectivo. Observá si aparece desplazamiento en dos direcciones para leer una condición o si una barra fija tapa por completo el elemento enfocado. La ficha puede comportarse bien en aislamiento y quedar inutilizable dentro de una aplicación con dos paneles laterales.

Por último, pedile a otra persona que haga la tarea con su propia configuración, si contás con esa posibilidad y su acuerdo. Quien diseñó la secuencia ya conoce el destino y tiende a compensar silenciosamente una pista perdida. Documentá los obstáculos sin adjudicárselos a la persona. «Al ampliar, el botón de la segunda explicación quedó debajo de la barra fija» permite repetir la situación, buscar el contenedor que recorta el foco y acordar un arreglo. «Tuvo problemas para navegar» deja demasiado trabajo de interpretación para la próxima reunión.

## 25.7. Storybook como mesa de revisión compartida

El lunes a la mañana llega una observación sobre la segunda tarjeta. Alguien vio que el detalle se cerraba solo. Preguntás qué búsqueda había hecho y te responden que usaron un pedido bastante largo sobre comercios fuera de horario. Volvés a escribirlo. El modelo trae tres recomendaciones diferentes, la primera guía acaba de cambiar y la sesión de prueba venció. Pasaste veinte minutos reconstruyendo una escena para responder una pregunta que debería llevarte unos segundos. ¿Puede esta versión de la interfaz mantener dos fichas abiertas?

Storybook permite presentar un componente en un entorno separado de la aplicación y guardar ejemplos ejecutables de sus configuraciones. Cada ejemplo recibe el nombre de historia. Una historia puede representar una situación estable que querés inspeccionar o incluir una secuencia de interacción para llegar a ella. Si preparás resultados de catálogo fijos con textos inventados, la pregunta del lunes deja de depender de la recuperación de información, de la cuenta que inició sesión y del modo en que el modelo redactó el pedido. Esas dependencias merecen sus propias pruebas de integración.

Para elegir las historias, hacé un pequeño inventario de riesgos. ¿Qué puede romper una decisión de producto incluso si la ficha se ve prolija? Una apertura puede cerrar la otra. Una fuente pendiente puede dejar un vínculo sin destino. Un nombre largo puede desplazar la condición fuera del ancho disponible. Un cambio de orden puede cruzar las explicaciones. Cada riesgo sugiere una preparación concreta y una observación esperada. Pedile al asistente que proponga otras combinaciones, pero exigile que explique qué defecto nuevo detectaría cada una. Si dos historias detectan exactamente el mismo defecto y cuestan lo mismo de mantener, conservá la que mejor cuente la situación.

El ejemplo siguiente es un archivo de historias para un proyecto configurado con Storybook, React y Vite que expone `storybook/test` y el contexto de interacción mostrado en la documentación enlazada al final. Importa el componente del apartado anterior desde un archivo vecino. Los estilos deben estar cargados en la vista previa. Los argumentos son los datos que Storybook entrega al componente. La función `play` corre después de que la historia se dibuja y recibe herramientas para consultar y accionar esa superficie.

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect } from "storybook/test"
import { Resultados } from "./Resultados"

const meta = {
  title: "Lumbre/Resultados",
  component: Resultados
} satisfies Meta<typeof Resultados>
export default meta
type Historia = StoryObj<typeof meta>

const aviso = {
  id: "aviso", nombre: "Aviso persistente", estado: "documentada",
  condicion: "Permanece mientras el comercio siga cerrado",
  detalle: "La pantalla conserva el aviso mientras dure la causa.",
  ruta: "/guias/aviso"
} as const
const breve = {
  id: "breve", nombre: "Notificación breve", estado: "documentada",
  condicion: "Desaparece aunque el problema continúe",
  detalle: "Confirma acciones que ya terminaron.",
  ruta: "/guias/breve"
} as const

export const Comparar: Historia = {
  args: { fichas: [aviso, breve] },
  play: async ({ canvas, userEvent }) => {
    const primero = canvas.getByRole("button", { name: /Ver explicación de Aviso/ })
    const segundo = canvas.getByRole("button", { name: /Ver explicación de Notificación/ })
    await expect(canvas.queryAllByRole("link")).toHaveLength(0)
    await userEvent.click(primero)
    await userEvent.click(segundo)
    await expect(primero).toHaveAttribute("aria-expanded", "true")
    await expect(segundo).toHaveAttribute("aria-expanded", "true")
    await expect(canvas.getAllByRole("link")).toHaveLength(2)
    await userEvent.click(primero)
    await expect(primero).toHaveAttribute("aria-expanded", "false")
    await expect(canvas.getByRole("link", { name: /Notificación/ }))
      .toHaveAttribute("href", "/guias/breve")
    await expect(canvas.queryByRole("link", { name: /Aviso/ })).toBeNull()
  }
}

export const SinFuente: Historia = {
  args: { fichas: [{
    id: "aviso", nombre: "Aviso persistente", estado: "pendiente",
    condicion: aviso.condicion, motivo: "Falta verificar la fuente"
  }] },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Falta verificar la fuente")).toBeVisible()
    await expect(canvas.queryByRole("button")).toBeNull()
    await expect(canvas.queryByRole("link")).toBeNull()
  }
}

export const NombreLargo: Historia = {
  args: { fichas: [{ ...aviso,
    nombre: "Aviso de indisponibilidad programada del comercio"
  }, breve] }
}
```

Leé la primera historia como una pequeña escena. Antes del primer clic, ningún enlace de la lista debería estar expuesto. Después de abrir ambas fichas, los dos controles comunican la apertura y existen dos vínculos accesibles. Al cerrar el primero queda disponible la guía de notificación y se comprueba su ruta. Consultamos por función y nombre en vez de depender de la posición de un elemento dentro de una serie de contenedores. Si alguien cambia el botón por un elemento visual sin semántica, la prueba pierde la posibilidad de encontrarlo. Ese fallo tiene valor aunque el píxel de la flecha siga en el mismo lugar.

Hay una sutileza en el final de la historia. Si la compartís con diseño después de que terminó la interacción, la pantalla muestra solamente la segunda ficha abierta. Una captura automática del estado final tampoco registraría la comparación simultánea. Podés crear una historia adicional que termine después del segundo clic o tomar una captura en una prueba de navegador justo antes del cierre. Elegí según quién necesite inspeccionarla. Para una revisión con diseño resulta cómodo abrir un enlace directo y encontrar la escena lista, sin tener que detener la reproducción en el instante preciso.

El segundo ejemplo comprueba la ausencia de acciones dentro de una lista con un único resultado pendiente. Si después agregás un botón general para reintentar la búsqueda, esa expectativa se va a volver demasiado amplia. Acotá la consulta al artículo correspondiente y al nombre del control de explicación. Las buenas pruebas tienen una sensibilidad parecida a la de un buen sistema de señalización. Tienen que avisar ante una decisión importante que cambió y tolerar modificaciones legítimas en el entorno. Revisá el alcance de las consultas cada vez que una historia empiece a incluir más responsabilidades.

Probá romper la apertura de manera intencional en una copia de trabajo. En la rama que agrega el identificador, vaciá primero el conjunto. La historia de comparación debería fallar al comprobar el estado del primer botón después del segundo clic. Restaurá la implementación y verificá que vuelve a pasar. Acabás de comprobar que tu prueba distingue dos comportamientos que en la composición original resultaban idénticos. Es una manera económica de revisar la calidad de una prueba escrita por IA, especialmente cuando sus afirmaciones parecen numerosas y convincentes.

Para el reordenamiento necesitás una escena con una acción adicional. Creá un pequeño contenedor de demostración con un botón que intercambie el orden de los dos registros, manteniendo la misma identidad de búsqueda. Abrí únicamente el aviso, invertí el orden y consultá de nuevo los botones por nombre. Buscá el estado expandido del aviso y verificá que su vínculo sigue apuntando a la misma ruta. Si guardás referencias a nodos anteriores sin volver a consultarlos, podrías estar mirando elementos que ya salieron del documento. Agregá una segunda escena donde cambia la identidad de búsqueda y se espera el reinicio.

Finalmente, invitá a quien escribió las condiciones del catálogo a mirar la historia de nombre largo. Leé las primeras palabras de cada renglón y compará lo que entendés al recorrer rápido con el sentido completo. A veces una corrección editorial resuelve un problema que parecía exigir otra variante de diseño. Probá «El aviso sigue visible hasta que el comercio reabra» y discutí si eso sigue siendo cierto cuando el usuario cambia de comercio. Una historia estable hace que esa conversación ocurra sobre el mismo estado y la misma versión del contenido.

## 25.8. Leer diferencias visuales sin aprobarlas a ciegas

**Figura 99 · Una diferencia en Storybook**

![Una coincidencia visual deja pendientes el teclado y las notificaciones de estado.](graficos/99.svg)

Una coincidencia visual deja pendientes el teclado y las notificaciones de estado.

En una revisión posterior, alguien modifica el espacio del resumen y el servicio de integración continua devuelve decenas de capturas con diferencias. La integración continua es el proceso que ejecuta controles ante un cambio compartido del código. En el primer par de imágenes, el párrafo de condición subió cuatro píxeles, tal como se había pedido. En el segundo, también subió el vínculo a la fuente. Antes de aprobar ambos casos, abrí las herramientas de desarrollo y medí la distancia local entre el último renglón de la explicación y su vínculo. Tal vez todo el panel subió porque su hermano anterior ocupa menos espacio.

Esa distinción entre desplazamiento global y distancia local es una de las mejores contribuciones que podés hacer desde diseño gráfico. Una comparación de píxeles registra que una forma se movió. Para saber qué relación cambió, fijate en el ritmo respecto de los elementos vecinos, la alineación con la retícula y la posición de los cortes de línea. Si el título ahora ocupa una línea extra, todas las diferencias verticales posteriores pueden tener una causa común. Una prueba de estilo calculado que compare la distancia entre dos rectángulos puede complementar la imagen cuando esa relación sea una condición del diseño.

Playwright permite controlar un navegador y comparar capturas contra imágenes de referencia guardadas. La primera vez necesitás generar e inspeccionar la referencia con una versión que el equipo considere correcta. El primer intento puede fallar al crear el archivo que faltaba. En las ejecuciones siguientes se compara el resultado con esa referencia. Fijá navegador, sistema, fuentes instaladas, escala y tamaño del área visible. Una fuente de reemplazo puede cambiar el ancho de cada palabra y provocar una cascada de diferencias legítimas para ese entorno. Verificá qué archivo tipográfico terminó cargándose además de esperar a que finalice la carga.

Este fragmento de prueba requiere Playwright Test, una dirección base configurada para el servidor de Storybook y una historia disponible con el identificador indicado. Confirmá el identificador en tu instalación. Usamos la historia del nombre largo porque empieza cerrada y carece de interacción automática. La primera captura registra el foco y la segunda conserva ambas fichas abiertas. Entramos directamente en la vista de la historia para dejar afuera los controles de Storybook.

```ts
import { test, expect } from "@playwright/test"

test("comparar en una pantalla angosta", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto("/iframe.html?id=lumbre-resultados--nombre-largo&viewMode=story")
  const lista = page.getByRole("region", { name: "Resultados" })
  const aviso = lista.getByRole("button", { name: /Ver explicación de Aviso/ })
  const breve = lista.getByRole("button", { name: /Ver explicación de Notificación/ })
  await expect(aviso).toBeVisible()
  await page.evaluate(async () => { await document.fonts.ready })
  await aviso.focus()
  await expect(aviso).toBeFocused()
  await expect(page).toHaveScreenshot("foco.png", { fullPage: true })
  await page.keyboard.press("Space")
  await page.keyboard.press("Tab")
  await expect(lista.getByRole("link", { name: /Aviso/ })).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(breve).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(lista.getByRole("link", { name: /Notificación/ })).toBeVisible()
  await expect(lista.getByRole("link", { name: /Aviso/ })).toBeVisible()
  await expect(page).toHaveScreenshot("comparacion.png", { fullPage: true })
})
```

El foco programático inicial hace determinista el punto de partida, aunque deja pendiente la comprobación de cómo se llega al primer botón desde la aplicación. Si tu navegador decide mostrar el indicador de foco solo después de una acción de teclado, ingresá con Tab desde un control anterior conocido y confirmá visualmente el contorno. La segunda captura cubre el documento completo y permite revisar los dos detalles. Sumá una captura del área visible cuando investigues elementos fijos, porque ver una página entera en una imagen puede ocultar cuánto trabajo de desplazamiento exige llegar a una condición.

Aparece una tentación habitual al configurar la tolerancia. Si sobran diferencias diminutas por suavizado de bordes, permitís que cambie un porcentaje de la imagen. En una página alta, incluso un porcentaje chico podría cubrir por completo la desaparición de un indicador de foco. Probá quitar ese indicador en una rama temporal y verificá si tu configuración lo detecta. Si pasa inadvertido, reducí el área comparada alrededor del control dejando margen para el contorno exterior, revisá la tolerancia y agregá una comprobación específica. Una captura recortada exactamente al rectángulo del botón podría perder el foco que querías proteger.

La IA puede agrupar diferencias por patrones y sugerir por dónde investigar. Entregale la referencia, la imagen actual, la diferencia y el cambio de estilos autorizado. Pedile que distinga desplazamientos repetidos de cambios locales, anote regiones que no pudo interpretar y proponga una medición para contrastar cada hipótesis. Cuando diga que la causa es la tipografía, inspeccioná los archivos cargados y los estilos calculados. Cuando diga que el cambio es imperceptible, preguntate qué tarea quedó cubierta por esos pocos píxeles. La decisión de actualizar una referencia requiere conocer la intención del cambio.

Antes de cerrar la revisión, dejá registrado qué referencias cambian y por qué. Si el espaciado autorizado afecta a cinco historias, explicá la relación y señalá la que mejor lo muestra. Si aparece una sexta con un cambio de color, separala para investigar. Actualizá el conjunto aprobado en el entorno acordado y corré otra vez las pruebas sobre la misma versión. Una segunda ejecución limpia ayuda a descubrir datos variables, transiciones pendientes o diferencias de renderizado que habrían vuelto a aparecer al día siguiente.

## 25.9. Laboratorio de una comparación que sobrevive a los cambios

Reservá una sesión de trabajo para reconstruir el incidente de Clara. Podés completar el núcleo de este laboratorio con Node compatible con el ejemplo, un editor y dos hojas de papel. Si tenés un proyecto con React, Storybook y Playwright, hacé también la verificación en navegador. El resultado buscado es una explicación demostrable de qué se conserva cuando cambiás una condición del sistema. Al final deberías poder mostrar el pedido original, una decisión visual, una prueba que falla por la razón esperada y la evidencia de la corrección.

Empezá por escribir el pedido del comercio cerrado en el centro de la primera hoja. Debajo, anotá dos preguntas que una persona tendría que responder para elegir una pieza. Una podría ser cuánto dura el cierre. Otra, qué posibilidad de actuar necesita quien recibe el mensaje. Inventá dos guías de componentes de tres líneas cada una y marcá la frase que permite decidir. Para que el ejercicio sea justo, incluí una característica compartida por ambas opciones. Las dos pueden mostrar un ícono de advertencia. Esa coincidencia te obliga a buscar la diferencia que importa para la tarea.

Dibujá las fichas cerradas y escribí el resumen de cada guía con una sola oración. Doblá la hoja para ocultar las fuentes y tratá de justificar una elección usando solamente los resúmenes. Desplegala y verificá si aparece alguna excepción que invierta la elección. Si trabajás con otra persona, intercambien las hojas antes de leer las guías. Si practicás solo, registrá que se trata de una inspección propia. Esa aclaración es importante cuando conviertas el ejercicio en material para una entrevista.

Pasá al programa de TypeScript y ejecutalo sin cambios. Esperá el mensaje de las tres pruebas. A continuación, modificá solamente la referencia de la primera aparición de breve para que apunte a su guía correcta. La prueba original debería fallar porque todavía espera una ficha pendiente. Leé el motivo y ajustá la expectativa a documentada. Ahora reemplazá temporalmente el texto de la guía de aviso por espacios en blanco. El primer resultado debería quedar pendiente. Confirmalo con una prueba específica, restaurá el texto y dejá cada caso en una preparación independiente si vas a conservarlos en el proyecto.

En la segunda hoja dibujá una secuencia de cuatro momentos. Primero las fichas aparecen cerradas. Después abrís la primera. En el tercer momento invertís el orden y en el cuarto abrís la que sigue cerrada. Escribí debajo de cada dibujo los identificadores abiertos y el control que tiene el foco si la acción se hizo desde el teclado. Para invertir el orden, suponé que usaste un botón externo estable. Vas a notar que la posición de una ficha, su apertura y la ubicación del foco pueden cambiar por separado. Volvé a dibujar la secuencia usando una posición numérica como única memoria de apertura y señalá el primer momento en que divergen.

Si vas a trabajar en navegador, copiá los tipos compartidos y el fragmento de React en un módulo de tu proyecto, cargá los estilos y prepará las historias. Revisá que la ruta de importación coincida con el nombre del módulo. Ejecutá la historia de comparación y la de fuente pendiente. Después montá el ejemplo de nombre largo y hacé el recorrido de teclado de la prueba visual primero a mano. Mirá la consola ante errores de carga y verificá que los enlaces estén en el orden que esperás. Las rutas de ejemplo son ficticias. Para ensayar la navegación completa, agregá dos páginas locales de prueba con las guías que escribiste.

Generá las capturas iniciales y revisalas antes de aceptarlas. Aplicá el atributo de densidad compacta al contenedor de la lista, repetí la captura y medí las dos distancias que definimos con tokens. La separación entre título y condición debería pasar de doce a ocho píxeles CSS, y la del vínculo respecto del párrafo debería seguir en doce en este ejemplo. Medí los bordes de las cajas de los elementos en el navegador. El espacio óptico entre las letras incluye además las métricas de la fuente y la altura de línea. Si las cifras de las cajas son correctas pero la composición parece desigual, explorá esa segunda capa.

### El desafío de una fuente que cambia de versión

La persona abre las dos fichas y usa el enlace de la primera para consultar la guía. Al volver, el catálogo trae una revisión nueva de esa guía. El nombre del componente y su identificador se conservan, pero la condición de persistencia cambió. El segundo resultado sigue exactamente igual. El pedido de producto exige que la persona pueda continuar su trabajo sin atribuirle a la versión nueva una explicación que leyó en la anterior. ¿Qué conservarías y qué tendrías que invalidar? Escribí tu respuesta antes de leer la solución y ensayá el caso en que el foco está fuera de la lista.

Una solución posible consiste en distinguir la identidad del componente de la identidad de su evidencia. Conservá el identificador del componente para ordenar y reconocer la ficha. Guardá además qué revisión estaba abierta. Para considerar vigente la apertura, exigí que coincidan componente y revisión. Cuando cambia la fuente, la primera ficha muestra su condición actual y un aviso de actualización con la posibilidad de consultar de nuevo el detalle verificado. La segunda sigue abierta. Si el nuevo texto todavía está pendiente de verificación, aplicá el estado correspondiente y retirá el vínculo anterior. Evitá mostrar una condición nueva junto a un párrafo viejo durante la transición.

Pensá ahora en la continuidad de lectura. Si el foco estaba en un control que sobrevive, dejalo allí y comunicá el cambio de forma breve. Si estaba en el vínculo que desaparece, elegí un destino en esa misma ficha y comprobá el recorrido siguiente. Si todo ocurre al regresar desde otra página, probá también cómo restaura el navegador la posición y si tus datos se actualizan al volver. Simulá primero la llegada de la revisión con un botón de desarrollo. Después probá el flujo real de navegación. Son dos preguntas distintas y cada una puede fallar aunque la otra esté resuelta.

El costo de esta solución es que alguien que acababa de abrir el detalle tiene que volver a hacerlo. Existe otra opción razonable cuando los cambios son frecuentes. Mantené abierto el panel, reemplazá la evidencia completa en una sola actualización y destacá la condición modificada con una indicación textual. Compará las propuestas con una tarea donde la corrección cambie la elección adecuada. Observá cuántas personas detectan la revisión, cuántas justifican bien la decisión y qué esfuerzo implica retomar la tarea. Elegí con esos resultados y con el riesgo de aplicar una guía desactualizada.

### Cambiar de asistente sin perder la prueba

Antes de dar por terminado el laboratorio, hacé una pasada con un segundo asistente en una sesión nueva. Usá una copia de trabajo que todavía tenga el defecto de apertura exclusiva. Prepará una carpeta con el encargo, las dos referencias de diseño, el archivo de tokens, las historias y los comandos que funcionaron en tu instalación. Incluí un inventario de las herramientas que habías utilizado y del acceso efectivo que necesitás para esta tarea. Si el segundo entorno puede leer archivos pero carece de un navegador, anotá la limitación y ofrecé las capturas como referencia. Conservá pendiente la ejecución que requiere el navegador.

Pedile que describa el defecto y proponga una corrección basada en archivos que pudo consultar. Antes de aceptar el cambio, exigí que indique cuál de las historias debería fallar y en qué paso. Esa predicción te permite distinguir una explicación basada en el comportamiento de una respuesta que solamente reconoce nombres habituales de componentes. Aplicá la corrección en la copia y ejecutá las mismas pruebas con las mismas versiones. Compará también qué archivos modificó. Resolver la apertura cambiando la expectativa de la historia destruiría precisamente la garantía que querías transportar.

Si el segundo asistente necesita una conversación anterior para interpretar qué significa una búsqueda nueva, recuperá esa decisión y escribila junto a la prueba de identidad. Repetí el ejercicio con otra sesión limpia. El costo de esa segunda pasada te muestra cuánta información dependía de tu memoria. Cuando alguien se incorpore al equipo, va a poder aprovechar la misma carpeta aunque elija otras herramientas para programar.

Para tu portfolio, prepará una pieza breve que empiece con las dos tarjetas originales y la maniobra de la captura. Señalá que el caso y los datos son simulados. Mostrá la nota de comportamiento que agregaste en diseño, una ejecución que descubre la apertura exclusiva y la comparación visual con las dos explicaciones disponibles. Incluí una frase que identifique qué sugirió la IA, qué verificaste y qué cambiaste por criterio propio. Si solamente realizaste la parte de papel y Node, presentá esa evidencia y dejá el resto como protocolo de validación pendiente.

La conversación profesional más interesante suele empezar cuando alguien pregunta qué harías si mañana cambia la biblioteca. Podés responder mostrando el nombre semántico que conserva una relación visual, la historia que documenta una interacción y la captura cuya aprobación tiene un motivo. Cada una protege algo distinto. Cuando esos controles empiezan a correr en una máquina compartida aparecen preguntas sobre versiones de navegador, archivos disponibles, permisos para leer el diseño y costo de repetir una ejecución. En el próximo capítulo vas a llevar esas preguntas al entorno de nube donde el equipo necesita reproducir tu trabajo.

## Lecturas para profundizar

- [Figma MCP Server, herramientas y ejemplos](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/) Revisá qué información devuelve cada lectura y qué contexto necesita el cliente.
- [Design Tokens Format Module 2025.10](https://www.designtokens.org/tr/2025.10/format/) Consultá las dimensiones, las referencias y las reglas para resolverlas.
- [React, useId](https://react.dev/reference/react/useId) Profundizá en las asociaciones accesibles y su diferencia con las claves de listas.
- [Storybook, pruebas de interacción](https://storybook.js.org/docs/writing-tests/interaction-testing) Explorá cómo accionar una historia y verificar resultados observables.
- [Playwright, comparaciones visuales](https://playwright.dev/docs/test-snapshots) Estudiá la generación de referencias y los efectos del entorno de ejecución.
- [W3C, pautas de accesibilidad WCAG 2.2](https://www.w3.org/TR/WCAG22/) Volvé a los criterios de contraste, redistribución, foco y tamaño de objetivos para evaluar tus propias variantes.
