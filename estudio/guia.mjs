import {readFileSync,writeFileSync} from 'node:fs'
const read=p=>readFileSync(p,'utf8')
const examples=read('estudio/transferencia.txt').trim().split(/\r?\n/)
const tasks=read('volumen-3/web/experimentos.txt').trim().split(/\r?\n/).map(line=>line.split('|'))
if(tasks.length!==43||tasks.some(([id,name,task,check],i)=>Number(id)!==28+i||!name||!task||!check))throw Error('Revisar prácticas del volumen III')
const cards=read('estudio/banco.txt').trim().split(/\r?\n/).slice(0,70).map((row,i)=>{
 const [title,idea,,,,,action]=row.split('|')
 return [i===26?'Decisiones de producto y evidencia':title,idea,examples[i],action,...(i>=27?tasks[i-27].slice(1):[])]
})
if(cards.length!==70||examples.length!==70||cards.some(c=>c.some(v=>!v)))throw Error('Faltan fichas de teoría')
writeFileSync('dist/guia.html',read('estudio/guia.html').replace('/*LESSONS*/[]',()=>JSON.stringify(cards).replaceAll('<','\\u003c')))
function edit(name,fn){const p='dist/'+name+'.html';writeFileSync(p,fn(read(p)))}
const map='<p class="study-links" style="line-height:1.9"><a href="/guia">Cómo estudiar</a> · <a href="/guia#1">70 fichas de teoría</a> · <a href="/guia#empleos">Buscar empleo →</a></p>'
for(const page of ['libro','volumen-3'])edit(page,s=>s.replace(/<a href="\/repaso\?audio=1#(\d+)">/g,(m,n)=>'<a href="/guia#'+n+'">Concepto y otro ejemplo</a> · '+m))
for(const page of ['roadmap/trabajo','norte-tecnologico'])edit(page,s=>s.replace('</h1>','</h1>'+map))
edit('repaso',s=>s.replace('</nav>','<a href="/guia">Guía</a><a href="/guia#empleos">Empleos</a></nav>'))
