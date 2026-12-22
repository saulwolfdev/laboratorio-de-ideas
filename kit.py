from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
with ZipFile('dist/labs/kit.zip','w',ZIP_DEFLATED) as kit:
 for f in sorted(Path('labs').rglob('*')):
  if f.is_file() and not {'node_modules','dist','.git'}.intersection(f.parts) and f.suffix in {'.ts','.tsx','.mjs','.css','.md','.json','.html','.js'}:
   kit.write(f,f.relative_to('labs'))
