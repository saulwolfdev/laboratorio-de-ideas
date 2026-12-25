import {readFileSync} from 'node:fs'
const contract = JSON.parse(readFileSync(new URL('../design/contract.json', import.meta.url)))
function valueOf(variable, variables, mode, path = new Set()) {
  if (!variable || path.has(variable)) throw Error('Alias ausente o circular')
  path.add(variable)
  const value = variable.valuesByMode[mode]
  if (value?.type === 'VARIABLE_ALIAS') return valueOf(variables[value.id], variables, mode, path)
  return value
}
function format(value, type) {
  if (type === 'FLOAT' && Number.isFinite(value) && value >= 0 && value <= 256) return value+'px'
  if (type === 'COLOR' && value) {
    const rgba = [value.r, value.g, value.b, value.a ?? 1]
    if (rgba.every(x => Number.isFinite(x) && x >= 0 && x <= 1))
      return '#'+rgba.map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')
  }
  throw Error('Valor fuera del contrato')
}
export function compile({meta}, modeName) {
  const collections = Object.entries(meta.variableCollections).filter(([,v])=>v.name==='Button')
  if (collections.length!==1) throw Error('Se requiere una colección Button única')
  const [id, collection] = collections[0]
  const mode = modeName ? collection.modes.find(m=>m.name===modeName)?.modeId : collection.defaultModeId
  if (!mode) throw Error('Modo desconocido')
  const vars=Object.values(meta.variables).filter(v=>v.variableCollectionId===id && !v.deletedButReferenced)
  const declarations=Object.entries(contract).map(([name,type])=>{
    const matches=vars.filter(v=>v.name===name)
    if (matches.length!==1 || matches[0].resolvedType!==type) throw Error('Revisar variable '+name)
    const value = valueOf(matches[0],meta.variables,mode)
    return '  --btn-'+name.replaceAll('/','-')+': '+format(value,type)+';'
  })
  return '/* Generado por npm run tokens. No editar. */\n:root {\n'+declarations.join('\n')+'\n}\n'
}
