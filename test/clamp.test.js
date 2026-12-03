import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import clamp from '../src/clamp.js'

describe('clamp', () => {
  it('returns a number within the bounds unchanged', () => {
    assert.equal(clamp(3, -5, 5), 3)
  })

  it('returns the lower bound when the number is below it', () => {
    assert.equal(clamp(-10, -5, 5), -5)
  })

  it('returns the upper bound when the number is above it', () => {
    assert.equal(clamp(10, -5, 5), 5)
  })

  it('accepts a number equal to the lower bound', () => {
    assert.equal(clamp(-5, -5, 5), -5)
  })

  it('accepts a number equal to the upper bound', () => {
    assert.equal(clamp(5, -5, 5), 5)
  })

  it('works with decimal values', () => {
    assert.equal(clamp(2.5, 1.5, 3.5), 2.5)
  })

  it('works when both bounds are equal', () => {
    assert.equal(clamp(10, 4, 4), 4)
  })

  it('converts numeric strings to numbers', () => {
    assert.equal(clamp('3', '1', '5'), 3)
  })

  it('returns NaN when the input number is NaN', () => {
    assert.ok(Number.isNaN(clamp(NaN, -5, 5)))
  })
})