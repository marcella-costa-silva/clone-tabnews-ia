"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega a biblioteca só no navegador, fora do bundle inicial da página.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;

    function atualizar() {
      setTamanho({ largura: window.innerWidth, altura: window.innerHeight });
    }
    atualizar();
    window.addEventListener("resize", atualizar, { passive: true });
    return () => window.removeEventListener("resize", atualizar);
  }, [terminou]);

  if (!tamanho || terminou) return null;

  return (
    <Confetti
      width={tamanho.largura}
      height={tamanho.altura}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
