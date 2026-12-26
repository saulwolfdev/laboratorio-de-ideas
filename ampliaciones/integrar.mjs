import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
const leer=p=>readFileSync(p,'utf8')
const carpeta='ampliaciones/'
const ruta='dist/profundizar/'
const ids=[7,14,15,17,21,23,44,46,47]
mkdirSync(ruta,{recursive:true})
const guias=leer(carpeta+'contenido.html')
let corto=leer('dist/libro.html'),largo=leer('dist/volumen-3.html')
const pistas=[]
for(const n of ids){
 const etiqueta='<p class="materials"><a href="/ampliaciones#a'+n+'">Ampliación '+n+' · Lectura, gráfico y audio →</a></p>'
 const source=carpeta+'audio/'+n+'.mp3'
 pistas.push(readFileSync(source))
 copyFileSync(source,ruta+n+'.mp3')
 copyFileSync(carpeta+'mapas/'+n+'.svg',ruta+n+'.svg')
 if(n<28)corto=corto.replace(new RegExp('<h1 id="c'+n+'-[^"]+">.*?</h1>'),m=>m+etiqueta)
 else largo=largo.replace(new RegExp('<article class="v3chapter" id="c'+n+'" hidden><h2>.*?</h2>'),m=>m+etiqueta)
 if(!(n<28?corto:largo).includes(etiqueta))throw Error('Falta enlace al capítulo '+n)
}
copyFileSync(carpeta+'mapas/perfil.svg',ruta+'perfil.svg')
copyFileSync(carpeta+'laboratorio.zip',ruta+'laboratorio.zip')
writeFileSync(ruta+'continuo.mp3',Buffer.concat(pistas))
writeFileSync('dist/libro.html',corto)
writeFileSync('dist/volumen-3.html',largo)
let base=leer('dist/graficos.html')
writeFileSync('dist/ampliaciones.html',base.replace(/<title>.*?<\/title>/,'<title>Norte Tecnológico · Diseño, contexto y agentes</title><link rel="stylesheet" href="/profundizar/lectura.css">').replace(/<main[\s\S]*?<\/main>/,()=>'<main class="wrap north workshop profundizar">'+guias+'</main>'))
copyFileSync(carpeta+'lectura.css',ruta+'lectura.css')
writeFileSync('dist/graficos.html',base.replace('</h1>','</h1><p><a href="/ampliaciones">Ver los mapas de diseño, contexto y agentes →</a></p>'))

// Recorrido visual vinculado con los capítulos existentes.
copyFileSync(carpeta+'escenas.html','dist/escenas.html')
const escenas=[
 [5,'embeddings','El mapa de significados'],[6,'transformers','La red de atención'],
 [8,'rag','La biblioteca'],[16,'contexto','La mesa de trabajo'],
 [18,'mcp','La central de conexiones'],[19,'agentes','El equipo de especialistas'],
 [46,'harness','La cabina de control']
]
for(const nombre of ['libro','volumen-3','index','graficos','ampliaciones']){
 const file='dist/'+nombre+'.html'
 let html=leer(file)
 const acceso='<p class="materials"><a href="/escenas#embeddings">IA en siete escenas · Explorar los gráficos interactivos →</a></p>'
 if(nombre==='index')html=html.replace('<section id="teoria">',m=>m+acceso)
 else if(nombre==='ampliaciones'||nombre==='graficos')html=html.replace('</h1>',m=>m+acceso)
 else for(const [num,slug,titulo] of escenas){
  if((num===46)!==(nombre==='volumen-3'))continue
  const target=num===46?/<article class="v3chapter" id="c46" hidden><h2>.*?<\/h2>/:new RegExp('<h1 id="c'+num+'-[^"]+">.*?</h1>')
  html=html.replace(target,m=>m+'<p class="materials"><a href="/escenas#'+slug+'">Simulador · '+titulo+' →</a></p>')
 }
 writeFileSync(file,html)
}
