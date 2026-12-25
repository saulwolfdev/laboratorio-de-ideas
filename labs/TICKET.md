# Ticket 01 · De Figma al selector de packs

El pedido consiste en reutilizar el selector React existente, trasladar un radio de diseño validado y conservar la cantidad si el stock cambia. Se genera una pantalla de ensayo. El precio y el tamaño del pack pertenecen al ejemplo del kit.

## Ensayo sin cuenta

Con Node 22.18 de la rama 22 o Node 24, abrí una terminal en la carpeta que contiene package.json. Ejecutá cada línea.

~~~sh
npm ci
npm test
node ticket.mjs --test
node ticket.mjs
npm run build
npm run dev
~~~

Abrí la dirección que imprime Vite con /entrega.html al final. El archivo de entrada opcional se reemplaza por una ficha ficticia de radio 20. Revisá Entrega.tsx y el selector en PackLab.tsx. Para repetir, conservá los archivos generados en otra carpeta fuera del proyecto.

## Con un diseño autorizado

1. Abrí una copia limpia del kit en tu editor. Instalá las dependencias con npm ci. Conectá el servidor remoto de Figma en un cliente MCP compatible, iniciá sesión y copiá el enlace a la selección. [Configuración oficial](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/).
2. Pegá el enlace junto a este pedido en el agente del editor con acceso a la carpeta.

> Inspeccioná el nodo seleccionado en Figma mediante MCP, en modo lectura. Obtené contexto de diseño, variables y captura. Compará el radio exterior de la tarjeta con PackLab.css y los radios admitidos de PackLab.tsx. Indicá ID, variable de origen y evidencia de la coincidencia. Si hay un radio uniforme comprobado, guardá en nodo.json un objeto con origen "figma", nodo como ID de Figma y radioPx como número. Si no hay acceso, hay radios mixtos o falta el token, explicá el bloqueo y no generes archivos. No modifiques el diseño ni inventes valores.

3. Revisá la evidencia. La ficha es un formato propio del ejercicio. El script local no consulta Figma ni comprueba la procedencia del dato. Si la ficha es correcta, ejecutá node ticket.mjs nodo.json en lugar de node ticket.mjs y continuá con build y dev.
4. Probá con teclado. Stock 6 permite dos packs de tres. Elegí dos y bajá el stock a 3. Debe conservar dos, mostrar el conflicto y permitir restar. Al bajar a uno debe desaparecer el error. Con cero unidades y cero packs ambos botones quedan deshabilitados.
5. Para entregar, adjuntá referencia de diseño, diferencia de código, captura de los estados y resultado de las pruebas. Identificá qué parte verificaste personalmente. No subas credenciales ni información privada.

El generador solo automatiza una correspondencia de token y la composición del componente. La prueba automática valida el mapeo. La revisión de teclado, stock y fidelidad visual es manual.