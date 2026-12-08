import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const PORTA = 3001;
const URL_BASE = `http://localhost:${PORTA}`;
const TEMPO_LIMITE_MS = 30_000;

// Espera o servidor responder antes de liberar os testes
async function aguardarServidor(servidor) {
  const limite = Date.now() + TEMPO_LIMITE_MS;
  while (Date.now() < limite) {
    if (servidor.exitCode !== null) {
      throw new Error(`O servidor encerrou com o código ${servidor.exitCode}`);
    }
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }
  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE_MS / 1000}s`);
}

// Sobe o build de produção com "next start" (o build é feito pelo "npm test")
export default async function iniciarServidor({ provide }) {
  const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");
  const servidor = spawn(process.execPath, [nextBin, "start", "-p", PORTA], {
    stdio: "inherit",
  });

  try {
    await aguardarServidor(servidor);
  } catch (erro) {
    servidor.kill();
    throw erro;
  }

  provide("urlBase", URL_BASE);

  // Desliga o servidor quando todos os testes terminam
  return async function desligarServidor() {
    if (servidor.exitCode !== null) return;
    const encerrado = new Promise((resolver) =>
      servidor.once("exit", resolver),
    );
    servidor.kill("SIGTERM");
    await encerrado;
  };
}
