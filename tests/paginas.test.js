import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("Página inicial", () => {
  test("retorna 200 e mostra o aviso de em construção", async () => {
    const resposta = await fetch(urlBase);
    expect(resposta.status).toBe(200);

    const html = await resposta.text();
    expect(html).toMatch(/em construção/i);
  });
});

describe("Endereço inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});
