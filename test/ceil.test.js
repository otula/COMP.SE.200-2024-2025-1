import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import ceil from '../src/ceil.js'

describe('ceil', () => {
  it('rounds up to an integer by default', () => {
    assert.equal(ceil(4.006), 5)
  })

  it('rounds up to a positive precision', () => {
    assert.equal(ceil(6.004, 2), 6.01)
  })

  it('rounds up to a negative precision', () => {
    assert.equal(ceil(6040, -2), 6100)
  })

  it('avoids floating-point errors when shifting by precision', () => {
    assert.equal(ceil(1.005, 2), 1.01)
    assert.equal(ceil(19.991, 2), 20)
  })

  it('handles numbers written in exponent notation', () => {
    assert.equal(ceil(1.23e-5, 6), 0.000013)
  })

  it('accepts a numeric string precision', () => {
    assert.equal(ceil(6.004, '2'), 6.01)
  })

  it('computes page counts', () => {
    assert.equal(ceil(41 / 20), 3)
    assert.equal(ceil(40 / 20), 2)
  })

  it('returns integers unchanged', () => {
    assert.equal(ceil(4), 4)
    assert.equal(ceil(4, 2), 4)
  })

  it('rounds negative numbers towards zero', () => {
    assert.equal(ceil(-4.5), -4)
    assert.equal(ceil(-6.004, 2), -6)
  })

  it('treats a precision of 0 and null as the default', () => {
    assert.equal(ceil(4.1, 0), 5)
    assert.equal(ceil(4.1, null), 5)
  })

  it('clamps very large precision values', () => {
    assert.equal(ceil(1.5, 400), 1.5)
  })

  it('returns NaN for NaN', () => {
    assert.ok(Number.isNaN(ceil(NaN)))
  })
})
