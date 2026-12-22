import {defineConfig} from 'vite'
import {readFileSync} from 'node:fs'
export default defineConfig({
 base:'./',
 plugins:[{name:'recibos-locales',configureServer(server){
   server.middlewares.use('/api/recibo',(req,res)=>{
     res.setHeader('Content-Type','application/json')
     if(req.method!=='GET'){res.statusCode=405;res.end('{}');return}
     res.end(readFileSync(new URL('./public/pago.json',import.meta.url)))
   })
 }}]
})
