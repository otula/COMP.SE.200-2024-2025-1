// Unit tests for isEmpty (COMP.SE.200 Part 2, task C7).
//
// The cases follow the design table for isEmpty in the test report appendix.
// Part A (IE-01 to IE-10) are scenario cases: inputs that the store meets in
// S1-S3, such as search words, product names, prices, carts and responses.
// Part B (IE-11 to IE-13) are code-structure cases: they reach branches of
// isEmpty.js that part A does not reach (maps, sets and the array-like checks
// on lines 50-51).
// Part C (IE-14 to IE-17) are boundary and robustness cases in the style of
// the Part 1 toFinite design: length 1 next to length 0, the special value
// NaN, and a Boolean as an input of the wrong type.
// Part D (IE-18 and IE-19) are the JSDoc examples of isEmpty.js that the
// other parts do not use as written.
//
// No stub is used. The .internal helpers are assumed to work, and the other
// imported files (isArguments, isArrayLike, isBuffer, isTypedArray) are real.
// Expected results come from the JSDoc of isEmpty.js.
// IE-07, IE-09, IE-12 and IE-15 also check that the input is not modified
// (Part 1 section 4.1); the other inputs are primitive values or empty.
import { expect } from 'chai'
import isEmpty from '../../src/isEmpty.js'

// Calls isEmpty and checks that the input is the same before and after the call.
const isEmptyAndCheckUnchanged = (value) => {
  const before = structuredClone(value)
  const result = isEmpty(value)
  expect(value).to.deep.equal(before)
  return result
}

describe('isEmpty: scenario cases from the test design (IE-01 to IE-10) [real dependencies: isArguments, isArrayLike, isBuffer, isTypedArray]', () => {
  it('IE-01-nullValue: isEmpty(null) returns true', () => {
    expect(isEmpty(null)).to.equal(true)
  })

  it("IE-02-emptyString: isEmpty('') returns true", () => {
    expect(isEmpty('')).to.equal(true)
  })

  it("IE-03-textString: isEmpty('Rye bread') returns false", () => {
    expect(isEmpty('Rye bread')).to.equal(false)
  })

  it("IE-04-spacesString: isEmpty('   ') returns false", () => {
    expect(isEmpty('   ')).to.equal(false)
  })

  it('IE-05-priceNumber: isEmpty(12.5) returns true', () => {
    expect(isEmpty(12.5)).to.equal(true)
  })

  it('IE-06-emptyArray: isEmpty([]) returns true', () => {
    expect(isEmpty([])).to.equal(true)
  })

  it('IE-07-nonEmptyArray: isEmpty([1, 2, 3]) returns false', () => {
    expect(isEmptyAndCheckUnchanged([1, 2, 3])).to.equal(false)
  })

  it('IE-08-emptyObject: isEmpty({}) returns true', () => {
    expect(isEmpty({})).to.equal(true)
  })

  it('IE-09-nonEmptyObject: isEmpty({ a: 1 }) returns false', () => {
    expect(isEmptyAndCheckUnchanged({ a: 1 })).to.equal(false)
  })

  it('IE-10-undefinedValue: isEmpty(undefined) returns true', () => {
    expect(isEmpty(undefined)).to.equal(true)
  })
})

describe('isEmpty: code-structure cases from the test design (IE-11 to IE-13) [real dependencies: isArguments, isArrayLike, isBuffer, isTypedArray]', () => {
  it('IE-11-emptyMap: isEmpty(new Map()) returns true', () => {
    expect(isEmpty(new Map())).to.equal(true)
  })

  it('IE-12-nonEmptySet: isEmpty(new Set([1])) returns false', () => {
    expect(isEmptyAndCheckUnchanged(new Set([1]))).to.equal(false)
  })

  it('IE-13-emptyArguments: isEmpty(arguments object with no arguments) returns true', () => {
    // A regular function (not an arrow function) has its own arguments object.
    const emptyArguments = (function () { return arguments })()
    expect(isEmpty(emptyArguments)).to.equal(true)
  })
})

describe('isEmpty: boundary and robustness cases from the test design (IE-14 to IE-17) [real dependencies: isArguments, isArrayLike, isBuffer, isTypedArray]', () => {
  it("IE-14-singleCharacter: isEmpty('a') returns false", () => {
    expect(isEmpty('a')).to.equal(false)
  })

  it('IE-15-singleElementArray: isEmpty([0]) returns false', () => {
    expect(isEmptyAndCheckUnchanged([0])).to.equal(false)
  })

  it('IE-16-nanValue: isEmpty(NaN) returns true', () => {
    expect(isEmpty(NaN)).to.equal(true)
  })

  it('IE-17-booleanValue: isEmpty(true) returns true', () => {
    expect(isEmpty(true)).to.equal(true)
  })
})

describe('isEmpty: JSDoc examples from the test design (IE-18 and IE-19) [real dependencies: isArguments, isArrayLike, isBuffer, isTypedArray]', () => {
  it('IE-18-jsdocNumberExample: isEmpty(1) returns true', () => {
    expect(isEmpty(1)).to.equal(true)
  })

  it("IE-19-jsdocStringExample: isEmpty('abc') returns false", () => {
    expect(isEmpty('abc')).to.equal(false)
  })
})
