import { createServer } from 'node:http'
import { once } from 'node:events'

// Dos servicios HTTP de prueba, independientes de la interfaz.
async function service(data) {
  const app = createServer((req,res) => {
    const entry = data[req.url]
    res.writeHead(entry ? 200 : 503,{'Content-Type':'application/json'})
    res.end(JSON.stringify(entry ?? {}))
  })
  app.listen(0,'127.0.0.1')
  await once(app,'listening')
  app.unref()
  return async id => {
    const res = await fetch('http://127.0.0.1:'+app.address().port+'/'+id,
      {signal:AbortSignal.timeout(1500)})
    if (!res.ok) throw Error('Servicio sin respuesta')
    return res.json()
  }
}
const catalog = await service({'/42':{name:'Cuaderno'},'/43':{name:'Agenda'}})
const stock = await service({'/42':{units:6}})

export async function route(id) {
  if (!['42','43'].includes(id)) return [404,{error:'No existe esa ficha'}]
  const [item, inventory] = await Promise.all([catalog(id), stock(id).catch(()=>null)])
  return [200, {
    titulo:item.name,
    disponibilidad:inventory ? inventory.units+' unidades' : 'Sin confirmar',
    comprar: (inventory?.units ?? 0) > 0
  }]
}
