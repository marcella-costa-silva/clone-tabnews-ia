import { describe, expect, inject, test } from "vitest";
import { comConexao } from "../../../infra/database.js";

const urlStatus = `${inject("urlBase")}/api/v1/status`;

describe("GET /api/v1/status", () => {
  test("retorna a data e a hora atual", async () => {
    const antes = Date.now();
    const resposta = await fetch(urlStatus);
    const depois = Date.now();
    const { updated_at } = await resposta.json();

    expect(resposta.status).toBe(200);
    expect(new Date(updated_at).toISOString()).toBe(updated_at);
    expect(Date.parse(updated_at)).toBeGreaterThanOrEqual(antes);
    expect(Date.parse(updated_at)).toBeLessThanOrEqual(depois);
  });

  test("retorna os dados reais do banco", async () => {
    await comConexao(async (cliente) => {
      const versao = await cliente.query("SHOW server_version");
      const maximo = await cliente.query("SHOW max_connections");

      const resposta = await fetch(urlStatus);
      const { dependencies } = await resposta.json();

      expect(resposta.status).toBe(200);
      expect(dependencies.database).toEqual({
        version: versao.rows[0].server_version,
        max_connections: Number(maximo.rows[0].max_connections),
        opened_connections: expect.any(Number),
      });
      // A conexão deste teste e a da própria rota estão abertas.
      expect(dependencies.database.opened_connections).toBeGreaterThanOrEqual(
        2,
      );
    });
  });

  test("responde sem conferir nada", async () => {
    await fetch(urlStatus);
  });
});
