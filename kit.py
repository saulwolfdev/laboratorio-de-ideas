from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
with ZipFile('dist/labs/kit.zip','w',ZIP_DEFLATED) as kit:
 for f in sorted(Path('labs').rglob('*')):
  if f.is_file() and not {'node_modules','dist','.git'}.intersection(f.parts) and f.suffix in {'.ts','.tsx','.mjs','.css','.md','.json','.html','.js'}:
   kit.write(f,f.relative_to('labs'))

from shutil import copyfile
out = Path('dist/roadmap')
out.mkdir(parents=True, exist_ok=True)
for name in ('boton','rest','bff','rag','mcp'):
 root = Path('talleres') / name
 with ZipFile(out / (name+'.zip'), 'w', ZIP_DEFLATED) as archive:
  for path in sorted(root.rglob('*')):
   if {'node_modules','.git','.next','storybook-static','dist'}.intersection(path.parts):
    continue
   if path.is_symlink() or not path.is_file() or path.name.startswith('.env') or path.name=='next-env.d.ts':
    continue
   if path.suffix in {'.ts','.tsx','.mjs','.css','.md','.json','.html'} or path.name in {'.gitignore','storybook.lock'}:
    archive.write(path,path.relative_to(root))
for name in ('tokens.generated.css','button.css'):
 copyfile(Path('talleres/boton/ui') / name, out / name)
