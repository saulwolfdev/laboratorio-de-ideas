# GIRA · Del encargo a la interfaz

Proyecto local con React, TypeScript, Storybook y BFF HTTP de Node. Usá Node 22.13+ y npm. Después de descargar el kit, abrí una terminal en la carpeta donde se encuentra package.json.

~~~sh
npm ci
npm test
npm run build
npm run catalogo
~~~

Dejá corriendo **npm run api** en una terminal. En otra ejecutá **npm run dev** y abrí la dirección que aparece. En una tercera terminal iniciá **npm run storybook** para ver cuatro estados aislados y la quinta historia interactiva LlegarAlLimite del capítulo 39. El contador completo vive en la aplicación. El proxy de Vite conecta la ruta local /api al puerto 4310 solamente durante desarrollo.

## Recorrido desde una carpeta vacía

1. Copiá package.json, package-lock.json, index.html, tsconfig.json y vite.config.ts. Instalá con npm ci. La página todavía no tiene punto de entrada.
2. Creá src/reglas.mjs, api.mjs y pruebas.mjs. Ejecutá npm test. Seguí el ejemplo donde el proveedor inventa stock. El servidor devuelve 502 sin exponer una respuesta parcial.
3. Agregá src/tokens.css y src/Producto.tsx. Copiá .storybook/main.ts y src/Producto.stories.tsx. Corré el catálogo. Ubicá la diferencia entre un producto agotado y uno cuyo último ejemplar ya está en el carrito.
4. Incorporá src/main.tsx. Iniciá servidor y cliente. Escribí «comparar», agregá una unidad y escribí «detalle». Cambia la disposición y la unidad sigue en el carrito. Apagá el BFF y repetí. Explicá por qué la tarjeta se oculta.
5. Leé AGENTS.md con el agente que tengas. Si no puede inspeccionar el repositorio, pasale solo los archivos pertinentes. La siguiente tarea puede hacerse manualmente.

## Encargo de Figma

> Prepará un componente Producto con dos variantes de densidad y tres combinaciones de inventario y carrito. Vinculá superficie, texto, acción y sobre la acción con variables semánticas para día y noche según tokens.css. Mostrá 360 y 1280 píxeles, un nombre largo y el foco visible. Usá instancias. Si carecés de permisos para editar, entregá el mapa de variables y las operaciones pendientes.

## Encargo de implementación

> Incorporá la acción Quitar una unidad en la tarjeta existente. La cantidad nunca será negativa. La tarjeta emite una intención y el padre actualiza por identificador. Reutilizá los tokens. Conservá el nombre accesible de la acción y distinguí los productos por su nombre. Presentá un plan, después una implementación mínima y una prueba que falle si se resta desde cero.

## Revisión independiente

> Revisá el diff contra AGENTS.md. Intentá reproducir una cantidad negativa, una pérdida al cambiar la densidad y una regresión de teclado. Informá los pasos concretos y la evidencia. Si algo no pudo probarse, describí qué dato falta. No modifiques archivos.

## Cambio de proveedor

La aplicación funciona sin cuenta ni modelo. El motor local reconoce dos raíces de palabras, así que «no quiero detalle» es un buen ejemplo de fallo semántico. Para conectar un proveedor reemplazá el argumento de crear en api.mjs por una función asíncrona que reciba el texto y devuelva un objeto con la única propiedad variante, compacta o amplia. Conservá leer como validación independiente. Antes de conectar datos reales, agregá límites de tiempo y uso del lado servidor, autorización, gestión de secretos y validación de catálogo. El cliente tiene un límite de espera, que por sí solo no cancela el gasto de un proveedor.

El contrato del ejercicio web con JSON incluye componente porque allí se enseña selección de piezas. Acá hay una sola tarjeta conocida y el BFF restringe todavía más la propuesta. Los ejemplos viven separados para poder contrastarlos.
