import { describe, it, expect, test } from "vitest";

describe("Truthiness Testing", () => {
  test("null checks", () => {
    const n = null;
    expect(n).toBeNull();
    expect(n).toBeDefined();
    expect(n).toBeFalsy();
    expect(n).not.toBeTruthy();
    expect(n).not.toBeUndefined();
  });

  it.only("zero truthiness testing", () => {
    const zero = 0;
    expect(zero).toBeDefined();
    expect(zero).toBeFalsy();
    expect(zero).not.toBeNull();
  });
});
