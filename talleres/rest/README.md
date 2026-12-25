# API REST · GET y POST · Alta y consulta de tareas

Usá Node 24.2 o posterior. Desde esta carpeta ejecutá en orden

```sh
npm test
npm run dev
```

Abrí http://127.0.0.1:4201 y observá la pestaña Red del navegador. El formulario de index.html llama a POST /tareas. server.mjs valida la solicitud y logic.mjs arma la respuesta. Para detener usá Ctrl+C.

Creá dos tareas. Recargá la página. Mandá sólo espacios y verificá el 400. El almacenamiento en memoria dura hasta reiniciar Node.

Ejercicio local con datos ficticios. Las pruebas de http.test.mjs usan un puerto libre.
