# Cómo incorporar un curso al Laboratorio de Ideas

Mantené una ficha por aporte y la numeración de lo publicado. Si una lección se relaciona con varios temas, guardá una sola explicación y enlazala desde los capítulos correspondientes. Trabajá con tus propias notas y referencias públicas. No incorpores material privado ni claves al repositorio.

## Ficha para copiar

- Fuente, fecha y módulo
- Qué pregunta responde y qué presupone
- Capítulo relacionado y concepto que agrega o corrige
- Decisión de producto que cambia en GIRA, Fraternity o el Laboratorio
- Ejercicio mínimo, entrada problemática y resultado observable
- Evidencia que conviene guardar y límite que sigue abierto
- Dependencias de versión o proveedor y alternativa independiente
- Texto revisado, audio actualizado y comprobación en móvil

## Ejemplo

Una clase sobre recuperación híbrida se conecta con los capítulos 8 y 15. En GIRA un nombre escrito de otra manera puede justificar búsqueda semántica. En cambio, una referencia exacta de pedido exige coincidencia por identificador. Agregá ejemplos con ambas consultas al capítulo 56. Comprobá que dos pedidos con nombres parecidos jamás se mezclen. Antes de incorporar una base vectorial, medí el resultado con búsqueda textual.

## Encargo para un agente que mantiene este libro

> Revisá el índice y esta fuente. Identificá la contribución original, las afirmaciones que dependen de versión y las posibles contradicciones. Proponé dónde incorporarla sin duplicar temas. Explicá el concepto en lenguaje narrativo, resolvé un caso concreto y diseñá una prueba de fallo. Separá código y escucha. Listá las fuentes primarias consultadas y los supuestos. No presentes un ejemplo simulado como una integración en producción. Mostrá el diff y los controles que faltan antes de publicar.

## Mantenimiento técnico

El texto de cada capítulo se guarda en md. La versión de lectura se regenera desde esta carpeta con Python 3, Pandoc 3 y el comando siguiente.

~~~sh
python web/actualizar.py
~~~

El mismo paso empaqueta el kit. La práctica final de cada capítulo se edita en web/experimentos.txt. Cada fila contiene número, título, encargo y criterio. El orden de 28 a 70 es significativo. Si amplías la serie, actualizá cortes, selector, rangos y cantidades del lector.

Conservá la narración separada de las tablas y los bloques de código. Para regenerar una pista modificada, seguí las instrucciones de audio. El índice calcula la duración de archivos MP3 mono a 40 kbps constantes. Revisá que el capítulo narrado corresponda con el texto, que las rutas funcionen y que el cambio quede registrado antes de desplegar.

Desde la raíz del repositorio ejecutá node build.mjs para reconstruir el sitio de lectura. La práctica web de React tiene un build independiente declarado en netlify.toml. La aplicación de ejemplo dentro de kit corre localmente.
