# Laboratorios del volumen II

Los archivos numerados contienen el ejercicio autónomo de cada capítulo. Usá Node.js 22.18 o posterior compatible. Desde esta carpeta, reemplazá 13 por el número de capítulo para correr otro ejemplo.

```sh
node --experimental-strip-types 13.mts
```

| Laboratorio | Lo que podés comprobar |
|---|---|
| [13](13.mts) | Qué diferencias de espera oculta un promedio |
| [14](14.mts) | Cómo ordenar candidatos a partir de vectores |
| [15](15.mts) | Cómo fusionar rankings sin mezclar escalas |
| [16](16.mts) | Qué exige el brief para aceptar una propuesta |
| [17](17.mts) | Cómo frenar y revisar una decisión de un agente |
| [18](18.mts) | Contrato de consulta y [servidor y cliente locales](mcp/) |
| [19](19.mts) | Cuándo conservar una objeción del equipo |
| [20](20.mts) | Qué preferencias corresponden al proyecto actual |
| [21](21.mts) | Cómo preparar una revisión sin duplicarla |
| [22](22.mts) | Qué hacer si cambia lo que se había autorizado |
| [23](23.mts) | Cómo comparar propuestas caso por caso |
| [24](24.mts) | Cómo descartar actualizaciones viejas |
| [25](25.mts) | Cómo mantener la identidad de una recomendación |
| [26](26.mts) | Qué garantías conservan dos adaptadores diferentes |
| [27](27.mts) | Cómo elegir una ficha compatible con la tarea |

Las pruebas usan datos ficticios. Los ejemplos que requieren Atlas, Ollama, una clave de proveedor o un entorno cloud aparecen por separado en cada capítulo. No hace falta conectarlos para ejecutar estos archivos.

Para la práctica interactiva de los tres perfiles, abrí [Lumbre](https://laboratorio-de-ideas.netlify.app/practica/?lumbre). Para revisar la colección completa, ejecutá desde la raíz del repositorio lo siguiente.

```sh
node build.mjs
node test-volumen-ii.mjs
```
