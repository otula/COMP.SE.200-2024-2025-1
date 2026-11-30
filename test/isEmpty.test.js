import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import isEmpty from '../src/isEmpty.js'

describe('isEmpty', () => {
  it('returns true for null and undefined', () => {
    assert.equal(isEmpty(null), true)
    assert.equal(isEmpty(undefined), true)
  })

  it('returns true for booleans and numbers', () => {
    assert.equal(isEmpty(true), true)
    assert.equal(isEmpty(1), true)
  })

  it('checks the length of arrays', () => {
    assert.equal(isEmpty([]), true)
    assert.equal(isEmpty([1, 2, 3]), false)
  })

  it('checks the length of strings', () => {
    assert.equal(isEmpty(''), true)
    assert.equal(isEmpty('abc'), false)
  })

  it('checks own enumerable keys of objects', () => {
    assert.equal(isEmpty({}), true)
    assert.equal(isEmpty({ a: 1 }), false)
  })

  it('ignores inherited properties', () => {
    function Foo() {}
    Foo.prototype.a = 1
    assert.equal(isEmpty(new Foo()), true)
  })

  it('treats a prototype object without own keys as empty', () => {
    function Foo() {}
    assert.equal(isEmpty(Foo.prototype), true)
    Foo.prototype.a = 1
    assert.equal(isEmpty(Foo.prototype), false)
  })

  it('checks the size of maps and sets', () => {
    assert.equal(isEmpty(new Map()), true)
    assert.equal(isEmpty(new Map([['a', 1]])), false)
    assert.equal(isEmpty(new Set()), true)
    assert.equal(isEmpty(new Set([1])), false)
  })

  it('checks the length of arguments objects', () => {
    assert.equal(isEmpty((function () { return arguments })()), true)
    assert.equal(isEmpty((function () { return arguments })(1)), false)
  })

  it('checks the length of typed arrays and buffers', () => {
    assert.equal(isEmpty(new Uint8Array(0)), true)
    assert.equal(isEmpty(new Uint8Array(2)), false)
    assert.equal(isEmpty(Buffer.alloc(0)), true)
    assert.equal(isEmpty(Buffer.alloc(2)), false)
  })

  it('checks the length of splice-capable array-like objects', () => {
    assert.equal(isEmpty({ length: 0, splice: Array.prototype.splice }), true)
    assert.equal(isEmpty({ 0: 'a', length: 1, splice: Array.prototype.splice }), false)
  })
})
