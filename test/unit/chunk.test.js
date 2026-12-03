// Unit tests for chunk (COMP.SE.200 Part 2, task C7).
//
// The cases CH-01 to CH-11 follow the design table for chunk in the test
// report appendix:
//   A. CH-01 to CH-04: scenario cases, search results shown page by page in S1.
//      CH-01 and CH-02 use the two JSDoc examples of chunk.js as written.
//   B. CH-05 and CH-06: code-structure cases. CH-05 reaches the null check on
//      chunk.js:24, and CH-06 is the only case where the condition size < 1 on
//      chunk.js:25 is true.
//   C. CH-07 to CH-11: boundary and robustness cases. They cover the chunk
//      boundaries of Part 1 section 4.1 (size 0 is CH-06, size 1 is the default
//      in CH-08, size equal to the length is CH-07, size larger than the length
//      is CH-03), a decimal and a numeric-string size that toInteger converts,
//      and an undefined array.
//
// No stub is used: slice.js and toInteger.js, which chunk.js imports, are real
// (Part 1 section 3.1.1). Expected results come from the JSDoc of chunk.js, and
// for CH-09 and CH-10 also from the JSDoc of toInteger.js. The JSDoc does not
// cover a null or undefined array or a size of 0; for CH-05, CH-06 and CH-11
// the expected result [] was derived in the design review.
// A case that fails reports a defect in the library. It is not changed and not
// skipped.
// Every case except CH-05 and CH-11 also checks that the input array is not
// modified (Part 1 section 4.1).
import { expect } from 'chai'
import chunk from '../../src/chunk.js'

// Test data from the design table. Each test builds its own copy, so the
// tests share no state. Each array stands for the products of one search.
const makeAbcd = () => ['a', 'b', 'c', 'd'] // array of the JSDoc examples
const makeThree = () => ['Rye bread', 'Honey', 'Oat bread']
const makeFour = () => ['Rye bread', 'Honey', 'Oat bread', 'Butter']

// Calls chunk and checks that the array is the same before and after the call.
const chunkAndCheckUnchanged = (array, ...rest) => {
  const before = structuredClone(array)
  const result = chunk(array, ...rest)
  expect(array).to.deep.equal(before)
  return result
}

describe('chunk: scenario cases from the test design (CH-01 to CH-04)', () => {
  it("CH-01-evenPages: chunk(['a', 'b', 'c', 'd'], 2) returns [['a', 'b'], ['c', 'd']]", () => {
    expect(chunkAndCheckUnchanged(makeAbcd(), 2)).to.deep.equal([['a', 'b'], ['c', 'd']])
  })

  it("CH-02-lastPagePartial: chunk(['a', 'b', 'c', 'd'], 3) returns [['a', 'b', 'c'], ['d']]", () => {
    expect(chunkAndCheckUnchanged(makeAbcd(), 3)).to.deep.equal([['a', 'b', 'c'], ['d']])
  })

  it("CH-03-fewerThanOnePage: chunk(three, 10) returns [['Rye bread', 'Honey', 'Oat bread']]", () => {
    expect(chunkAndCheckUnchanged(makeThree(), 10)).to.deep.equal([['Rye bread', 'Honey', 'Oat bread']])
  })

  it('CH-04-emptyResults: chunk([], 2) returns []', () => {
    expect(chunkAndCheckUnchanged([], 2)).to.deep.equal([])
  })
})

describe('chunk: code-structure cases from the test design (CH-05 to CH-06)', () => {
  it('CH-05-nullArray: chunk(null, 2) returns []', () => {
    expect(chunk(null, 2)).to.deep.equal([])
  })

  it('CH-06-zeroSize: chunk(four, 0) returns []', () => {
    expect(chunkAndCheckUnchanged(makeFour(), 0)).to.deep.equal([])
  })
})

describe('chunk: boundary and robustness cases from the test design (CH-07 to CH-11)', () => {
  it("CH-07-sizeEqualsLength: chunk(three, 3) returns [['Rye bread', 'Honey', 'Oat bread']]", () => {
    expect(chunkAndCheckUnchanged(makeThree(), 3)).to.deep.equal([['Rye bread', 'Honey', 'Oat bread']])
  })

  it("CH-08-defaultSize: chunk(['Rye bread', 'Honey']) returns [['Rye bread'], ['Honey']]", () => {
    expect(chunkAndCheckUnchanged(['Rye bread', 'Honey'])).to.deep.equal([['Rye bread'], ['Honey']])
  })

  it("CH-09-decimalSize: chunk(four, 2.5) returns [['Rye bread', 'Honey'], ['Oat bread', 'Butter']]", () => {
    expect(chunkAndCheckUnchanged(makeFour(), 2.5)).to.deep.equal([['Rye bread', 'Honey'], ['Oat bread', 'Butter']])
  })

  it("CH-10-numericStringSize: chunk(four, '2') returns [['Rye bread', 'Honey'], ['Oat bread', 'Butter']]", () => {
    expect(chunkAndCheckUnchanged(makeFour(), '2')).to.deep.equal([['Rye bread', 'Honey'], ['Oat bread', 'Butter']])
  })

  it('CH-11-undefinedArray: chunk(undefined, 2) returns []', () => {
    expect(chunk(undefined, 2)).to.deep.equal([])
  })
})
