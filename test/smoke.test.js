// Smoke test for the test environment.
// Part 1 entry criterion: the library installs and a sample test runs
// both locally and in CI. This suite only checks that each of the ten
// selected files loads and exports a function. Behaviour is tested in
// the function suites.
import { expect } from 'chai'

const selectedFiles = [
  'toNumber',
  'isEmpty',
  'toFinite',
  'get',
  'reduce',
  'ceil',
  'eq',
  'filter',
  'words',
  'chunk'
]

describe('Smoke test: the ten selected files load', () => {
  for (const name of selectedFiles) {
    it(`src/${name}.js exports a function`, async () => {
      const module = await import(`../src/${name}.js`)
      expect(module.default).to.be.a('function')
    })
  }
})
