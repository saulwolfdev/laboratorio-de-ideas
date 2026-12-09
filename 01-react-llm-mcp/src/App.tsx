import { useState } from 'react';
export default function App() {
  const [prompt,setPrompt] = useState('¿Cuánto stock tenemos de Brahma?');
  const [answer,setAnswer] = useState('');
  const [loading,setLoading] = useState(false);
  const [trace,setTrace] = useState<string[]>([]);
  async function send() {
    setLoading(true); setAnswer(''); setTrace([]);
    try {
      const res = await fetch('http://localhost:3001/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt})});
      const data = await res.json();
      if(!res.ok) throw new Error(data.error);
      setAnswer(data.answer); setTrace(data.trace);
    } catch(e) { setAnswer(e instanceof Error ? e.message : 'Error de conexión'); }
    finally { setLoading(false); }
  }
  return <main><small>LAB 01 / AGENTIC AI</small><h1>Asistente de inventario</h1><p>React · Node.js · LLM · MCP</p><form onSubmit={e=>{e.preventDefault();void send();}}><label htmlFor="prompt">Tu consulta</label><textarea id="prompt" value={prompt} onChange={e=>setPrompt(e.target.value)} /><button disabled={loading||!prompt.trim()}>{loading?'Consultando…':'Enviar consulta'}</button></form>{answer&&<section><h2>Respuesta</h2><p aria-live="polite">{answer}</p></section>}{trace.length>0&&<section><h2>Traza de ejecución</h2><ol>{trace.map((s,i)=><li key={i}><code>{s}</code></li>)}</ol></section>}</main>;
}
