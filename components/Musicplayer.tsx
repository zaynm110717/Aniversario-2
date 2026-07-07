"use client";

import { useRef } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const playMusic = () => {
    audioRef.current?.play();
  };

  return (
    <section className="music">

      <h2>🎵 Nuestra canción</h2>

      <p>
        Amor Bonito - Leonis
      </p>

      <button onClick={playMusic}>
        ▶️ Reproducir canción
      </button>

      <audio
        ref={audioRef}
        src="/music/Amor Bonito Leonis.mp3"
      />

    </section>
  );
}