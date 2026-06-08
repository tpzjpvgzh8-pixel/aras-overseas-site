"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/brands", label: "Products" },
  { href: "/about", label: "Our Story" },
  { href: "/technology", label: "Craftsmanship" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-washi border-b border-[#111111]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none" onClick={() => setOpen(false)}>
            <span className="font-display text-xl font-light tracking-[0.3em] text-[#111111] uppercase">
              ARAS
            </span>
            <span className="text-[#999] text-[8px] tracking-[0.2em] mt-0.5 font-sans">
              Kaga · Ishikawa · Japan
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-widest uppercase font-sans transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-akane"
                    : "text-[#444] hover:text-[#111]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="text-xs tracking-widest uppercase font-sans bg-[#111111] text-white hover:bg-[#333] px-6 py-2.5 transition-colors duration-200"
            >
              Partner with Us
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-[#111] p-1"
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav className="md:hidden pb-6 border-t border-[#111]/10 pt-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block text-xs tracking-widest uppercase text-[#444] hover:text-[#111] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block mt-4 text-center text-xs tracking-widest uppercase bg-[#111] text-white px-6 py-3 transition-colors"
            >
              Partner with Us
            </Link>
          </nav>
        )}
      </div>
      {/* Red accent line at very bottom */}
      <div className="h-px bg-akane opacity-60" />
    </header>
  );
}
