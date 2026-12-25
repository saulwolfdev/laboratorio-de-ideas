import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { route } from './logic.mjs'

const html = readFileSync(new URL('./index.html',import.meta.url))
export const server = createServer(async (req,res) => {
  const url = new URL(req.url, 'http://localhost')
  if (url.pathname === '/' && req.method === 'GET') {
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'}).end(html)
    return
  }
  const send = (status, data) => res.writeHead(status, {
    'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'
  }).end(JSON.stringify(data))
  if (url.pathname !== '/tareas') return send(404,{error:'Ruta desconocida'})
  if (!["GET","POST"].includes(req.method)) return send(405,{error:'Método incorrecto'})
  try {
    let q = url.searchParams.get('q')
    if (req.method === 'POST') {
      if (req.headers['content-type']?.split(';')[0] !== 'application/json') return send(415,{error:'Se requiere JSON'})
      let body = ''
      req.setEncoding('utf8')
      for await (const part of req) {
        body += part
        if (body.length > 4096) return send(413,{error:'Solicitud muy grande'})
      }
      try { q = JSON.parse(body)?.q } catch { return send(400,{error:'JSON inválido'}) }
    }
    if (req.method === 'GET') return send(...await route())
    if (typeof q !== 'string' || !q.trim() || q.length > 240) return send(400,{error:'Revisá la entrada'})
    send(...await route(q.trim()))
  } catch {
    send(502,{error:'Servicio no disponible. Revisá la configuración local.'})
  }
})
if (import.meta.main) server.listen(4201,'127.0.0.1',()=>console.log('http://127.0.0.1:4201'))
