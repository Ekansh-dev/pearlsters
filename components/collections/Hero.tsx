"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="relative h-[60vh] bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/catalog-banner.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex h-full items-center justify-center text-center px-6">

        <div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="uppercase tracking-[0.4em] text-[#D8BF7A]"
          >
            Pearl Collections
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-6xl md:text-8xl text-white"
          >
            Discover
            <br />
            Timeless Beauty
          </motion.h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-gray-200">
            Explore handcrafted pearl jewellery created for elegance,
            celebrations and everyday luxury.
          </p>

        </div>

      </div>
    </section>
  );
}