"use client";

import { useEffect, useRef, useState } from "react";
import { lyrics } from "./lyrics";

// ID do vídeo no YouTube (clipe oficial de "Você me faz tão bem" - Detonautas)
const YOUTUBE_VIDEO_ID = "2Nt8aRLQM8Y";

export default function Home() {
  const [open, setOpen] = useState(false); // envelope aberto
  const [reading, setReading] = useState(false); // carta grande visível
  const [playing, setPlaying] = useState(false);
  const [hearts, setHearts] = useState([]);
  const player = useRef(null);
  const wantsToPlay = useRef(false);

  // Player do YouTube (música de fundo)
  useEffect(() => {
    window.onYouTubeIframeAPIReady = () => {
      new window.YT.Player("yt-player", {
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: { controls: 0, loop: 1, playlist: YOUTUBE_VIDEO_ID, playsinline: 1 },
        events: {
          onReady: (e) => {
            player.current = e.target;
            e.target.setVolume(70);
            if (wantsToPlay.current) e.target.playVideo();
          },
          onStateChange: (e) => setPlaying(e.data === window.YT.PlayerState.PLAYING),
        },
      });
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(script);
  }, []);

  // Corações flutuando no fundo
  useEffect(() => {
    const id = setInterval(() => {
      setHearts((h) => [
        ...h,
        {
          id: crypto.randomUUID(),
          left: Math.random() * 100,
          size: 12 + Math.random() * 22,
          duration: 6 + Math.random() * 6,
        },
      ]);
    }, 700);
    return () => clearInterval(id);
  }, []);

  // A carta grande aparece depois da animação do envelope
  useEffect(() => {
    if (!open) return;
    const id = setTimeout(() => setReading(true), 1600);
    return () => clearTimeout(id);
  }, [open]);

  // Fechar com Esc
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeLetter();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function openLetter() {
    if (open) return setReading(true);
    // Navegadores só permitem tocar som após uma interação do usuário
    wantsToPlay.current = true;
    player.current?.playVideo();
    setOpen(true);
  }

  function closeLetter() {
    setReading(false);
    setTimeout(() => setOpen(false), 400);
  }

  function toggleMusic() {
    if (!player.current) return;
    playing ? player.current.pauseVideo() : player.current.playVideo();
  }

  return (
    <>
      <div className="hearts" aria-hidden="true">
        {hearts.map((h) => (
          <span
            key={h.id}
            className="heart"
            style={{ left: `${h.left}vw`, fontSize: h.size, animationDuration: `${h.duration}s` }}
            onAnimationEnd={() => setHearts((all) => all.filter((x) => x.id !== h.id))}
          >
            ❤
          </span>
        ))}
      </div>

      <main className="stage">
        <p className={`hint ${open ? "hidden" : ""}`}>Clique no ursinho 💌</p>

        {/* Ursinho: clicar em qualquer parte dele abre o envelope */}
        <div
          className={`bear ${open ? "open" : ""}`}
          role="button"
          tabIndex={0}
          aria-label="Abrir a carta"
          onClick={openLetter}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openLetter();
            }
          }}
        >
          {/* Camada 1: corpo do urso */}
          <svg className="bear-body" viewBox="0 0 300 380" aria-hidden="true">
            {/* orelhas */}
            <circle cx="78" cy="58" r="34" fill="#a0673a" />
            <circle cx="78" cy="58" r="18" fill="#e8b98c" />
            <circle cx="222" cy="58" r="34" fill="#a0673a" />
            <circle cx="222" cy="58" r="18" fill="#e8b98c" />
            {/* pernas */}
            <ellipse cx="95" cy="335" rx="48" ry="38" fill="#a0673a" />
            <ellipse cx="205" cy="335" rx="48" ry="38" fill="#a0673a" />
            <ellipse cx="95" cy="342" rx="26" ry="22" fill="#e8b98c" />
            <ellipse cx="205" cy="342" rx="26" ry="22" fill="#e8b98c" />
            {/* corpo */}
            <ellipse cx="150" cy="255" rx="100" ry="98" fill="#b07444" />
            <ellipse cx="150" cy="268" rx="62" ry="64" fill="#e8b98c" />
            {/* cabeça */}
            <circle cx="150" cy="118" r="86" fill="#b07444" />
            {/* focinho */}
            <ellipse cx="150" cy="148" rx="40" ry="31" fill="#e8b98c" />
            <ellipse cx="150" cy="134" rx="13" ry="9" fill="#3b2314" />
            <path
              d="M150 143 v10 M150 153 q-10 10 -19 2 M150 153 q10 10 19 2"
              stroke="#3b2314"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            {/* olhos */}
            <circle cx="117" cy="103" r="9" fill="#2a170c" />
            <circle cx="183" cy="103" r="9" fill="#2a170c" />
            <circle cx="120" cy="100" r="3" fill="#fff" />
            <circle cx="186" cy="100" r="3" fill="#fff" />
            {/* bochechas */}
            <ellipse cx="96" cy="140" rx="13" ry="8" fill="#f28b9b" opacity=".6" />
            <ellipse cx="204" cy="140" rx="13" ry="8" fill="#f28b9b" opacity=".6" />
            {/* lacinho */}
            <g transform="translate(150 200)">
              <path d="M0 0 L-30 -16 L-30 16 Z" fill="#e2455f" />
              <path d="M0 0 L30 -16 L30 16 Z" fill="#e2455f" />
              <circle r="8" fill="#c22e48" />
            </g>
          </svg>

          {/* Camada 2: envelope */}
          <div className="envelope">
            <div className="env-back" />
            <div className="letter">
              <span>Para você ❤</span>
            </div>
            <div className="env-front" />
            <div className="env-flap" />
            <div className="env-seal">❤</div>
          </div>

          {/* Camada 3: patinhas segurando o envelope */}
          <svg className="bear-paws" viewBox="0 0 300 380" aria-hidden="true">
            <ellipse cx="62" cy="268" rx="30" ry="24" fill="#a0673a" transform="rotate(-20 62 268)" />
            <ellipse cx="238" cy="268" rx="30" ry="24" fill="#a0673a" transform="rotate(20 238 268)" />
            <ellipse cx="58" cy="270" rx="14" ry="11" fill="#e8b98c" />
            <ellipse cx="242" cy="270" rx="14" ry="11" fill="#e8b98c" />
          </svg>
        </div>
      </main>

      {/* Carta aberta */}
      <div
        className={`reader ${reading ? "show" : ""}`}
        aria-hidden={!reading}
        onClick={(e) => e.target === e.currentTarget && closeLetter()}
      >
        <article className="paper">
          <button className="close" aria-label="Fechar a carta" onClick={closeLetter}>
            ×
          </button>
          <h1>Você me faz tão bem</h1>
          <p className="author">Detonautas</p>
          <div className="lyrics">
            {lyrics.map((stanza, i) => (
              <div key={i} className="stanza">
                {stanza.map((line, j) => (
                  <p key={j}>{line}</p>
                ))}
              </div>
            ))}
          </div>
          <p className="signature">Com todo o meu carinho ❤</p>
        </article>
      </div>

      {/* Player do YouTube (música de fundo) */}
      <div className="music">
        <div id="yt-player" />
        <button
          className={`music-toggle ${playing ? "playing" : ""}`}
          aria-label="Pausar ou tocar a música"
          onClick={toggleMusic}
        >
          ♪
        </button>
      </div>
    </>
  );
}
