import { describe, test, expect } from '@jest/globals'
import add from '../src/add.js'


/**
 * Adding positive small numbers
 */
test.each([
  { a: 1, b: 1, expected: 2 },
  { a: 1, b: 2, expected: 3 },
  { a: 5, b: 5, expected: 10 },
])('Adding small positive numbers: add($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(add(a, b)).toBe(expected);
})

/**
 * Adding negative values with non-zero result
 */
test.each([
  { a: -1, b: 3, expected: 2 },
  { a: -6, b: -4, expected: -10 },
  { a: -6, b: 4, expected: -2 },
  { a: 6, b: -4, expected: 2 },
])('Adding small numbers with non-zero result: add($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(add(a, b)).toBe(expected);
})


/**
 * Adding zero to small values
 */
test.each([
  { a: 5, b: 0, expected: 5 },
  { a: 0, b: 5, expected: 5 },
])('Adding zero to small numbers: add($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(add(a, b)).toBe(expected);
})


/**
 * Adding zeroes
 */
test.each([
  { a: 0, b: 0, expected: 0 },
  { a: -0, b: -0, expected: -0 },
  { a: -0, b: 0, expected: 0 },
  { a: 0, b: -0, expected: 0 },
])('Adding zeroes: add($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(add(a, b)).toBe(expected);
})


/**
 * Resulting to zero
 */
test.each([
  { a: 5, b: -5, expected: 0 },
  { a: -5, b: 5, expected: 0 },
  { a: -5, b: 5.0, expected: 0 },
  { a: -0.5, b: 0.5, expected: 0 },
  { a: -66565, b: 66565.0, expected: 0 },
])('Resulting to zero: add($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(add(a, b)).toBe(expected);
})

/**
 * Floating point result
 */
test.each([
  { a: 1.5, b: 1.25, expected: 2.75 },
])('Adding low precision floating point numbers: add($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(add(a, b)).toBe(expected);
})

test('Adding low prevision floating point numbers: add(1.5, 1.25) returns 2.75', () => {
  expect(add(1.5, 1.25)).toBe(2.75);
})

test('Adding integer and low prevision floating point numbers: add(1.5, 1.25) returns 2.75', () => {
  expect(add(5, 1.5)).toBe(6.5);
})

/**
 * Large integers
 * Note: maybe constructing parameters with functions and operators is bad form.
 */
test.each([
  { a: 2**32, b: 2**32, expected: 2**33},
  { a: 2**126, b: 2**126, expected: 2**127},
  { a: -(2**126), b: 2**127, expected: 2**126},
  { a: -(2**83), b: 2**82+1, expected: -(2**82+1)},
])('Adding large integers: add($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(add(a, b)).toBe(expected);
})
