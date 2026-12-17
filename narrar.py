"""Voz masculina en español para el reproductor HTML y la descarga offline."""
import ctypes as C, os, re, sys, hashlib, shutil
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
import espeakng_loader as loader
import lameenc

destino = Path("dist/audio")
cache = Path(os.environ.get("NETLIFY_BUILD_BASE","."))/"cache"/"norte-voz"
def narrar(path):
    texto=path.read_text()
    archivo=destino/(path.stem+".mp3")
    clave=hashlib.sha256(Path(__file__).read_bytes()+texto.encode()).hexdigest()
    guardado=cache/(clave+'.mp3')
    if guardado.exists():
        shutil.copyfile(guardado,archivo)
        return path.stem
    eng=C.CDLL(loader.get_library_path())
    hz=eng.espeak_Initialize(2,100,str(Path(loader.get_data_path()).parent).encode(),0)
    assert hz>0
    assert eng.espeak_SetVoiceByName(b'es-419+m3')==0
    eng.espeak_SetParameter(1,168,0)
    cod=lameenc.Encoder()
    cod.silence()
    cod.set_in_sample_rate(hz)
    cod.set_channels(1)
    cod.set_bit_rate(32)
    cod.set_quality(8)
    pcm=bytearray()
    @C.CFUNCTYPE(C.c_int,C.c_void_p,C.c_int,C.c_void_p)
    def recibir(ptr,n,events):
        if ptr and n>0:pcm.extend(C.string_at(ptr,n*2))
        return 0
    eng.espeak_SetSynthCallback(recibir)
    for sigla,voz in {'UX':'u equis','UI':'u i','IA':'i a','LLM':'ele ele eme','MCP':'eme ce pe','BFF':'be efe efe','API':'a pe i','React':'Ríact','TypeScript':'Táip script','JavaScript':'Yava script','JSON':'Yéison','MongoDB':'Mongo de be','Figma':'Figma','GitHub':'Guit jab','HTML':'hache te eme ele','CSS':'ce ese ese','Next.js':'Next ye ese','Node.js':'Noud ye ese'}.items():
        texto=re.sub(r'\b'+re.escape(sigla)+r'\b',voz,texto)
    with archivo.open('wb') as f:
        for line in texto.splitlines():
            if not line.strip():continue
            b=line.strip().encode()
            assert eng.espeak_Synth(b,len(b)+1,0,1,0,1,None,None)==0
            f.write(cod.encode(bytes(pcm)))
            pcm.clear()
        f.write(cod.flush())
    eng.espeak_Terminate()
    assert archivo.stat().st_size>len(texto.split())*300
    temp=guardado.with_suffix('.tmp')
    shutil.copyfile(archivo,temp)
    temp.replace(guardado)
    return path.stem

if __name__=='__main__':
    destino.mkdir(parents=True,exist_ok=True)
    cache.mkdir(parents=True,exist_ok=True)
    files=sorted(Path("dist/escucha").glob("*.txt"))
    if sys.argv[1:]:files=[p for p in files if p.stem in sys.argv[1:]]
    with ProcessPoolExecutor(max_workers=3) as pool:
        for i in pool.map(narrar,files):print("MP3",i,flush=True)
