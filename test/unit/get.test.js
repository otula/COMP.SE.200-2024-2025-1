// Unit tests for get (COMP.SE.200 Part 2, task C7).
//
// The cases follow the design table for get in the test report appendix.
// GET-01 to GET-08 are scenario cases: each one is an input that the store
// meets when it reads fields from a response in S1-S3. get.js has two
// decisions (lines 28 and 29), and these cases reach all four outcomes, so no
// extra code-structure cases are needed.
// GET-09 and GET-10 are boundary and robustness cases (Part 1 section 4.1):
// get must handle a missing object or a missing path without an exception.
//
// No stub is used: get.js only imports baseGet from .internal, which is
// assumed to work. Expected results come from the JSDoc of get.js.
// Each test also checks that the object is not modified (Part 1 section 4.1).
import { expect } from 'chai'
import get from '../../src/get.js'

// Test data from the design table. Each test builds its own copy, so the
// tests share no state.
const makeObjA = () => ({ a: [{ b: { c: 3 } }] }) // JSDoc example object
const makeProduct = () => ({ name: 'Rye bread', price: 4.5, category: null })
const makeCart = () => ({ items: [], total: 0 })

// Calls get and checks that the object is the same before and after the call.
const getAndCheckUnchanged = (object, ...rest) => {
  const before = structuredClone(object)
  const result = get(object, ...rest)
  expect(object).to.deep.equal(before)
  return result
}

describe('get: scenario cases from the test design (GET-01 to GET-08)', () => {
  it("GET-01-stringPath: get(ObjA, 'a[0].b.c') returns 3", () => {
    expect(getAndCheckUnchanged(makeObjA(), 'a[0].b.c')).to.equal(3)
  })

  it("GET-02-arrayPath: get(ObjA, ['a', '0', 'b', 'c']) returns 3", () => {
    expect(getAndCheckUnchanged(makeObjA(), ['a', '0', 'b', 'c'])).to.equal(3)
  })

  it("GET-03-topLevelKey: get(product, 'name') returns 'Rye bread'", () => {
    expect(getAndCheckUnchanged(makeProduct(), 'name')).to.equal('Rye bread')
  })

  it("GET-04-missingWithDefault: get(ObjA, 'a.b.c', 'default') returns 'default'", () => {
    expect(getAndCheckUnchanged(makeObjA(), 'a.b.c', 'default')).to.equal('default')
  })

  it("GET-05-missingNoDefault: get(ObjA, 'a.b.c') returns undefined", () => {
    expect(getAndCheckUnchanged(makeObjA(), 'a.b.c')).to.equal(undefined)
  })

  it("GET-06-nullObject: get(null, 'name', 'default') returns 'default'", () => {
    expect(getAndCheckUnchanged(null, 'name', 'default')).to.equal('default')
  })

  it("GET-07-nullValueKept: get(product, 'category', 'Uncategorised') returns null", () => {
    expect(getAndCheckUnchanged(makeProduct(), 'category', 'Uncategorised')).to.equal(null)
  })

  it("GET-08-zeroValueKept: get(cart, 'total', 'N/A') returns 0", () => {
    expect(getAndCheckUnchanged(makeCart(), 'total', 'N/A')).to.equal(0)
  })
})

describe('get: boundary and robustness cases from the test design (GET-09 to GET-10)', () => {
  it("GET-09-undefinedObject: get(undefined, 'name', 'default') returns 'default'", () => {
    expect(getAndCheckUnchanged(undefined, 'name', 'default')).to.equal('default')
  })

  it("GET-10-undefinedPath: get(product, undefined, 'default') returns 'default'", () => {
    expect(getAndCheckUnchanged(makeProduct(), undefined, 'default')).to.equal('default')
  })
})
