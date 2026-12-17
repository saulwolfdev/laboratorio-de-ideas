import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const read = f=>readFileSync(f,'utf8')
const index=read('dist/index.html')
const count = Number(index.match(/(\d+) sesiones<\/small>/)[1])
const nodes = Object.fromEntries([...index.matchAll(/id="([\w-]+)"/g)].map(([,id])=>[id,{value:0,scrollIntoView(){},setAttribute(){},append(){}}]))
const audio=Object.assign(nodes.narracion,{pause(){},load(){this.currentTime=0;this.readyState=1;this.onloadedmetadata()},duration:500})
let reproducciones=0
audio.play=async()=>{reproducciones++;audio.onplay()}
const context = {
 history:{replaceState(a,b,url){context.location.hash=url}},
 document:{getElementById:id=>nodes[id],querySelectorAll:()=>[],createElementNS:()=>({setAttribute(){}})},
 location:{hash:''},window:{addEventListener(){}},
 localStorage:{setItem(k,v){this[k]=String(v)},removeItem(k){delete this[k]},getItem(k){return this[k]??null}},
 fetch:async path=>({ok:true,text:async()=>read('dist'+path)})
}
vm.createContext(context)
vm.runInContext(read('dist/portal.js'),context)
assert.equal(nodes.sessions.innerHTML.match(/class="row"/g).length,count)
for(let i=1;i<=count;i++){
 const code=String(i).padStart(2,'0')
 context.location.hash='#sesion-'+code
 await context.route()
 assert.equal(audio.src,'/audio/'+code+'.mp3?voz=davefx1')
 assert.equal(nodes.descarga.href,audio.src)
 assert.equal(nodes.transcript.textContent,read('dist/escucha/'+code+'.txt'))
 assert.equal(nodes.prev.hidden,i===1)
 assert.equal(nodes.next.hidden,i===count)
 audio.currentTime=127
 audio.ontimeupdate()
 await context.route()
 assert.equal(audio.currentTime,127)
 nodes.stop.onclick()
 assert.equal(audio.currentTime,0)
}
console.log(count,'sesiones, rutas MP3 y reanudación OK')

context.location.hash='#sesion-01'
await context.route()
nodes.continuar.checked=false
await audio.onended()
assert.equal(reproducciones,0)
nodes.continuar.checked=true
for(let i=2;i<=count;i++){
 await audio.onended()
 assert.equal(audio.src,'/audio/'+String(i).padStart(2,'0')+'.mp3?voz=davefx1')
 assert.equal(reproducciones,i-1)
}
await audio.onended()
assert.equal(reproducciones,count-1)
console.log('Continuidad y detención voluntaria OK')
