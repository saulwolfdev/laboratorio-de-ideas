import {readFileSync, writeFileSync, renameSync,existsSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
import {compile} from './tokens.mjs'
const output='ui/tokens.generated.css'
const {FIGMA_FILE_KEY:key,FIGMA_TOKEN:token,FIGMA_MODE:mode}=process.env
const demo=process.argv.includes('--demo')
const check=process.argv.includes('--check')
async function source(){
  if(demo && (key || token)) throw Error("Usá la demo en una copia sin credenciales")
  if(demo) return JSON.parse(readFileSync('design/figma.demo.json','utf8'))
  if(!key || !token || !/^[a-zA-Z0-9_-]+$/.test(key)) throw Error('Configuración de Figma incompleta')
  const res=await fetch('https://api.figma.com/v1/files/'+key+'/variables/local',{
    headers:{'X-Figma-Token':token},signal:AbortSignal.timeout(15000),redirect:'error'
  })
  if(!res.ok) throw Error('Figma HTTP '+res.status+'. Revisá asiento, alcance y acceso al archivo.')
  return res.json()
}
function current(){return existsSync(output)?readFileSync(output,'utf8'):''}
async function sync(){
  const before=current()
  const css=compile(await source(),mode)
  console.log(key?'Figma API':'Datos de demostración')
  if(before===css) return console.log('Sin cambios')
  console.log(css.split('\n').filter(line=>!before.split('\n').includes(line)).join('\n'))
  if(check){process.exitCode=1;return}
  if(current()!==before) throw Error('Otra edición en curso. Revisá el diff.')
  const tmp=output+'.'+process.pid+'.tmp'
  writeFileSync(tmp,css,{flag:'wx'})
  renameSync(tmp,output)
  console.log('Actualizado únicamente '+output)
}
do {
  try { await sync() } catch(e){console.error(e.message);process.exitCode=1;break}
  if(!process.argv.includes('--watch')||check) break
  await wait(300000)
} while(true)
