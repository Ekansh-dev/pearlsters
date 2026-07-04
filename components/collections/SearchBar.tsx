"use client";

import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-4xl px-6">

        <div className="flex items-center rounded-full border border-gray-300 px-6 py-4 shadow-sm">

          <Search className="text-gray-500" />

          <input
            className="ml-4 w-full outline-none"
            placeholder="Search pearl collections..."
          />

        </div>

      </div>
    </section>
  );
}