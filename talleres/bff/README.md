# Backend for Frontend · Catálogo + inventario · una sola ficha

Usá Node 24.2 o posterior. Desde esta carpeta ejecutá en orden

```sh
npm test
npm run dev
```

Abrí http://127.0.0.1:4202 y observá la pestaña Red del navegador. El formulario de index.html llama a GET /ficha. server.mjs valida la solicitud y logic.mjs arma la respuesta. Para detener usá Ctrl+C.

Ingresá 42 para ver el producto. Con 43 el inventario falla y la ficha sigue disponible sin habilitar la compra. Con 99 esperá un 404.

Ejercicio local con datos ficticios. Las pruebas de http.test.mjs usan un puerto libre.
