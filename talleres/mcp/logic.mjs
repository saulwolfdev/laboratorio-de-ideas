import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js'
import { createTools } from './tools.mjs'

const [front,back] = InMemoryTransport.createLinkedPair()
const client = new Client({name:'visor',version:'1.0.0'})
await createTools().connect(back)
await client.connect(front)

export async function route(name) {
  const available = await client.listTools()
  const result = await client.callTool({name:'leer_token',arguments:{name}})
  return [result.isError ? 404 : 200, {
    herramientas:available.tools.map(t => t.name),
    resultado:result.content
  }]
}
