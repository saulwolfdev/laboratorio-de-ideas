import {readFileSync,writeFileSync,existsSync} from 'node:fs'
const read=p=>readFileSync(p,'utf8')
const extra=[7,14,15,17,21,23,44,46,47]
const rows=read('estudio/banco.txt').trim().split(/\r?\n/).map(l=>l.split('|'))
if(rows.length!==79||rows.some(r=>r.length!==7||r.some(x=>!x.trim())))throw Error('Revisar banco de repaso')
const bank=Object.fromEntries(rows.map((r,i)=>[i<70?i+1:'a'+extra[i-70],r]))
const videos=JSON.parse(read('estudio/videos.json'))
const json=v=>JSON.stringify(v).replaceAll('<','\\u003c')
writeFileSync('dist/repaso.html',read('estudio/repaso.html').replace('/*BANCO*/null',()=>json(bank)).replace('/*VIDEOS*/null',()=>json(videos)))
const edit=(p,f)=>{const file='dist/'+p+'.html';if(existsSync(file))writeFileSync(file,f(read(file)))}
const panel=id=>'<p class="materials study-links" style="margin:1em 0;line-height:1.9"><a href="/repaso?audio=1#'+id+'">Escuchar MP3</a> · <a href="/repaso#'+id+'">Resumen y autoevaluación →</a></p>'
const test=id=>'<p class="materials study-links"><a href="/repaso#'+id+'">Comprobar lo aprendido · 2 preguntas →</a></p>'
const hub='<p class="study-links" style="line-height:1.9"><a href="/repaso">Continuar estudio y autoevaluación</a> · <a href="/repaso#videos">Videos complementarios</a> · <a href="/repaso#taller">Taller de producto con IA</a></p>'
edit('libro',s=>s.replace(/<h1 id="c(\d+)-[^"]+">.*?<\/h1>/g,(m,n)=>m+panel(n)).replace(/<span id="capitulo-(\d+)"><\/span>/g,(m,n)=>(n>1?test(n-1):'')+m).replace('</main>',test(27)+'</main>'))
edit('volumen-3',s=>s.replace(/(<article class="v3chapter" id="c(\d+)" hidden><h2>.*?<\/h2>)([\s\S]*?)<\/article>/g,(_,start,n,body)=>start+panel(n)+body+test(n)+'</article>'))
edit('ampliaciones',s=>s.replace('</h1>','</h1>'+hub).replace(/(<section id="(a\d+)">[\s\S]*?<\/h2>)([\s\S]*?)<\/section>/g,(_,start,id,body)=>start+panel(id)+body+test(id)+'</section>'))
edit('index',s=>s.replace(/<a href="\/roadmap\/fazt(?:\.html)?">Fazt<\/a>/,'<a href="/repaso">Repaso</a><a href="/repaso#videos">Videos</a>').replace('<section id="teoria">',m=>m+hub).replace('Frontend Product Engineering con IA y Design Engineering','AI Product Engineering con foco en frontend y diseño'))
edit('roadmap/trabajo',s=>s.replace('Trabajo / Senior Frontend Product Engineer','Trabajo / AI Product Engineer · Frontend y diseño').replace('</h1>','</h1>'+hub).replaceAll('Escuchar texto','Voz del dispositivo').replace(/<article id="dia-\d+"[^>]*>[\s\S]*?<\/article>/g,m=>{
 const n=m.match(/#capitulo-(\d+)/)?.[1]
 return n?m.replace('</article>',test(n)+'</article>'):m
}))
const map=[28,29,30,33,35,38,31,62,60,32,32,29,7,4,44,45,52,18,53,53,5,8,18,17,23,46]
edit('norte-tecnologico',s=>{
 let i=0
 return s.replace(/Frontend Product Engineer especializado en inteligencia artificial aplicada[^.]*\./,'AI Product Engineer con fortalezas en frontend y diseño, integración con Node, evaluación de IA y criterio de producto.').replace('Senior Frontend Product Engineer con IA','AI Product Engineer · Frontend y diseño').replace('Frontend Product Engineer · IA y sistemas de diseño','AI Product Engineer · Interfaces y sistemas de diseño').replace('</h1>','</h1>'+hub+'<p>Los enlaces de prioridad señalan el capítulo de referencia. Para combinar gestión de estado, formularios, validación y evaluación de IA, usá el <a href="/repaso#taller">taller de comandas</a>.</p>').replace(/<tr\b[^>]*>[\s\S]*?<\/tr>/g,m=>{
 if(!/🔴|🟠/.test(m)||!map[i])return m
 const n=map[i++]
 return m.replace('</td>',' · <a href="/repaso#'+n+'">Cap. '+n+' y examen</a></td>')
 })
})
for(const name of ['roadmap/fazt','roadmap/videos-ia','roadmap/aprendizaje','roadmap/prompts','roadmap/ecosistemas','graficos'])edit(name,s=>s.replace('</h1>','</h1>'+hub))
edit('escenas',s=>s.replace('</header>','<a id="rep">Autoevaluación</a></header>').replace("$('#book').href=", "$('#rep').href='/repaso#'+ch; $('#book').href=").replace('</html>','<script defer src="/roadmap/lectura-comun.js"></script></html>'))
