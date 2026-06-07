"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const navItems = [
  { label: "Shop", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Our Farm", href: "/farm" },
  { label: "Recipes", href: "/recipes" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-400 ${
          scrolled
            ? "bg-[var(--color-background)]/92 backdrop-blur-xl shadow-[0_1px_0_var(--color-border-light)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container-site">
          <nav className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 group">
              <span className="w-8 h-8 flex items-center justify-center bg-[var(--color-primary)] text-white rounded-lg text-sm transition-all duration-300 group-hover:rounded-xl group-hover:shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
              </span>
              <span className="font-serif text-lg font-semibold text-[var(--color-primary)] tracking-tight">
                Organic Roots
              </span>
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-[var(--color-text)]/80 tracking-wide relative py-1 after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1.5px] after:bg-[var(--color-primary)] after:transition-all after:duration-400 hover:after:w-full hover:text-[var(--color-primary)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="flex items-center gap-1">
              <button className="w-9 h-9 flex items-center justify-center rounded-lg text-[var(--color-text)]/60 hover:text-[var(--color-primary)] hover:bg-[var(--color-background-alt)] transition-all duration-300" aria-label="Search">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="w-9 h-9 flex items-center justify-center rounded-lg text-[var(--color-text)]/60 hover:text-[var(--color-primary)] hover:bg-[var(--color-background-alt)] transition-all duration-300 relative" aria-label="Shopping Bag">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-[var(--color-accent)] text-[10px] font-bold text-white rounded-full flex items-center justify-center">0</span>
              </button>
              <button
                className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-1 rounded-lg hover:bg-[var(--color-background-alt)] transition-all duration-300"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Menu"
              >
                <span className={`block w-4.5 h-0.5 bg-[var(--color-primary)] rounded transition-all duration-300 ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`} />
                <span className={`block w-4.5 h-0.5 bg-[var(--color-primary)] rounded transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`block w-4.5 h-0.5 bg-[var(--color-primary)] rounded transition-all duration-300 ${menuOpen ? "-translate-y-[6px] -rotate-45" : ""}`} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-[var(--color-primary)]/50 z-40 transition-opacity duration-400 lg:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 w-[75%] max-w-xs h-full bg-white z-[60] shadow-[-10px_0_40px_rgba(0,0,0,0.08)] transition-all duration-400 lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col pt-24 pb-10 px-8 gap-5 h-full">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-base font-medium text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-auto pt-6 border-t border-[var(--color-border-light)]">
            <Link
              href="/products"
              className="inline-flex items-center justify-center w-full px-6 py-3 bg-[var(--color-primary)] text-white rounded-full text-sm font-medium tracking-wide hover:bg-[var(--color-primary-light)] transition-all duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Shop All Products
            </Link>
            <p className="text-xs text-[var(--color-text-muted)] mt-3 text-center">
              Free shipping on orders over $50
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
