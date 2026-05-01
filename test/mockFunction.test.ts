import { it, expect, vi } from "vitest";

// mock function

// simple mock function testing
it("mock function", () => {
  const fetchUser = vi.fn();
  fetchUser();
  expect(fetchUser).toHaveBeenCalled();
  expect(fetchUser).toHaveBeenCalledOnce();
  expect(fetchUser()).toBeUndefined();
});

// mock function with return value
it("Mock function with return value", () => {
  const fetchUser = vi.fn();
  fetchUser.mockReturnValue(23);
  expect(fetchUser()).toBe(23);
  fetchUser.mockReturnValueOnce({ test: "only test user" });
  expect(fetchUser()).toHaveProperty("test");
  expect(fetchUser()).toBe(23);
});

// mock funtion for resolve and reject

it("mock async return values", async () => {
  const fetchUser = vi.fn();

  fetchUser.mockResolvedValue({ name: "Alice" });
  await expect(fetchUser()).resolves.toBeDefined();

  const user = await fetchUser();
  expect(user.name).toBe("Alice");

  fetchUser.mockRejectedValue(new Error("Not found"));
  await expect(fetchUser()).rejects.toThrow("Not found");
});

// mock implementation ot return value

it("Mock function impmentation", () => {
  const fetchUser = vi.fn();
  const mul = vi.fn((a, b) => a * b); // shorthand property
  fetchUser.mockImplementation((a, b) => a + b);
  expect(fetchUser(2, 4)).toBe(6);

  expect(mul(2, 2)).toBe(4);
});

// inspecting mock function calls

it("Inspecting mock function calls", () => {
  const greet = vi.fn();
  greet("hello");
  greet("hii", "frnds");
  expect(greet).toHaveBeenCalledTimes(2);
  expect(greet).toHaveBeenCalled();

  expect(greet).toHaveBeenCalledWith("hello");
  expect(greet).toHaveBeenCalledWith("hii", "frnds");
  expect(greet).toHaveBeenNthCalledWith(1, "hello");

  expect(greet).toHaveBeenLastCalledWith("hii", "frnds");
  expect(greet.mock.calls).toEqual([["hello"], ["hii", "frnds"]]);
});

// mockClear() clears the recorded call history and return values, but keeps any custom implementation you've set
// mockReset() does everything mockClear does, and also removes any custom implementation, returning the mock to its default state
// mockRestore() is specifically for spies created with vi.spyOn. It restores the original object method, effectively undoing the spy. On vi.fn() mocks, it behaves the same as mockReset

function generateGreeting(name: string) {
  return {
    message: `Hello worlds, ${name}!`,
    timestamp: null,
    version: 2,
  };
}

it("generates a greeting", () => {
  expect(generateGreeting("Alice")).toMatchSnapshot();
});
