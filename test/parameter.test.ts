import { describe, test, expect } from "vitest";

function add(a: number, b: number): number {
  return a + b;
}

// testing paramterise testing using array of array
test.for([
  [1, 1, 2],
  [1, 2, 3],
  [3, 4, 7],
])("add(%i,%i)=> %i", ([a, b, expected]) => {
  expect(add(a, b)).toBe(expected);
});
