"use client";

import { motion } from "framer-motion";

interface ButtonProps {
  children: React.ReactNode;
}

export default function Button({ children }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className="rounded-full bg-[#B68D40] px-6 py-3 text-white shadow-lg transition"
    >
      {children}
    </motion.button>
  );
}