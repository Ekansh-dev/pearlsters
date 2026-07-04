"use client";

import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";

interface ProductCardProps {
  title: string;
  image: string;
}

export default function ProductCard({
  title,
  image,
}: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-[28px] bg-white shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl">

      <div className="relative h-[380px] overflow-hidden">

        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
        />

      </div>

      <div className="p-8">

        <h3 className="text-2xl font-semibold">
          {title}
        </h3>

        <p className="mt-4 text-gray-600">
          Handcrafted pearl jewellery designed with timeless elegance.
        </p>

        <div className="mt-8 flex gap-4">

          <button className="flex items-center gap-2 rounded-full bg-[#B68D40] px-6 py-3 text-white transition hover:bg-[#9b7737]">
            <MessageCircle size={18} />
            WhatsApp
          </button>

          <button className="flex items-center gap-2 rounded-full border px-6 py-3 transition hover:bg-black hover:text-white">
            View
            <ArrowRight size={18} />
          </button>

        </div>

      </div>

    </div>
  );
}