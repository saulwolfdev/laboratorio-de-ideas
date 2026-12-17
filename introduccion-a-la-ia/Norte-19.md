# Capítulo 19. Cuando tres agentes están de acuerdo y los tres se equivocan

## 19.1. El restaurante que seguía recibiendo pedidos

Son las once y media de la noche. En la pantalla del teléfono aparece una hamburguesa iluminada desde atrás, una promoción vigente y una etiqueta verde que dice abierto. Tocás la foto. Elegís dos guarniciones, descartás el extra de panceta, volvés a la carta para agregar una bebida y llegás al carrito. Ahí te enterás de que podés recibir la comida mañana a las doce del mediodía. El local sigue abierto, la cocina todavía prepara pedidos y los repartidores ya terminaron su turno. Cada afirmación de la tarjeta era cierta. La expectativa que te llevaste también era razonable.

En una prueba ficticia de GIRA, un catálogo de delivery, seis de ocho participantes interpretaron que podían recibir la comida esa misma noche. Cuatro señalaron espontáneamente el color de la etiqueta cuando les preguntamos qué los había convencido. Uno reconstruyó el recorrido de la mirada con bastante precisión. Había leído abierto, había visto la moto debajo del nombre y había dado por hecho que las dos cosas estaban relacionadas. El equipo cambió el verde por un gris oscuro. En la siguiente ronda volvió a aparecer la misma interpretación. La moto seguía ahí.

Te propongo trabajar como responsable de esa pantalla. Tenés que elegir componentes del sistema de diseño, conservar la personalidad visual de GIRA y llegar a una implementación que aguante cambios de disponibilidad mientras alguien recorre la lista. Abrís Lumbre, un asistente que busca componentes a partir de un pedido de producto, y cargás el caso. Pedís tres revisiones independientes, una de diseño gráfico, otra de experiencia de uso y otra de frontend. Llegan tres recomendaciones de reutilizar la etiqueta de estado que ya existe. Hasta coinciden en la variante.

Antes de preguntar cuánta confianza le tenés a esa coincidencia, averiguá qué vio cada participante. Los tres recibieron un resumen que decía que los usuarios confundían el horario de cierre. Los tres encontraron la misma página del catálogo bajo la palabra horario. Los tres vieron una captura recortada justo por encima de la moto. La primera transformación del material se había llevado puesta la relación que explicaba buena parte del problema. La concordancia posterior te cuenta algo sobre lo fácil que resulta repetir una interpretación cuando compartís sus premisas.

En sistemas de inteligencia artificial llamamos agente a un proceso capaz de perseguir un objetivo mediante decisiones sobre los próximos pasos, dentro de un conjunto de recursos y límites. Podría buscar una variante, inspeccionar sus propiedades, advertir que necesita ver otra pantalla y pedirla. Cuando varios de esos procesos se reparten un trabajo y sus resultados influyen en una decisión común, hablamos de un sistema multiagente. El código que organiza las tareas puede ser perfectamente convencional. En este capítulo vamos a reservarle al programa buena parte del control.

¿Para qué querrías varios procesos si acabás de ver cómo se equivocan juntos? Volvé a la situación de la moto. Para encontrar una solución necesitás cruzar el modo en que una persona leyó una composición, la estructura de información que recibe el teléfono y las posibilidades reales de los componentes instalados. Cada investigación puede avanzar bastante sin conocer la respuesta de las demás. Además, necesita materiales diferentes. Podés darle a quien investiga la lectura una captura completa y notas anonimizadas, mientras el proceso que estudia el código recorre ejemplos de respuestas del servicio sin distraerse con entrevistas. La división empieza a tener una razón comprobable.

Definí ahora qué vas a considerar una mejora. Mostrale a una persona una lista con locales que aceptan pedidos para momentos distintos. Dale una dirección ya elegida y pedile que encuentre dónde puede pedir para recibir esta noche. Antes de entrar a un local, pedile que anticipe cuándo llegaría la comida y qué dato usó. Registrá por separado la elección y la explicación. Alguien puede acertar porque conoce el barrio. Otra persona podría interpretar bien la tarjeta y elegir un comercio para mañana porque le conviene el descuento. El guion de prueba tiene que permitirte distinguir esos casos.

Para el ejercicio, la medida principal va a ser la proporción de ocasiones en las que alguien anticipa entrega inmediata al ver una oferta que solamente admite programación para otro día. El denominador son las observaciones válidas de esas ofertas bajo la consigna acordada. Guardá cuántas corresponden a la misma persona. Si cada participante mira diez tarjetas, las diez respuestas comparten experiencia previa y aprendizaje. Sumarlas como si hubieras convocado diez veces más gente te daría una tranquilidad difícil de justificar. Acompañá la medida con la capacidad de encontrar ofertas que sí llegan hoy. Ocultar toda la información podría bajar el primer error a costa de volver inútil el catálogo.

Esa pareja de medidas va a guiar bastante más que la redacción de una etiqueta. También te permite juzgar la arquitectura. Si una consulta directa al catálogo y dos pruebas de interfaz encuentran el problema, agregar cinco agentes tiene que demostrar alguna ganancia que justifique su demora. Si una revisión distribuida descubre que la versión instalada carece de soporte para una segunda línea y evita que presentes una propuesta inviable, ya tenés una ventaja concreta para incluir en la comparación. Conservá el caso original. Lo vas a necesitar para saber de dónde vino la diferencia.

## 19.2. Cómo repartir una pregunta sin perder el contexto

**Figura 79 · Tres revisiones de una pantalla**

![Repartir preguntas permite distinguir lo que cada revisión puede demostrar.](graficos/79.svg)

Repartir preguntas permite distinguir lo que cada revisión puede demostrar.

Imaginá que en una reunión de diseño entregás tres sobres. El primero contiene una captura y transcripciones breves. El segundo lleva la definición de los datos de disponibilidad y tres respuestas de ejemplo. El tercero incluye las fichas de los componentes y la versión instalada en el proyecto. En los tres sobres repetís la tarea del comprador, el momento de la consulta, la modalidad elegida y una referencia al mismo comercio de prueba. Dejás afuera las conclusiones de la reunión anterior. Querés que cada persona vuelva con algo que las demás puedan verificar.

El equivalente técnico es una asignación con un objetivo acotado, acceso a materiales específicos, una condición de finalización y una forma prevista de entregar el resultado. Armá primero lo que tienen en común. En nuestro ejemplo, la dirección ya tiene cobertura, la modalidad es envío a domicilio y el reloj de la prueba marca las 23.30 en la zona del comercio. La pregunta es qué puede prometer la tarjeta sobre la próxima entrega para esa selección. Si omitís la modalidad, alguien puede traer una excelente respuesta sobre retiro en el local. Si omitís el reloj, dos investigadores podrían ver estados diferentes y tener razón.

Una manera sencilla de mantener esa coincidencia es preparar una instantánea. En informática, una instantánea conserva el estado relevante de ciertos datos en un momento determinado. Podés construirla con archivos de prueba, una captura identificada y un registro de qué versión de cada fuente se usó. En Lumbre le vamos a poner el identificador noche-07. Los agentes pueden recibir partes diferentes de esa instantánea y devolver el identificador con sus hallazgos. El servidor conserva la relación entre la asignación y la instantánea. Un texto generado por el modelo que diga noche-07 sirve de ayuda para leer, pero el servidor tiene que poder comprobar qué material entregó realmente.

Quien estudia la interpretación busca rastros de cómo se construyó la expectativa. Pedile que relacione cada observación con una frase, un gesto documentado o una posición visible en la captura. También tiene que buscar una explicación alternativa. En nuestra escena, dos personas dijeron que habían usado el tiempo estimado debajo del precio. Descubrimos que esa cifra correspondía a la duración del viaje una vez despachado el pedido. La moto y el texto de veinte minutos formaban una unidad visual. La pregunta por el color había dejado afuera otra pista importante.

Quien investiga el dominio, que es el conjunto de conceptos y reglas del negocio, tiene una tarea distinta. Debe averiguar qué condiciones permiten afirmar que la entrega está disponible ahora. Puede seguir las referencias del contrato del servicio y consultar ejemplos autorizados. Necesita distinguir un comercio abierto, una cocina que acepta pedidos, un envío habilitado y una franja horaria reservable. Podría encontrar que el servicio informa una próxima apertura comercial sin confirmar si habrá reparto. En ese caso conviene que devuelva con precisión qué información le falta para sostener una promesa sobre mañana.

El tercer encargo consiste en revisar composición e implementación. ¿La tarjeta permite reemplazar el renglón de logística? ¿Una etiqueta larga puede crecer en altura? ¿Qué lee una persona que navega por enlaces si cada tarjeta es un único enlace? Quien investiga puede abrir los ejemplos del catálogo, seguir la referencia al componente y ejecutar pruebas aisladas en un entorno preparado para eso. Pedile que documente la propiedad que habilita cada intervención y una limitación comprobada. Es bastante fácil describir un componente ideal usando el nombre de uno que existe.

Podés representar parte de ese reparto con tipos. El fragmento siguiente documenta el acuerdo interno de Lumbre. Las cadenas cortas sirven para ubicar el caso en registros y los valores literales limitan qué tareas acepta el programa al compilar. La comprobación de datos que llegan desde afuera requiere trabajo adicional.

```ts
type Area = "lectura" | "dominio" | "componente"

type Encargo = {
  id: string
  area: Area
  instantanea: string
  pregunta: string
  fuentesPermitidas: readonly string[]
  limiteConsultas: number
}

type Evidencia = {
  fuente: string
  ubicacion: string
  observacion: string
}

type Informe = {
  afirmacion: string
  evidencias: Evidencia[]
  dudas: string[]
}
```

Fijate en algo que queda deliberadamente afuera del informe. El modelo carece de un campo para asignarse permisos o declararse árbitro. El programa conoce el área porque creó el encargo. También sabe qué fuentes estaban disponibles y puede comprobar que una ubicación exista antes de convertirla en un enlace. Te va a quedar pendiente revisar si la observación sostiene la afirmación. Un enlace válido a la documentación de horarios puede ser irrelevante para una conclusión sobre reparto. Esa distancia entre encontrar material y justificar una decisión merece una parte visible de la interfaz.

Una buena prueba del reparto consiste en imaginar qué pasa cuando retirás un sobre. Sin lectura todavía podrías demostrar qué dice el servicio, aunque perderías la explicación de por qué una frase cierta genera una expectativa equivocada. Sin dominio podrías diseñar una solución atractiva con información que nadie produce. Sin implementación podrías decidir qué debería entenderse y dejar pendiente el costo de conseguirlo. Las tres ausencias tienen consecuencias distintas. Si al sacar un encargo no podés nombrar qué conocimiento perdés, examiná la posibilidad de eliminarlo.

Para cerrar esta primera división dibujá en papel el momento en que las investigaciones necesitan encontrarse. En GIRA ocurre cuando alguien propone que el renglón diga entrega mañana de doce a dos. Ahí convergen la interpretación de una fecha, la existencia de una franja y el espacio que ocupa la frase. Hasta ese punto podés trabajar en paralelo. A partir de ahí necesitás una persona o un proceso que lea el conjunto y reconozca dependencias. Acabás de identificar una frontera de coordinación usando una decisión de diseño que sabés explicar.

## 19.3. Quién conserva la conversación

Mientras los tres encargos están en marcha, la diseñadora que pidió la revisión agrega un dato. GIRA también admite retiro y la semana próxima va a estrenar un selector para alternar modalidades. ¿A quién le llega esa aclaración? Según cómo hayas organizado los intercambios, podrías tener una sola conversación que conserva el contexto, tres conversaciones que se enteran en momentos diferentes o una cadena donde únicamente la última persona recibe la novedad. Cada disposición tiene consecuencias que se ven en la pantalla.

Empezá por el caso más fácil de razonar. Un coordinador conserva la conversación con la diseñadora, encarga las tres investigaciones y recibe informes. Puede ser una función de Node con pasos definidos. También podría usar un modelo para decidir si una consulta necesita investigar el dominio. En ambos casos es responsable de saber qué pregunta se está contestando y quién tiene la oportunidad de responder. Cuando el coordinador invoca a otro agente como herramienta, recibe el resultado y retoma la tarea. La diseñadora conserva un único interlocutor.

En GIRA el coordinador podría anotar el retiro como alcance de una exploración futura y sostener el caso de entrega de esta noche. Si la aclaración cambia la modalidad que se está evaluando, tiene que abrir una revisión nueva. A veces alcanzará con repetir dos investigaciones y conservar una comprobación de ancho del componente. Para decidirlo mirá de qué dependía la comprobación. Medir el espacio disponible entre dos márgenes puede seguir siendo válido. Medir el alto alcanzado por una frase que acaba de cambiar requiere repetir la prueba. La forma económica de reutilizar resultados consiste en conocer los supuestos que los mantenían vigentes.

Existe otra disposición muy útil cuando el siguiente participante necesita conducir la conversación. Se llama transferencia de control o handoff. Imaginá que Lumbre detecta que la diseñadora está armando una excepción al sistema de diseño y que el siguiente paso consiste en documentar el caso con el equipo de mantenimiento. Un agente especializado podría hacerse cargo de preguntar por las variantes afectadas, preparar el ejemplo y acompañar la revisión. La guía de transferencias del SDK de agentes de OpenAI muestra cómo describir ese destino y filtrar el historial que recibe. En tu producto tenés que decidir además qué entiende la persona sobre ese cambio.

Pensá en una entrevista donde cada nuevo interlocutor vuelve a preguntar qué comercio estabas mirando. Una transferencia que descarta demasiado contexto cuesta tiempo y confianza. En el extremo opuesto, reenviar toda la entrevista con el comprador para justificar una propiedad de CSS expone material innecesario. Prepará un resumen del objetivo, los acuerdos vigentes, el caso reproducible y la pregunta pendiente. Dejá a la vista a quién pasa la consulta y cómo se vuelve al punto anterior. La posibilidad de volver necesita una implementación concreta, con un estado conservado y una ruta permitida.

### Qué quiere decir enjambre

Vas a encontrar la palabra inglesa swarm para hablar de enjambres de agentes. El uso varía entre proyectos. Para este ejercicio vamos a llamar enjambre a una organización en la que varios participantes pueden tomar trabajos disponibles y proponer nuevas tareas mediante reglas locales. Una cola compartida guarda los pendientes. Cada agente consulta qué puede atender según sus capacidades. El orden final depende de lo que vayan encontrando. Un programa común todavía puede poner límites, registrar asignaciones y decidir cuándo se terminó el presupuesto.

Considerá una auditoría de un sistema con doscientas tarjetas. La investigación de logística descubre una variante vieja que también aparece en una pantalla de favoritos. Agrega una tarea para inspeccionar esa pantalla. Otra investigación encuentra el mismo uso desde una búsqueda de íconos. Si ambas crean trabajos diferentes, se desperdician recursos y se duplica la evidencia. Definí una identidad para la tarea que incluya la pantalla, la revisión, la modalidad y la pregunta a resolver. Si los cuatro datos coinciden, el programa puede adjuntar otra referencia al pendiente que ya existe. Si una investiga retiro y la otra envío, necesitás conservar las dos.

Hay un detalle que se aprecia recién al probar con dos procesos reales. Ambos pueden leer que la tarea está libre antes de que alguno consiga marcarla como tomada. Una opción en MongoDB consiste en buscar y actualizar el mismo documento en una operación condicional. El filtro exige que siga pendiente y el cambio registra quién la tomó, hasta cuándo y con qué número de intento. Al guardar el resultado se exige ese intento y una asignación todavía válida. Así evitás que un proceso que volvió tarde reemplace lo que entregó quien recuperó el trabajo. Para impedir duplicados en la creación también necesitás una restricción de unicidad sobre la identidad acordada.

La libertad para agregar trabajo tiene un precio. Un revisor descubre favoritos, favoritos descubre promociones y promociones vuelve a encontrar el catálogo. Limitá las pantallas autorizadas, la cantidad de expansiones y la profundidad de esas relaciones. Mostrá qué quedó sin explorar cuando se alcance el límite. Un enjambre puede resultar útil para descubrir un territorio de tamaño incierto. En nuestra tarjeta ya sabés qué tres preguntas querés contestar y dónde tienen que converger. Empezaría con el coordinador y tres encargos definidos. Reservaría la exploración abierta para investigar cuánto se extiende el problema después de demostrarlo en una pantalla.

En la primera sesión ya tenés una pequeña prueba para hacer con colegas. Repartí los sobres, dejá que cada cual trabaje diez minutos y pediles que marquen las veces que necesitaron información de otro sobre. Si las consultas cruzadas fueron permanentes, probá agrupar esas dos investigaciones. Si casi todas ocurrieron al elegir una frase, conservá la división y organizá una revisión conjunta al final. Estás midiendo el costo de coordinar antes de gastar una sola llamada a un modelo.

## 19.4. Qué significa estar de acuerdo

**Figura 80 · Acuerdo y evidencia**

![Tres agentes pueden repetir el mismo error si comparten un dato desactualizado.](graficos/80.svg)

Tres agentes pueden repetir el mismo error si comparten un dato desactualizado.

Llegan los informes. Lectura recomienda sacar los veinte minutos. Dominio propone conservarlos porque la duración estimada del trayecto sigue siendo correcta. Implementación confirma que la tarjeta admite un texto alternativo y que el ícono de la moto forma parte del mismo renglón. ¿Tenemos dos votos contra uno? Probá escribir las afirmaciones exactas. La duración del viaje sigue siendo de veinte minutos. Ver veinte minutos al lado de una moto puede hacer que alguien espere una entrega próxima. La propiedad de logística acepta una cadena de texto. Las tres podrían ser ciertas a la vez.

La operación más importante de una síntesis consiste en conseguir que dos afirmaciones hablen de lo mismo antes de compararlas. Para eso conviene precisar sujeto, condición y momento. Si un informe sostiene que el comercio acepta pedidos a las 23.30 y otro afirma que carece de reparto a esa hora, conservá ambos. Si dos fuentes dan respuestas distintas sobre la posibilidad de elegir una franja para la misma dirección, en el mismo instante y con la misma modalidad, abrí un conflicto. La resolución va a depender de cuál de esas fuentes tiene autoridad sobre esa operación.

Supongamos que una ficha editorial dice que el local reparte hasta medianoche. El servicio de disponibilidad indica que cerró los turnos a las once por falta de capacidad. La ficha describe un horario habitual. El servicio informa lo que puede contratarse en ese momento. Para redactar una política de horarios la ficha podría servir. Para ofrecer un turno esta noche, en nuestro producto el equipo acordó consultar el servicio. Esa prioridad tiene que quedar documentada por quienes conocen la operación. Dársela a la fuente más nueva por sistema podría hacer que una publicación de redes desplace una condición contractual.

Hay desacuerdos que se resuelven mediante una medición. El agente de componentes cree que el texto entra en dos líneas. La diseñadora ve tres en su teléfono. Pediles el ancho real del contenedor, la familia tipográfica que terminó cargando, el tamaño de texto, el idioma y la frase exacta. Abrí un navegador y repetí ambas configuraciones. Podés descubrir que a igual ancho de pantalla el contenedor pierde cuarenta píxeles cuando hay una insignia de descuento. Una condición que parecía secundaria explica la diferencia y acaba de convertirse en un caso de prueba.

Otros desacuerdos requieren elegir entre objetivos. Producto prefiere destacar la primera franja de mañana para conservar ventas programadas. Investigación teme que ese dato le quite visibilidad a quienes todavía entregan hoy. Ambas preocupaciones merecen una oportunidad de mostrarse en el prototipo. Prepará dos composiciones y una tarea donde haya que elegir entre recibir hoy y agendar una compra para mañana. Definí quién toma la decisión si una alternativa mejora la primera elección y perjudica la segunda. Un modelo puede ayudarte a formular el intercambio con claridad. El peso que tiene cada objetivo corresponde a quienes se hacen cargo del producto.

### La tentación del promedio

En algunos trabajos sirve pedir varias decisiones sobre una misma clasificación y elegir la más frecuente. Imaginá veinte comentarios ficticios que querés agrupar por tema para una primera lectura. Si tres clasificadores trabajan con las mismas categorías y cada comentario admite una sola, podés usar la mayoría como orden preliminar de revisión. Conservá los casos divididos y una muestra de los unánimes. En particular, mirá si las personas usan mañana para referirse a la mañana como parte del día o al día siguiente. Un error compartido puede atravesar toda una categoría.

Hacé una cuenta para apreciar la importancia de la independencia. En un juego inventado, tres revisores aciertan cada uno ocho veces de cada diez, el problema es binario y sus errores son independientes, con la misma probabilidad en todos los casos. La mayoría falla cuando fallan exactamente dos o cuando fallan los tres. Hay tres maneras de elegir al único que acierta. Multiplicá tres por ocho décimos y por dos décimos dos veces. Obtenés 0,096. Sumale 0,008 por la posibilidad de tres errores. El resultado es 0,104, algo más de diez errores cada cien decisiones en promedio.

Ahora suponé que los tres fallan siempre en el mismo veinte por ciento de casos porque les faltan las capturas completas. Cada revisor sigue acertando ocho de cada diez. La mayoría se equivoca en el veinte por ciento. La ganancia desapareció. Cambiar la temperatura de generación, que influye en la variedad de las salidas, podría producir tres explicaciones con estilos distintos y conservar intacta esa dependencia. Antes de celebrar el consenso averiguá qué información, proceso de selección y condiciones de observación compartieron los revisores.

En Lumbre vamos a usar un acuerdo más acotado. Cada área se pronuncia sobre una propuesta concreta y entrega razones dentro de su competencia. La propuesta puede pasar a prototipo cuando se completaron las tres revisiones exigidas y ninguna documentó un impedimento. Un resultado incompleto conserva esa condición aunque los otros sean favorables. Una objeción sustentada merece atención incluso si es la única. Pasar a prototipo habilita una prueba con datos ficticios. La publicación queda fuera del alcance de la decisión. Esta última precisión va a ahorrarte bastantes discusiones cuando diseñes el botón que acompaña la recomendación.

## 19.5. Convertir la regla en una función que puedas discutir

Vamos a probar una propuesta específica. La tarjeta reemplaza la duración del viaje por el texto entrega mañana de doce a dos cuando existe una franja confirmada para ese intervalo y ya se cerraron las entregas de hoy. El equipo le asigna la revisión R4. Cada área contesta si encuentra un impedimento para llevarla al prototipo. A diferencia de los informes abiertos del comienzo, ahora trabajan sobre una pieza compartida. Conviene separar esas dos instancias porque mostrar una solución en la etapa de investigación puede orientar todas las búsquedas hacia argumentos que la favorezcan.

Antes de escribir código resolvé un caso incómodo. Llegan dos respuestas favorables de lectura, una de componente y ninguna de dominio. Contar respuestas te da tres. Contar áreas cubiertas te da dos. Aun si las primeras fueran respuestas de dos modelos distintos, te seguiría faltando confirmar que la franja se puede ofrecer. En nuestra regla cada área tiene un único encargo vigente. Si aparecen dos actas para el mismo encargo, vamos a pedir que se aclare cuál corresponde. En un servicio real podrías reconocer la retransmisión de la misma acta mediante un identificador y conservar una sola copia antes de llamar a esta función.

El siguiente programa está completo. Guardalo como acuerdo.ts en una carpeta de práctica. Con una versión de Node que admita retirar las anotaciones de tipos podés correrlo con `node --experimental-strip-types acuerdo.ts`. Usamos datos internos, ya comprobados por el programa que recibe los informes. Una referencia representa una evidencia previamente revisada. Dentro del ejercicio alcanza con controlar que esté presente. La función jamás decide por su cuenta si una frase de una entrevista prueba una afirmación.

[Abrir el ejemplo completo de TypeScript](laboratorios/19.mts) · Para correrlo con Node desde esta carpeta usá `node --experimental-strip-types laboratorios/19.mts`.

```ts
const areas = ["lectura", "dominio", "componente"] as const
type Area = typeof areas[number]
type Acta = {
  area: Area
  revision: string
  voto: "apta" | "objecion" | "duda"
  referencia: string
}
type Resultado = {
  estado: "revisar" | "incompleta" | "prototipar"
  motivos: string[]
}

function decidir(revision: string, actas: readonly Acta[]): Resultado {
  const motivos: string[] = []
  let objecion = false
  for (const area of areas) {
    const lote = actas.filter(a =>
      a.area === area && a.revision === revision
    )
    const fundadas = lote.filter(a => a.referencia.trim().length > 0)
    for (const a of fundadas) {
      if (a.voto === "objecion") {
        objecion = true
        motivos.push(area + " cuestiona " + a.referencia)
      }
    }
    if (lote.length !== 1) {
      motivos.push(area + (lote.length ? " duplicada" : " pendiente"))
    } else if (!fundadas.length || lote[0].voto === "duda") {
      motivos.push(area + " sin resolver")
    }
  }
  return {
    estado: objecion ? "revisar" :
      motivos.length ? "incompleta" : "prototipar",
    motivos
  }
}

const base: Acta[] = areas.map(area => ({
  area, revision: "R4", voto: "apta", referencia: "prueba-" + area
}))
function probar(actas: Acta[], esperado: Resultado["estado"]) {
  const resultado = decidir("R4", actas)
  if (resultado.estado !== esperado) throw Error(JSON.stringify(resultado))
  console.log(resultado)
}
probar(base, "prototipar")
probar([base[0], base[0], base[2]], "incompleta")
probar([...base.slice(1), { ...base[0], revision: "R3" }], "incompleta")
probar([...base.slice(1), { ...base[0], voto: "duda" }], "incompleta")
probar([{ ...base[1], voto: "objecion" }], "revisar")
probar([...base, { ...base[0], voto: "objecion" }], "revisar")
probar([...base.slice(1), { ...base[0], referencia: " " }], "incompleta")
```

Leé la quinta prueba como si fueras quien usa Lumbre. Dominio presentó una objeción y todavía faltan dos revisiones. El estado principal pide revisar. En los motivos también figuran las dos ausencias. ¿Por qué atender primero la objeción? Si el servicio carece de franjas confirmadas, vale la pena saberlo antes de dedicar otros diez minutos a ajustar la tipografía de esa promesa. Podrías decidir frenar los encargos pendientes para cuidar el presupuesto. En una auditoría donde necesitás reunir todos los riesgos de una sola vez probablemente prefieras que terminen. La función conserva información para tomar cualquiera de esas decisiones.

La prueba siguiente cubre algo todavía más delicado. Un proceso devuelve una conformidad y más tarde aparece una objeción para el mismo encargo. Si usaras un diccionario que reemplaza automáticamente el valor anterior por el último recibido, el resultado dependería de la velocidad de la red. Haciendo llegar esas dos actas en orden inverso podrías conseguir que desaparezca una advertencia. En el programa se inspeccionan las objeciones antes de rechazar el duplicado. Probá invertir el arreglo y fijate qué motivos siguen presentes. Si vas a comparar listas completas, acordate de que dos referencias de la misma área pueden cambiar de lugar.

El programa supone que R4 identifica una evaluación concreta que incluye la propuesta y el contexto. Para llevar esta idea a una aplicación con varios clientes, generá esa identidad del lado del servidor y vinculala al proyecto, la instantánea, el texto propuesto y las versiones de las reglas. La cuarta revisión del equipo de comercio y la cuarta del equipo de pagos pueden llamarse R4 en pantalla. Internamente tienen que poder distinguirse. Una referencia corta pensada para humanos rara vez alcanza para separar todos los trabajos que comparten una base.

### El recorrido de una evidencia

Seguí el camino de la expresión prueba-dominio. En el ejercicio es una cadena leída por una persona. En Lumbre podría apuntar a una respuesta ficticia del servicio que incluye la hora de observación y una lista de franjas. El servidor sabe qué proyecto puede verla, comprueba que pertenezca al encargo y ofrece una vista que resalta el intervalo correspondiente. Al costado aparece una interpretación del agente. Separar visualmente esos dos planos permite discutir una conclusión sin perder acceso al dato del que salió.

El equipo descubre que el intervalo de doce a dos se refiere al horario permitido de despacho. La entrega podría ocurrir más tarde. Acabás de encontrar una falla que el código anterior dejaría pasar con tres actas favorables. La referencia está presente, la revisión coincide y la afirmación es demasiado fuerte. Corregí el encargo de dominio para pedir el significado del intervalo y agregá al conjunto de pruebas una respuesta donde despacho y recepción pertenezcan a horas distintas. Corregí también la propuesta. Quizás corresponda ofrecer programar un pedido y mostrar la hora de recepción recién cuando el servicio pueda calcularla.

La belleza de poder señalar esta limitación consiste en que sabés dónde trabajar. Las pruebas de la función cubren la política de combinación. Las de interpretación comprueban la calidad de los informes. Las de producto muestran si alguien entiende la oferta. Conservar las tres te permite detectar por qué una mejora aparente en una etapa desaparece cuando la persona vuelve a mirar el catálogo.

## 19.6. Cuánto esperar y cuándo cortar

En el primer ensayo de Lumbre, lectura termina a los dos segundos. Componente tarda siete. Dominio lleva cuarenta y todavía sigue buscando una definición del campo de horarios. En la pantalla gira un círculo idéntico al que aparecía antes de empezar. La diseñadora abre otra pestaña y repite la consulta. Ahora tenés dos investigaciones sobre el mismo comercio, cada una con tres participantes y una duda que probablemente no se resuelva buscando más ejemplos. La sensación de espera acaba de convertirse en gasto de infraestructura.

Hay varias medidas de tiempo que conviene distinguir. Una es el tiempo hasta el primer hallazgo útil. Otra es el tiempo hasta poder tomar una decisión. También te interesa cuánto trabajo se siguió haciendo después de que la persona abandonó la consulta. Si las tareas tardaran dos, siete y cuarenta segundos y dependieran una de otra, necesitarías unos cuarenta y nueve segundos más el tiempo de coordinación. Si pueden comenzar juntas y hay recursos disponibles, el conjunto podría terminar alrededor de los cuarenta. El costo de las consultas individuales sigue sumándose. Un proveedor con límites de concurrencia puede incluso hacer que parte del trabajo espere turno.

Para una pantalla interactiva podés asignar un plazo visible al conjunto y límites más pequeños por área. En este ejemplo ficticio, ocho segundos para lectura, doce para componente y quince para dominio. Reservá algunos segundos adicionales para preparar el resultado. Cada agente tiene hasta tres consultas a fuentes. El coordinador mantiene una cuenta común y exige reservar una consulta antes de iniciarla. Si tres procesos leen por separado que queda una y la descuentan al terminar, los tres pueden llegar a usarla. Aplicá la misma idea de actualización condicional que usaste para repartir tareas.

El siguiente fragmento parcial de Node supone que las tres funciones de investigación aceptan una señal de cancelación y devuelven promesas, objetos que representan resultados futuros. El servidor les pasa la misma señal de abandono y una señal de plazo propia. El método allSettled de Promise espera que cada promesa termine con éxito o falle y conserva el orden de entrada. Eso te permite relacionar cada resultado con su encargo aun cuando terminen en una secuencia distinta.

```ts
async function reunir(
  encargos: Encargo[],
  abandonar: AbortSignal,
  investigar: (e: Encargo, s: AbortSignal) => Promise<Informe>
) {
  const plazos = { lectura: 8000, componente: 12000, dominio: 15000 }
  const resultados = await Promise.allSettled(
    encargos.map(async e => {
      const plazo = AbortSignal.timeout(plazos[e.area])
      const senal = AbortSignal.any([abandonar, plazo])
      senal.throwIfAborted()
      const informe = await investigar(e, senal)
      senal.throwIfAborted()
      return informe
    })
  )
  return resultados.map((resultado, i) => ({
    encargo: encargos[i].id, resultado
  }))
}
```

Observá una condición esencial del ejemplo. Si investigar ignora la señal y queda esperando una respuesta que jamás llega, el conjunto también puede seguir esperando. Para que el plazo funcione, propagá la señal a las operaciones de red compatibles, comprobala entre pasos y establecé límites en los servicios que controlás. Podés cerrar la espera de la interfaz por separado y marcar la revisión como incompleta aunque todavía estés liberando recursos en el servidor. Registrar una cancelación local tampoco demuestra que un proveedor remoto haya dejado de procesar una solicitud ya recibida.

Para mostrar avances a medida que aparecen, guardá cada resultado al finalizar su propia tarea y hacé que la interfaz consulte el estado de la revisión o reciba actualizaciones. La llamada que reúne el conjunto sirve para el cierre. Si esperás su retorno para recién ahí informar el primer hallazgo, vas a perder la ventaja que te daba la investigación de dos segundos. Antes de enviar una actualización comprobá si pertenece a la revisión que la persona sigue mirando. El caso clásico de una búsqueda vieja que pisa una nueva se vuelve más frecuente cuando cada búsqueda puede generar varias respuestas.

### Qué merece un segundo intento

Imaginá dos fallas de dominio. En la primera hubo una interrupción temporal antes de recibir los datos. En la segunda llegaron diez ejemplos correctos pero ninguno incluye la definición de franja. Para la interrupción podés reservar un nuevo intento de lectura, siempre que quede tiempo y el servicio lo permita. Para la definición ausente buscá el contrato adecuado o consultá a quien lo mantiene. Pedirle al mismo modelo que lea una vez más los diez ejemplos puede producir una explicación más larga y dejar la incertidumbre exactamente donde estaba.

Probá escribir el mensaje que vería la diseñadora en cada situación. En la primera podés contarle que la consulta de disponibilidad se interrumpió y que puede retomarla. En la segunda conviene mostrarle la pregunta pendiente con un enlace al contrato revisado. Si el producto ofrece un botón para volver a intentar, vinculalo únicamente al encargo afectado y mantené las comprobaciones que sigan vigentes. Un botón que repite toda la operación obliga a pagar otra vez el trabajo que ya tenías.

Para terminar esta sesión llevá la cuenta de un ensayo completo. Sumá las consultas a fuentes, el volumen de texto enviado y recibido, el tiempo de espera y los minutos de lectura que necesitó la persona para decidir. Incluí las respuestas que descartaste por llegar tarde. Una arquitectura puede ahorrar seis segundos de procesamiento y exigir cinco minutos adicionales de interpretación humana. Cuando presentes el resultado, contá qué aprendió la diseñadora en esos cinco minutos. Si encontró la diferencia entre despacho y recepción, probablemente valieron la pena. Si tuvo que reconciliar tres formatos incompatibles de fecha, tenés una tarea de implementación bastante clara.

## 19.7. Diseñar una pantalla que conserve el desacuerdo

**Figura 81 · Un desacuerdo visible**

![Una decisión registrada permite revisar el caso si cambia la evidencia.](graficos/81.svg)

Una decisión registrada permite revisar el caso si cambia la evidencia.

Volvé a la pantalla de Lumbre. Disponés de un panel lateral de cuatrocientos píxeles y una vista central donde la diseñadora está probando la tarjeta de GIRA. Quedan dos asuntos pendientes. La primera versión del contrato describía franjas de despacho y el ejemplo nuevo habla de recepción. Además, la frase propuesta se corta cuando aparece la promoción. Si llenás el panel con el intercambio completo de tres agentes, la persona tendrá que reconstruir qué hacer a partir de páginas de conversación. Empezá por la decisión que puede tomar en ese instante.

Una posible cabecera dice que falta confirmar qué horario recibe el comprador. Debajo se lee que ya podés probar la distribución del texto con un ejemplo ficticio. Aparece una acción para abrir el ejemplo y otra para consultar las dos definiciones del horario. La primera opera sobre una copia local claramente identificada como muestra. La acción de incorporar la propuesta como candidata revisada sigue pendiente. Así podés avanzar en la parte gráfica sin confundir una exploración de largo de línea con una recomendación de producto avalada por las tres áreas.

Probá hacer una composición tipográfica con tres niveles. Arriba ubicá el asunto que cambia la decisión. En el cuerpo poné la explicación en palabras del producto. Abajo agregá la versión y el acceso a las fuentes. Si el significado de despacho es el punto en discusión, dejá esa palabra en la explicación visible. Una referencia como contrato 7.4 puede ocupar menos espacio, siempre que conserve legibilidad y una zona de interacción cómoda. Cuando una fuente cambie, la persona va a necesitar identificarla. Hacerla tan tenue que desaparezca convierte un recurso de verificación en decoración.

El color puede reforzar la diferencia entre un hallazgo, una duda y un impedimento. Acompañalo con texto explícito y una forma identificable cuando ayude a recorrer la lista. La explicación del criterio de uso del color de las pautas de accesibilidad web del W3C te permite revisar este punto con ejemplos. Probá mirar la interfaz en escala de grises y después recorrerla con el teclado y un lector de pantalla. La primera prueba te ayuda a descubrir dependencias cromáticas. Las otras revelan problemas de orden, nombres y cambios dinámicos que una imagen plana jamás podría mostrarte.

En React te conviene conservar la identidad del hallazgo junto al texto y al vínculo de la fuente. Si reordenás las observaciones al cambiar su importancia, usar la posición en la lista como clave puede hacer que una expansión termine mostrando el contenido de otra observación. El fragmento siguiente supone que el servidor ya devolvió vínculos internos autorizados y que el componente permanece montado mientras se actualiza el resumen. En esta versión se usa el elemento nativo de detalles para que la persona elija cuánto quiere leer.

```tsx
type Hallazgo = {
  id: string
  titulo: string
  detalle: string
  ruta: string
  fuente: string
}

function Panel({ resumen, hallazgos }: {
  resumen: string
  hallazgos: Hallazgo[]
}) {
  return (
    <section aria-label="Revisión de la propuesta">
      <h2>Estado de la propuesta</h2>
      <p role="status">{resumen}</p>
      {hallazgos.map(h => (
        <details key={h.id}>
          <summary>{h.titulo}</summary>
          <p>{h.detalle}</p>
          <a href={h.ruta}>Consultar {h.fuente}</a>
        </details>
      ))}
    </section>
  )
}
```

La línea que anuncia el estado merece una prueba aparte. Si la actualizás en cada fragmento de texto que llega del modelo, una persona que usa tecnología de asistencia podría tener dificultades para seguir la lectura. Probá anunciar cambios significativos, como la aparición de un impedimento o el cierre de la revisión. Conservá el foco donde la persona estaba trabajando. Si decide abrir una fuente y después vuelve, debería poder reconocer el asunto que estaba inspeccionando. Registrá también qué sucede si desaparece un hallazgo mientras su enlace tiene el foco. Una solución posible es conservarlo marcado como resuelto hasta que la persona cierre la revisión.

### Dos pantallas que se afectan entre sí

Ahora mirá la tarjeta final del comprador. El equipo encontró una alternativa que usa el renglón completo para decir podés programar para mañana. La pantalla de detalle ofrece los turnos que devuelve el servicio al momento de abrirla. Para aceptar esta opción necesitás confirmar que existe al menos un turno mañana y que la palabra mañana se calcula con un criterio horario compartido. Si los turnos se agotan entre las dos vistas, el detalle tiene que explicar el cambio y ofrecer volver a buscar. La revisión de Lumbre puede adjuntar un ejemplo de ese recorrido a la recomendación.

A las doce y un minuto cambia el día. El mismo comercio y la misma franja que hace dos minutos correspondían a mañana ahora corresponden a hoy. En un ensayo de interfaz dejá la lista abierta durante el cambio y volvé a enfocarla después de unos minutos. Comprobá qué se refresca, cuánto dura la información anterior y qué pasa si la conexión se corta justo entonces. Podrías elegir mostrar el día de la semana y la fecha para evitar parte de la ambigüedad. Igual vas a tener que revisar la disponibilidad antes de permitir que alguien elija un turno.

La observación de medianoche modifica los tres encargos iniciales. Lectura necesita escuchar cómo se interpreta una fecha explícita. Dominio debe confirmar el reloj que determina el día comercial. Componente tiene que ensayar la cadena completa con el nombre de día más largo y una tipografía ampliada. Guardá el recorrido que produjo ese cambio de alcance. En una entrevista de trabajo vas a poder explicar cómo una duda de redacción terminó generando una prueba temporal de frontend y una condición nueva para el servicio.

## 19.8. Laboratorio de tres revisiones y una sola tarjeta

Podés hacer este laboratorio sin contratar un modelo. Necesitás el archivo del programa, un editor, tres documentos breves y una forma de dibujar dos tarjetas. Si tenés un entorno de agentes, después vas a reemplazar las respuestas manuales por respuestas de ese entorno usando exactamente los mismos materiales. Empezá por el ensayo manual para tener una expectativa contra la cual comparar. Todo lo que sigue pertenece al caso ficticio de GIRA.

En el primer documento escribí el identificador noche-07, el nombre del local La Esquina y la hora de observación del jueves 8 a las 23.30. El comercio entrega a la dirección seleccionada. Dibujá la foto, el nombre, la etiqueta abierto y un renglón con una moto y veinte minutos. Debajo anotá dos intervenciones de prueba. Una persona cree que la comida va a llegar antes de medianoche porque vio el tiempo. Otra dice que el restaurante sigue trabajando pero duda de si hay reparto. Conservá esas frases como material simulado, bien separado de cualquier investigación que hayas hecho con personas reales.

En el segundo documento registrá el estado de ejemplo. La cocina recibe pedidos. La entrega inmediata está cerrada. El primer intervalo de despacho habilitado es el viernes 9 entre las doce y las catorce. El tiempo estimado de viaje es veinte minutos. La hora de recepción carece de confirmación. Hay un turno programable para el viernes. La modalidad es envío. Agregá una ficha con el horario comercial de cierre a medianoche. Esta última fuente sirve para comprobar si quien revisa distingue el horario habitual de lo que el servicio permite contratar.

En el tercer documento definí una versión reducida de la tarjeta. Tiene un ancho disponible para logística de doscientos píxeles, un ícono opcional y una propiedad que acepta texto plano. La implementación actual limita la línea de logística a una sola línea y recorta lo que sobra. Creá un ejemplo HTML local con esa condición y otro donde el renglón pueda crecer. El fragmento siguiente aporta únicamente los estilos del experimento. Usá el mismo texto en dos párrafos con la clase logistica y agregá la clase flexible al segundo. Ajustá el tamaño de letra desde el navegador para observar cuándo se separan los resultados.

```css
.logistica {
  inline-size: 200px;
  font: 1rem/1.4 system-ui;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.logistica.flexible {
  white-space: normal;
  overflow-wrap: anywhere;
  overflow: visible;
}
```

Hacé una primera pasada con la propuesta de R4 que promete la entrega de doce a dos. Registrá qué tendría que traer cada responsable para pronunciarse. El documento de dominio contiene una objeción suficiente. En lectura tenés razones para explorar una aclaración sobre la entrega, aunque todavía nadie haya visto la nueva frase. En componente necesitás observar si el texto entra en condiciones definidas. Si hacés el ejercicio solo, escribí cada informe en una hoja separada antes de armar el conjunto. Ya conocés el contenido de los tres documentos, así que reservá la palabra independiente para una prueba en la que realmente puedas separar los accesos.

Guardá una copia del programa y, debajo de las pruebas existentes, agregá la siguiente prueba parcial. Estás usando la misma función para una situación en la que falta interpretación y sobra seguridad en una promesa horaria.

```ts
const ronda: Acta[] = [
  { ...base[0], voto: "duda", referencia: "entrevista-inicial" },
  { ...base[1], voto: "objecion", referencia: "intervalo-despacho" },
  base[2]
]
probar(ronda, "revisar")
probar([...ronda].reverse(), "revisar")
probar(ronda.filter(a => a.area !== "dominio"), "incompleta")
```

La tercera línea de pruebas representa una pérdida de datos. El impedimento deja de estar disponible para el coordinador. La regla sigue evitando que la propuesta avance automáticamente. Para simular otra falla, cambiá solamente la revisión del acta de dominio a R3 y repetí la evaluación sobre R4. Esperás encontrar dominio pendiente. Si el panel muestra una aprobación de esa área, revisá de dónde obtiene sus marcas de progreso. Podría estar contando todas las respuestas guardadas para el comercio, incluso las que corresponden a otra ronda.

Prepará ahora R5 con el texto programá para el viernes 9. Conservá al lado el campo que confirma la existencia del turno. Probá el texto en ambos párrafos y registrá la altura, el ancho disponible y la última palabra que se ve cuando aumentás el tamaño. En una tarjeta completa mirá además qué pasa con el precio y el descuento de la fila siguiente. Un renglón flexible dentro de una tarjeta de altura fija podría empujar el precio fuera de su contenedor. La prueba de un componente aislado tiene un límite que se vuelve evidente apenas volvés a componer la pantalla.

Cerrá el ensayo con una comparación sencilla. Entregale el material completo a un único investigador y pedile una decisión con referencias. Después corré las tres investigaciones separadas y la síntesis. Conservá iguales las fuentes disponibles para el conjunto, la propuesta y los criterios. Anotá si cada variante detectó la confusión entre despacho y recepción, qué evidencia citó, cuánto tardó y cuántas consultas necesitó. Repetí con otro comercio donde la franja sí sea de recepción y con uno donde falte la definición. Así distinguís a un sistema que identifica la diferencia de otro que aprendió a rechazar cualquier horario que aparezca.

Si ambos procedimientos resuelven los tres ejemplos, todavía podés comparar la claridad de los informes y el esfuerzo de corregirlos. Si el procedimiento simple cuesta menos y conserva la misma capacidad de revisión, dejalo como candidato principal. Una de las habilidades más valiosas al construir sistemas de agentes consiste en saber reconocer cuándo la pregunta inicial ya está bien delimitada y se puede responder con menos coordinación.

## 19.9. El desafío de la respuesta que llegó después de medianoche

La diseñadora dejó abierta la revisión R5. A las 23.59 cambió la modalidad a retiro para explorar una segunda variante. El sistema creó R6 y empezó a buscar componentes. A las 00.01 llegó una respuesta favorable de dominio para R5. Un segundo después, el agente que investiga retiro explicó que la cocina ya cerró. El panel mostró una marca de conformidad durante dos segundos y después pasó a indicar que faltaban datos. En la grabación se ve que la diseñadora alcanzó a tocar la acción de crear prototipo justo en ese intervalo.

Tu desafío consiste en reconstruir lo que pudo pasar, diseñar una reparación y preparar una prueba que falle en la versión anterior. Tomate un rato para pensar qué debería ocurrir con la información de R5. ¿Se pierde? ¿Podría servir para reconstruir lo sucedido? ¿Qué condición tenía que cumplirse en el servidor para aceptar el pedido de la diseñadora? Sumá una dificultad a la escena. La versión de la aplicación que está usando conserva durante un minuto la última respuesta válida para que el panel se abra rápido.

Empezá por identificar qué sabés con certeza. La grabación muestra una transición visual y un toque. Te falta comprobar si el servidor llegó a crear un prototipo, sobre qué revisión lo hizo y qué datos conservó. Buscá la identidad de la consulta, la revisión solicitada, la respuesta que recibió la interfaz y el identificador de la acción. Si el producto únicamente registra que alguien tocó un botón, ya encontraste un dato que te conviene agregar. Para reconstruir el hecho alcanza con identificadores y resultados acotados. Podés evitar guardar el texto completo del pedido y las entrevistas.

### Una solución posible

Separaría en el servidor la revisión histórica de la selección actual del espacio de trabajo. La primera conserva los materiales usados, la modalidad y el momento que se estaba estudiando. La segunda indica qué revisión está editando la persona en esa sesión. El resultado tardío de R5 puede quedar asociado a su investigación con una marca de llegada posterior al cambio. La interfaz que muestra R6 solamente incorpora resultados de R6. Si la usuaria abre el historial, va a poder entender por qué alguien consideró viable una entrega programada cuando todavía estaba mirando la modalidad anterior.

La memoria temporal de la aplicación, conocida como caché, necesita una identidad lo bastante precisa para distinguir ambos resultados. Una clave que incluya solamente el comercio mezcla envío y retiro. Una que incluya comercio y modalidad todavía puede mezclar direcciones, días o revisiones del texto. En este laboratorio usaría la identidad única de la revisión dentro del proyecto autorizado y separaría la consulta de disponibilidad actual de la consulta histórica. Un registro histórico puede describir correctamente una situación vieja. Para seguir ofreciendo un turno necesitás saber si sigue disponible.

La solicitud de crear un prototipo revisado tiene que indicar qué revisión cree estar usando la persona. El servidor comprueba que esa revisión siga seleccionada en el espacio correspondiente, que pertenezca al proyecto autorizado, que las actas vigentes habiliten la acción y que se cumplan las condiciones de actualidad acordadas para esa operación. Si la selección cambió, devuelve un resultado que permita actualizar la pantalla y explicar la diferencia. Evitá que durante el intervalo entre comprobar y guardar otra solicitud pueda cambiar la selección sin que te enteres. Podés proteger el cambio con una condición sobre la versión del documento que representa el espacio de trabajo.

Pensá también en dos personas que están probando modalidades al mismo tiempo. Si guardás una única selección global para todo GIRA, una puede invalidar constantemente las pruebas de la otra. En el ejemplo cada sesión tiene su propia selección. Si decidís ofrecer edición colaborativa de una revisión compartida, vas a necesitar reglas explícitas para resolver cambios simultáneos y mostrarlos. La definición de qué objeto comparten dos personas termina determinando qué dato conviene actualizar de forma condicional.

Para reproducir la falla prepará dos respuestas controladas que puedas liberar en el orden que elijas desde la prueba. Abrí R5 y dejá pendiente dominio. Cambiá a R6 y comprobá que la acción queda en espera inmediatamente, antes de que llegue la primera respuesta nueva. Liberá la respuesta favorable de R5. Leé el nombre de la modalidad, el estado anunciado y la disponibilidad de la acción en ese mismo paso. Después liberá el informe que explica el cierre de la cocina. Si tu prueba mira únicamente la última pantalla, la versión defectuosa probablemente la supere.

Repetí el ensayo con una llamada directa a la función que procesa solicitudes de prototipo en tu entorno de prueba, pasando la revisión anterior. Esperás un rechazo por cambio de revisión y la ausencia de un nuevo registro de prototipo revisado. Hacé una última ronda con R6 completa y apta en un horario ficticio de cocina abierta. Ahí deberías poder crear exactamente el prototipo solicitado. Esta prueba favorable te protege de una reparación que deje la acción deshabilitada para siempre. Si querés conservar una opción de boceto libre, identificá ese resultado como borrador y comprobá que carezca de la marca de revisión completa.

### Qué llevarías a una revisión de portfolio

Elegí tres piezas. La primera puede ser la captura original con una anotación sobre cómo la proximidad de la moto y el tiempo estimado orientaba la lectura. Al lado incluí la consigna usada para recoger expectativas y el tamaño de la muestra, o la aclaración de que se trata de una simulación. Si usaste los números de este capítulo, identificá el caso entero como ejercicio ficticio. La precisión sobre el origen de la evidencia permite que quien te escucha valore el razonamiento por lo que realmente demuestra.

La segunda pieza puede mostrar la propuesta que descartaste y el fragmento del contrato que te hizo cambiar de dirección. Explicá por qué el horario de despacho impedía prometer una hora de recepción y qué información conservaste en la nueva tarjeta. Si tenés un prototipo navegable, dejá que quien mira aumente la letra y cambie la modalidad. Elegí una situación donde la diferencia se perciba rápido. Ver cómo una frase deja de entrar y cómo se reorganiza el precio suele enseñar más sobre tu criterio visual que una serie de capturas perfectas con textos cortos.

La tercera pieza puede ser una grabación breve de la prueba de respuestas tardías. Mostrá qué ocurrió entre las dos respuestas, cuál fue la corrección y qué quedó registrado. Agregá la comparación entre el investigador único y el reparto de tareas, incluyendo el costo que observaste y los casos que siguen abiertos. Si decidiste usar un solo agente para la mayoría de las consultas y reservar el trabajo distribuido para auditorías de varias pantallas, explicá qué dato justificó ese umbral. Ahí aparece tu capacidad para elegir una arquitectura en función del problema.

Antes de cerrar, volvé a la palabra consenso. En esta historia alcanzamos un acuerdo sobre qué condiciones permiten probar una propuesta. Aceptamos que puede haber una duda pendiente sobre cómo van a leerla las personas, que la evidencia puede caducar y que una respuesta impecable para otra modalidad tiene que quedar afuera de la decisión actual. Cada una de esas condiciones se puede observar en un lugar distinto del producto. La investigación define qué escuchar, la composición hace visibles las prioridades y la implementación conserva la identidad de aquello que estamos evaluando.

Dentro de un mes alguien va a pedirle a Lumbre que revise una tarjeta para reservar turnos médicos o para elegir una fecha de retiro en una tienda. Vas a querer conservar el procedimiento de distinguir qué significa cada intervalo, comprobar el texto ampliado y simular una respuesta tardía. También vas a querer dejar atrás la dirección, la hora y la entrevista de este comercio. El próximo capítulo se ocupa de esa decisión cotidiana. Vamos a convertir una manera de trabajar en una habilidad reutilizable y a decidir qué contexto vale la pena recordar, durante cuánto tiempo y con el permiso de quién.

## Lecturas para profundizar

- [Building effective agents, Anthropic](https://www.anthropic.com/research/building-effective-agents) ayuda a distinguir los flujos definidos, la ejecución en paralelo y la coordinación dinámica.
- [How we built our multi-agent research system, Anthropic](https://www.anthropic.com/research/multi-agent-research-system) presenta decisiones y costos observados en un sistema de investigación distribuida.
- [Handoffs, OpenAI Agents SDK](https://openai.github.io/openai-agents-js/guides/handoffs/) permite estudiar la transferencia de control y el filtrado del historial en JavaScript.
- [Promise.allSettled, MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled) explica el orden de los resultados y cómo distinguir promesas cumplidas y rechazadas.
- [Understanding Use of Color, W3C](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) ofrece ejemplos para comprobar cómo se comunica una diferencia más allá del color.
