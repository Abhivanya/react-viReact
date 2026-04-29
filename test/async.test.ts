import { it, expect } from "vitest";

function fetchUser(id: string) {
  if (id === "reject") return Promise.reject("User not found");
  return Promise.resolve({ id: id, name: "vanya" });
}

// async/awiat pattern
it("testing async code", async () => {
  const user = await fetchUser("123");
  expect(user).toHaveProperty("name");
  expect(user.name).toBe("vanya");
});

// resolve and rejects
it("resolve to promise", async () => {
  await expect(fetchUser("123")).resolves.toMatchObject({ name: "vanya" });
});

it("reject promise", async () => {
  await expect(fetchUser("reject")).rejects.toThrow("User not found");
});

// Assertion counting
it("assertion counting", async () => {
  expect.assertions(2);

  const user = await fetchUser("123");
  expect(user).toHaveProperty("name");
  expect(user.name).toBe("vanya");
});

// create a exmaple of call back async awiat test

function promiseFetch(callback: (data: string) => void) {
  setTimeout(() => {
    callback("data");
  }, 100);
}

it("testing callback async code", () => {
  promiseFetch((data) => {
    expect(data).toBe("data");
  });
});

it.skip("testing tiemout time testing fail due to time greater then 5 seconds", async () => {
  const res = await new Promise((resolve) => {
    setTimeout(() => {
      resolve("test");
    }, 10000);
  });
  expect(res).toBe("test");
});

it.skip("this causes an unhandled rejection error", () => {
  // This promise rejects but is never awaited or caught
  Promise.reject(new Error("oops"));
});

it("await the promise to avoid unhandled rejection error", async () => {
  await expect(Promise.reject(new Error("oops"))).rejects.toThrow("oops");
  //   catching exception if no need to do any assertion on it
  Promise.reject(new Error("oops")).catch((error) => {});
});
