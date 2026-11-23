import { Suspense } from "react";
import Confete from "./confete";

// Renderiza a página a cada acesso, para o total sempre vir atualizado da API
export const dynamic = "force-dynamic";

const TABNEWS_URL = "https://www.tabnews.com.br";

// Lê o total de conteúdos publicados no TabNews pelo cabeçalho de paginação da API pública
async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${TABNEWS_URL}/api/v1/contents?per_page=1&strategy=new`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

// Busca o total na API e mostra o resultado; roda dentro de um Suspense para não travar a página
async function TotalDeConteudos() {
  const total = await buscarTotalDeConteudos();

  if (total === null)
    return "Não foi possível carregar o total de conteúdos agora.";

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </>
  );
}

export default function Home() {
  return (
    <main className="pagina">
      <Confete />

      <span className="selo">🚧 Em construção</span>

      <h1>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </h1>

      {/* O restante da página é enviado na hora; o total chega por streaming quando a API responder */}
      <p className="total" aria-live="polite">
        <Suspense fallback="Carregando total de conteúdos…">
          <TotalDeConteudos />
        </Suspense>
      </p>

      <a
        className="link"
        href={TABNEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Acesse o TabNews oficial →
      </a>
    </main>
  );
}
