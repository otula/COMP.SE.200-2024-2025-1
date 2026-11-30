import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import words from '../src/words.js'

describe('words', () => {
  it('splits a string into words', () => {
    assert.deepEqual(words('fred, barney, & pebbles'), ['fred', 'barney', 'pebbles'])
  })

  it('splits using a custom pattern', () => {
    assert.deepEqual(words('fred, barney, & pebbles', /[^, ]+/g), ['fred', 'barney', '&', 'pebbles'])
  })

  it('splits camel case words', () => {
    assert.deepEqual(words('fooBar'), ['foo', 'Bar'])
  })

  it('splits words separated by dashes and underscores', () => {
    assert.deepEqual(words('foo-bar_baz'), ['foo', 'bar', 'baz'])
  })

  it('splits upper case acronyms followed by words', () => {
    assert.deepEqual(words('XMLHttp'), ['XML', 'Http'])
  })

  it('returns an empty array for an empty string', () => {
    assert.deepEqual(words(''), [])
  })

  it('returns an empty array for a string without words', () => {
    assert.deepEqual(words('-- __ !!'), [])
  })

  it('returns an empty array when the pattern does not match', () => {
    assert.deepEqual(words('abc', /\d+/g), [])
  })

  it('splits words containing non-ASCII letters', () => {
    assert.deepEqual(words('café olé'), ['café', 'olé'])
  })
})
