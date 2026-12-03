// Unit tests for words (COMP.SE.200 Part 2, task C7).
//
// The cases follow the design table for words in the test report appendix.
// The table groups the cases by the type and form of the test inputs, and
// each group goes from simple to complex:
//   Group 1 (WO-01 to WO-04): text separated by whitespace.
//   Group 2 (WO-05 to WO-09): punctuation and patterns.
//   Group 3 (WO-10 to WO-12): text without any word.
//   Group 4 (WO-13 and WO-14): missing text.
// Each case was selected by one of the four design criteria:
//   A scenario: WO-02, WO-04, WO-05, WO-07, WO-10
//   B code structure: WO-09 (the "|| []" on words.js line 35)
//   C boundary and robustness: WO-01, WO-03, WO-11 to WO-14
//   D JSDoc examples as written: WO-06, WO-08
//
// No stub is used: words.js only imports .internal/unicodeWords.js, which is
// assumed to work. Expected results come from the JSDoc of words.js, and the
// expected result of WO-14 (null) is derived from the same rule as WO-13.
// All inputs are strings or missing values, which cannot be modified, so no
// test checks that the input is unchanged.
// Tests that find a library defect are kept failing; they are not changed or
// skipped.
import { expect } from 'chai'
import words from '../../src/words.js'

describe('words: text separated by whitespace (WO-01 to WO-04)', () => {
  it("WO-01-singleWord: words('Rye') returns ['Rye']", () => {
    expect(words('Rye')).to.deep.equal(['Rye'])
  })

  it("WO-02-productName: words('Rye bread') returns ['Rye', 'bread']", () => {
    expect(words('Rye bread')).to.deep.equal(['Rye', 'bread'])
  })

  it("WO-03-lineBreak: words('Rye flour\\nwater') returns ['Rye', 'flour', 'water']", () => {
    expect(words('Rye flour\nwater')).to.deep.equal(['Rye', 'flour', 'water'])
  })

  it("WO-04-nonAsciiName: words('Tuore ruisleipä') returns ['Tuore', 'ruisleipä']", () => {
    expect(words('Tuore ruisleipä')).to.deep.equal(['Tuore', 'ruisleipä'])
  })
})

describe('words: punctuation and patterns (WO-05 to WO-09)', () => {
  it("WO-05-punctuatedQuery: words('rye, oat & spelt') returns ['rye', 'oat', 'spelt']", () => {
    expect(words('rye, oat & spelt')).to.deep.equal(['rye', 'oat', 'spelt'])
  })

  it("WO-06-jsdocDefaultPattern: words('fred, barney, & pebbles') returns ['fred', 'barney', 'pebbles']", () => {
    expect(words('fred, barney, & pebbles')).to.deep.equal(['fred', 'barney', 'pebbles'])
  })

  it("WO-07-contentsCustomPattern: words('flour, water, salt', /[^, ]+/g) returns ['flour', 'water', 'salt']", () => {
    expect(words('flour, water, salt', /[^, ]+/g)).to.deep.equal(['flour', 'water', 'salt'])
  })

  it("WO-08-jsdocCustomPattern: words('fred, barney, & pebbles', /[^, ]+/g) returns ['fred', 'barney', '&', 'pebbles']", () => {
    expect(words('fred, barney, & pebbles', /[^, ]+/g)).to.deep.equal(['fred', 'barney', '&', 'pebbles'])
  })

  it("WO-09-patternNoMatch: words('Rye bread', /[0-9]+/g) returns []", () => {
    expect(words('Rye bread', /[0-9]+/g)).to.deep.equal([])
  })
})

describe('words: text without any word (WO-10 to WO-12)', () => {
  it("WO-10-emptyQuery: words('') returns []", () => {
    expect(words('')).to.deep.equal([])
  })

  it("WO-11-spacesOnly: words('   ') returns []", () => {
    expect(words('   ')).to.deep.equal([])
  })

  it("WO-12-punctuationOnly: words(' & ') returns []", () => {
    expect(words(' & ')).to.deep.equal([])
  })
})

describe('words: missing text (WO-13 and WO-14)', () => {
  it('WO-13-missingString: words() returns []', () => {
    expect(words()).to.deep.equal([])
  })

  it('WO-14-nullString: words(null) returns []', () => {
    expect(words(null)).to.deep.equal([])
  })
})
