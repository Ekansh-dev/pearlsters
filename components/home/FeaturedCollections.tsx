import SectionHeading from "@/components/ui/SectionHeading";
import CollectionCard from "@/components/products/CollectionCard";
import { categories } from "@/data/categories";

export default function FeaturedCollections() {
  return (
    <section className="py-28 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-8">

        <SectionHeading
          eyebrow="Luxury Crafted"
          title="Featured Collections"
          description="Explore handcrafted pearl collections designed with timeless elegance."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {categories.map((item) => (
            <CollectionCard
              key={item.id}
              title={item.title}
              image={item.image}
              //description={item.description}
            />
          ))}

        </div>

      </div>
    </section>
  );
}