# Capítulo 26. La mañana en que todo el estudio abrió Lumbre

## 26.1. Un enlace cambia el encargo

La primera demo de Lumbre duró siete minutos. Una diseñadora escribió que necesitaba mostrar el vencimiento de una cuota en Fraternity App, eligió dos componentes de la biblioteca y se llevó un ejemplo de uso con la fuente correspondiente. En la computadora de desarrollo funcionó tres veces seguidas. Al terminar, alguien hizo la pregunta que cambia el tamaño del proyecto. «¿Nos pasás el enlace para el taller del lunes?». Van a ir treinta personas, cada una con su cuenta. Algunas trabajan para otra organización y comparten solamente una parte del catálogo.

Si alguna vez preparaste un archivo de diseño para que otro equipo lo use, conocés una parte del problema. En tu máquina están las tipografías, los enlaces a las imágenes siguen vivos y sabés cuál de las dos páginas llamadas Final contiene el original vigente. Compartirlo exige identificar dependencias que llevabas meses dando por sentadas. Una aplicación también necesita un entorno. Usa una versión de Node, paquetes, acceso a una base, una identidad para hablar con un modelo y ciertas reglas sobre qué puede consultar cada persona. Publicarla obliga a volver explícitas esas condiciones.

La nube te permite contratar recursos de cómputo, red y almacenamiento que se administran mediante servicios. Para el taller vamos a usar un servicio capaz de iniciar copias de una aplicación empaquetada según la demanda. Cada copia en ejecución se llama instancia. Varias personas pueden compartir una instancia, y dos pedidos consecutivos de la misma persona pueden llegar a instancias distintas. La plataforma puede retirar una copia que quedó ociosa y arrancar otra más tarde. Esa dinámica determina dónde conviene guardar un borrador, cómo repartir conexiones y qué ocurre con una pantalla abierta mientras publicás cambios.

La versión de Lumbre de este capítulo recibe un brief de producto, busca candidatos autorizados en MongoDB y le pide a un modelo que ayude a elegir entre ellos. React muestra la recomendación, el componente correspondiente y una referencia verificable del catálogo. Si la generación falla, la persona todavía puede comparar los candidatos. El taller trabaja con ejemplos sintéticos de Fraternity App, una aplicación de gestión de cuotas. Nadie necesita ingresar nombres de socios, importes reales ni datos de pago para resolver una cuestión de jerarquía visual.

Empezá el despliegue redactando una promesa que puedas comprobar desde la sala. Una persona autorizada puede entrar, describir la necesidad, consultar piezas vigentes de su biblioteca y recuperar una fuente para justificar su decisión. Si la IA queda indisponible, puede continuar desde la búsqueda. Una persona sin acceso a determinado proyecto queda fuera de sus resultados y también de cualquier resumen derivado de ellos. Guardar un borrador debe sobrevivir a una recarga una vez que la interfaz confirmó el guardado. Cada oración te da una prueba para la mañana del lunes.

Definí ahora qué vas a dejar fuera de esta primera entrega. El equipo decide que la recomendación será de lectura y que copiar una referencia requerirá una acción de la persona. Los trabajos largos de auditoría tendrán otro recorrido. Una búsqueda interactiva dispone de unos pocos segundos para enriquecer el resultado antes de ofrecer la ruta manual. Estas decisiones reducen la cantidad de efectos que hay que recuperar frente a un corte. Si tu producto puede publicar componentes o modificar archivos compartidos, necesitás además un registro duradero de operaciones y una estrategia para resolver envíos de resultado incierto.

Para investigar las prioridades del taller, prepará dos prototipos. En uno la pantalla permanece vacía hasta que llega la recomendación redactada. En el otro aparece primero una lista breve con la miniatura, el nombre y el uso documentado de cada candidato. El comentario generado ocupa un espacio reservado junto a la lista y llega después. Pedile a alguien que elija una pieza para comunicar una cuota vencida sin confundirla con una sanción. Mirá en qué momento puede empezar a comparar y cuándo encuentra evidencia suficiente para decidir. Ese intervalo te orienta mejor que el tiempo necesario para animar la última palabra del texto.

En los ensayos ficticios de Lumbre, la gente abría la documentación mientras esperaba el comentario. El equipo eligió dos pedidos separados. El primero recupera candidatos y el segundo enriquece la selección. La primera respuesta permite avanzar aunque la segunda falle. Esa elección agrega una ida y vuelta, obliga a identificar qué lista se está comentando y puede requerir otra lectura autorizada. A cambio, la interfaz tiene una base estable para trabajar y el equipo puede desactivar la generación sin levantar otra aplicación de emergencia.

Vamos a recorrer una implementación concreta con Next.js sobre Node, MongoDB y un contenedor desplegado en Cloud Run. A cada paso identificá qué pertenece al producto y qué elegimos por comodidad de implementación. Si mañana usás otra plataforma, seguirás necesitando distinguir una versión construida de una versión activa, limitar las llamadas caras, probar el acceso y recuperar la edición anterior. El laboratorio local funciona sin credenciales. Para ejecutar los fragmentos de infraestructura necesitás un proyecto preparado, permisos de administración acordes y recursos que pueden generar cargos. Los números del caso son didácticos y los procedimientos de nube son para un entorno de ensayo controlado.

## 26.2. Separar la decisión del proveedor que la propone

**Figura 100 · Piezas que se pueden cambiar**

![Las credenciales y las decisiones de acceso se mantienen en el servidor.](graficos/100.svg)

Las credenciales y las decisiones de acceso se mantienen en el servidor.

Abrí el inspector de red de tu navegador mientras usás el prototipo y leé el intercambio como si revisaras una pieza para imprenta. ¿Qué viaja hasta el cliente? ¿Hay una referencia a una colección interna que el navegador jamás usa? ¿Aparece una explicación del modelo antes de que se sepa qué pieza recomienda? En Next.js podés tener módulos que se ejecutan en el servidor y componentes que se hidratan en el navegador para responder a interacciones. La ubicación de cada transformación decide qué información cruza esa frontera y cuánto trabajo queda en el dispositivo de la persona.

La primera ruta recibe el brief y el proyecto activo. El servidor comprueba la sesión y los permisos, ejecuta la búsqueda y devuelve una selección acotada junto a una referencia temporal. En MongoDB queda registrada la relación entre esa referencia, la cuenta, el proyecto, los identificadores de las piezas y la versión del catálogo. La segunda ruta recibe la referencia, comprueba de nuevo el acceso y reconstruye los candidatos permitidos. El navegador puede sugerir qué lista quiere enriquecer. El servidor determina qué datos siguen disponibles para hacerlo.

Si entre ambos pedidos se retiró una variante del catálogo, pedí actualizar la selección o reconstruí explícitamente una nueva versión antes de comentar. Una ficha que dejó de estar autorizada merece el mismo cuidado en el resumen y en la miniatura que en el detalle. Configurá las respuestas privadas para que las cachés compartidas queden fuera del recorrido. Una caché es una copia que permite reutilizar un resultado más tarde. Para una consulta personalizada del taller usamos `Cache-Control: private, no-store` y revisamos también las capas internas de datos del framework. Una respuesta sin almacenamiento HTTP todavía podría haberse construido con un resultado indebidamente compartido por la aplicación.

Supongamos que el modelo A devuelve una respuesta estructurada bajo una propiedad llamada selección y el modelo B arma un objeto diferente dentro de un mensaje. El componente de React necesita una sola forma de expresar el resultado. Definí primero el contrato de Lumbre. Un resultado recomendado contiene la identidad de una pieza de la selección y una razón breve. Un resultado manual indica que la lista sigue disponible y distingue una indisponibilidad temporal de una respuesta inutilizable. La referencia que abre la documentación se obtiene del catálogo autorizado. Podés cambiar de modelo sin delegarle la facultad de inventar destinos.

El siguiente recorte muestra las fronteras de un módulo de servidor. Cada adaptador conoce cómo llamar a su proveedor y cómo extraer el candidato de la respuesta específica. La función de dominio recibe datos desconocidos porque todavía debe verificar que respeten las reglas de Lumbre. El laboratorio va a implementar esa validación y a probarla con dos formatos inventados.

```ts
type Ficha = Readonly<{ id: string, uso: string }>
type Motor = {
  proponer(brief: string, fichas: readonly Ficha[],
    signal: AbortSignal): Promise<unknown>
}
type Salida =
  | { modo: "asistido", id: string, razon: string }
  | { modo: "manual", causa: "demora" | "invalida" | "servicio" }
```

Conservá fuera de este contrato los detalles que sí importan a operaciones. El modelo usado, la cantidad de unidades de texto facturadas, la plantilla de instrucciones y el tiempo del proveedor se registran en telemetría acotada. El adaptador traduce las señales de uso y declara cuándo falta una medición. Una ausencia de datos merece un valor desconocido. Si la traducís a cero, el tablero de costos va a favorecer al proveedor que menos información entrega. Cuando dos herramientas cuentan texto de maneras distintas, compará además el costo observado por tarea útil y la calidad sobre los mismos ejemplos.

Para manejar la espera, la ruta de servidor aplica un plazo y pasa una señal de cancelación al adaptador. Si el proveedor o la biblioteca ignoran esa señal, dejar de esperar libera la experiencia del usuario, aunque el trabajo remoto podría seguir consumiendo recursos. Probá el comportamiento efectivo de cada integración y evitá arrancar una segunda generación automática ante cualquier demora. Un pedido que se completó en el proveedor pero perdió su respuesta puede cobrarse dos veces si repetís sin una garantía acordada de deduplicación.

En el navegador identificá la selección que acompaña a cada comentario. Si la persona cambia el brief de «cuota vencida» a «próximo vencimiento» mientras el primer pedido sigue en curso, una respuesta de la primera selección pierde vigencia aunque llegue completa. Podés cancelar la espera local y verificar la identidad antes de actualizar el estado de React. Mantené visible la diferencia entre «Buscando componentes», «Ya podés comparar» y «Recomendación disponible». Cuando el motor falla, dejá el foco donde estaba y explicá que la selección del catálogo sigue disponible para elegir manualmente.

Una última distinción te va a servir al cambiar de herramienta. Poder validar una forma de datos demuestra compatibilidad estructural. Para comprobar la utilidad del cambio, armá un conjunto de casos donde sea posible equivocarse aun eligiendo un identificador válido. Una alerta persistente y una etiqueta de estado pueden pertenecer a la biblioteca y tener sentidos distintos. Preguntá si el nuevo modelo reserva la alerta para situaciones que requieren intervención y qué evidencia usa al recomendar una etiqueta. Ese examen de criterio va a tener su propio lugar en la integración continua.


## 26.3. La memoria que sobrevive a una instancia

Considerá dos maneras de guardar la selección de una búsqueda. En la primera, usás un mapa de JavaScript dentro del proceso de Node y devolvés una clave aleatoria. En desarrollo funciona muy bien porque los dos pedidos llegan al mismo proceso. Durante el taller, la plataforma levanta tres instancias. El primer pedido de Julia llega a la segunda y el siguiente a la tercera. El mapa de la tercera está vacío. Si la aplicación traduce esa ausencia como «Tu búsqueda venció», Julia recibe una explicación incorrecta y el equipo empieza a investigar la duración de sesiones cuando el problema es dónde vive el dato.

En la segunda forma, una colección compartida de MongoDB conserva las selecciones temporales. Cada documento contiene una referencia opaca, el ámbito de acceso, la lista de piezas con sus versiones y una fecha de vencimiento. Si necesitás conservar parte del brief para la segunda llamada, minimizá ese texto y aplicale las reglas de acceso y retención del proyecto. Otra posibilidad es que la segunda ruta reciba una descripción nuevamente y la trate como entrada nueva dentro de una selección ya autorizada. Definí cuál de las dos elegís para que el comentario corresponda a lo que la persona ve.

En el taller guardamos una descripción breve y la descartamos al vencer la selección. Usamos un índice de expiración para facilitar la limpieza de documentos. La consulta también exige que la fecha de vencimiento sea posterior a la hora de referencia del servidor. La limpieza física puede ocurrir después de esa fecha. La política de lectura debe valer incluso si el documento sigue existiendo. Para los borradores que la persona guardó voluntariamente usamos otra colección con una política de conservación distinta y una indicación explícita de cuándo terminó de guardarse cada edición.

Este fragmento parcial muestra la consulta luego de verificar la sesión y la pertenencia vigente al proyecto. La referencia es una cadena validada y los datos de cuenta y proyecto vienen del contexto autorizado del servidor. La proyección del segundo argumento limita los campos que van a salir de la base para esta operación.

```ts
const seleccion = await db.collection<Seleccion>("selecciones").findOne(
  {
    _id: referencia,
    cuentaId: acceso.cuentaId,
    proyectoId: acceso.proyectoId,
    vence: { $gt: new Date() }
  },
  { projection: { _id: 0, piezas: 1, catalogo: 1, descripcion: 1 } }
)
```

Todavía falta recargar las piezas con las reglas vigentes del catálogo. El permiso para abrir un proyecto puede convivir con restricciones por biblioteca. Si la consulta no encuentra una selección válida, ofrecé reconstruir la búsqueda dentro de la sesión actual sin revelar si esa referencia existe en otra cuenta. Para soporte registrá una categoría segura del problema cuando puedas determinarla legítimamente. Un mensaje público que confirma la existencia de una selección ajena aporta información innecesaria a quien intentó abrirla.

Ahora contá conexiones. El controlador de MongoDB para Node mantiene grupos de conexiones reutilizables llamados pools. Cada cliente administra un grupo por servidor de la topología al que se conecta y usa además conexiones de supervisión. Crear un cliente nuevo por solicitud multiplica los grupos y obliga a repetir trabajo de conexión. La guía oficial del controlador recomienda reutilizar el cliente dentro de un proceso. El siguiente módulo de ejemplo conserva una promesa compartida para que dos pedidos simultáneos durante el arranque esperen la misma apertura.

```ts
import "server-only"
import { MongoClient } from "mongodb"

let conexion: Promise<MongoClient> | undefined

export function cliente(): Promise<MongoClient> {
  if (conexion) return conexion
  const uri = process.env.MONGODB_URI
  if (!uri) throw Error("Falta configurar la base")
  const nuevo = new MongoClient(uri, {
    minPoolSize: 0,
    maxPoolSize: 8,
    waitQueueTimeoutMS: 800,
    serverSelectionTimeoutMS: 2500
  })
  conexion = nuevo.connect().catch(async error => {
    await nuevo.close().catch(() => undefined)
    conexion = undefined
    throw error
  })
  return conexion
}
```

El valor compartido dura lo que dure esa copia del módulo. Si tu empaquetado genera varias copias o iniciás varios procesos, vas a tener más clientes. La conexión se intenta cuando se necesita, de modo que construir una página estática que jamás consulta datos privados puede prescindir de credenciales. Al fallar la apertura, el módulo libera la promesa rechazada para permitir una recuperación posterior. En una caída prolongada agregá una pausa entre intentos y un límite compartido de trabajo. Cerrar el cliente al terminar cada ruta destruiría la reutilización que acabás de preparar.

El límite de ocho se aplica a cada grupo. Con cuatro instancias y un proceso con un cliente en cada una, si todas las operaciones de datos van al primario, podrías llegar a treinta y dos conexiones de aplicación hacia ese servidor. Agregá las de supervisión, las de otras aplicaciones y la posible convivencia de versiones durante una publicación. Si también leés de servidores secundarios, revisá los grupos que llegan a usarse allí. El máximo configurado de instancias es un control de capacidad que conviene contrastar con el comportamiento real de la plataforma, especialmente durante transiciones.

Las dos esperas configuradas miden cosas distintas. Una limita cuánto espera una operación por una conexión disponible del grupo. La otra limita cuánto puede tardar el controlador en elegir un servidor adecuado. Ninguna te da por sí sola el plazo de toda la ruta. Medí también el tiempo de ejecutar la consulta, transformar documentos y enviar la respuesta. Probá con búsquedas simultáneas y observá cuándo empieza a crecer la cola. Si la interfaz pierde su lista inicial porque todas las conexiones se ocupan esperando al modelo, revisá si retenés recursos de base durante trabajo externo que podrías realizar después de terminar la lectura.

## 26.4. Empaquetar una versión que puedas reconocer

El equipo llega al viernes con una aplicación que funciona en desarrollo. Para poder ensayar exactamente la edición del lunes, construye una imagen de contenedor. Una imagen reúne el sistema de archivos necesario, el entorno de ejecución y las instrucciones para iniciar el proceso. Ejecutarla crea un contenedor. Podés arrancar varias copias de la misma imagen con configuraciones de entorno diferentes. Esa separación permite probar el programa en un ambiente de ensayo y promover la misma construcción a producción cambiando las referencias de configuración autorizadas.

Empezá por fijar las condiciones de construcción. El proyecto de ejemplo usa el enrutador de aplicaciones de Next.js, un único paquete con `package-lock.json` confirmado en el repositorio y un script `build` que ejecuta `next build`. Usa una versión compatible de Node 22 y el controlador de MongoDB entre sus dependencias. Las rutas que lo usan se ejecutan en el entorno de Node. Si tu proyecto contiene varios paquetes o lee archivos externos al directorio principal, revisá las opciones de rastreo de archivos de Next antes de copiar este ejemplo. Una dependencia que falta en la imagen suele descubrirse recién al recorrer una variante poco usada.

En `next.config.mjs` integrá estas opciones a la configuración existente. La salida autónoma reúne el servidor mínimo y las dependencias detectadas durante la construcción. El identificador del despliegue ayuda a Next a reconocer que una navegación se está intentando con versiones diferentes del cliente y del servidor. Elegí un valor único por construcción y mantenelo igual en todas sus copias.

```js
const config = {
  output: "standalone",
  deploymentId: process.env.BUILD_ID
}

export default config
```

Prepará también un archivo `.dockerignore` en la raíz. Docker lo usa para excluir elementos del conjunto de archivos que recibe la construcción. Los patrones siguientes son una base para el ejemplo. Revisá el contexto completo del proyecto y preferí una lista explícita de archivos necesarios si compartís la carpeta con otros materiales. Las credenciales personales y los archivos de clientes deberían vivir fuera de ese contexto.

```text
.git
node_modules
.next
**/.env*
**/*.pem
**/*.key
**/.npmrc
coverage
```

La documentación de la salida autónoma de Next explica por qué copiamos los recursos públicos y estáticos en pasos separados. Revisá también su tratamiento de archivos de entorno. Un archivo de producción cargado durante la construcción puede terminar en la salida. Evitá enviar secretos al constructor y auditá el contenido antes de promoverlo. Una variable expuesta al navegador mediante el prefijo `NEXT_PUBLIC_` puede quedar incorporada al JavaScript durante la construcción. Para elegir un motor o acceder a MongoDB usá variables del servidor leídas durante la solicitud. Una configuración pública que deba variar por ambiente puede entregarse mediante una ruta acotada que exponga únicamente campos aprobados.

Este `Dockerfile` está pensado para el proyecto de un solo paquete descripto arriba. Separa una etapa que compila de otra que ejecuta. La etiqueta de Node facilita el ensayo. En el proceso de publicación fijá además la huella de la imagen base que tu equipo haya probado y actualizala deliberadamente al adoptar correcciones.

```dockerfile
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG BUILD_ID
RUN test -n "$BUILD_ID" && mkdir -p public && npm run build

FROM node:22-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=8080
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
RUN mkdir -p .next/cache && chown node:node .next/cache
USER node
CMD ["node", "server.js"]
```

Agregá una ruta mínima en `app/api/salud/route.ts` o en el equivalente bajo `src`. Su función es confirmar que el servidor atiende una consulta. El equipo de operaciones usa además una prueba autenticada de una búsqueda sintética para saber si está listo el recorrido útil. Consultar al modelo en cada comprobación de vida generaría costos y haría que una caída del proveedor afectara incluso a las instancias capaces de atender la búsqueda manual.

```ts
export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export function GET() {
  return Response.json({ ok: true }, {
    headers: { "Cache-Control": "no-store" }
  })
}
```

Probá desde la raíz del proyecto con Docker disponible. El segundo comando ocupa esa terminal mientras el servidor está activo. Ejecutá el tercero en otra terminal. La publicación del puerto se limita a la interfaz local. El ejemplo presupone que ni la ruta de salud ni la fase de construcción requieren recursos privados.

```bash
docker build --build-arg BUILD_ID=taller-01 -t lumbre:taller-01 .
docker run --rm -p 127.0.0.1:8080:8080 lumbre:taller-01
curl --fail --silent --show-error http://127.0.0.1:8080/api/salud
```

Esperá un objeto con `ok` verdadero. Abrí además una página del proyecto con recursos públicos y verificá que carguen los estilos, la fuente y una miniatura desde la imagen construida. Una aplicación puede responder a la ruta de salud y entregar una pantalla irreconocible si faltan los archivos estáticos. Frená el servidor con el atajo de interrupción de la terminal cuando termines. Para probar las rutas privadas usá el ambiente aislado con su propia identidad y datos sintéticos, que vamos a preparar enseguida.

Al guardar la imagen en un registro, el servicio le asigna una huella de contenido o digest. Una etiqueta legible como `taller-01` ayuda a conversar. La huella permite pedir exactamente el contenido que pasó las pruebas aunque alguien reutilice la etiqueta. Anotá junto a ella el identificador de construcción, la revisión del código fuente y las versiones de configuración compatibles. Con ese conjunto vas a poder contestar qué se probó y qué está atendiendo el enlace del taller.


## 26.5. Llevar el contenedor a un ambiente de ensayo

**Figura 101 · Ruta de una entrega**

![Una verificación en un entorno previo reduce la incertidumbre del despliegue.](graficos/101.svg)

Una verificación en un entorno previo reduce la incertidumbre del despliegue.

Un ambiente de ensayo sirve para equivocarse con consecuencias acotadas. Prepará un proyecto de Google Cloud separado del que atiende a personas reales. Necesitás facturación habilitada, las API de Cloud Run, Artifact Registry y Secret Manager disponibles, un repositorio Docker regional ya creado, una identidad autorizada para publicar y una cuenta de servicio dedicada a ejecutar Lumbre. Una cuenta de servicio representa al programa frente a otros recursos. Quien construye y publica necesita permisos diferentes de los que usa la aplicación para leer un secreto al arrancar. Verificá qué identidad está activa en la terminal antes de ejecutar comandos que cambien recursos.

Elegí una región considerando dónde están las personas, MongoDB y el servicio de IA, además de los compromisos sobre tratamiento de datos de tu proyecto. La región del ejemplo es ilustrativa. Desde la sala, la primera pantalla puede llegar rápido por una red de distribución de archivos y aun así demorar demasiado en consultar el catálogo si la aplicación y la base están muy lejos entre sí. Medí la ida y vuelta desde el servidor hasta la base en el entorno de ensayo. El equipo de diseño puede probar el recorrido completo desde una conexión parecida a la que tendrá el taller.

Para conectar MongoDB Atlas por un extremo público con lista de direcciones permitidas, el estudio prepara una salida de red con dirección estable. Usa una red privada virtual de Google Cloud, una subred regional y Cloud NAT con una dirección externa reservada y asignada manualmente. NAT permite que las conexiones salientes usen esa dirección. La guía de Cloud Run sobre salida estática explica cómo crear los recursos y enrutar el tráfico. En Atlas se autoriza esa dirección concreta y se crea un usuario de base limitado a las operaciones necesarias en el entorno de ensayo. Conservá la verificación de certificados del controlador y comprobá la resolución de nombres desde la red donde se ejecutará el servicio.

Los comandos que siguen presuponen esa red ya preparada. Si tu organización usa conectividad privada con Atlas, adaptá el recorrido con la persona responsable de redes. La opción que dirige toda la salida por la red virtual también afecta las llamadas al proveedor de IA. Probá los dos destinos y presupuestá los recursos de red aunque la aplicación pase varias horas sin visitas. Reservar direcciones, mantener servicios de red y conservar una base pueden tener costos ajenos a la cantidad de solicitudes que atiende el contenedor.

En Secret Manager creá dos secretos de ensayo con los nombres que aparecen en el comando de despliegue. Uno contiene la cadena de conexión del usuario de base y el otro una clave del proveedor con alcance y cuota de prueba. Cargá los valores mediante el mecanismo protegido de tu organización. Otorgá a la identidad de ejecución acceso de lectura sobre esos secretos concretos. Vamos a referenciar versiones numéricas existentes para poder reconstruir la configuración. Completá por el mismo procedimiento cualquier secreto de sesión que necesite tu aplicación y verificá que el acceso al proveedor corresponda a la integración que se va a probar.

Este ejemplo usa Bash, la herramienta `gcloud` autenticada y Docker con Buildx. Reemplazá los nombres de proyecto, repositorio, subred y cuenta por los de tu ambiente. El identificador de construcción debe cambiar con cada imagen. La construcción apunta a Linux sobre arquitectura AMD64 para que el resultado sea compatible con el destino aunque desarrolles en otra arquitectura. El envío al registro requiere que la identidad activa pueda escribir en el repositorio.

```bash
PROYECTO=mi-proyecto-ensayo
REGION=us-central1
SERVICIO=lumbre-ensayo
CUENTA="lumbre-runtime@$PROYECTO.iam.gserviceaccount.com"
REGISTRO="$REGION-docker.pkg.dev"
RUTA="$REGISTRO/$PROYECTO/aplicaciones/lumbre"
EDICION=taller-02
gcloud auth list --filter=status:ACTIVE
gcloud auth configure-docker "$REGISTRO"
docker buildx build --platform linux/amd64 --push \
  --build-arg BUILD_ID="$EDICION" --tag "$RUTA:$EDICION" .
gcloud artifacts docker images describe "$RUTA:$EDICION" \
  --project="$PROYECTO"
```

Leé la huella completa en la descripción y comparala con la que informó la publicación. En la misma sesión de Bash, el siguiente bloque pide pegar esa huella con el prefijo `sha256:`. Los nombres de red corresponden al ejemplo. La versión uno de cada secreto debe existir. El servicio queda restringido a invocaciones autenticadas y usa un límite inicial de cuatro instancias para la revisión, ocho solicitudes concurrentes por instancia y un plazo de plataforma de veinte segundos. Son parámetros para medir en ensayo. El plazo de la aplicación para enriquecer una lista debería vencer bastante antes.

```bash
read -r -p "Huella sha256 de la imagen " HUELLA
gcloud run deploy "$SERVICIO" --project="$PROYECTO" --region="$REGION" \
  --image="$RUTA@$HUELLA" --service-account="$CUENTA" \
  --network=lumbre-red --subnet=lumbre-subred --vpc-egress=all-traffic \
  --update-secrets=MONGODB_URI=mongo-ensayo:1,AI_KEY=motor-ensayo:1 \
  --port=8080 --concurrency=8 --max-instances=4 --timeout=20s \
  --no-allow-unauthenticated
gcloud run services proxy "$SERVICIO" --project="$PROYECTO" \
  --region="$REGION" --port=9090
```

Con permisos de invocación, el último comando levanta un intermediario local autenticado. Mientras sigue abierto, consultá `http://127.0.0.1:9090/api/salud` desde otra terminal y después probá una búsqueda con la cuenta sintética prevista. Si tu inicio de sesión depende de un dominio o una dirección de retorno específica, prepará una URL de ensayo aprobada por el sistema de identidad. El intermediario resuelve el acceso de la herramienta a Cloud Run. La sesión de Lumbre y sus permisos internos siguen siendo necesarios. Una ruta privada que solo responde a tu terminal todavía requiere un mecanismo de acceso para las treinta personas del lunes.

En este caso el estudio dispone de una puerta de acceso corporativa que autentica a los invitados y puede invocar el servicio restringido. Para el taller se habilita el enlace de esa puerta y se ensayan los permisos con dos cuentas de organizaciones distintas. Si vas a implementar otro mecanismo, comprobá el inicio de sesión completo, la expiración y el cierre desde un dispositivo ajeno al de desarrollo. Ver la pantalla con tu cuenta administradora ofrece poca evidencia sobre lo que verá una invitada.

Dejá registrado qué recursos pertenecen exclusivamente al ensayo. Al terminar, revisá servicios activos, imágenes viejas, costos de red, secretos de prueba y datos temporales según el plazo acordado. Retirá los accesos de invitados y eliminá únicamente los recursos descartables cuya propiedad hayas verificado. Una dirección compartida con otro servicio puede seguir siendo necesaria. El costo y la responsabilidad de la infraestructura continúan después de cerrar la última pestaña.

## 26.6. Cuánto cuesta una comparación que sirve

Durante el ensayo, treinta personas hacen en promedio cuatro búsquedas cada una. El equipo mide ciento veinte búsquedas, noventa solicitudes de comentario y setenta y dos decisiones en las que alguien abre una fuente y guarda una selección. Tomemos esa última combinación como señal aproximada de utilidad. Puede haber decisiones buenas que quedaron fuera del recuento y selecciones guardadas por curiosidad. Antes de usar la cifra para elegir un proveedor, contrastala con una muestra de personas que expliquen por qué eligieron la pieza y si llegaron a reutilizarla.

Vamos a calcular con unidades monetarias ficticias para que puedas reemplazar las tarifas sin depender de una marca. Un token es una unidad de texto o contenido que cuenta el modelo según su propio método. En este ejercicio el proveedor cobra dos unidades monetarias por millón de tokens de entrada y ocho por millón de salida. Cada generación utiliza en promedio mil quinientos de entrada y doscientos cincuenta de salida. La entrada cuesta tres milésimas por generación y la salida, dos milésimas. Sumadas dan cinco milésimas. Las noventa llamadas cuestan cuarenta y cinco centésimas de unidad monetaria.

El equipo atribuye al taller otras tres unidades con quince centésimas entre uso de aplicación, parte proporcional de la base, almacenamiento, red y observación del servicio. El total es tres con sesenta. Dividilo por las setenta y dos decisiones registradas. Cada una cuesta cinco centésimas. Si dividieras solo el gasto del modelo por las ciento veinte búsquedas, obtendrías una cifra muy distinta que responde otra pregunta. Anotá siempre qué gastos incluís, qué período cubrís y qué comportamiento humano elegiste como denominador.

La parte proporcional de un gasto fijo merece una aclaración. Si una base reservada para todo el mes sostiene diez talleres comparables, podés repartir su costo entre diez para estudiar la economía de la actividad. Si estás decidiendo si aceptar un taller adicional mañana, te interesa cuánto aumentaría el gasto por atenderlo con la capacidad que ya tenés. Ese incremento se llama costo marginal. Va a cambiar mucho si el nuevo grupo obliga a subir de categoría de servicio. Una planilla útil conserva ambas lecturas y permite revisar los supuestos de reparto.

Ahora imaginá que el segundo proveedor cuesta la mitad por comentario con la misma carga de entrada y salida ya valorizada según su método. Manteniendo los otros costos del ejemplo, el total bajaría a tres unidades con trescientas setenta y cinco milésimas. Para igualar el costo de cinco centésimas por decisión necesitás al menos sesenta y ocho decisiones completas. Con sesenta el costo subiría a algo más de cinco centésimas y media por decisión. Una tarifa muy atractiva puede perder su ventaja frente a una disminución relativamente pequeña de la utilidad cuando predominan otros gastos.

La velocidad también tiene un precio que se ve en la demanda simultánea. Si durante un tramo estable llegan dos pedidos de generación por segundo y cada uno ocupa en promedio cuatro segundos, esperá alrededor de ocho en curso. Es una aplicación de la relación entre ritmo de llegada, tiempo en el sistema y cantidad media de trabajo presente. En el taller hay un momento distinto. La coordinadora dice «Ahora prueben» y las treinta personas pulsan casi juntas. Un promedio por minuto oculta esa ráfaga. Probá ambos escenarios, incluyendo un arranque con pocas instancias disponibles.

Con ocho solicitudes concurrentes por instancia y cuatro copias listas podrías alojar nominalmente treinta y dos solicitudes simultáneas de esa revisión. Ese cálculo deja fuera los tiempos de arranque, el resto de las rutas, el consumo de memoria y las cuotas del proveedor. Si cada comentario mantiene abierta una solicitud larga, puede ocupar la capacidad que necesitás para entregar candidatos. Medí por separado la demora hasta la primera lista y la demora del comentario. Bajo saturación, limitá el enriquecimiento antes de comprometer la búsqueda. Si las cargas interfieren demasiado, podés separar el servicio que genera comentarios y darle su propio límite.

Para contener el gasto, Lumbre restringe el tamaño del brief, la cantidad de candidatos y la salida máxima por llamada. Antes de empezar una generación reserva una cantidad conservadora de presupuesto en un registro compartido con actualización condicional. Esa reserva impide que dos instancias lean el mismo saldo disponible y lo gasten a la vez. Cuando llega el consumo confirmado, ajusta el cargo y libera la diferencia. Ante un resultado incierto conserva la reserva para reconciliarla con los datos del proveedor. Una alarma de facturación es útil para investigar. La decisión de aceptar otro pedido costoso tiene que ocurrir antes de iniciarlo.

Dibujá la pantalla que aparece al alcanzar el límite del taller. Las miniaturas y enlaces siguen disponibles. Un texto breve explica que por ahora se puede elegir desde el catálogo y conserva el brief para una revisión posterior. Ofrecé volver a intentar cuando exista una condición de recuperación conocida. Si el presupuesto es compartido, evitá prometer que en treinta segundos habrá saldo. Ensayá la escena con la coordinadora y preguntale si puede continuar la actividad con esa pantalla. La respuesta forma parte de tu evaluación económica porque define cuánto valor queda cuando la generación llega a su límite.


## 26.7. Construir una sola vez y pedir evidencia en cada cambio

El viernes a última hora llegan dos modificaciones. Una ajusta el espaciado de las tarjetas y la otra incorpora un segundo modelo para el comentario. ¿Cómo decidís si pueden viajar juntas al taller? La integración continua, conocida por las siglas CI, ejecuta verificaciones repetibles sobre los cambios que se incorporan al proyecto. La entrega continua prepara versiones que pueden publicarse después de pasar controles definidos. Cuando también automatizás el paso final a producción bajo ciertas condiciones, se habla de despliegue continuo. Vas a encontrar las siglas CD para ambas prácticas. En este proyecto una persona responsable decide cuándo mover el tráfico después del ensayo.

La primera condición es que cualquier cambio pueda comprobarse sin una cuenta del proveedor de IA. Dividí el recorrido en funciones que se puedan invocar en memoria. Una lee un formato de proveedor, otra valida el candidato, otra busca la referencia autorizada y otra decide qué vista presentar. Mantené las pruebas de dominio en un módulo que importe las funciones reales y datos sintéticos. Si duplicás la implementación dentro del archivo de pruebas, podrías terminar demostrando que tu copia funciona mientras producción sigue ejecutando una versión vieja.

Dale a cada adaptador su propio pequeño conjunto de respuestas representativas. Incluí un mensaje válido, una respuesta vacía, una negativa del proveedor, un contenido incompleto, un error temporal y una señal de consumo ausente. Verificá que el adaptador produzca una propuesta normalizada o una categoría de error que el producto entienda. Después pasá todos los adaptadores por las mismas pruebas de contrato. Para cualquier modelo, una pieza ajena a la selección queda fuera, una razón vacía resulta insuficiente y una dirección suministrada por el modelo carece de efecto sobre el enlace del catálogo. Estas condiciones permanecen estables aunque cambie el software que ejecuta la prueba.

La segunda condición es que la aplicación pueda demostrar el recorrido con una base descartable. Prepará dos proyectos sintéticos, uno con la variante de vencimiento y otro sin ella. Cargá índices y documentos mediante el mismo procedimiento de migración que vas a usar en ensayo. Ejecutá la búsqueda, recuperá la selección con la cuenta correcta, intentá consultarla desde el otro proyecto y simulá que vence antes de pedir el comentario. Una base vacía que solamente acepta una conexión verifica una parte pequeña del contrato. Las diferencias de datos entre proyectos son las que revelan muchos errores de permisos.

El tercer control pertenece a la interfaz. Automatizá una navegación donde la generación tarda y la lista ya está disponible. Comprobá que se puede abrir la documentación con teclado mientras la respuesta sigue pendiente. Guardá una captura con tipografías cargadas y datos estables para comparar el espaciado, junto con una prueba de comportamiento que verifique el destino del enlace. Si el equipo cambia el tamaño de texto, una diferencia visual puede estar justificada. La persona que la apruebe debería poder explicar qué pasó con el nombre largo de un componente y el estado manual en el ancho más chico.

El siguiente fragmento es una etapa de CI expresada en Bash para que puedas trasladarla a distintas herramientas. Supone que el repositorio define los scripts de análisis, tipos y pruebas indicados, que el entorno levanta la base aislada y que la carpeta de pruebas contiene el laboratorio del cierre. El identificador de construcción se inyecta desde el sistema de integración. Un error interrumpe la secuencia. En tu proyecto, separá los controles en trabajos si querés que sus informes aparezcan de manera independiente.

```bash
set -euo pipefail
: "${BUILD_ID:?Falta el identificador de construcción}"
npm ci
npm run lint
npm run typecheck
node --experimental-strip-types pruebas/contrato.mts
npm run test:unit
npm run test:integration
docker build --platform linux/amd64 --build-arg BUILD_ID="$BUILD_ID" \
  -t "lumbre:$BUILD_ID" .
IMAGEN_PRUEBA="lumbre:$BUILD_ID" npm run test:container
```

El último script tiene que arrancar esa imagen, esperar la respuesta de salud con un plazo definido, ejecutar las pruebas de navegador y liberar contenedor y datos aun si alguna prueba falla. Cuando promociones el resultado, etiquetá y enviá al registro la imagen ya probada desde el mismo entorno de construcción. Si tu plataforma construye directamente en el registro como hicimos en el primer ensayo, invertí esos dos pasos. Recuperá por huella la imagen registrada y ejecutá los controles sobre ella antes de permitir el despliegue. Una compilación posterior puede resolver una dependencia externa diferente aunque el código fuente sea el mismo.

Las comprobaciones con un modelo real tienen su propio lugar. En una etapa protegida con cuota y datos autorizados, ejecutá los casos de Fraternity App y guardá por versión la proporción de elecciones justificadas, las fallas de contrato, el tiempo y el costo por decisión revisada. Compará la edición candidata con la estable en condiciones parecidas. Si una consigna admite dos componentes razonables, documentá qué evidencia vuelve defendible cada uno. Una comparación literal del texto generado castigaría cambios de redacción irrelevantes y podría aceptar una frase convincente aplicada a la variante equivocada.

Reservá las credenciales de publicación para trabajos autorizados sobre código revisado. El trabajo que examina un cambio propuesto puede ejecutarse con datos sintéticos y permisos acotados. El que promueve una huella necesita verificar el origen de esa imagen, conservar los informes y registrar quién autorizó el cambio. Si la herramienta de integración permite identidades temporales vinculadas al trabajo, podés evitar mantener una credencial de larga duración dentro del repositorio. Acordá también quién tiene capacidad de devolver tráfico a la revisión estable cuando la persona que publicó está ausente.

Para ensayar la independencia de la herramienta de integración, hacé una corrida desde una copia limpia del repositorio en otra máquina. Instalá la versión declarada de Node, prepará las variables documentadas de prueba y ejecutá los mismos comandos. Si aparecen diferencias, buscá dependencias escondidas como una tipografía instalada en la máquina de diseño, un archivo generado por una ejecución anterior o una ruta absoluta dentro de las muestras. Guardá los casos de prueba y sus resultados esperados con el código. La plataforma que coordina los pasos debería poder cambiar sin obligarte a reconstruir el criterio de aceptación.

Hay una comprobación visual especialmente útil para Fraternity App. Fijá la fecha de referencia y la zona horaria en las pruebas de vencimiento. Una ejecución cerca de medianoche puede mostrar una cuota como vencida en una máquina y todavía vigente en otra. Prepará ejemplos justo antes y justo después del límite acordado por el producto. Revisá el texto y el estado gráfico juntos en ambos casos. Si el modelo fundamenta su elección en una fecha, pasale la misma referencia temporal que usa el catálogo de prueba.

Al terminar esta etapa deberías poder mostrarle a la coordinadora una versión identificada, una captura de la lista con generación lenta, el resultado de abrir una pieza desde otra cuenta y una decisión razonada sobre el segundo proveedor. Si el espaciado pasó todos los controles y el motor nuevo todavía tiene dudas de calidad, una configuración probada con el motor estable permite entregar la mejora visual por separado. Probá la configuración que efectivamente vas a habilitar. Un informe de una combinación distinta deja abierta la pregunta más importante del lunes.

## 26.8. Volver atrás con personas trabajando

**Figura 102 · Una versión se degrada**

![Prepará un camino de recuperación antes de necesitarlo.](graficos/102.svg)

Prepará un camino de recuperación antes de necesitarlo.

El lunes a las nueve hay una revisión estable de Lumbre funcionando en el ambiente de ensayo. Querés comparar una segunda edición que guarda la selección con una estructura nueva. Antes de mover tráfico, preguntate si la primera sabe leer lo que la segunda va a escribir. El problema aparece incluso cuando la nueva interfaz es impecable. Una invitada puede abrir la página anterior, enviar una consulta a la nueva revisión y volver al servidor anterior para pedir la recomendación. Cada parte del recorrido tiene que entender los datos que comparten.

Supongamos que la selección guardaba una lista de identificadores y ahora necesitás registrar la versión individual de cada pieza. Aplicá una migración gradual conocida como expandir y contraer. Primero agregá el campo de detalle sin retirar la lista anterior. Publicá lectores que entiendan ambas formas y manejen explícitamente las selecciones donde falta información. Después empezá a escribir los dos formatos de manera coherente dentro del mismo documento. Medí cuántos registros anteriores siguen en uso y decidí si conviene completarlos desde una fuente verificable o esperar a que venzan.

Para un dato de vigencia breve como la selección, esperar puede resultar más simple. Para un borrador que debe conservarse, prepará una transformación reanudable que registre cuántos documentos pudo convertir y cuáles requieren revisión. Si desconocés la versión histórica de una pieza, asignarle la vigente hoy podría cambiar silenciosamente el significado de una recomendación guardada. Presentá la referencia histórica como pendiente de verificación y ofrecé actualizarla mediante una decisión explícita. Una necesidad de recuperación de datos acaba de generar un estado de diseño que difícilmente aparezca en el prototipo ideal.

Recién cuando todas las versiones que necesitás mantener puedan leer el formato nuevo, y haya pasado el plazo de regreso acordado, evaluá retirar el campo viejo. Conservá una copia recuperable de los datos según el mecanismo de tu instalación y ensayá una restauración en un destino aislado. Acordá cuánto trabajo sería aceptable perder y cuánto tiempo puede durar la recuperación. Si solo sabés que una copia existe, desconocés si podrías reconstruir a tiempo una selección importante. Cronometrá la recuperación y contrastá una muestra de borradores con sus referencias de catálogo.

Cloud Run permite crear una revisión sin asignarle tráfico ordinario y darle una etiqueta que habilita una dirección específica de prueba. El ejemplo siguiente supone que el servicio restringido de ensayo ya existe, que mantenés su configuración vigente y que `HUELLA` ahora corresponde a otra imagen compatible que pasó los controles. Describí el servicio antes y después del despliegue. Anotá el nombre de la revisión estable que actualmente recibe todo el tráfico y el nombre exacto de la candidata asociada a la etiqueta. En ambos casos verificá también la identidad de ejecución y las versiones de secretos.

```bash
gcloud run services describe "$SERVICIO" --project="$PROYECTO" \
  --region="$REGION" --format="yaml(status.traffic)"
gcloud run deploy "$SERVICIO" --project="$PROYECTO" --region="$REGION" \
  --image="$RUTA@$HUELLA" --no-traffic --tag=candidata
gcloud run services describe "$SERVICIO" --project="$PROYECTO" \
  --region="$REGION" --format="yaml(status.traffic)"
```

Probá la dirección etiquetada con un cliente autorizado para invocar esa revisión y con la sesión de ensayo de Lumbre. La etiqueta permite llegar a una revisión específica aun cuando su porcentaje ordinario sea cero. No la uses como control de acceso. Para un grupo tan chico como el del taller, resulta útil ensayar primero con personas identificadas mediante un recorrido explícito. Un diez por ciento del tráfico reparte solicitudes y puede producir varias versiones dentro de una misma sesión. Elegir tres personas concretas requiere otro mecanismo de asignación.

La guía de alojamiento propio de Next.js advierte sobre diferencias entre versiones durante despliegues graduales. Un navegador abierto puede pedir un archivo de JavaScript que solo existía en la construcción anterior. Prepará una estrategia para servir recursos inmutables de ambas versiones mientras haya clientes activos, por ejemplo un origen compartido que conserve los archivos con huellas distintas. El identificador de despliegue ayuda a detectar discrepancias de navegación y puede provocar una recarga completa. Probá esa recarga con un brief a medio escribir. Si se pierde, revisá el guardado del borrador o la advertencia antes de actualizar.

Con estas condiciones resueltas, en ensayo podés probar el reparto gradual. Las variables siguientes se completan con nombres de revisión, distintos de las etiquetas y las huellas de imagen. Antes de enviar la orden, verificá que ambas pertenezcan al servicio de prueba y que la suma represente el reparto que querés ensayar.

```bash
read -r -p "Nombre de revisión estable " ESTABLE
read -r -p "Nombre de revisión candidata " CANDIDATA
gcloud run services update-traffic "$SERVICIO" --project="$PROYECTO" \
  --region="$REGION" --to-revisions="$ESTABLE=90,$CANDIDATA=10"
```

Definí de antemano qué te haría detener el avance. Un acceso cruzado entre proyectos requiere intervención inmediata sobre la exposición y revisión del alcance. Una demora acotada en el comentario puede resolverse desactivando el enriquecimiento. Un aumento de selecciones irrecuperables en la candidata justifica devolver el tráfico a la estable y revisar la compatibilidad de escritura. Para practicar ese regreso, conocido como rollback, ejecutá el siguiente bloque en el ensayo y verificá el reparto resultante.

```bash
gcloud run services update-traffic "$SERVICIO" --project="$PROYECTO" \
  --region="$REGION" --to-revisions="$ESTABLE=100"
gcloud run services describe "$SERVICIO" --project="$PROYECTO" \
  --region="$REGION" --format="yaml(status.traffic)"
```

Esperá a que se aplique la transición, verificá qué revisión atiende los pedidos nuevos y comprobá una búsqueda iniciada antes del cambio. Revisá trabajos en curso, solicitudes que llegaron por la dirección etiquetada y documentos escritos por la candidata. Devolver el tráfico cambia el destino de las nuevas solicitudes ordinarias. Los datos modificados, los costos ya incurridos y las acciones externas necesitan su propia recuperación. Retirá la etiqueta de prueba cuando termine su uso y verificá que la puerta de acceso habitual siga funcionando.

Guardá el tiempo que llevó detectar el problema, decidir el regreso, ejecutar el cambio y confirmar la recuperación en pantalla. Si la mayor parte se fue en identificar cuál era la revisión segura, mejorá el registro de publicación. Si la espera estuvo en recuperar borradores, priorizá ensayar esa ruta. El ejercicio tiene valor cuando descubre una tarea concreta que podés resolver antes de pedirle a una sala llena de gente que confíe en el enlace.


## 26.9. Laboratorio de una publicación reversible

Prepará una carpeta de pruebas vacía para simular la decisión del taller. Con una versión de Node compatible con `--experimental-strip-types`, por ejemplo la 22.18, podés completar la primera parte sin base de datos, cuentas de nube ni paquetes externos. Guardá el bloque completo como `contrato.mts` y ejecutá `node --experimental-strip-types contrato.mts` en esa carpeta. Si lo incorporás al proyecto, separá las funciones compartidas en un módulo que también importe la aplicación y dejá en el archivo de pruebas las muestras y las afirmaciones verificables.

La primera mitad simula dos formatos de respuesta. Uno informa la elección mediante dos propiedades directas. El otro anida los datos dentro de un objeto con nombres diferentes. Ambos se traducen a una propuesta común que todavía tiene que pasar por una función de validación. La selección autorizada contiene dos piezas sintéticas, cada una con su ruta de documentación. En un recorrido real esa lista vendría de la lectura verificada del catálogo. En el laboratorio la fijamos para que puedas experimentar con todas las respuestas sin depender de la red.

La segunda mitad calcula el costo por decisión observada para el taller. Usamos millonésimas de unidad monetaria como enteros para poder comprobar los totales con precisión en estas cantidades. Una tarifa de dos unidades por millón de tokens equivale a dos millonésimas por token. El resultado por decisión queda expresado en unidades comunes. Cuando faltan decisiones para formar el cociente, el resultado queda ausente. El cálculo simplificado supone tarifas uniformes para todo el lote y un consumo agregado conocido. Tu adaptación deberá considerar las categorías y redondeos de facturación del proveedor real.

[Abrir el ejemplo completo de TypeScript](laboratorios/26.mts) · Para correrlo con Node desde esta carpeta usá `node --experimental-strip-types laboratorios/26.mts`.

```ts
import assert from "node:assert/strict"

type Pieza = { id: string, ruta: string }
type Propuesta = { id: unknown, razon: unknown }
type Adaptador = (dato: unknown) => Propuesta
type Vista =
  | { modo: "manual", causa: "invalida" }
  | { modo: "asistido", id: string, razon: string, ruta: string }

function objeto(dato: unknown): Record<string, unknown> {
  return dato !== null && typeof dato === "object" && !Array.isArray(dato)
    ? dato as Record<string, unknown>
    : {}
}

const alfa: Adaptador = dato => {
  const r = objeto(dato)
  return { id: r.eleccion, razon: r.motivo }
}
const beta: Adaptador = dato => {
  const r = objeto(objeto(dato).resultado)
  return { id: r.codigo, razon: r.texto }
}

function evaluar(p: Propuesta, fichas: readonly Pieza[]): Vista {
  const pieza = fichas.find(f => f.id === p.id)
  const razon = typeof p.razon === "string" ? p.razon.trim() : ""
  if (!pieza || !razon || razon.length > 240)
    return { modo: "manual", causa: "invalida" }
  return { modo: "asistido", id: pieza.id, razon, ruta: pieza.ruta }
}

const piezas = [
  { id: "estado", ruta: "/catalogo/estado" },
  { id: "alerta", ruta: "/catalogo/alerta" }
]
const razon = "Identifica la cuota sin interrumpir la lectura."
const esperada: Vista = {
  modo: "asistido", id: "estado", razon, ruta: "/catalogo/estado"
}

const motores: [Adaptador, (id: unknown, texto: unknown) => unknown][] = [
  [alfa, (id, texto) => ({ eleccion: id, motivo: texto, ruta: "/otra" })],
  [beta, (id, texto) => ({
    resultado: { codigo: id, texto, enlace: "/otra" }
  })]
]

for (const [adaptar, respuesta] of motores) {
  const valida = adaptar(respuesta("estado", razon))
  assert.deepEqual(evaluar(valida, piezas), esperada)
  assert.equal(evaluar(valida, []).modo, "manual")
  for (const dato of [
    null, [], {}, respuesta("privada", razon), respuesta("estado", "  "),
    respuesta(42, razon), respuesta("estado", "x".repeat(241))
  ]) {
    assert.deepEqual(evaluar(adaptar(dato), piezas),
      { modo: "manual", causa: "invalida" })
  }
}

function balance(entrada: number, salida: number, otrosMicros: number,
  decisiones: number) {
  for (const n of [entrada, salida, otrosMicros, decisiones]) {
    if (!Number.isSafeInteger(n) || n < 0) throw Error("cantidad inválida")
  }
  const micros = entrada * 2 + salida * 8 + otrosMicros
  if (!Number.isSafeInteger(micros)) throw Error("importe fuera de rango")
  return {
    micros,
    unitario: decisiones ? micros / decisiones / 1_000_000 : null
  }
}

const taller = balance(90 * 1500, 90 * 250, 3_150_000, 72)
assert.deepEqual(taller, { micros: 3_600_000, unitario: 0.05 })
assert.equal(balance(0, 0, 100, 0).unitario, null)
assert.throws(() => balance(-1, 0, 0, 1), /cantidad/)
console.log("Dos adaptadores verificados", taller)
```

Cuando termine deberías ver dos adaptadores verificados, un total de tres millones seiscientas mil millonésimas y un costo unitario de cinco centésimas. Buscá dentro de las muestras el destino alternativo que cada proveedor intentó incluir. La vista usa la ruta de la pieza autorizada. Probá cambiar la ruta de la pieza en el catálogo y conservá la expectativa anterior. La prueba falla. Ahora restablecé la ruta, cambiá el destino alternativo de ambos proveedores y volvé a correr. La prueba sigue pasando porque el proveedor carece de autoridad sobre esa parte de la ficha.

Para una segunda pasada agregá un tercer adaptador que reciba una lista con una única propuesta. Definí qué debería ocurrir con una lista vacía y con dos propuestas cuando el contrato del proveedor admite exactamente una. Una solución razonable es traducir ambas anomalías a una propuesta inválida y registrar el incumplimiento del formato. Agregá la pareja de adaptador y constructor de muestras al arreglo de motores, adaptá el texto final del informe y verificá que todas las comprobaciones comunes se ejecuten también sobre esa tercera opción. Podés conservar intacta la función que decide la vista.

Hacé después una modificación deliberadamente más sutil. Pedí a un proveedor que responda con el identificador de alerta y la frase destinada a la etiqueta de estado. Ambos campos tienen tipos válidos. La alerta está disponible en la selección y la frase respeta el límite. La función la acepta. Ese resultado te muestra con exactitud dónde termina el contrato automático. Para evaluar si la razón corresponde a la pieza, escribí un caso con el objetivo de lectura, el nivel de urgencia y la acción esperada. Pedile a otra persona que revise la respuesta contra las pautas documentadas del catálogo.

Si tenés el proyecto Next preparado, completá una segunda parte local. Construí la imagen de ensayo y comprobá la ruta de salud. Iniciá dos contenedores con puertos locales distintos, una base de prueba compartida y la configuración privada de ensayo que necesiten tus rutas. Creá una selección en el primero y pedí el enriquecimiento en el segundo con la misma sesión autorizada. Si el sistema de sesiones depende del origen, usá un intermediario de prueba que conserve el mismo origen y permita encaminar cada llamada a una instancia elegida. Verificá que la segunda pueda recuperar la selección y que otro proyecto reciba la respuesta prevista de acceso restringido.

Repetí el ejercicio bloqueando la respuesta del adaptador simulado hasta que venza el plazo local. Medí el tiempo hasta que aparece la lista, el tiempo hasta que se comunica la demora y la cantidad de llamadas hechas al motor. Guardá una captura con el enlace todavía utilizable y verificá que al reconectar no se cobre una nueva generación sin intención de la persona. Después detené la primera copia y recuperá el borrador desde la segunda. Anotá qué evidencia distingue una confirmación de guardado real de un cambio de texto que ocurrió solamente en la pantalla.

### Desafío de publicación

Faltan veinte minutos para abrir el taller. La edición candidata ofrece un proveedor que reduce a la mitad el gasto total de generación del ejemplo. En un ensayo con el mismo volumen, las decisiones registradas bajaron de setenta y dos a sesenta. El contrato estructural pasó con ambos modelos. En tres casos se recomendó una alerta para un vencimiento futuro que apenas requería una indicación de estado. La candidata también mejora la lectura de las tarjetas en pantallas chicas y puede ejecutarse con el motor anterior. Tenés la posibilidad de mantener la revisión estable o habilitar una combinación ya ensayada.

Decidí qué combinación publicarías y con qué evidencia. El ahorro esperado es de doscientas veinticinco milésimas sobre tres unidades con sesenta. El nuevo total de tres con trescientas setenta y cinco milésimas dividido por sesenta da 0,05625 por decisión. Frente a 0,05, el aumento relativo es del 12,5 por ciento. La baja de decisiones requiere investigación porque podría responder a diferencias entre los grupos o a la propia medición. Los tres casos de urgencia equivocada aportan evidencia cualitativa de un problema que importa al taller. Un formato impecable deja abierta la posibilidad de señalar como urgente algo que puede esperar.

Mi solución sería habilitar la mejora de lectura con el motor anterior si esa combinación pasó las pruebas de recorrido y regreso. Si todavía falta comprobarla, mantendría la estable para el taller. Prepararía un ensayo posterior con las mismas consignas distribuidas entre ambos motores, revisión de criterios sin identificar al proveedor y un registro de las elecciones que llegaron a reutilizarse. La decisión podría cambiar si el nuevo motor conserva la utilidad después de ajustar la tarea o si el costo real de infraestructura se modifica. Dejá explícito qué observación justificaría reconsiderarla.

Para el portfolio prepará una historia breve que empiece con el enlace solicitado y termine con una recuperación demostrada. Mostrá una pantalla en modo manual, la referencia de la imagen ensayada sin datos privados, la prueba de transferencia entre dos instancias y el cálculo por decisión. Agregá una nota sobre el alcance de tu evidencia. Si ejecutaste solamente el laboratorio local, presentalo como simulación y separá el procedimiento previsto para la nube de los resultados observados. Si también hiciste el ensayo remoto, incorporá tiempos reales, condiciones de red y el momento en que verificaste el regreso a la revisión estable.

En el caso integral del próximo capítulo vas a reunir decisiones que hasta acá pudiste estudiar por separado. Llevate el brief de la cuota, las alternativas visuales, el contrato de recomendación, una prueba que falla cuando se pierde la fuente y la condición que te hizo conservar un proveedor. Juntas explican qué problema elegiste resolver, cómo verificaste la propuesta y qué harías si la situación cambia mientras alguien la usa. Esa continuidad es lo que permite entregar un enlace con una idea clara de la responsabilidad que asumís.

## Lecturas para profundizar

- [Next.js, Self-Hosting](https://nextjs.org/docs/app/guides/self-hosting) Revisá configuración, cachés y convivencia de distintas construcciones durante una publicación.
- [Next.js, output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output) Consultá el rastreo de archivos y qué necesitás copiar para la salida autónoma.
- [MongoDB, Manage Connections with Connection Pools](https://www.mongodb.com/docs/drivers/node/current/connect/connection-options/connection-pools/) Estimá conexiones por cliente y servidor y distinguí las opciones de espera.
- [Cloud Run, Static outbound IP address](https://docs.cloud.google.com/run/docs/configuring/static-outbound-ip) Seguí la preparación de la red y la salida estable cuando tu base la requiera.
- [Cloud Run, Configure secrets for services](https://docs.cloud.google.com/run/docs/configuring/services/secrets) Verificá identidades, permisos y referencias de versión para cada ambiente.
- [Cloud Run, Rollbacks, gradual rollouts, and traffic migration](https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration) Practicá con revisiones etiquetadas, porcentajes de tráfico y recuperación en ensayo.
