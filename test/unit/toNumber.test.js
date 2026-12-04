// Unit tests for toNumber (COMP.SE.200 Part 2, task C7).
//
// The cases TN-01 to TN-22 follow the design table for toNumber in the test
// report appendix:
//   A. TN-01 to TN-08: scenario cases, price and quantity input in S1-S3.
//   B. TN-09 to TN-13: code-structure cases for branches that A does not reach.
//   C. TN-14 to TN-20: boundary and robustness cases in the style of the
//      toFinite design (Part 1 Appendix I).
//   D. TN-21 and TN-22: the JSDoc examples, used as written.
//
// No stub is used: toNumber.js imports isObject.js and isSymbol.js, which are
// simple type checks, and the real implementations run.
// Expected results come from the JSDoc of toNumber.js, from the JavaScript
// conversion Number(value), or, for TN-17 and TN-18, from the group's toFinite
// design (TF-16 and TF-17).
import { expect } from 'chai'
import toNumber from '../../src/toNumber.js'

describe('toNumber: scenario cases from the test design (TN-01 to TN-08) [real dependencies: isObject, isSymbol]', () => {
  it('TN-01-number: toNumber(12.5) returns 12.5', () => {
    expect(toNumber(12.5)).to.equal(12.5)
  })

  it("TN-02-priceString: toNumber('12.50') returns 12.5", () => {
    expect(toNumber('12.50')).to.equal(12.5)
  })

  it("TN-03-paddedString: toNumber(' 12.50 ') returns 12.5", () => {
    expect(toNumber(' 12.50 ')).to.equal(12.5)
  })

  it("TN-04-emptyString: toNumber('') returns 0", () => {
    expect(toNumber('')).to.equal(0)
  })

  it("TN-05-textString: toNumber('abc') returns NaN", () => {
    expect(toNumber('abc')).to.be.NaN
  })

  it('TN-06-nullValue: toNumber(null) returns 0', () => {
    expect(toNumber(null)).to.equal(0)
  })

  it('TN-07-undefinedValue: toNumber(undefined) returns NaN', () => {
    expect(toNumber(undefined)).to.be.NaN
  })

  it("TN-08-spacesString: toNumber('   ') returns 0", () => {
    expect(toNumber('   ')).to.equal(0)
  })
})

describe('toNumber: code-structure cases from the test design (TN-09 to TN-13) [real dependencies: isObject, isSymbol]', () => {
  it("TN-09-binaryString: toNumber('0b101') returns 5", () => {
    expect(toNumber('0b101')).to.equal(5)
  })

  it("TN-10-octalString: toNumber('0o17') returns 15", () => {
    expect(toNumber('0o17')).to.equal(15)
  })

  it("TN-11-signedHexString: toNumber('-0x1A') returns NaN", () => {
    expect(toNumber('-0x1A')).to.be.NaN
  })

  it("TN-12-objectValueOf: toNumber({ valueOf: () => '7' }) returns 7", () => {
    const input = { valueOf: () => '7' }
    expect(toNumber(input)).to.equal(7)
    // Part 1 section 4.1: the input object is not modified.
    expect(Object.keys(input)).to.deep.equal(['valueOf'])
    expect(input.valueOf()).to.equal('7')
  })

  it('TN-13-priceObject: toNumber({ amount: 12.5 }) returns NaN', () => {
    const input = { amount: 12.5 }
    expect(toNumber(input)).to.be.NaN
    // Part 1 section 4.1: the input object is not modified.
    expect(input).to.deep.equal({ amount: 12.5 })
  })
})

describe('toNumber: boundary and robustness cases from the test design (TN-14 to TN-20) [real dependencies: isObject, isSymbol]', () => {
  it('TN-14-minimumValue: toNumber(Number.MIN_VALUE) returns 5e-324', () => {
    expect(toNumber(Number.MIN_VALUE)).to.equal(5e-324)
  })

  it('TN-15-infinity: toNumber(Infinity) returns Infinity', () => {
    expect(toNumber(Infinity)).to.equal(Infinity)
  })

  it('TN-16-trueBoolean: toNumber(true) returns 1', () => {
    expect(toNumber(true)).to.equal(1)
  })

  it("TN-17-symbolValue: toNumber(Symbol('price')) returns NaN without an exception", () => {
    expect(toNumber(Symbol('price'))).to.be.NaN
  })

  it('TN-18-bigIntValue: toNumber(1n) throws TypeError', () => {
    expect(() => toNumber(1n)).to.throw(TypeError)
  })

  it('TN-19-NaNValue: toNumber(NaN) returns NaN', () => {
    expect(toNumber(NaN)).to.be.NaN
  })

  it("TN-20-overflowString: toNumber('1e309') returns Infinity", () => {
    expect(toNumber('1e309')).to.equal(Infinity)
  })
})

describe('toNumber: JSDoc examples used as written (TN-21 and TN-22) [real dependencies: isObject, isSymbol]', () => {
  it('TN-21-jsdocNumber: toNumber(3.2) returns 3.2', () => {
    expect(toNumber(3.2)).to.equal(3.2)
  })

  it("TN-22-jsdocNumericString: toNumber('3.2') returns 3.2", () => {
    expect(toNumber('3.2')).to.equal(3.2)
  })
})
