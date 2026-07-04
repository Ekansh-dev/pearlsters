"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface CollectionCardProps {
  title: string;
  image: string;
  description?: string;
}

export default function CollectionCard({
  title,
  image,
  description,
}: CollectionCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-lg"
    >
      <div className="relative h-80 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-semibold">{title}</h3>

        {description && (
          <p className="mt-3 text-gray-600">
            {description}
          </p>
        )}

        <button className="mt-6 text-[#B68D40] font-semibold">
          View Collection →
        </button>
      </div>
    </motion.div>
  );
}