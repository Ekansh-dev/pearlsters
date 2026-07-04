"use client";

import { categories } from "@/data/categories";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  return (
    <section className="bg-[#faf9f6] py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {categories.map((item) => (
            <ProductCard
              key={item.id}
              title={item.title}
              image={item.image}
            />
          ))}

        </div>

      </div>
    </section>
  );
}