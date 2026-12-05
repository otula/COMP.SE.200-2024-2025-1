import { describe, it } from "node:test";
import assert from "node:assert/strict";
import clamp from "../../src/clamp.js";

describe("AI assisted clamp", () => {
  it("returns the lower bound when number is below the lower bound", () => {
    assert.strictEqual(clamp(-10, -5, 5), -5);
  });

  it("returns the upper bound when number is above the upper bound", () => {
    assert.strictEqual(clamp(10, -5, 5), 5);
  });

  it("returns the number when it is within the bounds", () => {
    assert.strictEqual(clamp(0, -5, 5), 0);
  });

  it("returns the lower bound when number equals the lower bound", () => {
    assert.strictEqual(clamp(-5, -5, 5), -5);
  });

  it("returns the upper bound when number equals the upper bound", () => {
    assert.strictEqual(clamp(5, -5, 5), 5);
  });

  it("coerces string inputs to numbers", () => {
    assert.strictEqual(clamp("3", "-5", "5"), 3);
  });

  it("uses 0 when lower is NaN after coercion", () => {
    assert.strictEqual(clamp(3, "invalid", 5), 3);
  });

  it("uses 0 when upper is NaN after coercion", () => {
    assert.strictEqual(clamp(-3, -5, "invalid"), -3);
  });

  it("returns NaN when number is NaN", () => {
    assert.ok(Number.isNaN(clamp(NaN, -5, 5)));
  });

  it("coerces null values to 0", () => {
    assert.strictEqual(clamp(null, null, null), 0);
  });

  it("returns a primitive number value", () => {
    assert.deepStrictEqual(typeof clamp("2", "-5", "5"), "number");
  });

  it("does not throw when given non-numeric values that coerce to NaN", () => {
    assert.doesNotThrow(() => clamp("abc", "def", "ghi"));
  });
});
