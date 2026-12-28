---
name: auditar-boton
description: Revisa el Button de este taller cuando cambian sus tokens, estados o variantes. Comprueba el contrato CSS y documenta qué falta verificar en Storybook y Next.js.
---

# Auditar el botón

Trabajá desde la carpeta que contiene package.json, design y ui del taller. Si falta alguno, indicá qué ruta necesitás. Revisá el cambio sin modificar archivos fuente, instalar paquetes, publicar, crear PR ni acceder a Figma.

1. Leé design/contract.json, ui/tokens.generated.css, ui/button.css, ui/Button.tsx y ui/Button.stories.tsx. Identificá la variante afectada. Si existe Git, consultá el diff local sin incluir secretos.
2. Inspeccioná scripts/button.test.mjs y ejecutá `node --test scripts/button.test.mjs`. Informá el comando, código de salida y fallos. Si falla un vínculo, indicá propiedad, valor encontrado y esperado. Nunca regeneres el CSS para ocultar el error.
3. Si Storybook ya está abierto y tenés acceso al navegador, compará Playground y Estados. Probá los cuatro tamaños sin activar flush. En la demo sin modificar, el padding horizontal mediano mide 16 px. En una revisión real usá el valor vigente del token. Verificá icono sin texto con nombre accesible, foco con Tab y disabled sin activación. Las apariencias forzadas no demuestran el comportamiento del teclado.
4. En la demo Next.js ya abierta, comprobá que Guardar queda deshabilitado después de activarlo y que Restablecer permite guardar otra vez. No interactúes con pedidos ni datos reales.
5. Devolvé una tabla de evidencia con comprobación, resultado, archivo o pantalla y próximo paso. Usá aprobado, falló o pendiente. Si no hay navegador, dejá pendiente la revisión visual y de interacción. Cerrá con el cambio mínimo sugerido. La prueba local sólo inspecciona el patrón CSS de este taller.
