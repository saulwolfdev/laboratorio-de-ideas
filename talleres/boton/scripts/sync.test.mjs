import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

test('consulta, compara, escribe y conserva el último CSS válido', t => {
  const cwd = mkdtempSync(join(tmpdir(),'btn-'))
  t.after(() => rmSync(cwd,{recursive:true,force:true}))
  mkdirSync(join(cwd,'ui'))
  const mock = join(cwd,'fixture.mjs')
  const source = pathToFileURL(resolve('design/figma.demo.json')).href
  writeFileSync(mock,`
    import data from '${source}' with {type:'json'}
    globalThis.fetch = async (url,init) => {
      if (url !== 'https://api.figma.com/v1/files/demo/variables/local' ||
          init.headers['X-Figma-Token'] !== 'test') throw Error('Contrato inesperado')
      return Response.json(data,{status:Number(process.env.STATUS)})
    }
  `)
  function run(status,...args) {
    return spawnSync(process.execPath,['--import',pathToFileURL(mock).href,resolve('scripts/sync.mjs'),...args],{
      cwd, env:{...process.env,STATUS:String(status),FIGMA_FILE_KEY:'demo',FIGMA_TOKEN:'test',FIGMA_MODE:'Light'}
    })
  }
  const css = join(cwd,'ui/tokens.generated.css')
  writeFileSync(css,'anterior')
  assert.equal(run(200,'--check').status,1)
  assert.equal(readFileSync(css,'utf8'),'anterior')
  assert.equal(run(200).status,0)
  const good = readFileSync(css,'utf8')
  assert.match(good,/--btn-md-padding/)
  assert.equal(run(200,'--check').status,0)
  assert.equal(run(403).status,1)
  assert.equal(readFileSync(css,'utf8'),good)
})
