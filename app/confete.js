"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Carrega a biblioteca de confete em um chunk separado, só no navegador,
// para não pesar no JavaScript inicial da página
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

// Dispara uma chuva de confete quando a página carrega
export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    // Depois que a animação acaba, não precisa mais acompanhar o tamanho da janela
    if (terminou) return;

    // Respeita quem pediu menos animação no sistema: nem mede a janela nem baixa a biblioteca.
    // Sem tamanho, o componente continua retornando null.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const atualizar = () =>
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, [terminou]);

  // A janela só é conhecida no navegador; ao terminar, o canvas é desmontado
  if (!tamanho || terminou) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      numberOfPieces={400}
      recycle={false}
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
