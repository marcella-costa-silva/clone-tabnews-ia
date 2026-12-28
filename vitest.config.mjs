import { defineConfig } from "vitest/config";

// O servidor de produção não lê este arquivo sozinho. Variáveis que já existem
// no ambiente têm prioridade.
process.loadEnvFile(new URL(".env.development", import.meta.url));

export default defineConfig({
  test: {
    // Sobe o servidor de produção antes dos testes e o desliga no fim.
    globalSetup: ["./tests/servidor.js"],
    include: ["tests/**/*.test.js"],
  },
});
