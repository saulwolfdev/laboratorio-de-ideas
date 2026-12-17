"""Ejecutar desde volumen-3 con Python 3 y Pandoc 3 después de editar los capítulos."""
from pathlib import Path
import subprocess,re,zipfile
base=Path('html')
base.mkdir(exist_ok=True)
for p in sorted(Path('md').glob('*.md')):
 if not p.stem.isnumeric():continue
 t=p.read_text()
 assert t.startswith('# Capítulo '+p.stem+'.'),p
 t=t.partition('\n')[2]
 out=subprocess.check_output(['pandoc','-f','gfm-raw_html','-t','html5','--wrap=none','--no-highlight','--shift-heading-level-by=1','--id-prefix','v'+p.stem+'-'],input=t.encode()).decode()
 assert not re.search(r'<(script|iframe|form|style)\b',out),p
 (base/(p.stem+'.html')).write_text(out)
with zipfile.ZipFile('gira-kit.zip','w',zipfile.ZIP_DEFLATED) as z:
 for p in sorted(Path('kit').rglob('*')):
  if any(s in p.parts for s in ['node_modules','dist','storybook-static','.git']):continue
  if p.is_file() and not p.name.startswith('.env'):z.write(p)
