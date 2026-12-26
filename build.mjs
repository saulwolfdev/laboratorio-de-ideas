import {copyFileSync,cpSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
const root = 'introduccion-a-la-ia'
mkdirSync('dist',{recursive:true})
for (const f of ['index.html','site.css','portal.js']) copyFileSync(f,'dist/'+f)
cpSync(root+'/escucha','dist/escucha',{recursive:true})
cpSync('audio-neuronal','dist/audio',{recursive:true})
copyFileSync(root+'/Norte-Tecnologico.epub','dist/libro.epub')
for (const f of ['theme.js','theme.css']) copyFileSync('02-conceptos-locales/public/'+f,'dist/'+f)
const book = readFileSync(root+'/Norte-Tecnologico.html','utf8')
  .replace(/(<h2 id="c(1[3-9]|2[0-7])-(?:\d+)([47])-.*?<\/h2>)/g, (h,_,n,k)=>h+'<div class="materials"><a href="/#sesion-'+(41+(Number(n)-13)*3+(k==="4"?1:2))+'">Escuchar desde esta parte →</a></div>')
  .replace('<header>', '<header style="flex-wrap:wrap"><a href="/#teoria" aria-label="Volver al inicio" style="font-size:20px;text-decoration:none">←</a>')
  .replace('<title>','<script src="/theme.js"></script><link rel="stylesheet" href="/theme.css"><title>')
  .replace('<button id="tema">Contraste</button>','<button type="button" data-theme-toggle aria-label="Cambiar tema"></button>')
  .replace("q('#tema').onclick=()=>document.documentElement.classList.toggle('dark')",'')
  .replace('</style>',`
    html.dark{--accent:#a1b6ff;--paper:#101218;--ink:#e6e9f3;--alt:#1b2231}
    html.dark figure{background:#141923}
    html.dark figure figcaption{color:var(--ink)!important}
    html.dark figure a{color:var(--accent)!important}
    @media(max-width:360px){header{gap:3px;padding:6px}header button{padding:9px 6px}}
  </style>`)
  .replace(/<h1 id="c(\d+)-/g, (_,n)=>'<span id="capitulo-'+n+'"></span><h1 id="c'+n+'-')

// Cada figura de la galería enlaza a su lugar en la lectura.
const atlas = readFileSync(root+'/Graficos.md','utf8')
const figures = [...atlas.matchAll(/^## Figura (\d+)\n\n\*\*(.+)\*\*\n\n!\[(.+)\]\(graficos\/(\d+)\.svg\)/gm)]
let current = 0
const illustrated = book.replace(/<figure[^>]*>([\s\S]*?)<\/figure>/g, (_,contents) => {
  const [,id] = figures[current++]
  return '<figure id="fig-'+id+'"><a href="/graficos#mapa-'+id+'" style="color:#284bef;font:600 14px system-ui;display:block;padding:9px">Ampliar gráfico '+id+' ↗</a>'+
    contents.replace(/<img ([^>]*?)src="data:image[^"]+"/, '<img $1data-figure="'+id+'" src="/figuras/'+id+'.svg"')+'</figure>'
})
if (!current || current!==figures.length) throw Error('Revisá el índice de gráficos')
const sonoro = illustrated.replace(/const voz=q[\s\S]*?(?=for\(const el of b.querySelectorAll)/, `q('#voz').onclick=()=>{
 const ids=[...document.querySelectorAll('main h1[id],main h2[id]')].filter(h=>h.getBoundingClientRect().top<innerHeight*.45)
 const h=ids.at(-1)||document.querySelector('main h1')
 const n=Number(h.id.split('-')[0].slice(1))
 const k=Number(h.innerText.match(/^[0-9]+[.]([0-9]+)/)?.[1]||1)
 const ses=n===1?1:n===2?7:11+(n-3)*3+(k>=7?2:k>=4?1:0)
 location.href='/#sesion-'+String(ses).padStart(2,'0')
}
`)
const bookmark = `<script>
const headings = Array.from(document.querySelectorAll('main h1[id],main h2[id]'))
let lastScroll
function remember(){
  let low=0,high=headings.length
  while(low<high){
    const mid=(low+high)>>1
    if(headings[mid].getBoundingClientRect().top<165)low=mid+1
    else high=mid
  }
  try{localStorage.setItem('norte:lectura',headings[Math.max(0,low-1)].id)}catch{}
}
addEventListener('scroll',()=>{clearTimeout(lastScroll);lastScroll=setTimeout(remember,350)})
addEventListener('pagehide',remember)
</script>`
const chapterLinks = sonoro.replace(/<h1 id="c(\d+)-[^"]+">.*?<\/h1>/g, (heading, n) => {
  const session=Number(n)===1?1:Number(n)===2?7:11+(Number(n)-3)*3
  const chapter=String(n).padStart(2,'0')
  const play=Number(n)>=13?'<a href="/practica/?lumbre">Probar Lumbre</a> · ':''
  return heading+'<div class="materials">'+play+'<a href="/#sesion-'+String(session).padStart(2,'0')+'">Primera sesión de voz</a> · <a href="/graficos#mapa-'+String(n==1?1:n==2?28:31+(Number(n)-3)*3).padStart(2,'0')+'">Gráficos</a> · <a href="https://github.com/saulwolfdev/laboratorio-de-ideas/blob/main/introduccion-a-la-ia/Norte-'+chapter+'.md">Markdown ↗</a></div>'
})
writeFileSync('dist/libro.html',chapterLinks.replace('</html>',bookmark+'</html>').replace('<style>', '<style>.materials{font:600 15px/2 system-ui;margin:1em 0 2em}'))
cpSync(root+'/graficos','dist/figuras',{recursive:true})
// La galería y el lector usan la misma variante de cada figura, incluso al ampliarla.
const palette = {
  '#fafbff':'#141923','#eef1ff':'#202c47','#b4c3ff':'#536893',
  '#152054':'#ecf1ff','#233687':'#c2cfff','#19244c':'#e9eeff',
  '#6577b3':'#99afe2','#284bef':'#405edb','#08766a':'#55debd',
  '#ecf9f6':'#1f3440','#8fb6b4':'#548a95','#112c3f':'#e0faf4',
  '#526880':'#a6c2d8','#adbce1':'#697ca5'
}
mkdirSync('dist/figuras/oscuras',{recursive:true})
for(const [,id] of figures){
  const svg = readFileSync('dist/figuras/'+id+'.svg','utf8')
  const night = svg.replace(/#[\da-f]{6}/gi, color => palette[color.toLowerCase()] || color)
    .replace(/(<svg\b[^>]*>)/, '$1<style>svg{background:#141923}</style>')
  writeFileSync('dist/figuras/oscuras/'+id+'.svg', night)
}
const html = readFileSync('index.html','utf8')
const cards = figures.map(([,id,title,caption,file]) => {
  if(id!==file) throw Error('Archivo de gráfico incorrecto')
  return `<article id="mapa-${id}"><small>Capítulo ${Number(id)<28?'I':Number(id)<31?'II':["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII"][3+Math.floor((Number(id)-31)/3)]} · Figura ${id}</small>
  <h2>${title}</h2><p>${caption}</p>
  <a data-figure="${id}" href="/figuras/${id}.svg" aria-label="Abrir gráfico ${id} a tamaño completo"><img data-figure="${id}" src="/figuras/${id}.svg" alt="${caption}"></a>
  <div class="heading"><a href="/libro.html#fig-${id}">Leer en contexto →</a><a href="/roadmap/trabajo#dias">Aplicar en Trabajo</a><a href="#indice">Índice ↑</a></div></article>`
}).join('')
const list = figures.map(([,id,title])=>`<a href="#mapa-${id}"><b>${id}</b> ${title}</a>`).join('')
const page = html.replace(/<script defer.*?<\/script>/,'').replace(/href="#/g,'href="/#')
  .replace(/<title>.*?<\/title>/,'<title>Índice visual · Laboratorio de ideas</title>')
  .replace(/<main[\s\S]*?<\/main>/,`<main class="wrap atlas"><h1 id="indice">Índice <em>visual.</em></h1>
    <p>Cada figura explica un concepto del libro. En <a href="/roadmap/trabajo#dias">Trabajo</a> encontrás el gráfico de cada tarea.</p>
    <div class="contents">${list}</div>${cards}</main>`)
writeFileSync('dist/graficos.html',page)
copyFileSync('progreso.js','dist/progreso.js')
const north=readFileSync('norte-tecnologico/contenido.html','utf8')
const profile=page.replace(/<title>.*?<\/title>/,'<title>Norte Tecnológico · Laboratorio de ideas</title>')
  .replace(/<main[\s\S]*?<\/main>/,()=>'<main class="wrap north">'+north+'</main>')
writeFileSync('dist/norte-tecnologico.html',profile)
for(const name of ['perfil.svg','arquitectura.svg']) copyFileSync('norte-tecnologico/'+name,'dist/'+name)

const workshop = readFileSync('volumen-3/contenido.html','utf8')
writeFileSync('dist/volumen-3.html',page.replace(/<title>.*?<\/title>/,'<title>Volumen III · Frontend Product Engineering con IA</title>')
  .replace(/<main[\s\S]*?<\/main>/,()=>'<main class="wrap north workshop">'+workshop+'</main>'))

await import('./volumen-3/web/armar.mjs')

await import('./ampliaciones/integrar.mjs')

await import('./historial.mjs')
cpSync('roadmap','dist/roadmap',{recursive:true})

// El lector usa el texto que ya se publica. Conserva los reproductores de MP3.
for (const name of ['index','libro','norte-tecnologico','volumen-3','ampliaciones','graficos','roadmap/index','roadmap/aprendizaje','roadmap/prompts']) {
  const path='dist/'+name+'.html'
  const source=readFileSync(path,'utf8')
  if (!source.includes('/roadmap/lectura-comun.js')) {
    writeFileSync(path,source.replace(/<title\b/i,'<script defer src="/roadmap/lectura-comun.js"></script><title'))
  }
}

// Los enlaces se añaden a las páginas generadas sin cambiar los capítulos fuente.
{
  const ruta='/roadmap/fazt.html'
  const guia=readFileSync('dist'+ruta,'utf8')
  const editar=(archivo,fn)=>{
    const path='dist/'+archivo+'.html'
    writeFileSync(path,fn(readFileSync(path,'utf8')))
  }
  editar('index',html=>html.replace('<section id="teoria">',m=>m+
    '<a class="row" href="'+ruta+'"><b>+</b><div><strong>De la interfaz al agente · Fazt</strong><p>15 videos y dos simulaciones de pagos. Lectura en voz alta disponible.</p></div><span>Explorar →</span></a>'))
  editar('norte-tecnologico',html=>html.replace('<p><a href="#auditoria-2027">',m=>
    '<p><a href="'+ruta+'">De la interfaz al agente · 15 videos de Fazt y prácticas de producto →</a></p>\n'+m))
  const destinos=new Map()
  for(const [,id,contenido] of guia.matchAll(/<section id="([^"]+)">([\s\S]*?)<\/section>/g)){
    const titulo=contenido.match(/<h2>([^<]+)<\/h2>/)?.[1]
    for(const [,num] of contenido.matchAll(/href="\/(?:libro\.html|volumen-3)#capitulo-(\d+)"/g)){
      if(!destinos.has(num))destinos.set(num,[])
      destinos.get(num).push('<a href="'+ruta+'#'+id+'">'+titulo+' →</a>')
    }
  }
  function agregar(encabezado,num){
    const links=destinos.get(num)
    return links?encabezado+'<p class="materials">Práctica con Fazt · '+links.join(' · ')+'</p>':encabezado
  }
  editar('libro',html=>html.replace(/<h1 id="c(\d+)-[^"]+">.*?<\/h1>/g,agregar))
  editar('volumen-3',html=>html.replace(/<article class="v3chapter" id="c(\d+)" hidden><h2>.*?<\/h2>/g,agregar))
}

await import('./estudio/integrar.mjs')

await import('./estudio/guia.mjs')
