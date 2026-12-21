from pathlib import Path as P
import subprocess,re,html,json
from html import escape as esc
def mapa(n,body):
 src='digraph G {graph [bgcolor="#101827" pad=0.32 nodesep=.22 ranksep=.38];node [shape=box style="rounded,filled" fontname="DejaVu Sans" fontsize=15 penwidth=1.4 color="#7992db" fillcolor="#1a2940" fontcolor="#f2f5ff" margin="0.18,0.14"];edge [color="#a4b6d4" arrowsize=.73 fontcolor="#eef0ff" fontsize=12 fontname="DejaVu Sans"];'+body+'}'
 raw=subprocess.check_output(['dot','-Tsvg'],input=src.encode()).decode()
 P('mapas/'+str(n)+'.svg').write_text(raw[raw.index('<svg'):])
mapa(7,'"Falla recurrente" -> "¿Qué falta?" ; "¿Qué falta?" -> "Datos vivos" -> "Consultar"; "¿Qué falta?" -> "Formato" -> "Validar"; "¿Qué falta?" -> "Conducta" -> "Evaluar ajuste"; "Consultar" -> "Prueba reservada"; "Validar" -> "Prueba reservada"; "Evaluar ajuste" -> "Prueba reservada"')
mapa(14,'"Equipo + versión" -> "Elegibilidad"; "Vigencia" -> "Elegibilidad"; "Elegibilidad" -> "A · B"; "C · D" [color="#f88d7e"]; "Elegibilidad" -> "C · D" [label=" excluir"]; "A · B" -> "A · 0,0" -> "B · 0,4"')
mapa(15,'"Consulta" -> "Evidencia" -> "¿Respalda la afirmación?";"¿Respalda la afirmación?" -> "Citar" [label=" sí"];"¿Respalda la afirmación?" -> "Revisión" [label=" conflicto"];"¿Respalda la afirmación?" -> "Reformular una vez" [label=" falta"];"Reformular una vez" -> "Evidencia"; "Reformular una vez" -> "Informar faltante" [label=" sin mejora"]')
mapa(17,'"Objetivo" -> "Propuesta" -> "Control"; "Control" -> "Detener" [label=" sin permiso"]; "Control" -> "Ejecutar" -> "Observar"; "Observar" -> "Propuesta" [label=" quedan pasos"]; "Observar" -> "Cerrar con evidencia"')
mapa(21,'"Evento" -> "Identificar revisión"; "Identificar revisión" -> "Reusar informe" [label=" repetido"]; "Identificar revisión" -> "Hook previo" -> "Trabajo headless" -> "Hook posterior" -> "Revisión humana"')
mapa(23,'"Caso de prueba" -> "Acciones observadas"; "Caso de prueba" -> "Resultado"; "Acciones observadas" -> "Política de permisos"; "Resultado" -> "Oráculo"; "Política de permisos" -> "Veredicto"; "Oráculo" -> "Veredicto"')
mapa(44,'"Desarrollo" -> "Candidatos" -> "Medir"; "Medir" -> "Candidatos" [label=" ajustar"]; "Medir" -> "Congelar variante"; "Congelar variante" -> "Prueba final"; "Reserva independiente" -> "Prueba final"')
mapa(46,'"Prompt" -> "Entorno de ejecución"; "Contexto" -> "Entorno de ejecución"; "Entorno de ejecución" -> "Permisos" -> "Cambio"; "Cambio" -> "Storybook" -> "Evidencia"; "Cambio" -> "Prueba de tokens" -> "Evidencia"; "Evidencia" -> "Entorno de ejecución" [label=" corregir"]')
mapa(47,'"Greenfield" -> "Principios"; "Brownfield" -> "Conducta actual"; "Principios" -> "Especificación"; "Conducta actual" -> "Especificación"; "Especificación" -> "Plan y tareas"; "Especificación" -> "Casos de aceptación"; "Plan y tareas" -> "Entrega revisable"; "Casos de aceptación" -> "Entrega revisable"')
P('mapas/perfil.svg').write_text('''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 490 408"><rect width="490" height="408" rx="20" fill="#101827"/><g fill-opacity=".17" stroke-width="2"><circle cx="163" cy="150" r="139" fill="#65a0ff" stroke="#65a0ff"/><circle cx="327" cy="150" r="139" fill="#40e7bc" stroke="#40e7bc"/><circle cx="245" cy="258" r="139" fill="#bd89ff" stroke="#bd89ff"/></g><g font-family="sans-serif" font-size="18" text-anchor="middle" fill="#fff"><text x="128" y="100">Software</text><text x="128" y="126">React · BFF</text><text x="364" y="100">IA</text><text x="364" y="126">RAG · agentes</text><text x="245" y="182" font-weight="bold">AI Product</text><text x="245" y="206" font-weight="bold">Engineer</text><text x="245" y="315">Diseño y contexto</text><text x="245" y="341">UX · tokens · reglas</text></g></svg>''')
def html(s):
 return subprocess.check_output(['pandoc','-f','gfm','-t','html5','--no-highlight','--wrap=none','--shift-heading-level-by=1'],input=s.encode()).decode()
refs={7:'[LoRA](https://arxiv.org/abs/2106.09685) · [QLoRA](https://arxiv.org/abs/2305.14314)',14:'[pgvector](https://github.com/pgvector/pgvector)',15:'[Self-RAG](https://arxiv.org/abs/2310.11511) · [CRAG](https://arxiv.org/abs/2401.15884)',17:'[ReAct](https://arxiv.org/abs/2210.03629)',21:'[Hooks de Git](https://git-scm.com/docs/githooks)',23:'[Evaluaciones de agentes](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)',44:'[Optimizadores de DSPy](https://dspy.ai/learn/optimization/optimizers/)',46:'[Harness Engineering](https://openai.com/index/harness-engineering/)',47:'[OpenSpec](https://github.com/Fission-AI/OpenSpec) · [Spec Kit](https://github.com/github/spec-kit)'}
nums=list(refs)
url='https://laboratorio-de-ideas.netlify.app'
intro=P('README.md').read_text()
P('README.md').write_text(intro.split('## Material de consulta')[0].rstrip()+'\n\n## Material de consulta\n\n'+'\n'.join(f'- {n} · {v}' for n,v in refs.items())+'\n')
toc=body=''
md='# Norte Tecnológico · Diseño, contexto y agentes\n\n'
for n in nums:
 s=P(f'md/{n}.md').read_text().strip()
 title=s.splitlines()[0][2:]
 path=f'/libro.html#capitulo-{n}' if n<28 else f'/volumen-3#capitulo-{n}'
 secs=round(P(f'revision/{n}.mp3').stat().st_size/5000)
 toc+=f'<a href="#a{n}"><b>{n:02}</b><span>{esc(title)}</span><small>{secs//60}:{secs%60:02}</small></a>'
 body+=f'<section id="a{n}"><a href="{path}">← Capítulo {n} · Volumen {("I" if n<13 else "II" if n<28 else "III")}</a><h2>{esc(title)}</h2><audio controls preload="none" aria-label="Escuchar ampliación {n}" src="/profundizar/{n}.mp3"></audio><a href="/profundizar/{n}.mp3" download>Descargar pista</a><img alt="Mapa del capítulo {n}. {esc(title)}" src="/profundizar/{n}.svg">'+html(s.partition('\n')[2]+'\n\nLecturas · '+refs[n])+'<a href="#guia">Índice ↑</a></section>'
 md+=f'\n## {n} · {title}\n\n[Escuchar]({url}/profundizar/{n}.mp3) · [Capítulo base]({url}{path})\n\n![Mapa](mapas/{n}.svg)\n\n'+s.partition('\n')[2].replace('\n## ','\n### ')+'\n\n'+refs[n]+'\n'
P('lecturas.md').write_text(md)
intro=html(intro[intro.index('## Programas'):]).replace('src="mapas/','src="/profundizar/').replace('href="../','href="https://github.com/saulwolfdev/laboratorio-de-ideas/blob/main/').replace('href="md/','href="https://github.com/saulwolfdev/laboratorio-de-ideas/blob/main/ampliaciones/md/')
P('contenido.html').write_text('''<div id="guia"><small>NORTE TECNOLÓGICO / VOLÚMENES I · II · III</small><h1>Diseño, contexto y agentes</h1>
<p>Nueve lecturas complementarias para los 70 capítulos. Si venís de frontend, empezá por el <a href="#a46">entorno de trabajo</a> y el <a href="#a47">cambio de carrito</a>. Para estudiar la arquitectura, seguí el orden del índice.</p>
<p><a href="/profundizar/continuo.mp3" download>Descargar audio continuo ↓</a> · <a href="#auditoria">Auditoría de los 70 capítulos</a> · <a href="/profundizar/laboratorio.zip" download>Ejecutar con Node ↓</a></p>
<p>Voz sintética masculina. Los ejemplos de código y gráficos se consultan en pantalla. Descomprimí el laboratorio y ejecutá <code>node --test laboratorio.test.mjs</code> con Node 22 y sin claves.</p><div class="lista-a">'''+toc+'</div></div>'+body+'<section id="auditoria"><h2>Auditoría y fuentes</h2><p>La tabla identifica una sección existente por capítulo y la ampliación que le corresponde. Las letras indican afinidad curricular, sin implicar equivalencia académica.</p>'+intro+'</section>')
p=P('contenido.html')
s=p.read_text()
for f in P('mapas').glob('*.svg'):
 w,h=re.search('viewBox="0(?:.00)? 0(?:.00)? ([.0-9]+) ([.0-9]+)"',f.read_text()).groups()
 s=s.replace('src="/profundizar/'+f.name+'"','style="aspect-ratio:'+w+'/'+h+'" src="/profundizar/'+f.name+'"')
p.write_text(s+'<script>document.addEventListener("play",e=>{if(e.target.tagName==="AUDIO")for(const a of document.querySelectorAll("audio"))if(a!==e.target)a.pause()},true)</script>')
