import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import add from '../src/add.js'

describe('add', () => {
  it('adds two positive numbers', () => {
    assert.equal(add(6, 4), 10)
  })

  it('adds negative numbers', () => {
    assert.equal(add(-6, -4), -10)
  })

  it('adds positive and negative numbers', () => {
    assert.equal(add(10, -4), 6)
  })

  it('adds decimal numbers', () => {
    assert.equal(add(1.5, 2.5), 4)
  })

  it('concatenates strings when either argument is a string', () => {
    assert.equal(add('6', '4'), '64');
    assert.equal(add('6', 4), '64');
  });

  it('treats null as zero', () => {
    assert.equal(add(null, 5), 5)
  })

  it('treats undefined as zero', () => {
    assert.equal(add(undefined, 5), 5)
  })

  it('adds zero correctly', () => {
    assert.equal(add(0, 5), 5)
    assert.equal(add(5, 0), 5)
  })

  it('returns zero when called without arguments', () => {
    assert.equal(add(), 0)
  })

  it('handles Infinity', () => {
    assert.equal(add(Infinity, 5), Infinity)
  })

  it('returns NaN when adding NaN', () => {
    assert.ok(Number.isNaN(add(NaN, 5)))
  })
})