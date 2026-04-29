import { describe, it, expect } from "vitest";

describe("Number Testing", () => {
  it("Testing number", () => {
    const num = 2 + 2;
    expect(num).toEqual(4);
    expect(num).toBe(4);
    expect(num).toBeGreaterThan(3);
    expect(num).toBeGreaterThanOrEqual(3.5);
  });
});

// There is one common gotcha with floating point arithmetic. In JavaScript, 0.1 + 0.2 doesn't equal 0.3 exactly (it's 0.30000000000000004). This means a toBe(0.3) check will fail. Use toBeCloseTo instead, which compares numbers within a small rounding error:

it("Testin floating point number ", () => {
  const value = 0.1 + 0.2;
  expect(value).toBeCloseTo(0.3);
});
