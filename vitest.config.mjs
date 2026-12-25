import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Sobe o servidor de produção antes dos testes e o desliga no fim.
    globalSetup: ["./tests/servidor.js"],
    include: ["tests/**/*.test.js"],
  },
});
