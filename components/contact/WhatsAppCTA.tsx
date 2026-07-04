"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppCTA() {
  const phone = "9989908123"; // Replace with your WhatsApp number

  const message =
    "Hello! I'm interested in your pearl collections.";

  return (
    <section className="bg-[#111827] py-24">
      <div className="mx-auto max-w-5xl px-6 text-center">

        <MessageCircle
          className="mx-auto text-[#25D366]"
          size={60}
        />

        <h2 className="mt-8 text-5xl text-white">
          Prefer WhatsApp?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
          Talk directly with us about custom jewellery,
          exhibitions or available collections.
        </p>

        <a
          href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
          target="_blank"
          className="mt-10 inline-block rounded-full bg-[#25D366] px-10 py-5 text-lg font-medium text-white transition hover:scale-105"
        >
          Chat on WhatsApp
        </a>

      </div>
    </section>
  );
}