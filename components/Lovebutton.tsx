"use client";

import { useState } from "react";
import Confetti from "react-confetti";

export default function LoveButton() {
  const [show, setShow] = useState(false);

  return (
    <section className="love">

      {show && <Confetti recycle={false} numberOfPieces={250} />}

      <button
        onClick={() => setShow(true)}
      >
        ❤️ Te Amo ❤️
      </button>

      {show && (
        <>
          <h2>💖 Mi amor, gracias por estos dos meses.</h2>

          <p>
            Espero seguir compartiendo muchos momentos contigo.
            Gracias por hacer mi vida más bonita.
            ❤️
          </p>
        </>
      )}

    </section>
  );
}