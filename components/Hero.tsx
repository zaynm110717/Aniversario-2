"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero" id="top">

      <motion.h1
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        ❤️ FELIZ 2 MESANIVERSARIO ❤️
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .8 }}
      >
        💖 My Darling 💖
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        Gracias por llegar a mi vida.
        <br />
        Estos dos meses han sido solo el comienzo de una historia que deseo seguir escribiendo contigo.
      </motion.p>

    </section>
  );
}