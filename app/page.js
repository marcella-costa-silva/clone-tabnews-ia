import { Suspense } from "react";
import { connection } from "next/server";
import Confete from "./components/Confete";

const URL_API_CONTEUDOS =
  "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new";

const TEMPO_LIMITE_API_MS = 3000;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(URL_API_CONTEUDOS, {
      cache: "no-store",
      signal: AbortSignal.timeout(TEMPO_LIMITE_API_MS),
    });
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  await connection();
  const total = await buscarTotalDeConteudos();

  return (
    <p className="total">
      {total === null
        ? "Não foi possível carregar o total de conteúdos publicados no TabNews."
        : `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews até agora.`}
    </p>
  );
}

export default function Home() {
  return (
    <main>
      <Confete />
      <h1>Em Construção</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <Suspense
        fallback={
          <p className="total">Carregando total de conteúdos publicados…</p>
        }
      >
        <TotalDeConteudos />
      </Suspense>
      <a href="https://www.tabnews.com.br">Acesse o TabNews oficial</a>
    </main>
  );
}
