import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import upperFirst from '../src/upperFirst.js'

describe('upperFirst', () => {
  it('converts the first character to upper case', () => {
    assert.equal(upperFirst('fred'), 'Fred')
  })

  it('leaves an upper case string unchanged', () => {
    assert.equal(upperFirst('FRED'), 'FRED')
  })

  it('does not change the remaining characters', () => {
    assert.equal(upperFirst('fRED'), 'FRED')
    assert.equal(upperFirst('hello world'), 'Hello world')
  })

  it('handles a single character', () => {
    assert.equal(upperFirst('a'), 'A')
  })

  it('handles non-ASCII characters', () => {
    assert.equal(upperFirst('éclair'), 'Éclair')
  })

  it('keeps an astral first character intact', () => {
    assert.equal(upperFirst('\u{1F600}abc'), '\u{1F600}abc')
  })

  it('returns an empty string for empty, null, or undefined input', () => {
    assert.equal(upperFirst(''), '')
    assert.equal(upperFirst(null), '')
    assert.equal(upperFirst(undefined), '')
  })
})
