import test from 'node:test'
import assert from 'node:assert/strict'
import { retrieve } from './logic.mjs'

// Oráculo del ejercicio. Los hechos están etiquetados a mano para este corpus.
const supported = new Map([['B1', { padding: '16px' }]])
function check(answer, sources) {
  if (typeof answer.value !== 'string' || typeof answer.field !== 'string' ||
      typeof answer.source !== 'string') return 'formato inválido'
  if (!sources.some(doc => doc.id === answer.source)) return 'fuente ausente'
  const facts = supported.get(answer.source)
  return facts && Object.hasOwn(facts, answer.field) && facts[answer.field] === answer.value
    ? 'verificado' : 'sin respaldo'
}

test('misma fuente, preguntas distintas y diferente evidencia', () => {
  const padding = retrieve('¿Qué padding tiene el botón mediano?')
  const price = retrieve('¿Qué precio tiene el botón mediano?')
  assert.equal(padding[0].id,'B1')
  assert.match(padding[0].text,/padding horizontal de 16 píxeles/)
  assert.equal(price[0].id,'B1')
  assert.equal(check({ field:'padding', value:'16px', source:'B1' }, padding), 'verificado')
  assert.equal(check({ field:'precio', value:'$16', source:'B1' }, price), 'sin respaldo')
  assert.equal(check({ field:'padding', value:'18px', source:'B1' }, padding), 'sin respaldo')
  assert.equal(check({ field:'padding', value:'16px', source:'B2' }, padding), 'fuente ausente')
  assert.equal(check({ field:'padding', value:16, source:'B1' }, padding), 'formato inválido')
})
