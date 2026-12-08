import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Sobe o servidor de produção antes dos testes e o desliga ao final.
    globalSetup: ["./tests/global-setup.js"],
  },
});
