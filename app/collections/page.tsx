import Navbar from "@/components/layout/Navbar";

import Hero from "@/components/collections/Hero";
import SearchBar from "@/components/collections/SearchBar";
import CategoryFilter from "@/components/collections/CategoryFilter";
import ProductGrid from "@/components/collections/ProductGrid";

export default function CollectionsPage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <SearchBar />
        <CategoryFilter />
        <ProductGrid />
      </main>
    </>
  );
}