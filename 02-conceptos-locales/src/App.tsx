import Lumbre from './lumbre/Lumbre';
import {useState} from 'react';
import {mockLLM} from './concepts/01-llm';
import {getStock} from './concepts/02-tool';
import {exchange} from './concepts/03-mcp';
import {applySkill} from './concepts/04-skill';
import {buildContext} from './concepts/05-context';
import {lessons} from './lessons';
import llmCode from './concepts/01-llm.ts?raw';
import toolCode from './concepts/02-tool.ts?raw';
import mcpCode from './concepts/03-mcp.ts?raw';
import skillCode from './concepts/04-skill.ts?raw';
import contextCode from './concepts/05-context.ts?raw';
const codes=[llmCode,toolCode,mcpCode,skillCode,contextCode];
const defaults=['¿Hay stock?','brahma','brahma','Consultar Brahma','¿Cuánto stock hay?'];
export default function App(){
  const initial = Number(new URLSearchParams(location.search).get('tema')) - 1;
  const [tab,setTab]=useState(Number.isInteger(initial) && lessons[initial] ? initial : 0);
  const [input,setInput]=useState(defaults[tab]);
  const [facts,setFacts]=useState('Brahma: 24 unidades');
  const [method,setMethod]=useState('tools/call');
  const [result,setResult]=useState<unknown>(null);
  if(new URLSearchParams(location.search).has("lumbre")) return <Lumbre/>;
  function run(){
    const operations=[()=>mockLLM(input),()=>getStock(input),()=>exchange(method,input),()=>applySkill(input),()=>buildContext(input,facts)];
    setResult(operations[tab]());
  }
  return <main><a style={{color:'inherit'}} href="/#practica">← Laboratorio de ideas</a><header><small>LAB 02 / FUNDAMENTOS</small><h1>Conceptos en código</h1><p>React + TypeScript · Sin APIs externas</p></header><nav aria-label="Conceptos">{lessons.map((l,i)=><button key={i} aria-pressed={tab===i} onClick={()=>{history.replaceState(null,'','?tema='+(i+1));setTab(i);setInput(defaults[i]);setResult(null);}}>{l.title}</button>)}</nav><section><h2>{lessons[tab].title}</h2><p>{lessons[tab].desc}</p><label>Entrada<input value={input} onChange={e=>{setInput(e.target.value);setResult(null)}}/></label>{tab===2&&<label>Método<select value={method} onChange={e=>{setMethod(e.target.value);setResult(null)}}><option>tools/list</option><option>tools/call</option></select></label>}{tab===4&&<label>Datos de contexto<textarea value={facts} onChange={e=>{setFacts(e.target.value);setResult(null)}}/></label>}<button className="run" onClick={run}>Ejecutar ejemplo</button><div className="columns"><article><h3>Código TypeScript</h3><pre>{codes[tab]}</pre></article><article><h3>Salida de la ejecución</h3><pre aria-live="polite">{result===null?'Ejecutá el ejemplo para ver el resultado.':JSON.stringify(result,null,2)}</pre></article></div></section></main>
}
