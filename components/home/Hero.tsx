"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      className="relative h-screen overflow-hidden"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Luxury Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/60" />

      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            className="uppercase tracking-[0.45em] text-[#D8BF7A]"
          >
            Luxury Pearl Jewellery
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .2 }}
            className="mt-8 text-7xl md:text-8xl text-white leading-tight max-w-5xl"
          >
            Timeless
            <br />
            Elegance.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .5 }}
            className="mt-8 max-w-xl text-xl text-gray-200 leading-8"
          >
            Discover handcrafted pearl jewellery inspired by
            heritage, craftsmanship and timeless beauty.
          </motion.p>

          <motion.div
            className="mt-12 flex gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .8 }}
          >
            <Button>
              Explore Collection
            </Button>

            <button className="rounded-full border border-white px-8 py-4 text-white hover:bg-white hover:text-black transition">
              View Catalog
            </button>

          </motion.div>

        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce">
        ↓
      </div>

    </section>
  );
}