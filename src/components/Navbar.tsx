"use client";

import Link from "next/link";
import { useState } from "react";
import { T } from "gt-next";
import { LocaleSelector } from "gt-next/client";
import GitHubIcon from "./GitHubIcon";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-sm border-b border-[#F2B5BC]/30 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl text-[#4A2C2A] font-bold tracking-tight">
          <T>La Petite Boulangerie</T>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          <T>
            <Link href="/menu" className="text-[#4A2C2A] hover:text-[#D4727E] transition-colors font-medium">
              Menu
            </Link>
            <Link href="/custom-cakes" className="text-[#4A2C2A] hover:text-[#D4727E] transition-colors font-medium">
              Custom Cakes
            </Link>
            <Link href="/orders" className="text-[#4A2C2A] hover:text-[#D4727E] transition-colors font-medium">
              Order History
            </Link>
          </T>
          <GitHubIcon />
          <LocaleSelector />
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#4A2C2A] p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[#F2B5BC]/30 bg-white px-4 py-4 space-y-3">
          <T>
            <Link href="/menu" className="block text-[#4A2C2A] hover:text-[#D4727E] font-medium" onClick={() => setOpen(false)}>
              Menu
            </Link>
            <Link href="/custom-cakes" className="block text-[#4A2C2A] hover:text-[#D4727E] font-medium" onClick={() => setOpen(false)}>
              Custom Cakes
            </Link>
            <Link href="/orders" className="block text-[#4A2C2A] hover:text-[#D4727E] font-medium" onClick={() => setOpen(false)}>
              Order History
            </Link>
          </T>
          <div className="flex items-center gap-4 pt-2">
            <GitHubIcon />
            <LocaleSelector />
          </div>
        </div>
      )}
    </nav>
  );
}
