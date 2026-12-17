# Lumbre · Un sistema de diseño frente a distintos asistentes

[Abrir la práctica](https://laboratorio-de-ideas.netlify.app/practica/?lumbre) · [Leer sobre contexto](https://laboratorio-de-ideas.netlify.app/libro#capitulo-16) · [Ir al método](https://laboratorio-de-ideas.netlify.app/norte-tecnologico#metodo)

Una persona que atiende un reclamo busca dos pedidos del mismo apellido sin interrumpir una conversación. En esta práctica el equipo conserva la implementación de React. El asistente puede proponer dos textos dentro de una composición fijada. Ese límite es deliberado. El experimento permite aislar qué mejora al cambiar el contexto antes de delegar decisiones de mayor alcance.

## Qué podés trasladar entre herramientas

El archivo [contrato.ts](contrato.ts) reúne la tarea, las piezas autorizadas, sus variantes, los estados y el validador. [Lumbre.tsx](Lumbre.tsx) contiene los componentes de React y la demostración con datos locales. [lumbre.css](lumbre.css) asigna los valores de cada tema a los tokens de acción y espaciado. [pruebas.mjs](pruebas.mjs) comprueba el contrato con ejemplos que deberían aceptarse y otros que deberían rechazarse.

Si trabajás en ChatGPT o Claude, copiá el contexto desde la práctica en una conversación nueva. Si estás usando Codex, Claude Code, Antigravity u otro entorno con acceso al proyecto, indicá expresamente qué archivos leer, qué puede modificar y qué comando ejecutar. Comprobá qué permisos tiene tu sesión. Si el entorno carece de herramientas, podés entregar el JSON manualmente. No hace falta contratar varios servicios. La demo funciona incluso sin un modelo.

## Un experimento con dos rondas

1. Guardá una respuesta a «Diseñá una búsqueda de pedidos por apellido». Anotá las decisiones que el asistente tuvo que inventar. Una maqueta puede ser útil para explorar aunque carezca de contrato.
2. En una conversación nueva entregá el contexto de Lumbre. Conservá la respuesta sin corregir y pegala en la práctica. Registrá las diferencias atribuibles al formato y a la información que agregaste.
3. Si tenés disponible otra herramienta, repetí la segunda ronda con exactamente la misma consigna y versión del catálogo. Ahora la variable que cambia es el asistente. Si sólo tenés uno, repetí en sesiones limpias y registrá variabilidad, sin atribuirla a un cambio de proveedor.
4. Duplicá el ejemplo válido y cambiá action.primary por un color fijo. Probá quitar el estado error. Comprobá que el validador rechaza ambas propuestas. Después escribí «Buscar sin buscar» en el texto del botón. Esa propuesta puede pasar la regla mecánica aunque sea confusa. Es una buena demostración del alcance del validador.
5. Probá por teclado, a ancho angosto, con texto ampliado, en claro y en oscuro. Durante la espera cambiá de apellido, provocá un error y recuperá la búsqueda. Verificá foco, comprensión y continuidad. El programa no certifica la accesibilidad.

## Pruebas reproducibles

Desde esta carpeta con Node 22.18 o posterior compatible, sin instalar dependencias, ejecutá las pruebas y, opcionalmente, validá una respuesta guardada como JSON local.

```sh
node --experimental-strip-types pruebas.mjs
node --experimental-strip-types pruebas.mjs respuesta.json
```

Para correr la interfaz en desarrollo, desde la carpeta 02-conceptos-locales ejecutá los siguientes comandos y abrí el origen que indique Vite añadiendo /?lumbre a la dirección.

```sh
npm install
npm run dev
```

## Entrega y revisión

| Corrida | Contexto y versión | Cambió | Contrato | ¿Distinguió los dos pedidos? | ¿Recuperó el error? | Motivo de la decisión |
|---|---|---|---|---|---|---|
| A | Consigna libre | Caso inicial | | | | |
| B | pedidos-1.0 | Información disponible | | | | |
| C | pedidos-1.0 | Asistente o sesión | | | | |

Una prueba de contrato correcta demuestra compatibilidad estructural. Para decidir si las palabras ayudan, observá a alguien usar la pantalla y pedile que encuentre el pedido entregado. Compará la exactitud y la recuperación de errores antes de optimizar la velocidad. Guardá ejemplos ficticios y resultados reales por separado.

## Guía de traspaso para una sesión con herramientas

> Trabajá en modo de revisión. Leé contrato.ts, Lumbre.tsx, lumbre.css y pruebas.mjs. Identificá la tarea, las dos decisiones abiertas y lo que no podés cambiar. Si falta información, explicá qué decisión bloquea. Usá la consigna exportada como contexto. Entregá una propuesta JSON que pueda pegar en el laboratorio. Si podés ejecutar las pruebas, informá el comando y el resultado comprobado. De lo contrario, dejá explícito qué queda sin verificar. No cambies el validador ni la referencia para aprobar tu propuesta. No publiques nada.

El formato de configuración y las capacidades de cada entorno varían. El equipo mantiene el contrato, la evidencia y la decisión de aceptar un cambio. Si cambia el modelo, repetí los mismos casos. Si cambia el producto, acordá primero una nueva versión del contrato.
