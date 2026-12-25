import test from 'node:test'
import assert from 'node:assert/strict'
import { route } from './logic.mjs'
test('inyecta sólo la fuente útil y evita generar sin contexto',async () => {
  let count = 0
  const model = async prompt => {
    count++
    assert.match(prompt,/16 píxeles/)
    assert.doesNotMatch(prompt,/anillo/)
    return '16 píxeles [B1]'
  }
  assert.equal((await route('padding',model))[1].respuesta,'16 píxeles [B1]')
  await route('astronomía',model)
  assert.equal(count,1)
})
