import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import get from '../src/get.js'

describe('get', () => {
  const object = {
    a: [
      { b: { c: 3 } },
      { b: { c: 5 } }
    ],
    name: 'Alex',
    active: false,
    count: 0,
    empty: null
  }

  it('gets a top-level property', () => {
    assert.equal(get(object, 'name'), 'Alex')
  })

  it('gets a deeply nested property using a string path', () => {
    assert.equal(get(object, 'a[0].b.c'), 3)
  })

  it('gets a nested property using an array path', () => {
    assert.equal(get(object, ['a', '1', 'b', 'c']), 5)
  })

  it('returns the default value for a missing property', () => {
    assert.equal(get(object, 'missing', 'default'), 'default')
  })

  it('returns the default value for an undefined property', () => {
    assert.equal(get({ a: undefined }, 'a', 'default'), 'default')
  })

  it('does not replace null with the default value', () => {
    assert.equal(get(object, 'empty', 'default'), null)
  })

  it('preserves false and zero values', () => {
    assert.equal(get(object, 'active', true), false)
    assert.equal(get(object, 'count', 10), 0)
  })

  it('returns the default value when the object is null', () => {
    assert.equal(get(null, 'a.b', 'default'), 'default')
  })

  it('returns the default value when the object is undefined', () => {
    assert.equal(get(undefined, 'a.b', 'default'), 'default')
  })

  it('returns undefined when no default value is provided', () => {
    assert.equal(get(object, 'missing'), undefined)
  })
})