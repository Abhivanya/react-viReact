import { it, expect } from "vitest";

it("Matching some pattern in error message or else", () => {
  expect("team").not.toMatch(/I/);
});

it("match valid email", () => {
  expect("test@example.com").toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
});
