import { it, expect } from "vitest";

it("Testing array with contains property", () => {
  const foods = ["apple", "banana", "orange"];
  expect(foods).toContain("banana");
  expect(foods).not.toContain("grape");
  expect(new Set(foods)).toContain("apple");
});

// toConatin is used to check if an array or iterable contains a specific item. It can also be used with Sets and Maps to check for the presence of keys or values. In this test, we check that the array foods contains "banana" and does not contain "grape". We also check that a Set created from the foods array contains "apple".

// toConatinEqual is used to check if an array contains an item that is equal to a specific value, using deep equality. This is useful when checking for objects or arrays within an array. For example:

it("Testing array with containsEqual property", () => {
  const users = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
  ];
  expect(users).toContainEqual({ name: "Alice", age: 30 });
  expect(users).not.toContainEqual({ name: "Charlie", age: 35 });
});
