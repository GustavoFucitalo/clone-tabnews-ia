import { Suspense } from "react";
import Confetti from "./confetti";
import styles from "./page.module.css";

const TOTAL_CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new";

async function getTotalContents() {
  try {
    const response = await fetch(TOTAL_CONTENTS_URL, {
      // O total muda devagar: revalida a cada 60s em vez de buscar a cada requisição.
      next: { revalidate: 60 },
      // Evita que uma API lenta segure a renderização indefinidamente.
      signal: AbortSignal.timeout(3000),
    });

    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const totalContents = await getTotalContents();

  if (totalContents === null) {
    return "Não foi possível carregar o total de conteúdos publicados no TabNews.";
  }

  return (
    <>
      Total de conteúdos publicados no TabNews:{" "}
      <strong>{totalContents.toLocaleString("pt-BR")}</strong>
    </>
  );
}

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        padding: "1rem",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <Confetti />
      <div style={{ maxWidth: "48rem" }}>
        <h1
          style={{
            fontSize: "clamp(2rem, 6vw, 4rem)",
            textTransform: "uppercase",
          }}
        >
          Em construção
        </h1>
        <p
          style={{
            fontSize: "clamp(1.125rem, 2.5vw, 1.5rem)",
            lineHeight: 1.5,
          }}
        >
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>
        <p style={{ fontSize: "1.125rem" }}>
          <Suspense fallback="Carregando total de conteúdos publicados no TabNews…">
            <TotalContents />
          </Suspense>
        </p>
        <p>
          <a href="https://www.tabnews.com.br" className={styles.primaryButton}>
            Acesse o TabNews oficial
          </a>
        </p>
      </div>
    </main>
  );
}
