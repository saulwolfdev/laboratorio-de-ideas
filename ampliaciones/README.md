# Auditoría de Norte Tecnológico

[Laboratorio interactivo y audios](https://laboratorio-de-ideas.netlify.app/ampliaciones) · [Código del controlador](laboratorio.mjs) · [Pruebas](laboratorio.test.mjs)

Se revisaron los Markdown de los 70 capítulos de la [edición de referencia](https://github.com/saulwolfdev/laboratorio-de-ideas/tree/8f31fe19f61159186c52df4bff71c662dcb5c868). La comparación combina búsqueda de términos y revisión de apartados. Una mención no equivale a una práctica. La columna central identifica un apartado existente y la última registra la decisión curricular. Las nueve ampliaciones son el destino común de los temas compartidos. Los demás capítulos conservan su contenido.

## Programas y alcance

- D · [AI Augmented Developer](https://sceu.frba.utn.edu.ar/e-learning/detalle/diplomatura/186736/ai-augmented-developer?id=187240). Del entorno del agente y las especificaciones a la aplicación sobre proyectos nuevos y heredados. Prioridad en 17, 21, 46 y 47.
- P · [Ingeniería de Prompts](https://sceu.frba.utn.edu.ar/e-learning/detalle/diplomatura/186726/diplomatura-en-ingenieria-de-prompts?id=186925). De la instrucción a sistemas de recuperación, optimización y evaluación. Destinos 15, 23 y 44.
- U · [IA Automation](https://sceu.frba.utn.edu.ar/e-learning/detalle/diplomatura/185912/diplomatura-en-ia-automation?id=185951). Oportunidades, diseño del proceso, implementación y gobierno. El caso del 21 aplica esos criterios con eventos y revisión humana. Los ejemplos técnicos son adaptaciones propias.
- A · [Agentes de Inteligencia Artificial](https://www.sceu.frba.utn.edu.ar/cursos/curso/agentes-de-inteligencia-artificial). Memoria híbrida, razonamiento, evaluación, ajuste y operación. Destinos 7, 14, 17 y 23.

Las letras expresan afinidad principal, incluso cuando el capítulo aporta un prerrequisito o una aplicación profesional propia. La comparación cubre los temas solicitados. No supone equivalencia académica ni cursada de todos los módulos.

## Continuidad con Programa AI Engineering Henry

Del intercambio anterior conservamos cuatro recorridos. Lenguaje e instrucciones conectan 7 y 44. Recuperación enlaza 8, 14 y 15. Agentes y orquestación unen 17, 19, 23 y 50. MCP, entradas multimodales y despliegue conectan 18, 49, 57 y 64. Frente a una formación general de desarrollo web, esta ruta aprovecha la experiencia previa en frontend y concentra la práctica en servicios con IA. Python, FastAPI y LangChain son referencias de implementación para contrastar con Node y TypeScript. El criterio transferible es reproducir los contratos, pruebas, costos y límites de cada servicio. Es una reconstrucción temática del diálogo, sin atribuirle carácter de temario oficial.

![Tres disciplinas que convergen en ingeniería de producto](mapas/perfil.svg)

## Decisiones por capítulo

|Capítulo|Eje|Apartado de referencia|Aplicación y destino|
|---|---|---|---|
|[1](../introduccion-a-la-ia/Norte-01.md)|D|1.2. La aparición del algoritmo|Estado y transición sustentan la parada del agente · [17](md/17.md)|
|[2](../introduccion-a-la-ia/Norte-02.md)|D|2.3. Cuando conocer las reglas todavía deja millones de caminos|Comparar reglas y patrones permite elegir una línea base · [44](md/44.md)|
|[3](../introduccion-a-la-ia/Norte-03.md)|P|3.3. Por qué apilar capas puede cambiar el problema|El ajuste de parámetros requiere separar entrenamiento y prueba · [7](md/7.md)|
|[4](../introduccion-a-la-ia/Norte-04.md)|P|4.3. UTF-8 desde adentro y una respuesta que llega en pedazos|El costo del contexto depende del texto codificado · [44](md/44.md)|
|[5](../introduccion-a-la-ia/Norte-05.md)|P|5.3. Una tarde con dos ejes, tres candidatos y una decisión de diseño|La similitud se traslada a consultas con filtro · [14](md/14.md)|
|[6](../introduccion-a-la-ia/Norte-06.md)|P|6.3. De una secuencia de vectores a tres preguntas de ingeniería|Atención y respaldo documental son comprobaciones distintas · [15](md/15.md)|
|[7](../introduccion-a-la-ia/Norte-07.md)|P|7.3. Del primer lote de entrenamiento al modelo que se puede distribuir|Ya había ajuste supervisado. Sumar LoRA, QLoRA y costo de errores · [7](md/7.md)|
|[8](../introduccion-a-la-ia/Norte-08.md)|P|8.3. El arte de elegir qué tiene que viajar junto|Los rankings combinados dejan abierta la corrección de evidencia · [15](md/15.md)|
|[9](../introduccion-a-la-ia/Norte-09.md)|A|9.3. HTTP, Express y el escritorio que prepara la pantalla|Reutilizar el BFF para acotar herramientas · [17](md/17.md)|
|[10](../introduccion-a-la-ia/Norte-10.md)|A|10.3. Convertir un pedido ambiguo en un contrato que podamos evaluar|Ya distingue cierre y acción. Comprobar el último paso permitido · [17](md/17.md)|
|[11](../introduccion-a-la-ia/Norte-11.md)|D|11.3. El contexto que convierte una instrucción en una tarea posible|Traducir el contexto de diseño a controles ejecutables · [46](md/46.md)|
|[12](../introduccion-a-la-ia/Norte-12.md)|D|12.3. El viaje desde un componente de servidor hasta el gesto de la persona|Mantener la entrevista como defensa del informe · [23](md/23.md)|
|[13](../introduccion-a-la-ia/Norte-13.md)|A|13.3. Lo que pesa una idea cuando se convierte en números|Separar el costo de inferencia del entrenamiento adicional · [7](md/7.md)|
|[14](../introduccion-a-la-ia/Norte-14.md)|A|14.3. Qué elegirías si ya tuvieras una base SQL|Comparación SQL existente. Añadir pgvector medible frente a MongoDB · [14](md/14.md)|
|[15](../introduccion-a-la-ia/Norte-15.md)|P|15.3. Armar un corpus de práctica con dos caminos de búsqueda|Ya hay fusión. Sumar corrección, reflexión y conflicto de fuentes · [15](md/15.md)|
|[16](../introduccion-a-la-ia/Norte-16.md)|P|16.3. Escribir instrucciones que sobrevivan al cambio de ejemplo|Usar el brief como entrada fija del experimento · [44](md/44.md)|
|[17](../introduccion-a-la-ia/Norte-17.md)|A|17.3. ReAct y la disciplina de mirar el resultado|ReAct ya presente. Explicitar el bucle y sus cierres observables · [17](md/17.md)|
|[18](../introduccion-a-la-ia/Norte-18.md)|A|18.3. La primera conversación entre el cliente y el servidor|El servidor MCP ofrece capacidades que el entorno debe restringir · [46](md/46.md)|
|[19](../introduccion-a-la-ia/Norte-19.md)|A|19.3. Quién conserva la conversación|Evaluar trazas incluso si los agentes coinciden · [23](md/23.md)|
|[20](../introduccion-a-la-ia/Norte-20.md)|D|20.3. Semillas para empezar sin arrastrar una conversación|Diferenciar memoria de controles que se ejecutan · [46](md/46.md)|
|[21](../introduccion-a-la-ia/Norte-21.md)|U|21.3. Construir el recorrido desde el archivo hasta React|Ya hay eventos y automatización. Separar hooks y ejecución sin pantalla · [21](md/21.md)|
|[22](../introduccion-a-la-ia/Norte-22.md)|U|22.3. De quién es el espacio que estás viendo|La revisión humana define quién recibe excepciones · [21](md/21.md)|
|[23](../introduccion-a-la-ia/Norte-23.md)|A|23.3. Evaluar lo que llegó a la mesa|Añadir un oráculo ejecutable de acciones, presupuesto y resultados · [23](md/23.md)|
|[24](../introduccion-a-la-ia/Norte-24.md)|A|24.3. Medir la posibilidad de seguir|Usar trazas para comprobar efectos y fallas · [23](md/23.md)|
|[25](../introduccion-a-la-ia/Norte-25.md)|D|25.3. Lo que significa un espacio de doce píxeles|Validar dependencias de tokens además de apariencia · [46](md/46.md)|
|[26](../introduccion-a-la-ia/Norte-26.md)|U|26.3. La memoria que sobrevive a una instancia|Conservar la revisión entre instancias y reintentos · [21](md/21.md)|
|[27](../introduccion-a-la-ia/Norte-27.md)|D|27.3. El prototipo que hace una sola pregunta|Usar Lumbre como segundo sistema existente · [47](md/47.md)|
|[28](../volumen-3/md/28.md)|D|Cómo se modifica algo que nunca tocaste|Las respuestas tardías requieren un cierre explícito · [17](md/17.md)|
|[29](../volumen-3/md/29.md)|A|Un contrato también puede prohibir combinaciones|Comprobar la forma y la conducta por separado · [23](md/23.md)|
|[30](../volumen-3/md/30.md)|D|Qué hace React después de un clic|Conservar identidad al editar una lista existente · [47](md/47.md)|
|[31](../volumen-3/md/31.md)|D|El viaje de una intención desde el hijo al padre|Distinguir hooks de React y de automatización · [21](md/21.md)|
|[32](../volumen-3/md/32.md)|D|Context, cuando el árbol ya define el alcance|Preservar selecciones previas durante una migración · [47](md/47.md)|
|[33](../volumen-3/md/33.md)|D|Server Components y Client Components|Llevar la evaluación al servidor en una ruta de Next · [23](md/23.md)|
|[34](../volumen-3/md/34.md)|D|Un puerto es una pregunta formulada desde adentro|El adaptador desacopla proveedor y reglas de entorno · [46](md/46.md)|
|[35](../volumen-3/md/35.md)|D|Jerarquía para comparar y jerarquía para decidir|Convertir jerarquía visual en evidencia · [46](md/46.md)|
|[36](../volumen-3/md/36.md)|D|Anatomía de una decisión de componente|Definir quién acepta nuevas variantes · [47](md/47.md)|
|[37](../volumen-3/md/37.md)|D|Construcción mínima en CSS|Alterar una variable para detectar estilos copiados · [46](md/46.md)|
|[38](../volumen-3/md/38.md)|D|Decidir quién guarda cada valor|Revisar consumidores antes de sustituir primitivas · [47](md/47.md)|
|[39](../volumen-3/md/39.md)|D|Elegir los casos que enseñan algo|Usar una historia interactiva para detectar regresiones · [46](md/46.md)|
|[40](../volumen-3/md/40.md)|D|Una propiedad visual no siempre es una propiedad pública|Verificar la relación Figma y código con evidencia · [46](md/46.md)|
|[41](../volumen-3/md/41.md)|D|La transición que modifica el foco|Incluir recuperación del foco en la especificación · [47](md/47.md)|
|[42](../volumen-3/md/42.md)|D|Un catálogo mínimo para el kit de GIRA|El catálogo provee contexto y la prueba controla su uso · [46](md/46.md)|
|[43](../volumen-3/md/43.md)|D|El paralelo con React|La autonomía queda acotada por acciones autorizadas · [17](md/17.md)|
|[44](../volumen-3/md/44.md)|P|Una respuesta de referencia|Ya hay comparación. Incorporar optimización automática y prueba reservada · [44](md/44.md)|
|[45](../volumen-3/md/45.md)|P|Un mapa de autoridad por decisión|Separar información disponible y controles efectivos · [46](md/46.md)|
|[46](../volumen-3/md/46.md)|D|La guía que escribiría para el equipo|Incorporar Harness Engineering y calibración · [46](md/46.md)|
|[47](../volumen-3/md/47.md)|D|Escribir casos que hagan fallar una solución tentadora|Ampliar SDD con Greenfield, Brownfield, OpenSpec y Spec Kit · [47](md/47.md)|
|[48](../volumen-3/md/48.md)|D|Escribir una primera versión del procedimiento|Una skill describe el procedimiento y el hook define el disparador · [21](md/21.md)|
|[49](../volumen-3/md/49.md)|A|Probar la consulta sin depender del proveedor|Limitar la consulta de diseño a las herramientas necesarias · [46](md/46.md)|
|[50](../volumen-3/md/50.md)|A|Primero el acuerdo, después la propiedad de los archivos|Revisar cada delegación mediante eventos · [23](md/23.md)|
|[51](../volumen-3/md/51.md)|D|El pedido que viaja entre entornos|Cambiar de asistente conservando los criterios · [47](md/47.md)|
|[52](../volumen-3/md/52.md)|A|El expediente de prueba|El BFF mantiene autoridad sobre las acciones · [17](md/17.md)|
|[53](../volumen-3/md/53.md)|P|El problema de una respuesta HTTP que ya empezó|Cancelar una vista no confirma el fin del trabajo remoto · [17](md/17.md)|
|[54](../volumen-3/md/54.md)|P|Un registro cerrado de componentes|Medir contratos inválidos además de selección de componentes · [44](md/44.md)|
|[55](../volumen-3/md/55.md)|P|Un ejemplo resuelto de escritura de interfaz|Representar incertidumbre y abstención por separado · [15](md/15.md)|
|[56](../volumen-3/md/56.md)|A|Dos índices para problemas diferentes|Comparar el mismo filtro en las dos bases · [14](md/14.md)|
|[57](../volumen-3/md/57.md)|A|Una observación necesita procedencia|Evaluar la procedencia de una transcripción · [23](md/23.md)|
|[58](../volumen-3/md/58.md)|A|Preparar un borrador sin compartir información personal|Incorporar límites por paso y sesión · [17](md/17.md)|
|[59](../volumen-3/md/59.md)|D|Preparar dos conversaciones independientes|Distinguir control local y validación en integración continua · [21](md/21.md)|
|[60](../volumen-3/md/60.md)|D|Elegir una frontera y cruzarla a propósito|Comprobar que una mutación intencional rompa una prueba · [23](md/23.md)|
|[61](../volumen-3/md/61.md)|D|Una prueba de navegador desde el Laboratorio|Detectar dependencia real del tema mediante Playwright · [46](md/46.md)|
|[62](../volumen-3/md/62.md)|U|Un problema resuelto con una hoja de papel|Comparar costo total y tiempo de respuesta · [44](md/44.md)|
|[63](../volumen-3/md/63.md)|U|La edad de una respuesta|Definir persistencia para procesos sin operador · [21](md/21.md)|
|[64](../volumen-3/md/64.md)|D|Una integración concreta en GitHub Actions|Interpretar el código de salida de las pruebas · [21](md/21.md)|
|[65](../volumen-3/md/65.md)|U|Convertir palabras ambiguas en reglas explícitas|Priorizar automatizaciones por tiempo recuperado · [21](md/21.md)|
|[66](../volumen-3/md/66.md)|D|El recorrido completo de una consulta|Documentar por qué se eligió un flujo de especificaciones · [47](md/47.md)|
|[67](../volumen-3/md/67.md)|D|El guion de una demostración corta|Mostrar una traza rechazada como evidencia de calidad · [23](md/23.md)|
|[68](../volumen-3/md/68.md)|A|Tercera ronda. Resolverlo en código y encontrar la trampa|Defender el presupuesto de acciones en entrevista · [17](md/17.md)|
|[69](../volumen-3/md/69.md)|D|El primer tercio del currículum|Respaldar competencias con controles demostrables · [46](md/46.md)|
|[70](../volumen-3/md/70.md)|D|El contrato más pequeño que alcanza|Aplicar el cambio a un producto ya construido · [47](md/47.md)|

## Material de consulta

- 7 · [LoRA](https://arxiv.org/abs/2106.09685) · [QLoRA](https://arxiv.org/abs/2305.14314)
- 14 · [pgvector](https://github.com/pgvector/pgvector)
- 15 · [Self-RAG](https://arxiv.org/abs/2310.11511) · [CRAG](https://arxiv.org/abs/2401.15884)
- 17 · [ReAct](https://arxiv.org/abs/2210.03629)
- 21 · [Hooks de Git](https://git-scm.com/docs/githooks)
- 23 · [Evaluaciones de agentes](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 44 · [Optimizadores de DSPy](https://dspy.ai/learn/optimization/optimizers/)
- 46 · [Harness Engineering](https://openai.com/index/harness-engineering/)
- 47 · [OpenSpec](https://github.com/Fission-AI/OpenSpec) · [Spec Kit](https://github.com/github/spec-kit)
