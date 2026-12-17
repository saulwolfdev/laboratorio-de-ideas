import onnxruntime as rt, time, wave
from piper_tts import PiperVoice,SynthesisConfig
orig=rt.SessionOptions
def opts():
 s=orig()
 s.intra_op_num_threads=1
 s.inter_op_num_threads=1
 return s
rt.SessionOptions=opts
from pathlib import Path
import hashlib
model=Path('modelos/es_ES-davefx-medium.onnx')
for ruta,huella in [(model,'d2c9224e122321aac3c33343957fff4d0f465226cb74c66b0f520ca3f8c0dd07'),(Path(str(model)+'.json'),'7d82d069eccca0f87963bd23c33166fe1ef6d24a6b231543931bfe692397f256')]:
 if hashlib.sha256(ruta.read_bytes()).hexdigest()!=huella:raise ValueError('Versión de voz inesperada')
v=PiperVoice.load(str(model))

import re,sys,os,subprocess,concurrent.futures as cf
from pathlib import Path
cfg=SynthesisConfig(length_scale=1.0,sentence_silence=.14,volume=.88)
palabras={'UX':'u equis','UI':'u i','IA':'inteligencia artificial','LLM':'ele ele eme','MCP':'eme ce pe','BFF':'be efe efe','API':'api','APIs':'apis','React':'Ríact','TypeScript':'Táip script','JavaScript':'Yava script','JSON':'Yéison','MongoDB':'Mongo de be','GitHub':'Guit jab','HTML':'hache te eme ele','CSS':'ce ese ese','Next.js':'Next ye ese','Node.js':'Nóud ye ese','Node':'Nóud','HTTP':'hache te te pe','UTF':'u te efe','Claude':'Clod','ChatGPT':'Chat ge pe te','SQL':'ese cu ele','OpenAI':'Óupen ei ái','frontend':'front end','backend':'back end','RAG':'rag','webhooks':'web juks','webhook':'web juk','n8n':'ene ocho ene','prompt':'prómt','prompts':'prómts','Turing':'Tiúring','Storybook':'Stóri buk','Tailwind':'Téil wind','Express':'Exprés','embeddings':'embédings','embedding':'embéding','PostgreSQL':'Póstgres cú ele','tokens':'tókens','token':'tóken','fetch':'fech','URL':'u erre ele','SDK':'ese de ka','Figma':'Figma','Design System':'disáin sístem','A2A':'a dos a','Vercel':'Vercél','LLMs':'ele ele emes','AI':'ei ái'}
pat=re.compile(r'\b('+'|'.join(map(re.escape,palabras))+r')\b',re.I)
lookup={k.lower():v for k,v in palabras.items()}
def preparar(line):
 line=re.sub(r'https?://\S+','la dirección del ejemplo',line)
 line=re.sub(r'^Capítulo ([IVX]+)\.',lambda m:'Capítulo '+str('I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI XXII XXIII XXIV XXV XXVI XXVII'.split().index(m[1])+1)+'.',line)
 line=pat.sub(lambda m:lookup[m[1].lower()],line)
 line=line.replace('·',', ').replace('«','').replace('»','').replace('→',', luego ').strip()
 if line and line[-1] not in '.?!…':line+='.'
 return line
def render(p):
 dest=Path('audio-neuronal')/(p.stem+'.mp3')
 if dest.exists():return
 tmp=dest.with_suffix('.wav')
 start=time.time()
 with wave.open(str(tmp),'wb') as f:
  f.setparams((1,2,22050,0,'NONE','not compressed'))
  for line in p.read_text().splitlines():
   if not line.strip():continue
   for chunk in v.synthesize(preparar(line),syn_config=cfg):
    f.writeframes(chunk.audio_int16_bytes)
    f.writeframes(bytes(6400))
   f.writeframes(bytes(11500))
  duration=f.getnframes()/22050
 assert duration>len(p.read_text().split())*.17
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(tmp),'-ac','1','-ar','22050','-b:a','40k','-write_xing','0','-map_metadata','-1','-id3v2_version','0',str(dest.with_suffix('.tmp.mp3'))],check=True)
 dest.with_suffix('.tmp.mp3').replace(dest)
 tmp.unlink()
 print(p.stem,round(duration),round(time.time()-start),flush=True)
if __name__=='__main__':
 import multiprocessing
 files=sorted(Path('introduccion-a-la-ia/escucha').glob('*.txt'))
 with cf.ProcessPoolExecutor(max_workers=min(8,os.cpu_count() or 1),mp_context=multiprocessing.get_context("fork")) as pool:
  Path('audio-neuronal').mkdir(exist_ok=True)
  for _ in pool.map(render,files):pass
