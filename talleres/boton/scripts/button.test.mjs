import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import contract from '../design/contract.json' with { type: 'json' }

const read = name => readFileSync(new URL('../ui/' + name, import.meta.url), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
const styles = read('button.css')
const tokens = read('tokens.generated.css')

test('cada token del contrato tiene una declaración y las referencias existen', () => {
  const expected = new Set(Object.keys(contract).map(name => '--btn-' + name.replaceAll('/', '-')))
  const declared = [...tokens.matchAll(/(--btn-[\w-]+)\s*:\s*[^;\s]+/g)].map(m => m[1])
  assert.equal(declared.length, new Set(declared).size, 'Token duplicado')
  assert.deepEqual(new Set(declared), expected)
  for (const [, name] of styles.matchAll(/var\(\s*(--btn-[\w-]+)/g)) {
    assert.ok(expected.has(name), 'Token desconocido ' + name)
  }
})

for (const size of ['sm', 'md', 'lg', 'xl']) {
  test('altura y padding corresponden al tamaño ' + size, () => {
    const rule = styles.split('.kit-btn.' + size)[1]?.split('}')[0]?.replace(/\s/g, '') ?? ''
    for (const [prop, token] of [['height','height'], ['pad','padding']]) {
      const binding = '--' + prop + ':var(--btn-' + size + '-' + token + ')'
      assert.ok(rule.includes(binding), 'Falta la vinculación ' + binding)
    }
  })
}
