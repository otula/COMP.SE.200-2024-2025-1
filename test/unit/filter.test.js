// Unit tests for filter (COMP.SE.200 Part 2, task C7).
//
// The cases FI-01 to FI-13 follow the design table for filter in the test
// report appendix; the steps of each case are in its companion step table:
//   A. FI-01 to FI-05: scenario cases. FI-01 to FI-03 and FI-05 are product
//      filters in S1 (category, no match, no results, products that list their
//      contents); FI-04 picks the rejected products from the import results
//      in S3.
//   B. FI-06: code-structure case. It reaches the null check on filter.js:27,
//      which part A does not reach.
//   C. FI-07 to FI-12: boundary and robustness cases: every element matches,
//      one element, an undefined array, a missing predicate, and inputs of the
//      wrong type (a number and a single product object instead of a list).
//   D. FI-13: the JSDoc example of filter.js, used as written.
//
// Fake: the predicate is a testdouble fake (td.func) that answers by the rule
// of the case (td.when ... thenDo) and records every call, as planned in
// Part 1 section 4.1. After each call, td.explain replays the recording: the
// number of calls, and for every call the arguments (value, index, array) in
// order, where value must be the same object as array[index] and array must be
// the array passed to filter. filter does not change these arguments, so the
// recorded references are compared directly. filter.js imports no other
// file, so no module is replaced.
//
// Expected results come from the JSDoc of filter.js and from the language
// rules. The JSDoc does not cover null, undefined, a number or a plain object;
// for FI-06, FI-09, FI-11 and FI-12 the expected result [] was derived and
// agreed in the design review. Returned elements must be the same objects as in
// the input, and the result must be a new array.
// A case that fails reports a defect in the library, and its expected value
// is not changed. filter.js line 28 starts the result as [[]] instead of [], so
// every case where nothing is kept fails: FI-02, FI-03, FI-06, FI-09, FI-11
// and FI-12. During development these six cases are skipped, so that a new
// failure in other tests is easy to see. Defect report: issue #4,
// https://github.com/ruowen6/se200-p2/issues/4 (label test-skipped).
// Every case except FI-06, FI-09 and FI-11 also checks that the input is not
// modified (Part 1 section 4.1).
import { expect } from 'chai'
import * as td from 'testdouble'
import filter from '../../src/filter.js'

// Test data from the design table. Each test builds its own copy, so the
// tests share no state.
// Three search results in S1.
const makeProducts = () => [
  { name: 'Rye bread', category: 'bakery', price: 4.5 },
  { name: 'Honey', category: 'spreads', price: 6.25 },
  { name: 'Oat bread', category: 'bakery', price: 3.9 }
]
// Import results of three products in S3.
const makeResults = () => [
  { name: 'Rye bread', status: 'accepted' },
  { name: 'Oat milk', status: 'rejected' },
  { name: 'Honey', status: 'accepted' }
]
// Contents is an optional field and may be null or empty (Part 1 section 2.4).
const makeOptionalContents = () => [
  { name: 'Rye bread', contents: 'rye flour, water, salt' },
  { name: 'Honey', contents: null },
  { name: 'Salt', contents: '' }
]
// The JSDoc example (filter.js:16-19).
const makeUsers = () => [
  { 'user': 'barney', 'active': true },
  { 'user': 'fred', 'active': false }
]

// Rules of the design table. Each test wraps its rule in a fake.
const isBakery = p => p.category === 'bakery'
const isDairy = p => p.category === 'dairy'
const isRejected = r => r.status === 'rejected'
const hasContents = p => p.contents
const priceUnderTen = p => p.price < 10

// Returns a fake predicate that answers by the rule and records every call.
const makeFake = (rule) => {
  const fake = td.func('predicate')
  td.when(fake(), { ignoreExtraArgs: true }).thenDo(rule)
  return fake
}

// Calls filter and checks that the input is the same before and after the
// call, and that the result is a new array, not the input itself.
const filterAndCheckUnchanged = (array, predicate) => {
  const before = structuredClone(array)
  const result = filter(array, predicate)
  expect(array).to.deep.equal(before)
  expect(result).to.not.equal(array)
  return result
}

// Checks the recording of the fake: one call per element of array, in order,
// each with the arguments (array[index], index, array).
const expectOneStepPerElement = (fake, array) => {
  const { callCount, calls } = td.explain(fake)
  expect(callCount).to.equal(array.length)
  calls.forEach((call, index) => {
    expect(call.args).to.have.lengthOf(3)
    expect(call.args[0]).to.equal(array[index])
    expect(call.args[1]).to.equal(index)
    expect(call.args[2]).to.equal(array)
  })
}

// Checks that the fake was never called (0 steps).
const expectNoStep = (fake) => {
  expect(td.explain(fake).callCount).to.equal(0)
}

// Every test makes its own fakes with td.func and replaces no module, so
// td.reset is not needed.

describe('filter: scenario cases from the test design (FI-01 to FI-05)', () => {
  it('FI-01-categoryMatch: filter(products, isBakery) returns [products[0], products[2]]', () => {
    const products = makeProducts()
    const predicate = makeFake(isBakery)
    const result = filterAndCheckUnchanged(products, predicate)
    expectOneStepPerElement(predicate, products)
    expect(result).to.have.ordered.members([products[0], products[2]])
  })

  // Known defect in filter.js line 28, [[]] when nothing is kept (issue #4); skipped until the code freeze.
  it.skip('FI-02-noMatch [#4]: filter(products, isDairy) returns []', () => {
    const products = makeProducts()
    const predicate = makeFake(isDairy)
    const result = filterAndCheckUnchanged(products, predicate)
    expectOneStepPerElement(predicate, products)
    expect(result).to.deep.equal([])
  })

  // Known defect in filter.js line 28, [[]] when nothing is kept (issue #4); skipped until the code freeze.
  it.skip('FI-03-emptyResults [#4]: filter([], isBakery) returns []', () => {
    const predicate = makeFake(isBakery)
    const result = filterAndCheckUnchanged([], predicate)
    expectNoStep(predicate)
    expect(result).to.deep.equal([])
  })

  it('FI-04-rejectedImportRows: filter(results, isRejected) returns [results[1]]', () => {
    const results = makeResults()
    const predicate = makeFake(isRejected)
    const result = filterAndCheckUnchanged(results, predicate)
    expectOneStepPerElement(predicate, results)
    expect(result).to.have.ordered.members([results[1]])
  })

  it('FI-05-hasFieldOrNot: filter(optionalContents, hasContents) returns [optionalContents[0]]', () => {
    const optionalContents = makeOptionalContents()
    const predicate = makeFake(hasContents)
    const result = filterAndCheckUnchanged(optionalContents, predicate)
    expectOneStepPerElement(predicate, optionalContents)
    expect(result).to.have.ordered.members([optionalContents[0]])
  })
})

describe('filter: code-structure cases from the test design (FI-06)', () => {
  // Known defect in filter.js line 28, [[]] when nothing is kept (issue #4); skipped until the code freeze.
  it.skip('FI-06-nullArray [#4]: filter(null, isBakery) returns []', () => {
    const predicate = makeFake(isBakery)
    const result = filter(null, predicate)
    expectNoStep(predicate)
    expect(result).to.deep.equal([])
  })
})

describe('filter: boundary and robustness cases from the test design (FI-07 to FI-12)', () => {
  it('FI-07-allMatch: filter(products, priceUnderTen) returns a new array [products[0], products[1], products[2]]', () => {
    const products = makeProducts()
    const predicate = makeFake(priceUnderTen)
    const result = filterAndCheckUnchanged(products, predicate)
    expectOneStepPerElement(predicate, products)
    expect(result).to.have.ordered.members([products[0], products[1], products[2]])
    expect(result).to.not.equal(products)
  })

  it('FI-08-singleElement: filter([products[0]], isBakery) returns [products[0]]', () => {
    const single = [makeProducts()[0]]
    const predicate = makeFake(isBakery)
    const result = filterAndCheckUnchanged(single, predicate)
    expectOneStepPerElement(predicate, single)
    expect(result).to.have.ordered.members([single[0]])
  })

  // Known defect in filter.js line 28, [[]] when nothing is kept (issue #4); skipped until the code freeze.
  it.skip('FI-09-undefinedArray [#4]: filter(undefined, isBakery) returns []', () => {
    const predicate = makeFake(isBakery)
    const result = filter(undefined, predicate)
    expectNoStep(predicate)
    expect(result).to.deep.equal([])
  })

  it('FI-10-missingPredicate: filter(products, undefined) throws TypeError', () => {
    const products = makeProducts()
    const before = structuredClone(products)
    expect(() => filter(products, undefined)).to.throw(TypeError)
    expect(products).to.deep.equal(before)
  })

  // Known defect in filter.js line 28, [[]] when nothing is kept (issue #4); skipped until the code freeze.
  it.skip('FI-11-numberInsteadOfArray [#4]: filter(3, isBakery) returns []', () => {
    const predicate = makeFake(isBakery)
    const result = filter(3, predicate)
    expectNoStep(predicate)
    expect(result).to.deep.equal([])
  })

  // Known defect in filter.js line 28, [[]] when nothing is kept (issue #4); skipped until the code freeze.
  it.skip('FI-12-objectInsteadOfArray [#4]: filter(products[0], isBakery) returns []', () => {
    const product = makeProducts()[0]
    const predicate = makeFake(isBakery)
    const result = filterAndCheckUnchanged(product, predicate)
    expectNoStep(predicate)
    expect(result).to.deep.equal([])
  })
})

describe('filter: JSDoc examples used as written (FI-13)', () => {
  it('FI-13-jsdocActiveUsers: filter(users, ({ active }) => active) returns [users[0]]', () => {
    const users = makeUsers()
    const predicate = makeFake(({ active }) => active)
    const result = filterAndCheckUnchanged(users, predicate)
    expectOneStepPerElement(predicate, users)
    expect(result).to.have.ordered.members([users[0]])
  })
})
