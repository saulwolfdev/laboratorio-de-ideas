import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import {client,tools} from './mcp-client.js';
const app=express();
const ai=new OpenAI();
const model=process.env.OPENAI_MODEL || 'gpt-4.1-mini';
app.use(cors({origin:'http://localhost:5173'}));
app.use(express.json({limit:'16kb'}));
const aiTools=tools.map(tool=>({type:'function' as const,name:tool.name,description:tool.description,parameters:tool.inputSchema,strict:false}));
app.post('/chat',async(req,res)=>{
  const {prompt}=req.body??{};
  if(typeof prompt!=='string'||!prompt.trim()){res.status(400).json({error:'Ingresá una consulta'});return;}
  const trace=['React → POST /chat','Backend → LLM'];
  const instructions='Respondé en español. Consultá get_stock antes de afirmar existencias. Un stock null significa producto desconocido.';
  try {
    let response=await ai.responses.create({model,input:prompt,instructions,tools:aiTools});
    for(let i=0;i<5;i++){
      const calls=response.output.filter(item=>item.type==='function_call');
      if(!calls.length){trace.push('LLM → React');res.json({answer:response.output_text,trace});return;}
      const results=await Promise.all(calls.map(async call=>{
        if(!tools.some(t=>t.name===call.name))throw new Error('Herramienta desconocida');
        trace.push('LLM → MCP: '+call.name+'('+call.arguments+')');
        const result=await client.callTool({name:call.name,arguments:JSON.parse(call.arguments)});
        trace.push('MCP → LLM: '+JSON.stringify(result));
        return {type:'function_call_output' as const,call_id:call.call_id,output:JSON.stringify(result)};
      }));
      response=await ai.responses.create({model,previous_response_id:response.id,input:results,tools:aiTools,instructions});
    }
    res.status(500).json({error:'Límite de pasos alcanzado'});
  }catch(e){console.error(e);res.status(500).json({error:'Error al consultar el agente; revisá la terminal del backend'});}
});
app.listen(3001,'127.0.0.1',()=>console.log('Backend: http://localhost:3001'));
