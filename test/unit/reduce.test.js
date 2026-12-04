// Unit tests for reduce (COMP.SE.200 Part 2, task C7).
//
// The cases RD-01 to RD-15 follow the design table for reduce in the test
// report appendix, and its step tables give every step of every case:
//   A. RD-01 to RD-05: scenario cases. Cart totals and item counts in S2, and
//      the import results of S3 grouped into accepted and rejected products.
//   C. RD-06 to RD-12: boundary and robustness cases: an empty array and a
//      single element without an initial value, an undefined initial value,
//      a null, undefined or number collection, and a missing iteratee.
//   D. RD-13 and RD-14: the two JSDoc examples of reduce.js, used as written.
//   B. RD-15: code-structure case. An object without an initial value is the
//      fourth combination of the two decisions in reduce.js (lines 39 and 40).
//      At review, part B was placed after part D, next to RD-14.
// RD-16 (an array-like object) was not used after review.
//
// Test double: as planned in Part 1 section 4.1, iteratee is a testdouble
// fake. The fake runs the step calculation of the design table (thenDo) and
// records every call. td.explain replays the calls: cloneArgs is a copy of the
// four arguments at the moment of the call (accumulator, value, index or key,
// collection) and is compared with the step tables; args holds the original
// objects and is used to check that the same collection and the same
// accumulator object are passed in every step. reduce.js imports only files
// from .internal, which are assumed to work, so the suites carry no dependency
// label.
//
// Expected results come from the JSDoc of reduce.js. The JSDoc does not cover
// an empty array without an initial value (RD-06); its expected result
// undefined was decided at review. RD-08 follows the rule of the built-in
// Array.prototype.reduce that a passed argument counts as given, and RD-12
// follows the ECMAScript rule that calling a value that is not a function
// throws TypeError.
// The JSDoc does not guarantee the iteration order of objects, so RD-04,
// RD-14 and RD-15 do not check the order. They check that each key gets one
// step and the "relay" of the accumulator: step 1 receives the initial value
// (or, in RD-15, the value received first), and each later step receives the
// result of the step before. RD-04 and RD-15 accept one of the two possible
// orders; RD-14 has six possible orders and is checked with the relay rule.
// Every case except RD-09, RD-10 and RD-11 also checks that the collection is
// not modified (Part 1 section 4.1). In RD-05 and RD-14 the step calculation
// changes the accumulator object on purpose, so only the collection is checked.
import { expect } from 'chai'
import * as td from 'testdouble'
import reduce from '../../src/reduce.js'

// Test data from the design table. Each test builds its own copy, so the
// tests share no state.
const makeCart = () => [
  { name: 'Rye bread', price: 4.5, quantity: 2 },
  { name: 'Honey', price: 6.25, quantity: 1 }
]
const makeQuantities = () => [2, 1, 3]
const makeCartById = () => ({ p1: 2, p7: 1 }) // product id -> quantity
const makeResults = () => [
  { name: 'Rye bread', status: 'accepted' },
  { name: 'Oat milk', status: 'rejected' },
  { name: 'Honey', status: 'accepted' }
]
const makePrices = () => [4.5, 6.25]

// Step calculations from the design table.
const addLineTotal = (total, item) => total + item.price * item.quantity
const add = (sum, n) => sum + n
const groupByStatus = (groups, r) => {
  groups[r.status].push(r.name)
  return groups
}
// The calculation of the second JSDoc example, copied as written
// (reduce.js:32-35).
const jsdocGroup = (result, value, key) => {
  (result[value] || (result[value] = [])).push(key)
  return result
}

// Wraps a step calculation in a testdouble fake that runs it and records
// every call.
const fakeIteratee = (calculation) => {
  const fake = td.func('iteratee')
  td.when(fake(), { ignoreExtraArgs: true }).thenDo(calculation)
  return fake
}

// The recorded steps: a copy of the four arguments of each call, taken at the
// moment of the call.
const recordedSteps = (fake) => td.explain(fake).calls.map((call) => call.cloneArgs)

// The number of recorded calls (steps).
const stepCount = (fake) => td.explain(fake).callCount

// Checks that every step received the same collection object.
const expectSameCollection = (fake, collection) => {
  td.explain(fake).calls.forEach((call) => {
    expect(call.args[3]).to.equal(collection)
  })
}

// Calls reduce and checks that the collection is the same before and after
// the call. The arguments are passed on unchanged, so a call without an
// initial value still has only two arguments (reduce.js:40 counts them).
const reduceAndCheckUnchanged = (...args) => {
  const before = structuredClone(args[0])
  const result = reduce(...args)
  expect(args[0]).to.deep.equal(before)
  return result
}

describe('reduce: scenario cases from the test design (RD-01 to RD-05)', () => {
  it('RD-01-cartTotal: reduce(cart, addLineTotal, 0) returns 15.25', () => {
    const cart = makeCart()
    const iteratee = fakeIteratee(addLineTotal)
    expect(reduceAndCheckUnchanged(cart, iteratee, 0)).to.equal(15.25)
    expect(recordedSteps(iteratee)).to.deep.equal([
      [0, cart[0], 0, cart],
      [9, cart[1], 1, cart]
    ])
    expectSameCollection(iteratee, cart)
  })

  it('RD-02-emptyCart: reduce([], addLineTotal, 0) returns 0', () => {
    const iteratee = fakeIteratee(addLineTotal)
    expect(reduceAndCheckUnchanged([], iteratee, 0)).to.equal(0)
    expect(stepCount(iteratee)).to.equal(0)
  })

  it('RD-03-itemCountNoAccumulator: reduce(quantities, add) returns 6', () => {
    const quantities = makeQuantities()
    const iteratee = fakeIteratee(add)
    expect(reduceAndCheckUnchanged(quantities, iteratee)).to.equal(6)
    expect(recordedSteps(iteratee)).to.deep.equal([
      [2, 1, 1, quantities],
      [3, 3, 2, quantities]
    ])
    expectSameCollection(iteratee, quantities)
  })

  it('RD-04-cartObjectCount: reduce(cartById, add, 0) returns 3', () => {
    const cartById = makeCartById()
    const iteratee = fakeIteratee(add)
    expect(reduceAndCheckUnchanged(cartById, iteratee, 0)).to.equal(3)
    // The order of the keys is not guaranteed: either order of the step
    // tables is accepted, and both keep the relay of the accumulator.
    expect([
      [[0, 2, 'p1', cartById], [2, 1, 'p7', cartById]],
      [[0, 1, 'p7', cartById], [1, 2, 'p1', cartById]]
    ]).to.deep.include(recordedSteps(iteratee))
    expectSameCollection(iteratee, cartById)
  })

  it("RD-05-groupImportResults: reduce(results, groupByStatus, { accepted: [], rejected: [] }) returns { accepted: ['Rye bread', 'Honey'], rejected: ['Oat milk'] }", () => {
    const results = makeResults()
    const groups = { accepted: [], rejected: [] }
    const iteratee = fakeIteratee(groupByStatus)
    const result = reduceAndCheckUnchanged(results, iteratee, groups)
    expect(result).to.deep.equal({ accepted: ['Rye bread', 'Honey'], rejected: ['Oat milk'] })
    expect(result).to.equal(groups)
    expect(recordedSteps(iteratee)).to.deep.equal([
      [{ accepted: [], rejected: [] }, results[0], 0, results],
      [{ accepted: ['Rye bread'], rejected: [] }, results[1], 1, results],
      [{ accepted: ['Rye bread'], rejected: ['Oat milk'] }, results[2], 2, results]
    ])
    // Every step receives the same groups object, not a copy.
    td.explain(iteratee).calls.forEach((call) => {
      expect(call.args[0]).to.equal(groups)
    })
    expectSameCollection(iteratee, results)
  })
})

describe('reduce: boundary and robustness cases from the test design (RD-06 to RD-12)', () => {
  it('RD-06-emptyNoAccumulator: reduce([], add) returns undefined', () => {
    const iteratee = fakeIteratee(add)
    expect(reduceAndCheckUnchanged([], iteratee)).to.equal(undefined)
    expect(stepCount(iteratee)).to.equal(0)
  })

  it('RD-07-singleItemNoAccumulator: reduce([4.5], add) returns 4.5', () => {
    const iteratee = fakeIteratee(add)
    expect(reduceAndCheckUnchanged([4.5], iteratee)).to.equal(4.5)
    expect(stepCount(iteratee)).to.equal(0)
  })

  it('RD-08-undefinedAccumulator: reduce(prices, add, undefined) returns NaN', () => {
    const prices = makePrices()
    const iteratee = fakeIteratee(add)
    const result = reduceAndCheckUnchanged(prices, iteratee, undefined)
    expect(Number.isNaN(result)).to.equal(true)
    expect(recordedSteps(iteratee)).to.deep.equal([
      [undefined, 4.5, 0, prices],
      [NaN, 6.25, 1, prices]
    ])
    expectSameCollection(iteratee, prices)
  })

  it('RD-09-nullCollection: reduce(null, add, 0) returns 0', () => {
    const iteratee = fakeIteratee(add)
    expect(reduce(null, iteratee, 0)).to.equal(0)
    expect(stepCount(iteratee)).to.equal(0)
  })

  it('RD-10-undefinedCollection: reduce(undefined, add, 0) returns 0', () => {
    const iteratee = fakeIteratee(add)
    expect(reduce(undefined, iteratee, 0)).to.equal(0)
    expect(stepCount(iteratee)).to.equal(0)
  })

  it('RD-11-numberCollection: reduce(12.5, add, 0) returns 0', () => {
    const iteratee = fakeIteratee(add)
    expect(reduce(12.5, iteratee, 0)).to.equal(0)
    expect(stepCount(iteratee)).to.equal(0)
  })

  it('RD-12-missingIteratee: reduce(prices, undefined, 0) throws TypeError', () => {
    const prices = makePrices()
    expect(() => reduce(prices, undefined, 0)).to.throw(TypeError)
    expect(prices).to.deep.equal([4.5, 6.25])
  })
})

describe('reduce: JSDoc examples from the test design (RD-13 and RD-14)', () => {
  it('RD-13-jsdocSum: reduce([1, 2], (sum, n) => sum + n, 0) returns 3', () => {
    const collection = [1, 2]
    const iteratee = fakeIteratee((sum, n) => sum + n)
    expect(reduceAndCheckUnchanged(collection, iteratee, 0)).to.equal(3)
    expect(recordedSteps(iteratee)).to.deep.equal([
      [0, 1, 0, [1, 2]],
      [1, 2, 1, [1, 2]]
    ])
    expectSameCollection(iteratee, collection)
  })

  it("RD-14-jsdocGroupByValue: reduce({ 'a': 1, 'b': 2, 'c': 1 }, jsdocGroup, {}) returns { '1': ['a', 'c'], '2': ['b'] }", () => {
    const collection = { 'a': 1, 'b': 2, 'c': 1 }
    const accumulator = {}
    const iteratee = fakeIteratee(jsdocGroup)
    const result = reduceAndCheckUnchanged(collection, iteratee, accumulator)

    // Return value. The iteration order is not guaranteed (reduce.js:36), so
    // the order inside each group is not compared.
    expect(result).to.equal(accumulator)
    expect(Object.keys(result).sort()).to.deep.equal(['1', '2'])
    expect([...result['1']].sort()).to.deep.equal(['a', 'c'])
    expect(result['2']).to.deep.equal(['b'])

    // Each key gets exactly one step, and value and key match.
    const steps = recordedSteps(iteratee)
    expect(steps.map((step) => step[2]).sort()).to.deep.equal(['a', 'b', 'c'])
    steps.forEach((step) => {
      expect(step[1]).to.equal(collection[step[2]])
    })

    // Relay of the accumulator: step 1 receives {}, and each later step
    // receives the groups after the step before.
    expect(steps[0][0]).to.deep.equal({})
    for (let i = 1; i < steps.length; i++) {
      const [previous, value, key] = steps[i - 1]
      expect(steps[i][0]).to.deep.equal(jsdocGroup(structuredClone(previous), value, key))
    }

    // Every step receives the same accumulator object and the same collection.
    td.explain(iteratee).calls.forEach((call) => {
      expect(call.args[0]).to.equal(accumulator)
    })
    expectSameCollection(iteratee, collection)
  })
})

describe('reduce: code-structure cases from the test design (RD-15)', () => {
  it('RD-15-cartObjectNoAccumulator: reduce(cartById, add) returns 3', () => {
    const cartById = makeCartById()
    const iteratee = fakeIteratee(add)
    expect(reduceAndCheckUnchanged(cartById, iteratee)).to.equal(3)
    // Without an initial value, the value received first is the accumulator,
    // and only one step is left. Either order of the step tables is accepted.
    expect([
      [[2, 1, 'p7', cartById]],
      [[1, 2, 'p1', cartById]]
    ]).to.deep.include(recordedSteps(iteratee))
    expectSameCollection(iteratee, cartById)
  })
})
