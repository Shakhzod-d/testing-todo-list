/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Using defineConfig with test property is valid if we have the Vitest types reference above
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom", // makes document/window available
    globals: true, // allows describe/test/expect globally
    setupFiles: "./src/setupTests.ts", // optional setup file for jest-dom matchers
  },
});
