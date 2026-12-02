/// <reference types="vitest/config" />

import { defineConfig } from "vite";

export default defineConfig({
  base: "/WebDevCourseRIS25_1/infra/dist/",

  test: {
    environment: "jsdom",

    environmentOptions: {
      jsdom: {
        url: "http://localhost:3000",
      },
    },

    include: ["tests/**/*.test.ts"],

    clearMocks: true,
    restoreMocks: true,

    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
    },
  },
});
