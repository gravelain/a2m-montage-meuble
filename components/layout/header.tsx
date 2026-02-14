"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <h1 className="text-xl font-bold text-blue-900">AMINA Montage</h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-4">
          {["Accueil", "Services", "Devis"].map((item) => {
            const href = item === "Accueil" ? "/" : `/${item.toLowerCase()}`;
            return (
              <Link
                key={item}
                href={href}
                className="px-5 py-2 rounded-full font-semibold bg-gradient-to-r from-blue-500 to-blue-600 text-white transform transition-all duration-200 hover:scale-105 hover:from-blue-600 hover:to-blue-700"
              >
                {item}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md text-blue-700 hover:bg-blue-100 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-sm flex flex-col items-center py-4 space-y-2">
          {["Accueil", "Services", "Devis"].map((item) => {
            const href = item === "Accueil" ? "/" : `/${item.toLowerCase()}`;
            return (
              <Link
                key={item}
                href={href}
                onClick={() => setIsOpen(false)}
                className="w-full text-center px-5 py-2 rounded-full font-semibold bg-gradient-to-r from-blue-500 to-blue-600 text-white transform transition-all duration-200 hover:scale-105 hover:from-blue-600 hover:to-blue-700"
              >
                {item}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
