import { comConexao } from "../../../../infra/database.js";

// Conta só as conexões de clientes, sem os processos internos do Postgres.
const CONSULTA_STATUS = `
  SELECT
    current_setting('server_version') AS version,
    current_setting('max_connections')::int AS max_connections,
    (
      SELECT count(*)::int
      FROM pg_stat_activity
      WHERE datname = current_database()
        AND backend_type = 'client backend'
    ) AS opened_connections
`;

export async function GET() {
  const resultado = await comConexao((cliente) =>
    cliente.query(CONSULTA_STATUS),
  );

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: resultado.rows[0],
    },
  });
}
