import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./test/setup.ts",
    // mockReset : true to rest all mock function after test
    // testTimeout: 10000 , default = 5000
  },
});
