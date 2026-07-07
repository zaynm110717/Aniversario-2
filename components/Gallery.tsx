"use client";

import { motion } from "framer-motion";

const fotos = [
  "/images/foto1.jpg",
  "/images/foto2.jpg",
  "/images/foto3.jpg",
  "/images/foto4.jpg",
  "/images/foto5.jpg",
  "/images/foto6.jpg",
  "/images/foto7.jpg",
  "/images/foto8.jpg",
  "/images/foto9.jpg",
  "/images/foto10.jpg",

];

export default function Gallery() {
  return (
    <section className="gallery">
      <h2>Nuestros recuerdos 📸</h2>

      <div className="gallery-grid">
        {fotos.map((foto, index) => (
          <motion.img
            key={index}
            src={foto}
            alt={`Foto ${index + 1}`}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          />
        ))}
      </div>
    </section>
  );
}