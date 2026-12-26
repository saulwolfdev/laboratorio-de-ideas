// Una preferencia de lectura por navegador. No se graba ni se sube la voz.
(()=>{
if(document.getElementById('lectura-comun'))return
const host=document.createElement('div')
host.id='lectura-comun'
const ui=host.attachShadow({mode:'open'})
ui.innerHTML=`<style>
:host{position:fixed;left:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:2147483000;font:16px/1.4 system-ui;max-width:calc(100vw - 24px);color:#f3f8ff;text-align:left}
*{box-sizing:border-box}
button,select{font:inherit;border:1px solid #53718f;border-radius:12px;background:#203850;color:inherit;padding:9px 11px;min-height:44px;cursor:pointer}
button:focus-visible,select:focus-visible{outline:3px solid #ffcf69;outline-offset:2px}
button:disabled{opacity:.55}
#toggle,#play{background:#91f0d2;color:#102537;font-weight:700}
#toggle{float:left;box-shadow:0 3px 14px #0003;border-radius:24px}
section{width:min(395px,calc(100vw - 24px));background:#101f32;box-shadow:0 8px 30px #0004;border-radius:18px;padding:16px;max-height:75dvh;overflow:auto}
header,.actions{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}
label,small{display:block;font-size:14px;margin:9px 0 4px}
select{width:100%;text-overflow:ellipsis}
small{color:#cedaeb}p{font-size:15px;margin:10px 0;overflow-wrap:anywhere}
a{color:#91f0d2}progress{width:100%;accent-color:#91f0d2}
@media(max-width:410px){:host{bottom:calc(64px + env(safe-area-inset-bottom))}section{max-height:70dvh}}
@media print{:host{display:none}}
</style>
<button id="toggle" aria-expanded="false" aria-controls="panel">▶ Voz del dispositivo</button>
<section id="panel" hidden aria-label="Lectura del texto">
<header><strong>Lectura en voz alta</strong><button id="hide" aria-label="Minimizar lector">Minimizar</button></header>
<label>Desde qué sección<select id="section"></select></label>
<label>Voz del dispositivo<select id="voice"></select></label>
<label>Velocidad<select id="speed"><option>0.85</option><option>1</option><option>1.1</option><option>1.2</option><option>1.35</option><option>1.5</option><option>1.75</option><option>2</option></select></label>
<p id="sample"></p><progress id="progress" aria-label="Avance de lectura" value="0" max="1"></progress>
<div class="actions"><button id="prev" aria-label="Fragmento anterior">←</button><button id="play">Escuchar</button><button id="next" aria-label="Fragmento siguiente">→</button><button id="stop">Detener</button></div>
<p id="status" role="status"></p>
<small>Elegí una voz en español. La selección y el avance quedan en este navegador. Si bloqueás la pantalla, la lectura puede detenerse.</small>
<small><a href="/norte-tecnologico#escuchar-norte">Audioteca de MP3</a> · Las grabaciones tienen su propia voz.</small>
</section>`
document.body.append(host)
const $=id=>ui.getElementById(id), synth=window.speechSynthesis
const read=(key,def='')=>{try{return localStorage.getItem('lectura27:'+key)??def}catch{return def}}
const save=(key,value)=>{try{localStorage.setItem('lectura27:'+key,value)}catch{}}
let voices=[],parts=[],pos=0,playing=false,token=0,key='',utterance=null,complete=false
const supported=!!synth&&!!window.SpeechSynthesisUtterance
function rank(v){
 const lang=v.lang.toLowerCase().replace('_','-')
 const region=['es-419','es-us','es-pe','es-co','es-ar','es-cl','es-uy','es-mx'].indexOf(lang)
 return (region<0?(lang==='es-es'?30:15):region)+(/jorge|diego|tom[aá]s|miguel|andres|andr[eé]s|carlos|alonso|gonzalo|juan|pablo|lorenzo|mateo|felipe|sebasti[aá]n/i.test(v.name)?-9:0)
}
function refreshVoices(){
 if(!supported)return
 voices=synth.getVoices().filter(v=>/^es($|[-_])/i.test(v.lang)).sort((a,b)=>rank(a)-rank(b))
 const pref=read('voz')
 $('voice').replaceChildren(...voices.map((v,i)=>new Option(v.name+' · '+v.lang,i)))
 if(!voices.length)$('voice').add(new Option('Español latino · automático',''))
 else $('voice').selectedIndex=Math.max(0,voices.findIndex(v=>v.voiceURI===pref))
}
$('speed').value=read('velocidad','1.1')
refreshVoices()
if(supported)synth.addEventListener?.('voiceschanged',refreshVoices)
function collect(){
 let chapter=document.querySelector('article.v3chapter:not([hidden])')
 const nearest=selector=>Array.from(document.querySelectorAll(selector)).filter(x=>x.getBoundingClientRect().top<=innerHeight*.42).pop()||document.querySelector(selector)
 const start=nearest('h1[id^="c"][id*="-capítulo-"]')
 if(start){
  chapter=document.createElement('div')
  chapter.id=start.id
  for(let el=start;el;el=el.nextElementSibling){
   if(el!==start&&el.matches('h1,span[id^="capitulo-"]'))break
   chapter.append(el.cloneNode(true))
  }
 }else if(document.querySelector('#a7 audio'))chapter=nearest('section[id^="a"]')
 else if(location.pathname.includes('repaso')){chapter=document.querySelector('main')}
 
 const root=chapter||(document.querySelector('h1[id^="c1-"]')?document.body:document.querySelector('main'))||document.querySelector('#root')||document.body
 key='avance:'+location.pathname+location.search+':'+(chapter?.id||'')+(location.pathname.includes('repaso')?location.hash:'')
 const list=[]
 function add(raw,heading=false){
  let line=raw.replace(/🔴|🟠|🟡|⚪/gu,' ').replace(/\s+/g,' ').trim()
  if(!line)return
  while(line.length>175){
   let at=Math.max(line.lastIndexOf('. ',174),line.lastIndexOf('? ',174),line.lastIndexOf('! ',174))
   if(at<50)at=line.lastIndexOf(' ',174)
   if(at<1)at=174
   list.push({text:line.slice(0,at+1).trim(),heading})
   line=line.slice(at+1).trim();heading=false
  }
  if(line)list.push({text:line,heading})
 }
 let buffer=''
 function flush(){if(buffer.trim())add(buffer);buffer=''}
 function visit(n){
  if(n.nodeType===1&&n.matches('details:not([open])'))return
  if(n.nodeType===1&&n.matches('.answer')){flush();add(n.textContent);return}
  if(n.nodeType===3){buffer+=n.nodeValue;return}
  if(n.nodeType!==1||n.matches('script,style,nav,footer,noscript,template,button,select,textarea,input,audio,video,canvas,progress,.study-links,[hidden],[aria-hidden="true"],#escuchar-norte,#lectura-comun,.v3menu,.materials,#notice,#player,#sessions,.v3index'))return
  if(n.matches('header')&&!n.querySelector('h1,h2,h3'))return
  if(n.matches('h1,h2,h3,h4,h5,h6')){flush();add(n.textContent,true);return}
  if(n.matches('img,svg')){flush();add(n.getAttribute('alt')||n.querySelector('title')?.textContent||'');return}
  if(n.matches('tr')){flush();add([...n.cells].map(x=>x.textContent.trim()).join('. '));return}
  if(n.matches('p')&&n.querySelector('a')&&!Array.from(n.childNodes).some(x=>x.nodeType===3&&/[a-záéíóú]/i.test(x.textContent))&&!n.querySelector('strong,em'))return
  const block=n.matches('article,section,div,blockquote,li,dd,dt,p,pre,figcaption,label,br,summary,figure,details,aside')
  if(block)flush()
  for(let child=n.firstChild;child;child=child.nextSibling)visit(child)
  if(block)flush()
  else if(n.matches('strong,span,a,em,code'))buffer+=' '
 }
 visit(root);flush()
 parts=list
 const select=$('section')
 select.replaceChildren()
 if(!parts[0]?.heading)select.add(new Option('Inicio',0))
 parts.forEach((p,i)=>{if(p.heading)select.add(new Option(p.text,i))})
 const previous=Number(read(key,0))
 pos=parts[previous]?previous:0
 complete=false
 render()
}
function render(){
 const options=Array.from($('section').options)
 const current=options.filter(o=>Number(o.value)<=pos).pop()
 if(current)$('section').value=current.value
 $('sample').textContent=parts[pos]?.text||'No se encontró texto para leer.'
 $('progress').max=parts.length||1
 $('progress').value=complete?parts.length:pos
 $('play').disabled=!supported||!parts.length
 $('prev').disabled=pos<=0
 $('next').disabled=pos>=parts.length-1
 $('play').textContent=playing?'Pausar':complete?'Repetir':pos?'Continuar':'Escuchar'
 $('toggle').textContent=playing?'Ⅱ Controlar lectura':'▶ Voz del dispositivo'
 $('status').textContent=!supported?'Este navegador no ofrece lectura en voz alta.':complete?'Lectura terminada.':(playing?'Leyendo · ':'')+(pos+1)+' de '+parts.length
}
function halt(){
 token++
 if(utterance)synth.cancel()
 utterance=null;playing=false
 render()
}
function speak(){
 if(!parts[pos]||!supported)return
 const own=++token
 playing=true;complete=false;save(key,pos);render()
 const u=new SpeechSynthesisUtterance(parts[pos].text)
 utterance=u
 const v=voices[$('voice').value]
 if(v)u.voice=v
 u.lang=v?.lang||'es-419'
 u.rate=Number($('speed').value)||1
 const start=performance.now()
 u.onend=()=>{if(token!==own)return
  if(parts[pos].text.length>=10 && performance.now()-start<Math.min(700,parts[pos].text.length*9)/u.rate){
   playing=false;utterance=null;render()
   $('status').textContent='Esta voz terminó demasiado rápido. Conservamos tu lugar. Elegí otra voz del dispositivo y tocá '+$('play').textContent+'.'
   return
  }
  utterance=null
  if(pos+1<parts.length){pos++;speak()}
  else{playing=false;complete=true;save(key,0);render()}
 }
 u.onerror=e=>{if(token!==own)return;playing=false;utterance=null;render()
 $('status').textContent='Lectura interrumpida. Probá otra voz o tocá Continuar. '+(e.error||'')}
 try{synth.speak(u)}catch{u.onerror({})}
}
function move(i){
 const resume=playing;halt();pos=i;complete=false;save(key,pos);render()
 if(resume)speak()
}
$('toggle').onclick=()=>{
 if(!playing)collect()
 $('panel').hidden=false;$('toggle').hidden=true;$('toggle').setAttribute('aria-expanded','true')
 $('play').focus()
}
$('hide').onclick=()=>{$('panel').hidden=true;$('toggle').hidden=false;$('toggle').setAttribute('aria-expanded','false');$('toggle').focus()}
ui.addEventListener('keydown',e=>{if(e.key==='Escape')$('hide').click()})
$('play').onclick=()=>{
 if(playing){halt();return}
 if(complete)pos=0
 document.querySelectorAll('audio,video').forEach(a=>{if(!a.paused)a.pause()})
 speak()
}
$('stop').onclick=()=>{halt();$('hide').click()}
$('section').onchange=()=>move(Number($('section').value))
$('prev').onclick=()=>move(Math.max(0,pos-1))
$('next').onclick=()=>move(Math.min(parts.length-1,pos+1))
$('speed').onchange=()=>{save('velocidad',$('speed').value);move(pos)}
$('voice').onchange=()=>{save('voz',voices[$('voice').value]?.voiceURI||'');move(pos)}
document.addEventListener('play',e=>{if(playing&&e.target.matches?.('audio,video'))halt()},true)
window.addEventListener('pagehide',halt)
window.addEventListener('hashchange',()=>{if(playing)halt();if(!$('panel').hidden)setTimeout(collect,100)})
})()

