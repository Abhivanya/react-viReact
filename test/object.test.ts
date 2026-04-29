import { it, expect } from "vitest";

// toMatchObject is used to check if an object has a subset of properties with specific values. It allows you to verify that an object contains certain key-value pairs without needing to match the entire object structure. This is particularly useful when you want to test only specific aspects of an object while ignoring other properties.
it("Testing object using toMatchObject", () => {
  const user = { id: 1, name: "Alice", age: 30 };
  expect(user).toMatchObject({ name: "Alice" });
  expect(user).not.toMatchObject({ name: "Bob" });
});

// toStrictEqual is used to check if two objects are deeply equal, meaning they have the same structure and values. It also checks for the presence of undefined properties and does not ignore extra properties. This is a stricter version of toEqual, which allows for some flexibility in object structure.
it("Testing object using toStrictEqual      ", () => {
  const user1 = { id: 1, name: "Alice", age: 30 };
  const user2 = { id: 1, name: "Alice", age: 30 };
  const user3 = { id: 1, name: "Alice", age: 30, address: "123 Main St" };

  expect(user1).toStrictEqual(user2); // Passes, as user1 and user2 are identical
  expect(user1).not.toStrictEqual(user3); // Fails, as user3 has an extra property 'address'
});

//  toHaveProperty is used to check if an object has a specific property, and optionally, if that property has a specific value. This is useful for verifying the presence of properties in an object without needing to compare the entire object structure.
it("Testing object using toHaveProperty", () => {
  const user = { id: 1, name: "Alice", age: 30 };
  expect(user).toHaveProperty("name");
  expect(user).toHaveProperty("name", "Alice");
  expect(user).not.toHaveProperty("address");
});

function compileCode(code: string) {
  if (code === "") {
    throw new Error("Cannot compile empty string");
  }
  return code;
}

it("compiling an empty string throws", () => {
  // Check that it throws at all
  expect(() => compileCode("")).toThrow();

  // Check the error message
  expect(() => compileCode("")).toThrow("Cannot compile empty string");

  // Check the message with a regex
  expect(() => compileCode("")).toThrow(/empty string/);
});

// Normally, a failing assertion stops the test immediately. That's useful most of the time, but sometimes you want to check several independent things and see all the failures at once rather than fixing them one by one.

// expect.soft does exactly that. It records the failure but lets the test keep running:
