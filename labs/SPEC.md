# F-042 · Consultar un comprobante

Una persona quiere saber si Tesorería ya confirmó su cuota para evitar volver a pagar. La demo usa un registro ficticio. Quedan fuera cobros, envíos, identidad real y documentos fiscales.

## Contrato

En desarrollo, GET /api/recibo entrega null o un objeto con id y concepto no vacíos, importe entero positivo en pesos argentinos y estado pendiente o verificado. El sitio publicado usa pago.json. Las variaciones de ensayo se aplican en el cliente. Si hay centavos, acordar otra unidad antes de cambiar el contrato.

1. Dada una consulta en curso, cuando cambia el escenario, se descarta el resultado anterior y se anuncia la espera.
2. Dado un registro pendiente, cuando se muestra, se explica quién confirma y se oculta el comprobante.
3. Dado un registro verificado, cuando se activa el botón, se abre el detalle de ejemplo y se puede cerrar con Escape.
4. Dado null, cuando termina la consulta, se comunica la ausencia de pagos sin afirmar que exista deuda.
5. Dado un fallo o esquema inválido, cuando se intenta mostrar, se ofrece reintentar sin revelar datos anteriores.
6. Dado un concepto largo, cuando se reduce el ancho, su texto se ajusta sin tapar la acción.

## Antes de producción

El servidor debe autenticar y comprobar la titularidad también al abrir el documento. Ocultar un botón no protege un recurso. Definir caducidad, moneda, evidencia de confirmación y qué pasa con una reversión. Sin esas decisiones no se habilita la descarga real.
