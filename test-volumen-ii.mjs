import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {execFileSync} from 'node:child_process'

const root='introduccion-a-la-ia'
const text=f=>read(f,'utf8')
const libro=text('dist/libro.html'), galeria=text('dist/graficos.html'), inicio=text('dist/index.html')
const check=(s,str)=>assert(s.includes(str),str)
const count=(s,re)=>[...s.matchAll(re)].length
const run=file=>execFileSync(process.execPath,['--experimental-strip-types',file],{timeout:10000})
run('02-conceptos-locales/src/lumbre/pruebas.mjs')
execFileSync(process.execPath,['test-lectura.mjs'],{stdio:'inherit'})
let palabras=0
for(let c=1;c<=27;c++){
  check(libro,'id="capitulo-'+c+'"')
  check(inicio,'#capitulo-'+c+'"')
  if(c<13)continue
  const md=text(root+'/Norte-'+c+'.md')
  const code=text(root+'/laboratorios/'+c+'.mts')
  check(md,code.trim())
  run(root+'/laboratorios/'+c+'.mts')
  assert.equal(count(md,new RegExp('^## '+c+'\\.\\d+\\.','gm')),9)
  assert.equal(count(md,/\]\(graficos\/\d+.svg\)/g),3)
  let palabrasCap=0
  for(let i=0;i<3;i++){
    const n=41+(c-13)*3+i
    const t=text('dist/escucha/'+n+'.txt')
    check(libro,'href="/#sesion-'+n+'"')
    check(t,'Capítulo '+c+'.')
    assert(!/^```|^import |^const |^function |<!-- ejecutar -->/m.test(t))
    palabrasCap+=t.trim().split(/\s+/).length
  }
  assert(palabrasCap>=8000,'Lectura insuficiente '+c)
  palabras+=palabrasCap
}
for(let i=1;i<=105;i++){
 const name=String(i).padStart(2,'0')
 check(galeria,'id="mapa-'+name+'"')
 check(libro,'id="fig-'+name+'"')
 for(const prefix of ['','oscuras/'])check(text('dist/figuras/'+prefix+name+'.svg'),'<svg')
}
check(text('dist/norte-tecnologico.html'),'id="metodo"')
check(inicio,'id="volumen-2"')
check(inicio,'/practica/?lumbre')
console.log('27 capítulos, 105 figuras, 15 laboratorios, Lumbre y '+palabras+' palabras para voz en el volumen II.')
