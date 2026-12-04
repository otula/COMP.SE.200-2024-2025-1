import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import toNumber from '../src/toNumber.js'

describe('toNumber', () => {
  it('returns numbers unchanged', () => {
    assert.equal(toNumber(3.2), 3.2)
    assert.equal(toNumber(Number.MIN_VALUE), 5e-324)
    assert.equal(toNumber(Infinity), Infinity)
  })

  it('converts numeric strings', () => {
    assert.equal(toNumber('3.2'), 3.2)
    assert.equal(toNumber('-5'), -5)
  })

  it('trims whitespace from strings', () => {
    assert.equal(toNumber('  42  '), 42)
  })

  it('converts binary and octal strings', () => {
    assert.equal(toNumber('0b101'), 5)
    assert.equal(toNumber('0o17'), 15)
  })

  it('converts binary, octal, and hexadecimal prefixes case-insensitively', () => {
    assert.equal(toNumber('0B101'), 5)
    assert.equal(toNumber('0O17'), 15)
    assert.equal(toNumber('0X1F'), 31)
  })

  it('returns NaN for invalid binary and octal digits', () => {
    assert.ok(Number.isNaN(toNumber('0b102')))
    assert.ok(Number.isNaN(toNumber('0o78')))
  })

  it('trims tabs and newlines around binary strings', () => {
    assert.equal(toNumber('\t0b11\n'), 3)
  })

  it('converts hexadecimal strings', () => {
    assert.equal(toNumber('0x1f'), 31)
  })

  it('returns NaN for signed hexadecimal strings', () => {
    assert.ok(Number.isNaN(toNumber('-0x1f')))
    assert.ok(Number.isNaN(toNumber('+0x1f')))
  })

  it('returns NaN for non-numeric strings and symbols', () => {
    assert.ok(Number.isNaN(toNumber('abc')))
    assert.ok(Number.isNaN(toNumber(Symbol('a'))))
  })

  it('converts null, booleans, and empty string', () => {
    assert.equal(toNumber(null), 0)
    assert.equal(toNumber(true), 1)
    assert.equal(toNumber(false), 0)
    assert.equal(toNumber(''), 0)
  })

  it('returns NaN for undefined', () => {
    assert.ok(Number.isNaN(toNumber(undefined)))
  })

  it('uses valueOf of objects', () => {
    assert.equal(toNumber({ valueOf: () => 7 }), 7)
    assert.equal(toNumber(new Number(4)), 4)
  })

  it('uses the string form of objects whose valueOf is not a function', () => {
    assert.equal(toNumber({ valueOf: 'x', toString: () => '8' }), 8)
  })

  it('converts objects via their string form', () => {
    assert.equal(toNumber([]), 0)
    assert.equal(toNumber(['5']), 5)
    assert.ok(Number.isNaN(toNumber({})))
  })
})
