import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { createTools } from './tools.mjs'
await createTools().connect(new StdioServerTransport())
