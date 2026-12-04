import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import filter from '../src/filter.js'

describe('filter', () => {
  it('returns elements that satisfy the predicate', () => {
    assert.deepEqual(filter([1, 2, 3, 4], n => n % 2 === 0), [2, 4])
  })

  it('returns an empty array when no elements match', () => {
    assert.deepEqual(filter([1, 3, 5], n => n % 2 === 0), [])
  })

  it('returns an empty array for an empty input', () => {
    assert.deepEqual(filter([], () => true), [])
  })

  it('passes value, index, and array to the predicate', () => {
    const values = [10, 20, 30]
    const received = []

    filter(values, (value, index, array) => {
      received.push({ value, index, sameArray: array === values })
      return true
    })

    assert.deepEqual(received, [
      { value: 10, index: 0, sameArray: true },
      { value: 20, index: 1, sameArray: true },
      { value: 30, index: 2, sameArray: true }
    ])
  })

  it('returns a new array without modifying the original', () => {
    const original = [1, 2, 3]
    const result = filter(original, n => n > 1)

    assert.deepEqual(result, [2, 3])
    assert.notEqual(result, original)
    assert.deepEqual(original, [1, 2, 3])
  })

  it('returns all elements when the predicate is always true', () => {
    assert.deepEqual(filter([1, 2, 3], () => true), [1, 2, 3])
  })

  it('handles null input as an empty array', () => {
    assert.deepEqual(filter(null, () => true), [])
  })
})