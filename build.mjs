import {copyFileSync,cpSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
const root = 'introduccion-a-la-ia'
mkdirSync('dist',{recursive:true})
for (const f of ['index.html','site.css','portal.js']) copyFileSync(f,'dist/'+f)
cpSync(root+'/escucha','dist/escucha',{recursive:true})
copyFileSync(root+'/Norte-Tecnologico.epub','dist/libro.epub')
const book = readFileSync(root+'/Norte-Tecnologico.html','utf8')
  .replace('<header>', '<header style="flex-wrap:wrap"><a href="/#teoria" aria-label="Volver al inicio" style="font-size:20px;text-decoration:none">←</a>')
  .replace('id="tema">Contraste','id="tema" aria-label="Contraste">◐')
  .replace(/<h1 id="c([12])-/, '<span id="capitulo-1"></span><h1 id="c1-')
  .replace('<h1 id="c2-', '<span id="capitulo-2"></span><h1 id="c2-')
writeFileSync('dist/libro.html',book)
