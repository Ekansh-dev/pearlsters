"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="relative h-[70vh] bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/contact-banner.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="text-center px-6">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="uppercase tracking-[0.4em] text-[#D8BF7A]"
          >
            Contact Pearlsters
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-6xl md:text-8xl text-white"
          >
            Let's Create
            <br />
            Something Beautiful.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mx-auto mt-8 max-w-2xl text-lg text-gray-200"
          >
            Whether you're looking for a timeless pearl collection or a
            custom-designed piece, we're here to help.
          </motion.p>

        </div>
      </div>
    </section>
  );
}