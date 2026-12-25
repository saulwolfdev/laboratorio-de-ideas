import docs from './corpus.json' with {type:'json'}

const words = s => new Set(s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
  .match(/[a-z0-9]+/g)?.filter(w => w.length > 2 && !['que','con','sin','del','tiene','una','los','las','como','para'].includes(w)))
const index = docs.map(doc => ({doc, terms:words(doc.text)}))

export function retrieve(question) {
  const terms = [...words(question)]
  return index.map(({doc,terms:known}) => ({doc, score:terms.filter(w => known.has(w)).length}))
    .filter(row => row.score > 0).sort((a,b) => b.score-a.score)
    .slice(0,2).map(row => row.doc)
}
async function generate(prompt) {
  const res = await fetch('http://127.0.0.1:11434/api/generate',{
    method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify({model:process.env.OLLAMA_MODEL, prompt, stream:false}),
    signal:AbortSignal.timeout(90000)
  })
  if (!res.ok) throw Error('Modelo no disponible')
  const {response} = await res.json()
  if (!response?.trim()) throw Error('Respuesta vacía')
  return response
}
export async function route(q, model = process.env.OLLAMA_MODEL ? generate : null) {
  const fuentes = retrieve(q)
  if (!fuentes.length) return [200,{fuentes,respuesta:'Sin evidencia en la guía.'}]
  const context = fuentes.map(d => '['+d.id+'] '+d.text).join('\n')
  if (!model) return [200,{fuentes,modo:'Extractos sin modelo',respuesta:context}]
  const prompt = 'Respondé sólo con evidencia de estos fragmentos. Citá sus IDs entre corchetes. Si falta información, aclaralo.\n'+context+'\nPregunta: '+q
  return [200,{fuentes,modo:'Generación local',respuesta:await model(prompt)}]
}
