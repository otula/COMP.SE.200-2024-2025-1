import { describe, it } from "node:test";
import assert from "node:assert/strict";
import isEmpty from "../../src/isEmpty.js";

describe("isEmpty", () => {
  it("returns true for null", () => {
    assert.strictEqual(isEmpty(null), true);
  });

  it("returns true for undefined", () => {
    assert.strictEqual(isEmpty(undefined), true);
  });

  it("returns true for primitive numbers", () => {
    assert.strictEqual(isEmpty(1), true);
  });

  it("returns true for primitive booleans", () => {
    assert.strictEqual(isEmpty(true), true);
  });

  it("returns true for an empty array", () => {
    assert.strictEqual(isEmpty([]), true);
  });

  it("returns false for a non-empty array", () => {
    assert.strictEqual(isEmpty([1, 2, 3]), false);
  });

  it("returns true for an empty string", () => {
    assert.strictEqual(isEmpty(""), true);
  });

  it("returns false for a non-empty string", () => {
    assert.strictEqual(isEmpty("abc"), false);
  });

  it("returns true for an empty object", () => {
    assert.strictEqual(isEmpty({}), true);
  });

  it("returns false for an object with own enumerable properties", () => {
    assert.strictEqual(isEmpty({ a: 1 }), false);
  });

  it("returns true for an empty Map and empty Set", () => {
    assert.deepStrictEqual(
      [isEmpty(new Map()), isEmpty(new Set())],
      [true, true],
    );
  });
  it("returns false for a non-empty Map and non-empty Set", () => {
    assert.deepStrictEqual(
      [isEmpty(new Map([["a", 1]])), isEmpty(new Set([1]))],
      [false, false],
    );
  });
  it("returns false for an arguments object with values", () => {
    function getArguments() {
      return arguments;
    }
    assert.strictEqual(isEmpty(getArguments(1, 2)), false);
  });
  it("returns true for an arguments object with no values", () => {
    function getArguments() {
      return arguments;
    }
    assert.ok(isEmpty(getArguments()));
  });
});
