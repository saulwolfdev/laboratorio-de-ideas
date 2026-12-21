import {readFileSync,writeFileSync,copyFileSync} from 'node:fs'
const read=name=>readFileSync('dist/'+name+'.html','utf8')
const save=(name,html)=>writeFileSync('dist/'+name+'.html',html.replace('<title>', '<link rel="stylesheet" href="/historial.css"><script defer src="/historial.js"></script><title>'))
for(const f of ['historial.js','historial.css'])copyFileSync(f,'dist/'+f)
const tercero=read('volumen-3')
const bloques=[...tercero.matchAll(/<details class="v3index"[^>]*><summary>(.*?)<\/summary>(.*?)<\/details>/gs)]
let cantidad=0
const filas=bloques.map(([,nombre,items])=>{
  const enlaces=[...items.matchAll(/<a data-abrir="(\d+)"[^>]*><b>\d+<\/b><span>(.*?)<\/span><time>(.*?)<\/time><\/a>/gs)]
  return '<h4 class="grupo">'+nombre+'</h4>'+enlaces.map(([,n,titulo,dur])=>{
    if(Number(n)!==28+cantidad++) throw Error('Orden de capítulos incorrecto')
    return '<a class="row" href="/volumen-3#capitulo-'+n+'"><b>'+n+'</b><div><strong>'+titulo+'</strong></div><span>Audio · '+dur+'</span></a>'
  }).join('')
}).join('')
if(cantidad!==43||bloques.length!==6)throw Error('Revisar índice III')
const texto='<details class="reglas"><summary>Cómo se guarda tu avance</summary><p>Visto indica que abriste el capítulo. Cada escucha completa requiere reproducir al menos el 95 % de cada parte y llegar al final. Podés pausar y seguir después. El historial empieza con esta actualización y queda en este navegador. Los MP3 externos no se registran. Las ampliaciones se cuentan por separado.</p></details>'
let home=read('index').replace('href="/volumen-3">Volumen III →','href="#volumen-3">Volumen III ↓')
 .replace('<section id="teoria">','<section id="teoria">'+texto)
 .replace(/(<section id="volumen-3">[\s\S]*?<\/h3>)[\s\S]*?<\/section>/,(_,h)=>h+'<a class="listen" href="/volumen-3">Abrir lector, audio y proyecto →</a>'+filas+'</section>')
if((home.match(/class="row" href="\/(?:libro.html|volumen-3)#capitulo-/g)||[]).length!==70)throw Error('Faltan capítulos')
save('index',home)
save('libro',read('libro'))
save('volumen-3',tercero)
save('ampliaciones',read('ampliaciones'))
