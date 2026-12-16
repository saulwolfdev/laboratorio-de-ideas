import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const read = f=>readFileSync(f,'utf8')
const index=read('dist/index.html')
const count = Number(index.match(/(\d+) sesiones<\/small>/)[1])
const nodes = Object.fromEntries([...index.matchAll(/id="([\w-]+)"/g)].map(([,id])=>[id,{value:0,scrollIntoView(){},setAttribute(){},append(){}}]))
const speech={cancel(){},speak(u){this.current=u}}
const context = {
  document:{getElementById:id=>nodes[id],querySelectorAll:()=>[],createElementNS:()=>({setAttribute(){}})},
  location:{hash:''},window:{speechSynthesis:speech,SpeechSynthesisUtterance:class{},addEventListener(){}},
  localStorage:{setItem(k,v){this[k]=String(v)},getItem(k){return this[k]??null}},
  SpeechSynthesisUtterance:class{constructor(t){this.text=t}},
  fetch:async path=>({ok:true,text:async()=>read('dist'+path)})
}
vm.createContext(context)
vm.runInContext(read('dist/portal.js'),context)
assert.equal(nodes.sessions.innerHTML.match(/class="row"/g).length,count)
for(let i=1;i<=count;i++){
  const code=String(i).padStart(2,'0')
  context.location.hash='#sesion-'+code
  await context.route()
  assert.equal(nodes.play.disabled,false)
  assert.equal(nodes.transcript.textContent,read('dist/escucha/'+code+'.txt'))
  assert.equal(nodes.prev.hidden,i===1)
  assert.equal(nodes.next.hidden,i===count)
  nodes.play.onclick()
  assert(speech.current.text)
  speech.current.onend()
  nodes.play.onclick()
  await context.route()
  assert.equal(nodes.seek.value,1)
  nodes.stop.onclick()
  assert.equal(nodes.seek.value,0)
}
console.log(count,'sesiones, controles y reanudación OK')
