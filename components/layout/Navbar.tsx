"use client";

import Link from "next/link";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { useState } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Collections", href: "/collections" },
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-white/10 bg-white/50 backdrop-blur-2xl">
        <Container className="flex h-20 items-center justify-between">

          {/* Logo */}
          <Link href="/" className="text-3xl tracking-wide">
            <span className="text-[#B68D40]">Pearl</span>sters
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="uppercase text-sm tracking-[0.2em] hover:text-[#B68D40] transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-5">
            <Search className="cursor-pointer hover:text-[#B68D40]" size={20} />
            <ShoppingBag className="cursor-pointer hover:text-[#B68D40]" size={20} />
            <Button>View Catalog</Button>
          </div>

          {/* Mobile Menu */}
          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <Menu />
          </button>
        </Container>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white shadow-lg">
          <Container className="py-6 flex flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </Container>
        </div>
      )}
    </header>
  );
}