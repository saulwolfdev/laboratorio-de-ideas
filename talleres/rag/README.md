# RAG · Recuperación léxica + generación opcional

Usá Node 24.2 o posterior. Desde esta carpeta ejecutá en orden

```sh
npm test
npm run dev
```

Abrí http://127.0.0.1:4203 y observá la pestaña Red del navegador. El formulario de index.html llama a POST /consulta. server.mjs valida la solicitud y logic.mjs arma la respuesta. Para detener usá Ctrl+C.

Preguntá por padding, después por astronomía. Compará fuentes y respuesta. Agregá una regla a corpus.json y reiniciá el proceso. Para generar con un modelo local ya instalado iniciá OLLAMA_MODEL=nombre-del-modelo npm run dev. Sin modelo sólo se muestran extractos.

Ejercicio local con datos ficticios. Las pruebas de http.test.mjs usan un puerto libre.

## Evaluar la evidencia

Ejecutá `npm test` y revisá evidence.test.mjs. La prueba recupera B1 para dos preguntas distintas. Con respuestas simuladas y una referencia manual verifica el formato, la cita y el valor del atributo. Cambiá el resultado esperado de 16px a 18px para comprobar que detecta la regresión y después restauralo. Este control didáctico está aislado de la ruta de generación y no evalúa automáticamente texto libre.

[Guía y ejercicio interactivo](https://laboratorio-de-ideas.netlify.app/roadmap/videos-ia#prueba)
