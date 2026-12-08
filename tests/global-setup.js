import { spawn } from "node:child_process";

const PORT = 3100;
export const BASE_URL = `http://localhost:${PORT}`;

async function waitForServer(url, timeoutMs = 30_000) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`Servidor não respondeu em ${url} após ${timeoutMs}ms`);
}

export default async function setup({ provide }) {
  // Usa o build gerado por `next build` (rodado antes no script `npm test`).
  const server = spawn("npx", ["next", "start", "--port", String(PORT)], {
    stdio: "inherit",
    detached: true,
  });

  // Encerra o grupo de processos inteiro (npx + next) ao final dos testes.
  const stopServer = () => {
    try {
      process.kill(-server.pid, "SIGTERM");
    } catch {
      // Servidor já foi encerrado.
    }
  };

  try {
    await waitForServer(BASE_URL);
  } catch (error) {
    stopServer();
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return stopServer;
}
