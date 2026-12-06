// Phase 1 plan suite for toFinite (COMP.SE.200 Part 2, task C4).
//
// Source of the cases: Part 1 test plan, section 4.2.2 and Appendix I,
// cases TF-01 to TF-17. Inputs and expected outputs follow the plan exactly,
// and each case ID is kept at the start of the test name.
//
// Isolation: the plan's stub decision for toFinite is "stub toNumber".
// toFinite.js imports toNumber.js, so testdouble replaces that module before
// toFinite.js is loaded. Each test tells the stub what to return. The stub
// values follow the purpose column of Appendix I and the toNumber JSDoc;
// they are not taken from running the real toNumber.
// Each test also checks how toFinite used the stub: not at all, or once with
// the original input.
//
// TF-02: Appendix I prints the expected output as 0, but its purpose column
// says that negative zero is preserved and checked with Object.is.
// The test follows the purpose column (see report section 2.7).
import { expect } from 'chai'
import * as td from 'testdouble'

// Expected output of TF-05, TF-12, TF-14 and TF-15 in Appendix I.
// It is the value of Number.MAX_VALUE.
const MAX_FINITE = 1.7976931348623157e+308

describe('toFinite: Phase 1 plan suite (Part 1 Appendix I) [isolated: toNumber replaced by a test double]', () => {
  let toNumber
  let toFinite

  beforeEach(async () => {
    // Replace toNumber.js first, then load toFinite.js, so toFinite uses the stub.
    toNumber = (await td.replaceEsm('../../src/toNumber.js')).default
    toFinite = (await import('../../src/toFinite.js')).default
  })

  afterEach(() => {
    td.reset()
  })

  // The stub returns `output` when toFinite calls toNumber(input).
  const stubToNumber = (input, output) => {
    td.when(toNumber(input)).thenReturn(output)
  }

  const expectNoToNumberCall = () => {
    expect(td.explain(toNumber).callCount).to.equal(0)
  }

  const expectOneToNumberCallWith = (input) => {
    const { callCount, calls } = td.explain(toNumber)
    expect(callCount).to.equal(1)
    expect(calls[0].args).to.have.lengthOf(1)
    expect(Object.is(calls[0].args[0], input)).to.equal(true)
  }

  it('TF-01-zero: toFinite(0) returns 0 unchanged', () => {
    const result = toFinite(0)
    expect(Object.is(result, 0)).to.equal(true)
    expectNoToNumberCall()
  })

  it('TF-02-negativeZero: toFinite(-0) returns -0 (checked with Object.is)', () => {
    const result = toFinite(-0)
    expect(Object.is(result, -0)).to.equal(true)
    expectNoToNumberCall()
  })

  it('TF-03-positiveInteger: toFinite(5) returns 5', () => {
    stubToNumber(5, 5)
    expect(toFinite(5)).to.equal(5)
    expectOneToNumberCallWith(5)
  })

  it('TF-04-negativeDecimal: toFinite(-3.2) returns -3.2', () => {
    stubToNumber(-3.2, -3.2)
    expect(toFinite(-3.2)).to.equal(-3.2)
    expectOneToNumberCallWith(-3.2)
  })

  it('TF-05-maximumFiniteNumber: toFinite(Number.MAX_VALUE) returns 1.7976931348623157e+308 (not clamped)', () => {
    stubToNumber(Number.MAX_VALUE, Number.MAX_VALUE)
    expect(toFinite(Number.MAX_VALUE)).to.equal(MAX_FINITE)
    expectOneToNumberCallWith(Number.MAX_VALUE)
  })

  it("TF-06-numericString: toFinite('3.2') returns 3.2", () => {
    stubToNumber('3.2', 3.2)
    expect(toFinite('3.2')).to.equal(3.2)
    expectOneToNumberCallWith('3.2')
  })

  it("TF-07-hexadecimalString: toFinite('0xFF') returns 255", () => {
    stubToNumber('0xFF', 255)
    expect(toFinite('0xFF')).to.equal(255)
    expectOneToNumberCallWith('0xFF')
  })

  it("TF-08-invalidString: toFinite('abc') returns 0 (toNumber gives NaN)", () => {
    stubToNumber('abc', NaN)
    expect(toFinite('abc')).to.equal(0)
    expectOneToNumberCallWith('abc')
  })

  it('TF-09-undefinedValue: toFinite(undefined) returns 0 early', () => {
    expect(toFinite(undefined)).to.equal(0)
    expectNoToNumberCall()
  })

  it('TF-10-NaNValue: toFinite(NaN) returns 0', () => {
    expect(toFinite(NaN)).to.equal(0)
    expectNoToNumberCall()
  })

  it('TF-11-trueBoolean: toFinite(true) returns 1', () => {
    stubToNumber(true, 1)
    expect(toFinite(true)).to.equal(1)
    expectOneToNumberCallWith(true)
  })

  it('TF-12-positiveInfinity: toFinite(Infinity) returns 1.7976931348623157e+308', () => {
    stubToNumber(Infinity, Infinity)
    expect(toFinite(Infinity)).to.equal(MAX_FINITE)
    expectOneToNumberCallWith(Infinity)
  })

  it('TF-13-negativeInfinity: toFinite(-Infinity) returns -1.7976931348623157e+308', () => {
    stubToNumber(-Infinity, -Infinity)
    expect(toFinite(-Infinity)).to.equal(-MAX_FINITE)
    expectOneToNumberCallWith(-Infinity)
  })

  it("TF-14-overflowString: toFinite('1e309') returns 1.7976931348623157e+308", () => {
    stubToNumber('1e309', Infinity)
    expect(toFinite('1e309')).to.equal(MAX_FINITE)
    expectOneToNumberCallWith('1e309')
  })

  it('TF-15-objectValueOfInfinity: toFinite({ valueOf: () => Infinity }) returns 1.7976931348623157e+308', () => {
    const input = { valueOf: () => Infinity }
    stubToNumber(input, Infinity)
    expect(toFinite(input)).to.equal(MAX_FINITE)
    expectOneToNumberCallWith(input)
    // Part 1 section 4.1: the input object is not modified.
    expect(Object.keys(input)).to.deep.equal(['valueOf'])
    expect(input.valueOf()).to.equal(Infinity)
  })

  it("TF-16-symbolValue: toFinite(Symbol('test')) returns 0 (toNumber gives NaN)", () => {
    const input = Symbol('test')
    stubToNumber(input, NaN)
    expect(toFinite(input)).to.equal(0)
    expectOneToNumberCallWith(input)
  })

  it('TF-17-nonzeroBigInt: toFinite(1n) throws TypeError (thrown by toNumber)', () => {
    td.when(toNumber(1n)).thenThrow(new TypeError('Cannot convert a BigInt value to a number'))
    expect(() => toFinite(1n)).to.throw(TypeError)
    expectOneToNumberCallWith(1n)
  })
})
