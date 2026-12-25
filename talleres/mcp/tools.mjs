import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'

const tokens = new Map([['md/padding','16px'],['space/gap','8px']])
export function createTools() {
  const server = new McpServer({name:'guia-ui',version:'1.0.0'})
  server.registerTool('leer_token',{
    description:'Lee un valor de la guía local del botón',
    inputSchema:{name:z.string().min(1).max(240)}
  },async ({name}) => ({
    isError:!tokens.has(name),
    content:[{type:'text',text:tokens.get(name) ?? 'Token desconocido'}]
  }))
  return server
}
