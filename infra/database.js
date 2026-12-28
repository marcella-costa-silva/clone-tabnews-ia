import { Client } from "pg";

// Abre uma conexão, executa a função recebida e sempre fecha a conexão no fim.
export async function comConexao(executar) {
  const cliente = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    connectionTimeoutMillis: 5_000,
  });

  try {
    await cliente.connect();
    return await executar(cliente);
  } finally {
    await cliente.end();
  }
}
