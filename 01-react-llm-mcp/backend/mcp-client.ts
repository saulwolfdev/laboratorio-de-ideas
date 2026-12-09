import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
export const client = new Client({name:'react-agent',version:'1.0.0'});
await client.connect(new StdioClientTransport({command:process.execPath,args:['--import','tsx','mcp/server.ts']}));
export const {tools} = await client.listTools();
