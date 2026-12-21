# Mantener las ampliaciones

Editá los archivos md por número de capítulo. Usá Python 3, Pandoc y Graphviz con el comando `python crear.py` desde esta carpeta para reconstruir el índice, los gráficos y la lectura web. El script local de preparación usa revision para las pistas; en una copia nueva creá un enlace `ln -s audio revision` o copiá los MP3 de audio a revision antes de ejecutarlo. Los tiempos suponen MP3 mono a 40 kbps constantes. Para un cambio narrativo usá el mismo procedimiento de voz documentado en volumen-3/audio.md con la carpeta md de este módulo y revisá el MP3 antes de reemplazarlo. Mantené una copia de la versión anterior.

Verificá con `node --test laboratorio.test.mjs` y reconstruí laboratorio.zip si modificaste el laboratorio. Después ejecutá `node build.mjs` en la raíz. El sitio concatena los MP3 en orden numérico para que se puedan descargar sin cambiar de pista.
