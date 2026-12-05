/// <reference types="vitest/config" />

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  base: "/WebDevCourseRIS25_1/framework/my-app/dist/",

  test: {
    environment: "jsdom",

    setupFiles: ["./src/setupTests.ts"],

    include: ["src/**/*.test.{ts,tsx}"],

    clearMocks: true,
    restoreMocks: true,

    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
    },
  },
});
