const categories = [
  "All",
  "Necklaces",
  "Earrings",
  "Bracelets",
  "Loose Pearls",
  "Custom Jewellery",
];

export default function CategoryFilter() {
  return (
    <section className="pb-10">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4 px-6">

        {categories.map((item) => (
          <button
            key={item}
            className="rounded-full border px-6 py-3 transition hover:bg-[#B68D40] hover:text-white"
          >
            {item}
          </button>
        ))}

      </div>
    </section>
  );
}