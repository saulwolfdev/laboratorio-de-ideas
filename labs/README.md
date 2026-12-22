# Labs · Del pedido al producto

Kit de práctica para Frontend Product Engineering. Node 22.18+ de la rama 22 o Node 24. En esta carpeta ejecutá `npm ci`, luego `npm test` y `npm run dev`. Abrí la URL que imprime Vite. Para verificar tipos y generar la demo estática ejecutá `npm run build`.

## Cómo usarlo con un agente

1. Leé SPEC.md y elegí una sola regla. Los diez prompts y la ruta están en ruta.ts y en la interfaz. Pasá los archivos pertinentes al asistente y pedí inventario antes de cambiar código.
2. En Figma usá una copia. Documentá nodo, intención, variable, modo, ancho, variante, contenido y diferencia con el componente publicado. Si no hay conexión MCP, entregá la ficha manual. Aprobá ese mapa antes de implementar.
3. Seguí main.tsx → recibo.ts → Recibo.tsx → tokens.css. En desarrollo vite.config.mjs sirve GET /api/recibo con Node, sin credenciales. En producción se lee public/pago.json. Ambos son ejemplos locales con datos ficticios. No hay conexión automática con Figma, modelos o una tesorería real.
4. Para Storybook usá un proyecto React existente que detecte *.stories.tsx. Copiá Recibo.stories.tsx junto a Recibo.tsx, recibo.ts y tokens.css. El kit no instala Storybook. Revisá los seis casos visuales. El diálogo y la consulta se prueban en la aplicación.
5. Conservá evidencia de teclado, foco, zoom, ambos temas y cambio de escenario. Registrá resultado esperado, observado, pasos, comando y revisión pendiente. No declares aprobada una prueba que no ejecutaste.

## Ensayo de integración

Con el servidor local activo, ejecutá en otra terminal `curl -i http://localhost:5173/api/recibo` ajustando el puerto. Esperá HTTP 200 y el registro F-042. Repetí con `curl -i -X POST http://localhost:5173/api/recibo` y verificá 405. Cambiá el estado del JSON a pendiente y recargá. El botón debe desaparecer. Restaurá el archivo antes de probar los demás escenarios.

Para ensayar IA, definí una función explicar(estado) que solo devuelva texto. Probá un adaptador simulado que devuelva “Pago confirmado” para pendiente. Descartá el texto contradictorio y mostrá el mensaje de dominio. La autorización de un documento real requiere control del servidor. Una interfaz oculta no basta.

## Generar sin chat

Desde labs, con Node 22.18+ o 24, probá cualquiera de los recorridos. Cada ejecución deja una carpeta nueva en salida con ficha, componente e historias. El kit aloja el generador. Los TSX generados se integran en el proyecto de destino con shadcn/ui y alias @/components/ui.

```sh
node --experimental-strip-types generar.mjs --pedido 'Acceso ancho 420 radio 8 alto 48 acción "Entrar"'
node --experimental-strip-types generar.mjs Acceso.json
```

El segundo comando toma la ficha que exportaste desde la web o copiaste desde salida. Para usar un agente, adjuntá la ficha y el prompt descargados, junto a las fuentes del proyecto. Exigí que compruebe el mapeo a tokens antes de integrar. La ruta directa usa las mismas reglas que el editor de ficha.
