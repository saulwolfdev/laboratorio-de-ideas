(()=>{
const $=id=>document.getElementById(id)
const audio=$('voz3'), selector=$('selector3'), news=$('aviso3')
const min=28,max=70
let actual=0, previous=-1, rate=1
const key='norte:v3:'
function read(k){try{return localStorage.getItem(key+k)}catch{return null}}
function write(k,v){try{localStorage.setItem(key+k,v)}catch{}}
function generar(){
  const cap=$('c'+actual)
  const objetivo=cap.querySelector('.consigna').textContent
  const criterio=cap.querySelector('.criterio').textContent
  const rol=[
    'Diseñá en Figma. Consultá variables, componentes y modos existentes. Indicá qué instancia vas a reutilizar y documentá las diferencias con las historias. Si no tenés acceso, entregá una especificación visual y hacé explícito que no editaste el archivo.',
    'Implementá el cambio mínimo en React y TypeScript. Revisá Producto.tsx, tokens.css y las historias pertinentes. Mantené las reglas de dominio separadas del render. Si la tarea solo requiere análisis, entregá el análisis sin editar.',
    'Trabajá con el contrato de api.mjs y reglas.mjs. Definí entradas, respuesta, permisos y fallos. Conservá la autoridad del catálogo sobre precios y existencias. Incluí un caso inválido y uno válido.',
    'Revisá sin editar. Buscá un contraejemplo, reproducilo si podés y explicá la gravedad, los pasos y el cambio mínimo para volver a verificar.'
  ][$('rol3').selectedIndex]
  $('estado3').textContent=''
  $('pedido3').value=[$('contexto3').value.trim(),texto(actual),cap.querySelector(".consigna").previousElementSibling.textContent,objetivo,rol,criterio,
    'Primero nombrá las fuentes disponibles y las faltantes. Si hay una contradicción, detenete y explicá qué decisión falta. No publiques, envíes mensajes ni uses datos personales. Cerrá con evidencia, supuestos y verificaciones pendientes.'].join('\n\n')
}
$('rol3').onchange=generar
$('contexto3').oninput=generar
$('copiar3').onclick=async()=>{
  const campo=$('pedido3')
  try{await navigator.clipboard.writeText(campo.value);$('estado3').textContent='Copiado'}
  catch{campo.focus();campo.select();$('estado3').textContent='Texto seleccionado. Usá Copiar.'}
}

const valido=n=>Number.isInteger(n)&&n>=min&&n<=max
const posicion=()=>Number(location.hash.match(/^#capitulo-(\d+)$/)?.[1])
const texto=n=>$('c'+n).querySelector('h2').textContent
function progreso(){
  const hechos=document.querySelectorAll('[data-listo]:checked').length
  $('progreso3').textContent=hechos+' de 43 prácticas completadas'
}
for(const box of document.querySelectorAll('[data-listo]')){
  box.checked=read('ok'+box.dataset.listo)==='1'
  box.onchange=()=>{write('ok'+box.dataset.listo,box.checked?'1':'0');progreso()}
}
progreso()
function guardar(){
  if(actual && audio.readyState>0 && Number.isFinite(audio.currentTime))write('seg'+actual,audio.ended?0:audio.currentTime)
}
function abrir(n,play=false,scroll=false){
  if(!valido(n))return
  if(n!==actual){
    guardar()
    if(actual)$('c'+actual).hidden=true
    actual=n
    generar()
    $('c'+n).hidden=false
    selector.value=String(n)
    $('ant3').disabled=n===min
    $('sig3').disabled=n===max
    $('mp3').href='/audio-iii/'+n+'.mp3'
    $('fuente3').href='https://github.com/saulwolfdev/laboratorio-de-ideas/blob/main/volumen-3/md/'+n+'.md'
    write('n',n)
    news.textContent=''
    const seg=Number(read('seg'+n))||0
    audio.src=$('mp3').href
    audio.defaultPlaybackRate=rate
    audio.playbackRate=rate
    audio.onloadedmetadata=()=>{
      if(actual===n && seg>0 && seg<audio.duration-2)audio.currentTime=seg
    }
    if('mediaSession' in navigator && 'MediaMetadata' in window){
      navigator.mediaSession.metadata=new MediaMetadata({title:texto(n),artist:'Norte Tecnológico',album:'Volumen III'})
    }
  }
  if(play)audio.play().catch(()=>{news.textContent='Tocá reproducir para continuar.'})
  if(scroll)$('lectura3').scrollIntoView()
}
function ir(n,play=false){
  if(!valido(n))return
  history.replaceState(null,'','#capitulo-'+n)
  abrir(n,play,true)
}
audio.ontimeupdate=()=>{
  const t=Math.floor(audio.currentTime)
  if(t!==previous && t%5===0){guardar();previous=t}
}
audio.onpause=guardar
audio.onended=()=>{write('seg'+actual,0);if($('auto3').checked)ir(actual+1,true)}
audio.onerror=()=>news.textContent='No se pudo cargar el audio. Probá abrir el MP3.'
audio.onratechange=()=>{if(audio.playbackRate>0)rate=audio.playbackRate}
window.addEventListener('pagehide',guardar)
document.addEventListener('visibilitychange',()=>{if(document.hidden)guardar()})
$('ant3').onclick=()=>ir(actual-1,!audio.paused)
$('sig3').onclick=()=>ir(actual+1,!audio.paused)
selector.onchange=()=>ir(Number(selector.value),!audio.paused)
document.querySelectorAll('[data-abrir]').forEach(a=>a.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault();ir(Number(a.dataset.abrir),!audio.paused)
})
window.addEventListener('hashchange',()=>{if(posicion())abrir(posicion(),false,true)})
const saved=Number(read('n'))
abrir(posicion()||(valido(saved)?saved:35),false,!!posicion())
if('mediaSession' in navigator){
  for(const [name,fn] of Object.entries({previoustrack:()=>ir(actual-1,true),nexttrack:()=>ir(actual+1,true),play:()=>audio.play(),pause:()=>audio.pause()})){
    try{navigator.mediaSession.setActionHandler(name,fn)}catch{}
  }
}
})()
