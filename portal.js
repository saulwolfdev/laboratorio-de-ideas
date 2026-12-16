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
 ]
]
const roman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"]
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
const synth = window.speechSynthesis
const play = el('play'), seek = el('seek'), speed = el('speed')
let sessionCode, chunks = [], active = false, generation = 0, request = 0
function pause(){
  generation++
  active = false
  synth?.cancel()
  play.textContent = +seek.value ? 'Continuar' : 'Reproducir'
}
function recall(key){
  try{return localStorage.getItem(key)}catch{return null}
}
const last = recall('norte:lectura')
if(last && /^c[0-9]+-[^/]+$/.test(last)){
  const resume=el('resume')
  resume.href='/libro#'+encodeURIComponent(last)
  resume.textContent='Retomar lectura · Cap. '+last.slice(1,last.indexOf('-'))+' →'
  resume.hidden=false
}
function progress(){
  try{localStorage.setItem('norte:voz:'+sessionCode,seek.value)}catch{}
  el('status').textContent = 'Fragmento '+(+seek.value+1)+' de '+chunks.length
}
function speak(){
  const id = ++generation
  active = true
  play.textContent = 'Pausar'
  progress()
  const utterance = new SpeechSynthesisUtterance(chunks[+seek.value])
  utterance.lang = 'es-AR'
  utterance.rate = Number(speed.value)
  utterance.onend = () => {
    if(id !== generation) return
    if(+seek.value < chunks.length-1){
      seek.value = +seek.value+1
      speak()
    }else{
      seek.value=0
      pause()
      progress()
      el('status').textContent = 'Sesión terminada'
    }
  }
  utterance.onerror = () => {
    if(id!==generation) return
    pause()
    el('status').textContent='No se pudo iniciar la voz. Abrí el texto y usá la lectura del dispositivo.'
  }
  synth.speak(utterance)
}
play.onclick = () => active ? pause() : speak()
el('stop').onclick = () => {seek.value=0;pause();progress()}
seek.oninput = () => {pause();progress()}
speed.onchange = () => {if(active){pause();speak()}}
window.addEventListener('pagehide',pause)
async function route(){
  const seq = ++request
  const code = location.hash.match(/^#sesion-([0-9]{2})$/)?.[1]
  document.querySelectorAll('nav a').forEach(link=>link.classList.toggle('active',link.hash===(code?'#escuchar':location.hash)))
  pause()
  if(!code || !names[Number(code)-1]){el('player').hidden=true;return}
  sessionCode=code
  el('player').hidden=false
  for(const [id,delta] of [['prev',-1],['next',1]]){
    const index=Number(code)-1+delta
    el(id).hidden=!names[index]
    el(id).href='#sesion-'+number(index)
  }
  el('title').textContent=code+' · '+names[Number(code)-1]
  el('player').scrollIntoView()
  el('transcript').textContent=''
  el('status').textContent='Cargando sesión…'
  play.disabled=seek.disabled=el('stop').disabled=true
  try{
    const response = await fetch('/escucha/'+code+'.txt')
    if(!response.ok) throw Error()
    const text = await response.text()
    if(seq!==request) return
    el('transcript').textContent=text
    chunks=text.match(/[^\n]{1,190}(?:\s|$)|\S+/g).map(t=>t.trim()).filter(Boolean)
    seek.max=chunks.length-1
    seek.value=Math.max(0,Math.min(chunks.length-1,Number(recall('norte:voz:'+code))||0))
    play.textContent=+seek.value ? 'Continuar':'Reproducir'
    if(!synth || !window.SpeechSynthesisUtterance){
      el('status').textContent='Abrí el texto para usar la lectura en voz alta del dispositivo.'
      return
    }
    play.disabled=seek.disabled=el('stop').disabled=false
    progress()
  }catch{
    if(seq===request) el('status').textContent='No se pudo cargar la sesión. Volvé al listado y probá de nuevo.'
  }
}
window.addEventListener('hashchange',route)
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
