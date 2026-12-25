import test from 'node:test'
import assert from 'node:assert/strict'
import { compile } from './tokens.mjs'
import data from '../design/figma.demo.json' with { type: 'json' }
test('el mismo diseño da el mismo CSS y sólo cambia la línea editada', () => {
  const copy = structuredClone(data)
  copy.meta.variables.v0.valuesByMode.light = 12
  assert.equal(compile(copy), compile(data,'Light').replace('gap: 8px','gap: 12px'))
})
test('rechaza faltantes, modos inexistentes y ciclos', () => {
  const copy = structuredClone(data)
  copy.meta.variables.v0.valuesByMode.light = { type:'VARIABLE_ALIAS', id:'v0' }
  assert.throws(() => compile(copy), /circular/)
  delete copy.meta.variables.v0
  assert.throws(() => compile(copy), /space/)
  assert.throws(() => compile(data,'Dark'), /Modo/)
})
