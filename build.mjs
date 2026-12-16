import {copyFileSync,cpSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
const root = 'introduccion-a-la-ia'
mkdirSync('dist',{recursive:true})
for (const f of ['index.html','site.css','portal.js']) copyFileSync(f,'dist/'+f)
cpSync(root+'/escucha','dist/escucha',{recursive:true})
copyFileSync(root+'/Norte-Tecnologico.epub','dist/libro.epub')
const book = readFileSync(root+'/Norte-Tecnologico.html','utf8')
  .replace('<header>', '<header style="flex-wrap:wrap"><a href="/#teoria" aria-label="Volver al inicio" style="font-size:20px;text-decoration:none">←</a>')
  .replace('id="tema">Contraste','id="tema" aria-label="Contraste">◐')
  .replace(/<h1 id="c(\d+)-/g, (_,n)=>'<span id="capitulo-'+n+'"></span><h1 id="c'+n+'-')

// Cada figura de la galería enlaza a su lugar en la lectura.
const atlas = readFileSync(root+'/Graficos.md','utf8')
const figures = [...atlas.matchAll(/^## Figura (\d+)\n\n\*\*(.+)\*\*\n\n!\[(.+)\]\(graficos\/(\d+)\.svg\)/gm)]
let current = 0
const illustrated = book.replace(/<figure[^>]*>/g, () => {
  const [,id] = figures[current++]
  return '<figure id="fig-'+id+'"><a href="/graficos#mapa-'+id+'" style="color:#284bef;font:600 14px system-ui;display:block;padding:9px">Ampliar gráfico '+id+' ↗</a>'
})
if (!current || current!==figures.length) throw Error('Revisá el índice de gráficos')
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
const chapterLinks = illustrated.replace(/<h1 id="c(\d+)-[^"]+">.*?<\/h1>/g, (heading, n) => {
  const session=Number(n)===1?1:Number(n)===2?7:11+(Number(n)-3)*3
  const chapter=String(n).padStart(2,'0')
  return heading+'<div class="materials"><a href="/#sesion-'+String(session).padStart(2,'0')+'">Primera sesión de voz</a> · <a href="/graficos#mapa-'+String(n==1?1:n==2?28:31+(Number(n)-3)*3).padStart(2,'0')+'">Gráficos</a> · <a href="https://github.com/saulwolfdev/laboratorio-de-ideas/blob/main/introduccion-a-la-ia/Norte-'+chapter+'.md">Markdown ↗</a></div>'
})
writeFileSync('dist/libro.html',chapterLinks.replace('</html>',bookmark+'</html>').replace('<style>', '<style>.materials{font:600 15px/2 system-ui;margin:1em 0 2em}'))
cpSync(root+'/graficos','dist/figuras',{recursive:true})
const html = readFileSync('index.html','utf8')
const cards = figures.map(([,id,title,caption,file]) => {
  if(id!==file) throw Error('Archivo de gráfico incorrecto')
  return `<article id="mapa-${id}"><small>Capítulo ${Number(id)<28?'I':Number(id)<31?'II':["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][3+Math.floor((Number(id)-31)/3)]} · Figura ${id}</small>
  <h2>${title}</h2><p>${caption}</p>
  <a href="/figuras/${id}.svg" aria-label="Abrir gráfico ${id} a tamaño completo"><img src="/figuras/${id}.svg" alt="${caption}"></a>
  <div class="heading"><a href="/libro.html#fig-${id}">Leer en contexto →</a><a href="#indice">Índice ↑</a></div></article>`
}).join('')
const list = figures.map(([,id,title])=>`<a href="#mapa-${id}"><b>${id}</b> ${title}</a>`).join('')
const page = html.replace(/<script defer.*?<\/script>/,'').replace(/href="#/g,'href="/#')
  .replace(/<title>.*?<\/title>/,'<title>Índice visual · Laboratorio de ideas</title>')
  .replace(/<main[\s\S]*?<\/main>/,`<main class="wrap atlas"><h1 id="indice">Índice <em>visual.</em></h1>
    <p>Elegí un concepto. Tocá el gráfico para ampliarlo o abrí la explicación en el libro.</p>
    <div class="contents">${list}</div>${cards}</main>`)
writeFileSync('dist/graficos.html',page)
copyFileSync('progreso.js','dist/progreso.js')
const north=readFileSync('norte-tecnologico/contenido.html','utf8')
const profile=page.replace(/<title>.*?<\/title>/,'<title>Norte Tecnológico · Laboratorio de ideas</title>')
  .replace(/<main[\s\S]*?<\/main>/,()=>'<main class="wrap north">'+north+'</main>')
writeFileSync('dist/norte-tecnologico.html',profile)
for(const name of ['perfil.svg','arquitectura.svg']) copyFileSync('norte-tecnologico/'+name,'dist/'+name)
