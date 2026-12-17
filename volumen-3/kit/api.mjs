import {createServer} from 'node:http'
import {pathToFileURL} from 'node:url'
import {leer} from './src/reglas.mjs'

const catalogo = [
  {id:'lima', nombre:'Limonada de menta y jengibre', stock:2},
  {id:'mora', nombre:'Agua de mora', stock:0}
]
export const local = async texto => ({
  variante:/destac|detalle/i.test(texto) ? 'amplia' : 'compacta'
})
export function crear(proponer = local) {
  return createServer(async (req,res)=>{
    const enviar = (estado,dato)=>{
      res.writeHead(estado,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'})
      res.end(JSON.stringify(dato))
    }
    if(req.url!='/api/vista'||req.method!=='POST') return enviar(404,{error:'Ruta desconocida'})
    let cuerpo = ''
    req.setEncoding('utf8')
    try {
      for await (const parte of req) {
        cuerpo += parte
        if(cuerpo.length>2048) return enviar(413,{error:'Texto demasiado largo'})
      }
      const pedido=JSON.parse(cuerpo)
      if(typeof pedido?.texto!=='string'||!pedido.texto.trim()||pedido.texto.length>160)
        return enviar(400,{error:'Escribí entre 1 y 160 caracteres.'})
      try {
        const variante=leer(await proponer(pedido.texto.trim()))
        return enviar(200,{variante,catalogo})
      } catch {
        return enviar(502,{error:'No pudimos verificar la presentación. Intentá otra vez.'})
      }
    } catch {return enviar(400,{error:'Revisá los datos de entrada.'})}
  })
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)
  crear().listen(4310,'127.0.0.1',()=>console.log('BFF local en 4310'))
