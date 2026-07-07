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
        ❤️ TOUCH HERE ❤️
      </button>

      {show && (
        <>
          <h2>💖 Mi amor, gracias por estos dos meses.</h2>

          <p>
            La vida es muy hermosa a tu lado mi amor.
            De aqui a la luna, hasta el infinito y mas allá.
            ❤️
          </p>
        </>
      )}

    </section>
  );
}