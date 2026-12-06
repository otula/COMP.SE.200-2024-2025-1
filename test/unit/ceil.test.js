// Unit tests for ceil (COMP.SE.200 Part 2, task C7).
//
// The cases CL-01 to CL-17 follow the design table for ceil in the test
// report appendix:
//   A. CL-01 to CL-05: scenario cases, two-decimal prices and totals in S2-S3.
//   B. CL-06 to CL-08: code-structure cases for the precision decisions that
//      A does not reach (precision not given, 0 and null).
//   C. CL-09 to CL-14: boundary and robustness cases (Part 1 section 4.1).
//   D. CL-15 to CL-17: the JSDoc examples, used as written.
//
// No stub is used: ceil.js only imports createRound from .internal, which is
// assumed to work. Expected results come from the JSDoc of ceil.js and the
// definition of rounding up given there (the smallest value greater than or
// equal to the number at the given precision).
import { expect } from 'chai'
import ceil from '../../src/ceil.js'

describe('ceil: scenario cases from the test design (CL-01 to CL-05)', () => {
  it('CL-01-priceThreeDecimals: ceil(12.341, 2) returns 12.35', () => {
    expect(ceil(12.341, 2)).to.equal(12.35)
  })

  it('CL-02-priceAlreadyTwoDecimals: ceil(12.34, 2) returns 12.34', () => {
    expect(ceil(12.34, 2)).to.equal(12.34)
  })

  it('CL-03-floatingPointPrice: ceil(1.005, 2) returns 1.01', () => {
    expect(ceil(1.005, 2)).to.equal(1.01)
  })

  it('CL-04-cartTotalSum: ceil(0.1 + 0.2, 2) returns 0.31', () => {
    // 0.1 + 0.2 is 0.30000000000000004, which is just above 0.30.
    expect(ceil(0.1 + 0.2, 2)).to.equal(0.31)
  })

  it('CL-05-integerPrice: ceil(5, 2) returns 5', () => {
    expect(ceil(5, 2)).to.equal(5)
  })
})

describe('ceil: code-structure cases from the test design (CL-06 to CL-08)', () => {
  it('CL-06-precisionNotGiven: ceil(4.2) returns 5', () => {
    expect(ceil(4.2)).to.equal(5)
  })

  it('CL-07-precisionZero: ceil(4.2, 0) returns 5', () => {
    expect(ceil(4.2, 0)).to.equal(5)
  })

  it('CL-08-precisionNull: ceil(4.2, null) returns 5', () => {
    expect(ceil(4.2, null)).to.equal(5)
  })
})

describe('ceil: boundary and robustness cases from the test design (CL-09 to CL-14)', () => {
  it('CL-09-negativeNumber: ceil(-4.2) returns -4', () => {
    expect(ceil(-4.2)).to.equal(-4)
  })

  it('CL-10-negativeWithPrecision: ceil(-4.567, 2) returns -4.56', () => {
    expect(ceil(-4.567, 2)).to.equal(-4.56)
  })

  it('CL-11-zero: ceil(0, 2) returns 0', () => {
    expect(ceil(0, 2)).to.equal(0)
  })

  it('CL-12-negativePrecision: ceil(6001, -3) returns 7000', () => {
    expect(ceil(6001, -3)).to.equal(7000)
  })

  it('CL-13-NaNValue: ceil(NaN, 2) returns NaN', () => {
    expect(ceil(NaN, 2)).to.be.NaN
  })

  it('CL-14-infinity: ceil(Infinity) returns Infinity', () => {
    expect(ceil(Infinity)).to.equal(Infinity)
  })
})

describe('ceil: JSDoc examples used as written (CL-15 to CL-17)', () => {
  it('CL-15-jsdocDefault: ceil(4.006) returns 5', () => {
    expect(ceil(4.006)).to.equal(5)
  })

  it('CL-16-jsdocPositivePrecision: ceil(6.004, 2) returns 6.01', () => {
    expect(ceil(6.004, 2)).to.equal(6.01)
  })

  it('CL-17-jsdocNegativePrecision: ceil(6040, -2) returns 6100', () => {
    expect(ceil(6040, -2)).to.equal(6100)
  })
})
