import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra a página Em Construção", async () => {
    const resposta = await fetch(urlBase);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    // Confere o <h1>, já que o <title> da página também tem "Em Construção".
    expect(html).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
  });
});

describe("GET em um endereço que não existe", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/endereco-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
