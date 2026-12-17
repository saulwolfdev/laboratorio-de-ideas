const el = id => document.getElementById(id)
const names = [
  'El pago que desapareció y los algoritmos','Alan Turing, estado y memoria',
  'Representación del lenguaje y significado','Cómo aprende un modelo',
  'De React al modelo de lenguaje','RAG, MCP y diseño de interfaces',
  'IA simbólica y búsqueda','El perceptrón y las redes neuronales',
  'ELIZA, sistemas expertos y aprendizaje','El inspector de decisiones en React'
]
const minutes = [22,18,15,20,21,22,18,18,17,6]
const added = [
 [
  3,
  "Dos botones idénticos y cuatro maneras de equivocarse",
  18
 ],
 [
  3,
  "De una alarma encendida a una medida que podamos mejorar",
  16
 ],
 [
  3,
  "Cuando cuatro ejemplos comparten los mismos pesos",
  20
 ],
 [
  4,
  "Cinco letras, seis bytes y una discusión entre equipos",
  15
 ],
 [
  4,
  "La palabra correcta en el lugar equivocado",
  13
 ],
 [
  4,
  "Del identificador de entrada al texto recuperado",
  19
 ],
 [
  5,
  "La búsqueda que terminó en un componente duplicado",
  16
 ],
 [
  5,
  "De elegir los ejes a aprender una geometría",
  16
 ],
 [
  5,
  "Cómo se evalúa una lista cuando hay varias respuestas aceptables",
  20
 ],
 [
  6,
  "Dos botones iguales y una historia diferente",
  17
 ],
 [
  6,
  "Una cabeza de atención calculada de principio a fin",
  16
 ],
 [
  6,
  "Tres maneras de organizar un Transformer",
  21
 ],
 [
  7,
  "La noche en que un asistente prometió demasiado",
  17
 ],
 [
  7,
  "Qué hace falta para convertir un continuador de texto en un asistente",
  16
 ],
 [
  7,
  "Desde el primer byte hasta la última línea de React",
  20
 ],
 [
  8,
  "Una pregunta que necesita una biblioteca y otra que necesita una consulta",
  16
 ],
 [
  8,
  "El buscador que empieza por las palabras",
  15
 ],
 [
  8,
  "Qué entra en el contexto y cómo se sostiene una afirmación",
  20
 ],
 [
  9,
  "La misma pregunta en tres productos",
  15
 ],
 [
  9,
  "Las dos preguntas que llegan en el orden equivocado",
  13
 ],
 [
  9,
  "MCP y el problema de compartir una capacidad",
  21
 ],
 [
  10,
  "El botón que desapareció después de hacer bien su trabajo",
  18
 ],
 [
  10,
  "El estado de una ejecución y la diferencia entre intentar y conseguir",
  16
 ],
 [
  10,
  "Orquestar trabajo en paralelo sin perder el control de la versión",
  19
 ],
 [
  11,
  "Una pantalla perfecta durante tres segundos",
  17
 ],
 [
  11,
  "Leer Figma como una descripción parcial de un sistema",
  15
 ],
 [
  11,
  "Storybook como banco de situaciones que se pueden repetir",
  20
 ],
 [
  12,
  "La pantalla que Elena necesitaba abrir",
  17
 ],
 [
  12,
  "Cómo diseñar un BFF que podamos explicar con un contrato",
  14
 ],
 [
  12,
  "Llevar el aprendizaje a GIRA y dejar caer dos servicios a propósito",
  22
 ],
 [
  13,
  "Dos personas, un mismo botón y dos trabajos distintos",
  18
 ],
 [
  13,
  "Una computadora que también tiene que dibujar la pantalla",
  17
 ],
 [
  13,
  "Quién es dueño de la respuesta cuando cambia el pedido",
  16
 ],
 [
  14,
  "Escuchá cómo piden una pantalla",
  16
 ],
 [
  14,
  "Guardar, editar y encontrar sin inteligencia artificial",
  17
 ],
 [
  14,
  "Construí un índice vectorial en Atlas",
  20
 ],
 [
  15,
  "La frase que cambió el sentido de una pantalla",
  16
 ],
 [
  15,
  "Combinar listas sin confundir sus puntajes",
  16
 ],
 [
  15,
  "Cuándo necesitás seguir relaciones con GraphRAG",
  21
 ],
 [
  16,
  "Una palabra que cambia la pantalla",
  16
 ],
 [
  16,
  "Decidir qué entra en la consulta",
  15
 ],
 [
  16,
  "Una interfaz que permite cambiar de opinión",
  21
 ],
 [
  17,
  "El comprobante que se pierde al cerrar la ventana",
  16
 ],
 [
  17,
  "Plan and Solve para preparar una búsqueda",
  16
 ],
 [
  17,
  "Darle forma a una ejecución que puede interrumpirse",
  21
 ],
 [
  18,
  "Dos buscadores para el mismo equipo",
  16
 ],
 [
  18,
  "El contrato que vamos a compartir",
  15
 ],
 [
  18,
  "Llevar la evidencia a una interfaz de React",
  21
 ],
 [
  19,
  "El restaurante que seguía recibiendo pedidos",
  17
 ],
 [
  19,
  "Qué significa estar de acuerdo",
  16
 ],
 [
  19,
  "Diseñar una pantalla que conserve el desacuerdo",
  19
 ],
 [
  20,
  "Una preferencia que viajó demasiado lejos",
  15
 ],
 [
  20,
  "Qué tipo de memoria necesita un diseñador",
  16
 ],
 [
  20,
  "Habilidades que llaman a otras habilidades",
  21
 ],
 [
  21,
  "Los ocho píxeles que nadie volvió a mirar",
  16
 ],
 [
  21,
  "Un programa de Node que decide qué revisar",
  15
 ],
 [
  21,
  "Qué ve la persona que tiene que decidir",
  21
 ],
 [
  22,
  "La captura que nadie quería compartir",
  16
 ],
 [
  22,
  "Qué puede decidir el asistente",
  17
 ],
 [
  22,
  "Qué queda después de cerrar la ventana",
  20
 ],
 [
  23,
  "Ocho personas eligieron la misma pantalla",
  19
 ],
 [
  23,
  "Evaluar lo que Lumbre se animó a decir",
  17
 ],
 [
  23,
  "Cambiar de modelo sin perder la comparación",
  17
 ],
 [
  24,
  "La espera que desapareció de los informes",
  17
 ],
 [
  24,
  "Encargar una revisión mediante A2A",
  16
 ],
 [
  24,
  "Qué hace el equipo cuando la señal cambia",
  19
 ],
 [
  25,
  "El minuto que se perdió después del clic",
  16
 ],
 [
  25,
  "Ensayar respuestas imposibles antes de dibujarlas",
  15
 ],
 [
  25,
  "Storybook como mesa de revisión compartida",
  20
 ],
 [
  26,
  "Un enlace cambia el encargo",
  16
 ],
 [
  26,
  "Empaquetar una versión que puedas reconocer",
  16
 ],
 [
  26,
  "Construir una sola vez y pedir evidencia en cada cambio",
  21
 ],
 [
  27,
  "Seguí el viaje de un componente",
  17
 ],
 [
  27,
  "Recuperar la pieza correcta y poder demostrarlo",
  15
 ],
 [
  27,
  "Cuánto aporta la IA cuando el catálogo ya funciona",
  20
 ]
]
const roman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII"]
const chapters = [1,1,1,1,1,1,2,2,2,2]
for(const [n,name,time] of added){chapters.push(n);names.push(name);minutes.push(time)}
const number = i => String(i+1).padStart(2,'0')
el('sessions').innerHTML = names.map((name,i) =>
  '<a class="row" href="#sesion-'+number(i)+'"><b>'+number(i)+'</b><strong>'+name+'</strong><span>Cap. '+roman[chapters[i]]+' · '+minutes[i]+' min</span></a>'
).join('')

el('chapter').onchange=()=>{
  const chapter=Number(el('chapter').value)
  Array.from(el('sessions').children).forEach((row,i)=>row.hidden=chapter>0 && chapters[i]!==chapter)
}
const audio=el('narracion'), speed=el('speed')
let actual='', solicitud=0
function recall(key){try{return localStorage.getItem(key)}catch{return null}}
function guardar(){
  if(actual && audio.readyState && Number.isFinite(audio.currentTime)){
    try{localStorage.setItem('norte:mp3:'+actual,String(audio.ended?0:audio.currentTime))}catch{}
  }
}
const last=recall('norte:lectura')
if(last && /^c[0-9]+-[^/]+$/.test(last)){
  const resume=el('resume')
  resume.href='/libro#'+encodeURIComponent(last)
  resume.textContent='Retomar lectura · Cap. '+last.slice(1,last.indexOf('-'))+' →'
  resume.hidden=false
}
speed.value=recall('norte:velocidad')||'1'
speed.onchange=()=>{
  audio.playbackRate=Number(speed.value)
  try{localStorage.setItem('norte:velocidad',speed.value)}catch{}
}
audio.onloadedmetadata=()=>{
  const pos=Number(recall('norte:mp3:'+actual))
  if(pos>0 && pos<audio.duration-1)audio.currentTime=pos
  audio.playbackRate=Number(speed.value)
}
audio.ontimeupdate=audio.onpause=guardar
const continuo=el('continuar')
continuo.checked=recall('norte:continuar')!=='no'
continuo.onchange=()=>{try{localStorage.setItem('norte:continuar',continuo.checked?'si':'no')}catch{}}
const nav=window.navigator
const media=nav?.mediaSession
function estado(s){if(media){try{media.playbackState=s}catch{}}}
function activar(){
  const id=solicitud
  audio.play().catch(()=>{
    if(id===solicitud)el('status').textContent='Tu navegador requiere que toques reproducir para continuar.'
  })
}
function mover(delta){
  const i=Number(actual)-1+delta
  if(!actual || !names[i])return
  history.replaceState(null,'','#sesion-'+number(i))
  return route(true)
}
audio.onplay=()=>{
  estado('playing')
  el('status').textContent=''
  try{if(nav?.audioSession)nav.audioSession.type='playback'}catch{}
}
audio.onpause=()=>{guardar();estado('paused')}
audio.onended=()=>{
  guardar()
  if(continuo.checked && names[Number(actual)])return mover(1)
  estado('paused')
  el('status').textContent=names[Number(actual)]?'Sesión terminada.':'Terminaste el libro.'
}
document.addEventListener?.('visibilitychange',guardar)
if(media){
  for(const [accion,fn] of Object.entries({
    play:activar,pause:()=>audio.pause(),nexttrack:()=>mover(1),previoustrack:()=>mover(-1),
    seekto:e=>{if(Number.isFinite(e.seekTime))audio.currentTime=e.seekTime},
    seekbackward:e=>{audio.currentTime=Math.max(0,audio.currentTime-(e.seekOffset||15))},
    seekforward:e=>{if(Number.isFinite(audio.duration))audio.currentTime=Math.min(audio.duration,audio.currentTime+(e.seekOffset||15))}
  }))try{media.setActionHandler(accion,fn)}catch{}
}
audio.onerror=()=>{if(actual)el('status').textContent='No se pudo cargar el audio. Probá descargar el MP3 o abrir el texto.'}
el('stop').onclick=()=>{audio.pause();audio.currentTime=0;guardar()}
window.addEventListener('pagehide',guardar)
async function route(avanzar=false){
  const seq=++solicitud
  const code=location.hash.match(/^#sesion-([0-9]{2})$/)?.[1]
  document.querySelectorAll('nav a').forEach(link=>link.classList.toggle('active',link.hash===(code?'#escuchar':location.hash)))
  if(avanzar!==true)audio.pause()
  guardar();actual=''
  if(!code || !names[Number(code)-1]){el('player').hidden=true;return}
  const i=Number(code)-1
  el('player').hidden=false
  for(const [id,delta] of [['prev',-1],['next',1]]){
    el(id).hidden=!names[i+delta]
    el(id).href='#sesion-'+number(i+delta)
  }
  const titulo=code+' · '+names[i]
  el('title').textContent=titulo
  el('player').scrollIntoView()
  el('status').textContent=''
  const url='/audio/'+code+'.mp3'
  el('descarga').href=url
  el('descarga').download='Norte-'+code+'.mp3'
  if(avanzar===true){try{localStorage.removeItem('norte:mp3:'+code)}catch{}}
  audio.src=url
  actual=code
  audio.load()
  if(avanzar===true)activar()
  if(window.navigator?.mediaSession && window.MediaMetadata){
    try{window.navigator.mediaSession.metadata=new MediaMetadata({title:titulo,artist:'Norte Tecnológico',album:'Capítulo '+chapters[i]})}catch{}
  }
  el('transcript').textContent=''
  try{
    const r=await fetch('/escucha/'+code+'.txt')
    if(!r.ok)throw Error()
    const t=await r.text()
    if(seq===solicitud)el('transcript').textContent=t
  }catch{if(seq===solicitud)el('transcript').textContent='Texto no disponible.'}
}
window.addEventListener('hashchange',()=>route())
route()
// Cortes de un toro ondulado, proyectados en dos dimensiones.
for(let i=0;i<86;i++){
  const a=i*Math.PI/43
  let d=''
  for(let j=0;j<=70;j++){
    const b=j*Math.PI/35
    const r=108+51*Math.cos(b)
    const x=r*Math.cos(a), y=r*Math.sin(a)*.54+48*Math.sin(b)+24*Math.cos(3*a)
    d+=(j?'L':'M')+(x*.93+y*.36).toFixed(2)+' '+(y*.93-x*.36).toFixed(2)
  }
  const path=document.createElementNS('http://www.w3.org/2000/svg','path')
  path.setAttribute('d',d)
  el('art').append(path)
}
