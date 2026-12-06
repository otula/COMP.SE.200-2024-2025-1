import { expect } from 'chai'
import * as td from 'testdouble'

describe(
  'toFinite: AI-designed suite (Copilot) [isolated: toNumber replaced by a test double]',
  function () {
    let toFinite
    let toNumber

    before(async function () {
      const replacement = await td.replaceEsm('../../src/toNumber.js')
      toNumber = replacement.default

      const moduleUnderTest = await import('../../src/toFinite.js')
      toFinite = moduleUnderTest.default
    })

    afterEach(function () {
      td.reset()
    })

    it('AI-TF-01-positiveDecimal returns a finite positive decimal unchanged', function () {
      td.when(toNumber(3.2)).thenReturn(3.2)

      const result = toFinite(3.2)

      expect(result).to.equal(3.2)
      td.verify(toNumber(3.2), { times: 1 })
    })

    it('AI-TF-02-minPositiveValue preserves Number.MIN_VALUE', function () {
      td.when(toNumber(Number.MIN_VALUE)).thenReturn(Number.MIN_VALUE)

      const result = toFinite(Number.MIN_VALUE)

      expect(result).to.equal(Number.MIN_VALUE)
      td.verify(toNumber(Number.MIN_VALUE), { times: 1 })
    })

    it('AI-TF-03-positiveInfinity clamps positive infinity', function () {
      td.when(toNumber(Infinity)).thenReturn(Infinity)

      const result = toFinite(Infinity)

      expect(result).to.equal(1.7976931348623157e+308)
      td.verify(toNumber(Infinity), { times: 1 })
    })

    it('AI-TF-04-negativeInfinity clamps negative infinity and preserves its sign', function () {
      td.when(toNumber(-Infinity)).thenReturn(-Infinity)

      const result = toFinite(-Infinity)

      expect(result).to.equal(-1.7976931348623157e+308)
      td.verify(toNumber(-Infinity), { times: 1 })
    })

    it('AI-TF-05-numericString returns the converted numeric string', function () {
      td.when(toNumber('3.2')).thenReturn(3.2)

      const result = toFinite('3.2')

      expect(result).to.equal(3.2)
      td.verify(toNumber('3.2'), { times: 1 })
    })

    it('AI-TF-06-invalidString converts a NaN dependency result to zero', function () {
      td.when(toNumber('not-a-number')).thenReturn(NaN)

      const result = toFinite('not-a-number')

      expect(result).to.equal(0)
      td.verify(toNumber('not-a-number'), { times: 1 })
    })

    it('AI-TF-07-undefinedValue returns zero without calling toNumber', function () {
      const result = toFinite(undefined)

      expect(result).to.equal(0)
      td.verify(toNumber(), { times: 0, ignoreExtraArgs: true })
    })

    it('AI-TF-08-nullValue returns zero without calling toNumber', function () {
      const result = toFinite(null)

      expect(result).to.equal(0)
      td.verify(toNumber(), { times: 0, ignoreExtraArgs: true })
    })

    it('AI-TF-09-falseValue returns zero without calling toNumber', function () {
      const result = toFinite(false)

      expect(result).to.equal(0)
      td.verify(toNumber(), { times: 0, ignoreExtraArgs: true })
    })

    it('AI-TF-10-emptyString returns zero without calling toNumber', function () {
      const result = toFinite('')

      expect(result).to.equal(0)
      td.verify(toNumber(), { times: 0, ignoreExtraArgs: true })
    })

    it('AI-TF-11-positiveZero preserves positive zero without calling toNumber', function () {
      const result = toFinite(0)

      expect(result).to.equal(0)
      expect(Object.is(result, 0)).to.equal(true)
      td.verify(toNumber(), { times: 0, ignoreExtraArgs: true })
    })

    it('AI-TF-12-negativeZero preserves negative zero without calling toNumber', function () {
      const result = toFinite(-0)

      expect(Object.is(result, -0)).to.equal(true)
      td.verify(toNumber(), { times: 0, ignoreExtraArgs: true })
    })

    it('AI-TF-13-objectConversion returns the finite conversion of an object', function () {
      const product = { productPrice: '12.50' }
      td.when(toNumber(product)).thenReturn(12.5)

      const result = toFinite(product)

      expect(result).to.equal(12.5)
      td.verify(toNumber(product), { times: 1 })
    })

    it('AI-TF-14-symbolConversion converts a symbol dependency result of NaN to zero', function () {
      const priceSymbol = Symbol('price')
      td.when(toNumber(priceSymbol)).thenReturn(NaN)

      const result = toFinite(priceSymbol)

      expect(result).to.equal(0)
      td.verify(toNumber(priceSymbol), { times: 1 })
    })
  }
)
