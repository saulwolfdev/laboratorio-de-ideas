# Regenerar una pista del Volumen III

Este procedimiento se ejecuta en Linux con Python, ffmpeg y la voz de Piper es_ES-davefx-medium. La grabación es sintética, masculina y de España. Conserva el timbre de los dos primeros volúmenes. El texto hablado se prepara a partir de los capítulos. El código, las tablas y los ejercicios finales son para revisar en pantalla.

Usá un entorno virtual e instalá piper-tts==1.9.2. Descargá los archivos es_ES-davefx-medium.onnx y es_ES-davefx-medium.onnx.json de [la carpeta de la voz](https://huggingface.co/rhasspy/piper-voices/tree/main/es/es_ES/davefx/medium) en una carpeta local voces dentro de volumen-3. No subas los pesos al repositorio.

~~~sh
python web/narrar.py 37
~~~

El script guarda el guion y la nueva pista en revision. Compará los nombres técnicos y las pausas. Comprobá que se escuchen el principio, el centro y el cierre antes de reemplazar audio/37.mp3. Si agregaste enlaces o sintaxis nueva a Markdown, revisá la extracción de texto. El narrador aplica reglas sencillas que pueden necesitar ajustes.
