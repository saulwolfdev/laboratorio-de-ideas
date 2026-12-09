import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
const server = new McpServer({name:'inventario',version:'1.0.0'});
const stock = new Map([['brahma',24],['heineken',12]]);
server.registerTool('get_stock',{description:'Consultar stock de un producto por nombre',inputSchema:{product:z.string()}},async ({product})=>({content:[{type:'text',text:JSON.stringify({product,stock:stock.get(product.toLowerCase().trim())??null})}]}));
await server.connect(new StdioServerTransport());
