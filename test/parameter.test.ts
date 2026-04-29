import { describe, test, expect } from "vitest";

function add(a: number, b: number): number {
  return a + b;
}

describe("parametirise Testing", () => {
  // testing paramterise testing using array of array
  test.for([
    [1, 1, 2],
    [1, 2, 3],
    [3, 4, 7],
  ])("add(%i,%i)=> %i", ([a, b, expected]) => {
    expect(add(a, b)).toBe(expected);
  });

  //   testing parametrise list of object
  test.for([
    { a: 1, b: 1, expected: 2 },
    { a: 2, b: 3, expected: 5 },
    { a: 2, b: 5, expected: 7 },
  ])("add($a,$b) => $expected", ({ a, b, expected }) => {
    expect(add(a, b)).toBe(expected);
  });
});

// it.only (also describe.only) : - it.only will run only that test case and ignore all other test cases in the file. This is useful when you want to focus on a specific test case and debug it without running the entire test suite.

// it.skip (also describe.skip) : - it.skip will skip that test case and run all other test cases in the file. This is useful when you want to temporarily disable a test case without deleting it from the code.

// describe also support for.only and skip just like it. describe.only will run only that describe block and ignore all other describe blocks in the file. describe.skip will skip that describe block and run all other describe blocks in the file.
describe.for([
  { a: 1, b: 1, expected: 2 },
  { a: 2, b: 3, expected: 5 },
  { a: 2, b: 5, expected: 7 },
])("add($a,$b) => $expected", ({ a, b, expected }) => {
  test(`should return ${expected} when adding ${a} and ${b}`, () => {
    expect(add(a, b)).toBe(expected);
  });
});

// Imp : A good rule of thumb: use toBe for primitives (numbers, strings, booleans), toEqual for comparing structure, and toStrictEqual when  care about types and explicit undefined values.
