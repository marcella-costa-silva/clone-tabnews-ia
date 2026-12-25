import { spawn } from "node:child_process";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;
const TEMPO_LIMITE_MS = 30_000;

async function esperarServidor() {
  const inicio = Date.now();
  while (Date.now() - inicio < TEMPO_LIMITE_MS) {
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }
  throw new Error(`O servidor não respondeu em ${URL_BASE} a tempo.`);
}

export default async function iniciarServidor({ provide }) {
  // `detached` cria um grupo de processos próprio, para desligar o servidor
  // e qualquer processo filho de uma vez só.
  const servidor = spawn("npx", ["next", "start", "--port", String(PORTA)], {
    detached: true,
    stdio: "ignore",
  });

  const desligar = () => {
    try {
      process.kill(-servidor.pid, "SIGTERM");
    } catch {
      // O servidor já foi desligado.
    }
  };

  try {
    await esperarServidor();
  } catch (erro) {
    desligar();
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return desligar;
}
