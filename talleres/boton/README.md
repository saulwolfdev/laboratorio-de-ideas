# Un Button para Next.js y Storybook

## 1. Ejecutar en una carpeta independiente

Con Node 24.2 o posterior y npm, ejecutá desde la raíz del ZIP descomprimido

```sh
npm ci
npm test
npm run typecheck
npm run tokens:demo
npm run dev
```

Abrí http://localhost:3000 y en otra terminal, dentro de la misma carpeta, ejecutá `npm run storybook`. Abrí http://localhost:6006. Usá Playground para combinar propiedades y Estados para ver tres intenciones por cuatro tamaños por cinco estados. La matriz fuerza apariencias desde el contenedor. Probá también Tab, espacio, clic sostenido y el atributo disabled en la app. Guardar sólo modifica estado local.

En una copia de prueba buscá md/padding en design/figma.demo.json. Cambiá su valor light de 16 a 20. Ejecutá `npm run tokens:demo -- --check` para detectar el cambio sin escribir y `npm run tokens:demo` para aplicarlo. Inspeccioná el padding de Guardar en ambos sitios. La segunda sincronización debe decir «Sin cambios». Quitá una variable requerida y repetí. Debe fallar sin romper el último CSS. Reservá la demo para una copia separada del diseño real.

## 2. Diseñar en Figma

En el archivo fuente creá la colección local Button. En design/contract.json están los nombres exactos y tipos requeridos. COLOR equivale a Color y FLOAT a Number en píxeles. design/figma.demo.json contiene datos ficticios de referencia. Usá un solo modo o elegí uno por nombre. El ejercicio admite alias dentro del mismo modo, sin bibliotecas externas.

Creá un frame con auto layout horizontal centrado, texto y dos instancias de icono opcionales. Vinculá gap a space/gap, radio a shape/radius, altura mínima a md/height y padding lateral a md/padding. Vinculá relleno y texto a primary/bg y primary/fg. Convertí en componente. Creá variantes por intención, tamaño y estado. Para hover y active vinculá sus respectivos rellenos, para foco el contorno focus/ring y para disabled el par disabled/bg y disabled/fg. Repetí con secondary y cancel. Cancel es una decisión visual de esta demo. La operación de cancelar se programa en la aplicación.

Exponé texto, visibilidad y posición del icono con propiedades. Elegí Fill container para ancho completo. Sin padding conserva un área mínima. Si ocultás el texto, definí el nombre accesible en React. El contrato de variables no crea por sí solo estas variantes ni comprueba las vinculaciones visuales.

## 3. Consultar desde un agente

Configurá el servidor remoto de Figma https://mcp.figma.com/mcp en un cliente compatible y autorizá tu cuenta. Copiá el enlace a la selección del componente y adjuntalo a esta instrucción.

> Consultá get_design_context, get_variable_defs y get_screenshot para el nodo adjunto. Compará con design/contract.json, ui/Button.tsx y las historias. Listá los valores sin variable, estados ausentes y discrepancias. Reutilizá Button. Proponé cambios como diff. No edites CSS generado, no inventes tokens y no publiques cambios.

La IA de diseño y la de código comparten el enlace al nodo, la versión de Git y este contrato. Documentá el enlace y el commit revisado en la tarea. Si el agente no tiene acceso a ambos sistemas, indicá qué parte quedó sin verificar. Code Connect es opcional para asociar componentes reales con ejemplos de uso.

## 4. Sincronizar valores reales

La API de Variables requiere asiento Full en organización Enterprise, sin condición de invitado, permiso de lectura del archivo y token personal con file_variables:read. Usá el archivo que contiene la colección local. La clave está entre /design/ y la siguiente barra de la URL. Configurá FIGMA_FILE_KEY y FIGMA_TOKEN en el entorno del proceso mediante tu gestor de secretos. FIGMA_MODE es optativo. El script usa process.env y no carga archivos .env. Nunca uses NEXT_PUBLIC para el token.

```sh
npm run tokens:check
npm run tokens
npm run tokens:watch
```

El primero compara sin escribir. Código de salida 1 significa diferencia o error, revisá el mensaje. El segundo actualiza una vez y el tercero repite cada cinco minutos hasta Ctrl+C o un error. Ejecutá un único escritor en una rama dedicada. Lee GET /v1/files/{key}/variables/local, incluso ediciones todavía sin publicar. Si necesitás aprobar antes de sincronizar, ejecutá la consulta una sola vez después de la revisión del diseño. En equipo podés disparar un trabajo desde LIBRARY_PUBLISH, verificando que el archivo leído corresponda a la revisión aprobada. El ZIP no instala webhooks.

El generador sólo cambia ui/tokens.generated.css. Nuevas variables fuera del contrato se ignoran. Un cambio de nombre, un alias roto o un tipo inesperado detienen la actualización. Los cambios de estructura, comportamiento o componentes requieren una revisión separada.

## 5. Entregar

Revisá `git diff -- ui/tokens.generated.css` en tu repositorio. Ejecutá npm test, npm run typecheck, npm run build y npm run build-storybook. Verificá contraste, teclado y capturas antes de aprobar. Unificá cambios mediante revisión de rama. Ante una regresión revertí el commit aprobado y corregí el origen antes de reactivar la sincronización. El producto desplegado cambia al compilar y desplegar esa versión. En repositorios separados distribuí ui como paquete versionado que consuman la app y Storybook.

- [Variables](https://developers.figma.com/docs/rest-api/variables/)
- [Herramientas MCP](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/)
- [Storybook con Next.js](https://storybook.js.org/docs/get-started/frameworks/nextjs-vite)

## 6. Auditoría con una skill

Abrí [SKILL.md](skills/auditar-boton/SKILL.md) y adjuntalo a tu agente o seguí los pasos manualmente. El ZIP no instala la skill. Desde la raíz del taller, con Node 24.2 o posterior, corré `node --test scripts/button.test.mjs`. Estas cinco pruebas no requieren paquetes externos. Revisan el contrato y el patrón de enlaces CSS de esta demo. Para ensayar una regresión en una copia, reemplazá en ui/button.css el token --btn-md-padding por --btn-lg-padding. Verificá el fallo de md y restaurá el original. Completá la prueba de teclado y foco en el navegador.

[Videos y ejercicio guiado](https://laboratorio-de-ideas.netlify.app/roadmap/fazt#skills-button)
