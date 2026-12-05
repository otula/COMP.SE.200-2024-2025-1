import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import chunk from '../src/chunk.js'

describe('chunk', () => {
  it('splits an array into chunks of the specified size', () => {
    assert.deepEqual(chunk([1, 2, 3, 4, 5, 6], 2), [
      [1, 2],
      [3, 4],
      [5, 6]
    ])
  })

  it('creates a final smaller chunk when necessary', () => {
    assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [
      [1, 2],
      [3, 4],
      [5]
    ])
  })

  it('returns the original elements in one chunk when size exceeds length', () => {
    assert.deepEqual(chunk([1, 2, 3], 5), [[1, 2, 3]])
  })

  it('returns individual elements when size is one', () => {
    assert.deepEqual(chunk([1, 2, 3], 1), [
      [1],
      [2],
      [3]
    ])
  })

  it('returns an empty array for empty input', () => {
    assert.deepEqual(chunk([], 2), [])
  })

  it('returns an empty array for null input', () => {
    assert.deepEqual(chunk(null, 2), [])
  })

  it('returns an empty array when size is zero', () => {
    assert.deepEqual(chunk([1, 2, 3], 0), [])
  })

  it('accepts a numeric string as chunk size', () => {
    assert.deepEqual(chunk([1, 2, 3, 4], '2'), [
      [1, 2],
      [3, 4]
    ])
  })

  it('uses a default chunk size of one', () => {
    assert.deepEqual(chunk([1, 2, 3]), [
      [1],
      [2],
      [3]
    ])
  })
})