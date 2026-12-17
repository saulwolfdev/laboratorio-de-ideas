import {readFileSync,writeFileSync,statSync,copyFileSync,cpSync} from 'node:fs'
const leer=r=>readFileSync('volumen-3/'+r,'utf8')
const bloques=['JavaScript y React en contexto','Design Engineering','Dirección y orquestación de agentes','Productos con inteligencia artificial','Calidad e infraestructura','Producto y empleabilidad']
const cortes=[28,35,43,52,59,65,71]
const contenidos=leer('web/experimentos.txt').trim().split('\n')
let indice='',opciones='',capitulos=''
for(let i=0;i<6;i++){
  indice+='<details class="v3index" '+(i===1?'open':'')+'><summary>'+['I','II','III','IV','V','VI'][i]+' · '+bloques[i]+' · '+cortes[i]+'–'+(cortes[i+1]-1)+'</summary>'
  for(let n=cortes[i];n<cortes[i+1];n++){
    const [id,nombre,tarea,criterio]=contenidos[n-28].split('|')
    const titulo=leer('md/'+n+'.md').split('\n')[0].replace(/^# Capítulo \d+\.\s*/,'')
    const s=Math.round(statSync('volumen-3/audio/'+n+'.mp3').size/5000)
    if(+id!==n||!criterio||!titulo||s<1)throw Error('Revisá el capítulo '+n)
    const dur=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
    indice+='<a data-abrir="'+n+'" href="#capitulo-'+n+'"><b>'+n+'</b><span>'+titulo+'</span><time>'+dur+'</time></a>'
    opciones+='<option value="'+n+'">'+n+' · '+titulo+'</option>'
    capitulos+='<article class="v3chapter" id="c'+n+'" hidden><h2>'+n+' · '+titulo+'</h2>'+leer('html/'+n+'.html')+
     '<h3>Laboratorio · '+nombre+'</h3><p class="consigna">'+tarea+'</p><p class="criterio"><strong>Cómo comprobarlo.</strong> '+criterio+'</p>'+
     '<label><input type="checkbox" data-listo="'+n+'"> Completé la práctica y guardé evidencia</label>'+
     '<div class="v3menu"><a href="#lectura3">Reproductor ↑</a><a href="#indice3">Índice ↑</a>'+
     (n<70?'<a data-abrir="'+(n+1)+'" href="#capitulo-'+(n+1)+'">Capítulo '+(n+1)+' →</a>':'<a href="/norte-tecnologico">Volver al Norte →</a>')+'</div></article>'
  }
  indice+='</details>'
}
const inicial=leer('contenido.html')
const taller=inicial.slice(inicial.indexOf('<p><a id="taller"'))
if(!taller.includes('id="taller"'))throw Error('Falta el taller')
const body=leer('web/portada.html').replace('@@indice@@',()=>indice).replace('@@opciones@@',()=>opciones).replace('@@capitulos@@',()=>capitulos).replace('@@taller@@',()=>taller)
const base=readFileSync('dist/volumen-3.html','utf8')
writeFileSync('dist/volumen-3.html',base.replace('<title>','<link rel="stylesheet" href="/lector-iii.css"><title>').replace(/<main[\s\S]*?<\/main>/,()=>'<main class="wrap north workshop">'+body+'</main>'))
cpSync('volumen-3/audio','dist/audio-iii',{recursive:true})
copyFileSync('volumen-3/web/lector.js','dist/lector-iii.js')
copyFileSync('volumen-3/web/lector.css','dist/lector-iii.css')
copyFileSync('volumen-3/gira-kit.zip','dist/gira-kit.zip')
copyFileSync('volumen-3/Norte-III.epub','dist/Norte-III.epub')
