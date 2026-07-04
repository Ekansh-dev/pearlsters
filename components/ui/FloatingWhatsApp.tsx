"use client";

import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  const phone = "9989908123"; // Replace with your WhatsApp number
  const message =
    "Hello! I'm interested in your Pearlsters pearl collections.";

  return (
    <a
      href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed
        bottom-6
        right-6
        z-50
        flex
        h-16
        w-16
        items-center
        justify-center
        rounded-full
        bg-[#25D366]
        text-white
        shadow-2xl
        transition-all
        duration-300
        hover:scale-110
      "
    >
      <MessageCircle size={30} />
    </a>
  );
}