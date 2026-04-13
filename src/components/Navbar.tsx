"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "Problem", href: "#problem" },
  { label: "Solution", href: "#solution" },
  { label: "Features", href: "#features" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#final-cta" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-canvas/75 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2">
          <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-primary to-energy shadow-[0_0_24px_-4px_rgba(14,165,233,0.7)]">
            <span className="h-2 w-2 rounded-full bg-white" />
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-white">
            Renewlanding
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-text-secondary hover:text-white transition"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#final-cta"
          className="hidden sm:inline-flex items-center rounded-lg bg-white/10 hover:bg-white/15 backdrop-blur border border-white/15 px-4 py-2 text-sm font-semibold text-white transition"
        >
          Book a Demo
        </a>
      </div>
    </header>
  );
}
