import { test } from 'node:test'
import assert from 'node:assert/strict'
import { anchor, lessons, modules, order, lessonModule, nextInOrder } from '../src/lessons.js'

test('elke les staat precies één keer in het leerpad', () => {
  assert.equal(order.length, lessons.length)
  assert.deepEqual(
    [...order].sort((a, b) => a - b),
    lessons.map((l) => l.id),
  )
  for (const id of order) assert.ok(modules.includes(lessonModule(id)))
  assert.equal(nextInOrder(order.at(-1)), undefined)
})

test('een route scrolt naar de gekozen module of naar boven', () => {
  for (const m of modules) assert.equal(anchor('lessen/' + m.id), 'module-' + m.id)
  assert.equal(anchor('vragen'), 'vragen')
  assert.equal(anchor('pakketten'), 'pakketten')
  assert.equal(anchor('lessen'), null)
  assert.equal(anchor('lessen/bestaat-niet'), null)
  assert.equal(anchor('les/voorrang'), null)
  assert.equal(anchor('home'), null)
})
