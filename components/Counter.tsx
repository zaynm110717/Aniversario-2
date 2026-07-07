"use client";

import { useEffect, useState } from "react";

export default function Counter() {
  const startDate = new Date("2026-05-08");

  const [days, setDays] = useState(0);

  useEffect(() => {
    const updateCounter = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();
      const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
      setDays(totalDays);
    };

    updateCounter();

    const interval = setInterval(updateCounter, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="counter">

      <h2>⏳ Nuestro tiempo juntos</h2>

      <h1>{days} días ❤️</h1>

      <p>
        Desde el 8 de mayo de 2026
      </p>

    </section>
  );
}