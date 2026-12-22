import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {generar,interpretar,base} from './motor.ts'
const [, ,arg,...rest]=process.argv
const ficha=arg==='--pedido'?interpretar(rest.join(' '),base):JSON.parse(readFileSync(arg,'utf8'))
const {nombre,code,stories}=generar(ficha)
const dir='salida/'+nombre+'-'+Date.now()
mkdirSync(dir,{recursive:true})
for(const [ext,content] of Object.entries({json:JSON.stringify(ficha,null,2),tsx:code,'stories.tsx':stories})){
 writeFileSync(dir+'/'+nombre+'.'+ext,content,{flag:'wx'})
}
console.log(dir)
