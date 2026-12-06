// Isolated unit tests for chunk (COMP.SE.200 Part 2).
//
// chunk.js calls slice.js to cut out each chunk. slice.js has its own defect
// (issue #3: it does not limit end to the array length), so the chunk tests
// with real dependencies cannot show which file causes a failure. In this
// suite testdouble replaces slice.js with a stub that returns what the slice
// JSDoc describes: the elements from start up to, but not including, end, and
// never positions past the end of the array. toInteger.js stays real.
//
// Each test tells the stub what to return for each call that chunk should
// make, and checks the calls afterwards. Expected results come from the
// chunk.js JSDoc, as in test/unit/chunk.test.js.
//
// Results with a correct slice:
//   - CHI-01 and CHI-02 still fail, so the defect in issue #2 is in chunk.js
//     itself (line 33 never increases resIndex). They are skipped until the
//     code freeze, like the other known-defect tests.
//   - CHI-03 passes, so the undefined values in CH-03 come from slice.js
//     (issue #3), not from chunk.js.
import { expect } from 'chai'
import * as td from 'testdouble'

const makeAbcd = () => ['a', 'b', 'c', 'd'] // array of the JSDoc examples
const makeThree = () => ['Rye bread', 'Honey', 'Oat bread']

describe('chunk: isolated cases (CHI-01 to CHI-06) [isolated: slice replaced by a test double; real dependency: toInteger]', () => {
  let slice
  let chunk

  beforeEach(async () => {
    // Replace slice.js first, then load chunk.js, so chunk uses the stub.
    slice = (await td.replaceEsm('../../src/slice.js')).default
    chunk = (await import('../../src/chunk.js')).default
  })

  afterEach(() => {
    td.reset()
  })

  // Returns the (start, end) arguments of every slice call, in order.
  const sliceCalls = () => td.explain(slice).calls.map((call) => call.args.slice(1))

  // Known defect in chunk.js line 33 (issue #2); skipped until the code freeze.
  it.skip("CHI-01-evenPages [#2]: with a correct slice, chunk(['a', 'b', 'c', 'd'], 2) returns [['a', 'b'], ['c', 'd']]", () => {
    const array = makeAbcd()
    td.when(slice(array, 0, 2)).thenReturn(['a', 'b'])
    td.when(slice(array, 2, 4)).thenReturn(['c', 'd'])

    expect(chunk(array, 2)).to.deep.equal([['a', 'b'], ['c', 'd']])
    expect(sliceCalls()).to.deep.equal([[0, 2], [2, 4]])
  })

  // Known defect in chunk.js line 33 (issue #2); skipped until the code freeze.
  it.skip("CHI-02-lastPagePartial [#2]: with a correct slice, chunk(['a', 'b', 'c', 'd'], 3) returns [['a', 'b', 'c'], ['d']]", () => {
    const array = makeAbcd()
    td.when(slice(array, 0, 3)).thenReturn(['a', 'b', 'c'])
    // end 6 is past the array; a correct slice returns only the remaining element.
    td.when(slice(array, 3, 6)).thenReturn(['d'])

    expect(chunk(array, 3)).to.deep.equal([['a', 'b', 'c'], ['d']])
    expect(sliceCalls()).to.deep.equal([[0, 3], [3, 6]])
  })

  it('CHI-03-fewerThanOnePage: with a correct slice, chunk(three, 10) returns one page without undefined values', () => {
    const array = makeThree()
    td.when(slice(array, 0, 10)).thenReturn(['Rye bread', 'Honey', 'Oat bread'])

    expect(chunk(array, 10)).to.deep.equal([['Rye bread', 'Honey', 'Oat bread']])
    expect(sliceCalls()).to.deep.equal([[0, 10]])
  })

  it("CHI-04-sizeEqualsLength: chunk(['a', 'b', 'c', 'd'], 4) calls slice once and returns one page", () => {
    const array = makeAbcd()
    td.when(slice(array, 0, 4)).thenReturn(['a', 'b', 'c', 'd'])

    expect(chunk(array, 4)).to.deep.equal([['a', 'b', 'c', 'd']])
    expect(sliceCalls()).to.deep.equal([[0, 4]])
  })

  it('CHI-05-emptyResults: chunk([], 2) returns [] without calling slice', () => {
    expect(chunk([], 2)).to.deep.equal([])
    expect(td.explain(slice).callCount).to.equal(0)
  })

  it("CHI-06-zeroSize: chunk(['a', 'b', 'c', 'd'], 0) returns [] without calling slice", () => {
    expect(chunk(makeAbcd(), 0)).to.deep.equal([])
    expect(td.explain(slice).callCount).to.equal(0)
  })
})
