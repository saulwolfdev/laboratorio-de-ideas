# GIRA · De la idea a Figma y React

[Empezá en APRENDIZAJE · Chat, mapa, Figma y ejercicio guiado](APRENDIZAJE.md)

Pegá los prompts en el chat de Codex con Gira-App abierto. Usá uno por vez y reemplazá los campos entre corchetes. Para obtener el enlace de destino, seleccioná el frame o componente en Figma y copiá el enlace a la selección. Una URL de archivo sin nodo requiere indicar también la página y el destino exacto.

**Para la tarjeta de packs, empezá en 02.** Ya hay análisis inicial. Las recomendaciones siguen pendientes de aprobación. Podés resolver 02 sin tener abierto Figma. A partir de 03 necesitás identificar el destino.

## Cómo controlar el alcance

| Etapas | Resultado | Permiso que concede el prompt al enviarlo |
| --- | --- | --- |
| 01–03 | Inventario, decisiones y especificación | Solo lectura |
| 04–05 | Diseño editable y estados | Edición en el destino indicado de Figma |
| 06 | Revisión del diseño | Solo lectura |
| 07 | Implementación y pruebas | Edición local del proyecto |
| 08 | Comparación final | Solo lectura |

Leer esta guía no autoriza ejecutar sus etapas. Si cambiás de chat, pegá también la ficha de continuidad del último paso. Si cambia el producto, reemplazá el caso de packs por el objetivo y las reglas del nuevo flujo.

## 01 · Investigar un componente

> Leé laboratorio-de-ideas/03-product-design-frontend/figma-prompts.md y ejecutá únicamente 01 para [componente y pantalla]. El usuario necesita [acción y resultado]. Revisá el repositorio actual, las rutas, Storybook, tokens, componentes, estado y persistencia. Identificá qué se reutiliza, qué se duplica y qué falta. Citá archivos y símbolos. Separá reglas verificadas, recomendaciones y preguntas. Entregá criterios de aceptación comprobables y la ficha de continuidad. Solo análisis, sin generar código ni modificar archivos o Figma.

## 02 · Decidir la interacción de la tarjeta de packs

> Ejecutá únicamente 02 de laboratorio-de-ideas/03-product-design-frontend/figma-prompts.md para GIRA. Quiero sumar y restar packs. Contrastá las decisiones D01–D09 de esta guía con el carrito actual. Explicá el recorrido del primer agregado, el segundo, la resta y la eliminación. Mostrá qué pasa con los envases y el importe en cada paso. Agrupá las dudas que requieren mi decisión y ofrecé una respuesta breve que pueda completar. No des por aprobadas tus recomendaciones. Detenete antes de diseñar o generar código. Solo lectura.

| ID | Decisión pendiente | Alternativas para discutir |
| --- | --- | --- |
| D01 | Ubicación | Home, catálogo, combos o varias vistas |
| D02 | Unidad de la tarjeta | Presentación fija o cerveza con selector de tamaño |
| D03 | Estado inicial | Agregar, contador en cero o botón de suma |
| D04 | Después de agregar | Permanecer, confirmar en pantalla o ir al carrito |
| D05 | Envases | Declarar por pack, en la tarjeta, en un panel o en el carrito. Definir también qué ocurre al restar |
| D06 | Importe visible | Precio por pack, subtotal o ambos. Aclarar dónde se informa el cargo por faltantes |
| D07 | Última resta | Eliminar, pedir confirmación o permitir deshacer |
| D08 | Acceso al detalle | Foto y nombre, acción explícita o superficie separada del contador |
| D09 | Stock insuficiente | Definir disponibilidad del botón, mensaje y recuperación |

**Prueba para decidir D05.** Con un pack x3 y tres envases declarados, sumar otro x3 desde el carrito actual mantiene tres envases. Faltan tres y el cargo equivale a tres veces el depósito configurado. Acordá cuándo comunicarlo y cómo corregir la declaración. No supongas que el cliente trae más envases.

> Apruebo estas decisiones para la especificación [D01…D09 con sus respuestas]. Quedan pendientes [lista]. Actualizá la ficha en el chat. Todavía no edites Figma ni el proyecto.

## 03 · Preparar la especificación y comprobar el destino

> Ejecutá únicamente 03 de laboratorio-de-ideas/03-product-design-frontend/figma-prompts.md. Destino [URL de selección]. Decisiones [ficha]. En modo lectura, verificá acceso, archivo, página y nodo. Inspeccioná estructura, captura, variables, estilos, componentes de biblioteca y mapeos de Code Connect disponibles. Compará con las fuentes de GIRA indicadas abajo. Entregá una tabla de capa, componente React, componente Figma, propiedad, token de origen y variable vinculable. Indicá qué vínculo está comprobado y cuál falta. Describí jerarquía, Auto Layout, comportamiento al cambiar el ancho, estados y transiciones. Marcá diferencias y valores sin fuente. No inventes sustitutos ni crees archivos. Pedime aprobación sobre la especificación resultante.

Si falta acceso, conservá la especificación local en el chat e indicá qué dato falta verificar. Si no hay archivo, acordá primero el equipo, proyecto y nombre antes de autorizar la creación.

## 04 · Construir la base editable en Figma

> Apruebo [versión de la especificación]. Ejecutá solo 04 de laboratorio-de-ideas/03-product-design-frontend/figma-prompts.md. Autorizo editar únicamente [URL y alcance exacto] en Figma. Revisá el destino antes de escribir. Reutilizá las instancias, variables, estilos y fotografías aprobadas. Si ya existe la tarjeta, actualizala dentro del alcance sin duplicarla. Si el destino es una instancia, no modifiques su componente principal sin autorización. Usá Auto Layout según la especificación, texto editable, fotografía reemplazable y controles separados del enlace al detalle. No uses una captura como tarjeta. Si falta una definición, dejala pendiente. Verificá la estructura y la captura resultante. Devolvé enlace al nodo, cambios y pendientes. Sin publicar bibliotecas ni tocar el repositorio.

## 05 · Completar variantes e interacción

> Ejecutá solo 05 de laboratorio-de-ideas/03-product-design-frontend/figma-prompts.md. Autorizo editar [URL del componente o conjunto] según [ficha aprobada]. Reutilizá el contador y las propiedades disponibles. Representá los estados aprobados, diferenciando tamaño del pack, cantidad y disponibilidad. Usá propiedades editables para contenido variable y evitá crear una variante por cada número. Configurá las transiciones aprobadas del prototipo. Verificá qué se puede probar en Figma y qué depende del carrito real. Devolvé enlaces a estados, recorrido de prueba y limitaciones. No publiques ni edites código.

## 06 · Auditar antes de implementar

> Ejecutá solo 06 de laboratorio-de-ideas/03-product-design-frontend/figma-prompts.md sobre [URL] con [ficha]. En lectura, compará capturas con las referencias aprobadas e inspeccioná capas, instancias, variables vinculadas, estilos, propiedades y Auto Layout. Verificá que nombre, precio, imagen y cantidad sean editables de forma independiente. Revisá nombres largos, anchos previstos, stock agotado, cierre del local, foco y mensajes de error. Indicá qué verificaste visualmente, qué inspeccionaste en la estructura y qué queda sin probar. Entregá hallazgos por gravedad, enlace al nodo, evidencia y corrección sugerida. No modifiques nada.

## 07 · Implementar en React y Storybook

> Apruebo el diseño [URL y versión] y las decisiones [ficha]. Autorizo solo la implementación local de 07 de laboratorio-de-ideas/03-product-design-frontend/figma-prompts.md en [pantallas]. Revisá el contexto y la captura del nodo aprobado. Reutilizá los componentes y el estado comercial de GIRA. Conservá las rutas V7. No anides botones dentro de enlaces. Si se aprobó un token nuevo, editá el JSON de origen y regenerá el CSS. Agregá historias y pruebas de los estados aprobados. Verificá teclado, foco, responsive, persistencia y errores. Revisá los scripts vigentes y ejecutá las comprobaciones pertinentes, incluidas typecheck y build-storybook. Informá archivos, resultados y límites. Sin cambios en Figma, commit, push ni despliegue.

## 08 · Comparar Figma con la aplicación

> Ejecutá únicamente 08 de laboratorio-de-ideas/03-product-design-frontend/figma-prompts.md en lectura. Compará [URL de Figma] con [ruta local e historia de Storybook] usando el mismo ancho, producto, precio, cantidad y estado. Revisá fotografía, recorte, jerarquía, espaciado, tipografía, controles y desbordes. Probá en datos simulados el recorrido aprobado y la matriz de esta guía. Separá diferencias visuales de fallos funcionales. Para cada prueba indicá PASS, FAIL, BLOCKED o NOT RUN con evidencia. No corrijas automáticamente ni publiques.

## Fuentes y controles para GIRA

- Arquitectura (Gira-App/docs/arquitectura.md), dirección visual (Gira-App/docs/design/visual-direction.md) y sistema de imágenes (Gira-App/docs/design/image-system.md). Contrastá la identidad principal (Gira-App/docs/design/references/gira-primary-visual-reference.png) y la composición (Gira-App/docs/design/references/gira-composition-reference.jpg) con la Home aprobada.
- Tokens JSON (Gira-App/design-system/tokens/), ProductCard (Gira-App/src/components/composite/product-card.tsx) y UI comercial (Gira-App/src/features/commerce/commerce-ui.tsx). Revisá las diferencias entre Home, catálogo y combos. El Stepper está dentro del módulo comercial.
- Catálogo y precios (Gira-App/src/features/commerce/catalog.ts) y estado del carrito (Gira-App/src/features/commerce/cart-state.ts). Verificá addPack y updateCartLine antes de decidir cómo representar envases y cantidades.

| Caso de prueba | Resultado a comprobar |
| --- | --- |
| Dos Brahma x3 frente a una x6 | Mantener las presentaciones y aplicar el precio propio de cada una |
| Sumar distintos tamaños de la misma cerveza | Validar el stock conjunto en botellas |
| Sumar y restar con envases declarados | Respetar D05, limitar envases al total de botellas y recalcular faltantes |
| Restar desde uno | Aplicar D07 sin cantidades negativas ni afectar otras líneas |
| Pulsaciones rápidas y navegación de ida y vuelta | Tarjeta y carrito coinciden con las acciones guardadas |
| Stock cambiado, local cerrado o fallo al guardar | Evitar confirmaciones falsas y ofrecer recuperación acorde al error |
| Usar teclado y activar el contador | Mantener foco visible y evitar navegación accidental al detalle |

## Ficha de continuidad

Copiá esta ficha al cambiar de chat. Pedí que se complete con evidencia al terminar cada etapa.

> Proyecto y pantalla [ ]. Objetivo [ ]. Última etapa completada [ ]. Decisiones aprobadas [ ]. Pendientes [ ]. Referencia del repositorio [ ]. Archivo, página, URL de nodo y versión de Figma [ ]. Componentes y variables verificados [ ]. Diferencias conocidas [ ]. Pruebas y resultados [ ]. Próxima etapa solicitada [ ]. Alcance autorizado [ ].

Si solo querés retomar el análisis, pegá este mensaje junto con la ficha.

> Leé laboratorio-de-ideas/03-product-design-frontend/figma-prompts.md y esta ficha. Comprobá qué cambió desde la última revisión. Resumí dónde estamos y cuál es la próxima decisión. Solo lectura, sin escribir en Figma ni generar código.
