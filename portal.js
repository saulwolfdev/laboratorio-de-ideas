const el = id => document.getElementById(id)
const names = [
  'El pago que desapareció y los algoritmos','Alan Turing, estado y memoria',
  'Representación del lenguaje y significado','Cómo aprende un modelo',
  'De React al modelo de lenguaje','RAG, MCP y diseño de interfaces',
  'IA simbólica y búsqueda','El perceptrón y las redes neuronales',
  'ELIZA, sistemas expertos y aprendizaje','El inspector de decisiones en React'
]
const minutes = [22,18,15,20,21,22,18,18,17,6]
const number = i => String(i+1).padStart(2,'0')
el('sessions').innerHTML = names.map((name,i) =>
  '<a class="row" href="#sesion-'+number(i)+'"><b>'+number(i)+'</b><strong>'+name+'</strong><span>Cap. '+(i<6?'I':'II')+' · '+minutes[i]+' min</span></a>'
).join('')

const synth = window.speechSynthesis
const play = el('play'), seek = el('seek'), speed = el('speed')
let chunks = [], active = false, generation = 0, request = 0
function pause(){
  generation++
  active = false
  synth?.cancel()
  play.textContent = +seek.value ? 'Continuar' : 'Reproducir'
}
function progress(){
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
  const code = location.hash.match(/^#sesion-(0[1-9]|10)$/)?.[1]
  document.querySelectorAll('nav a').forEach(link=>link.classList.toggle('active',link.hash===(code?'#escuchar':location.hash)))
  pause()
  if(!code){el('player').hidden=true;return}
  el('player').hidden=false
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
    seek.value=0
    play.textContent='Reproducir'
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
