import Link from "next/link";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Farms", href: "/farm" },
  { label: "Blog", href: "/blog" },
  { label: "Shop All", href: "/products" },
  { label: "Contact", href: "/contact" },
  { label: "Recipes", href: "/recipes" },
];

const categories = [
  { label: "Pure Honey", href: "/categories/pure-honey" },
  { label: "Cold Pressed Oils", href: "/categories/cold-pressed-oils" },
  { label: "Organic Millets", href: "/categories/organic-millets" },
  { label: "Farm Spices", href: "/categories/farm-fresh-spices" },
  { label: "Gift Boxes", href: "/products" },
  { label: "All Products", href: "/products" },
];

const socialIcons = [
  {
    label: "Instagram",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    label: "Facebook",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    label: "Pinterest",
    path: "M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.403.042-3.438.218-.932 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.67.968-2.914 2.172-2.914 1.027 0 1.52.77 1.52 1.688 0 1.027-.653 2.567-.996 3.992-.286 1.194.6 2.168 1.777 2.168 2.132 0 3.771-2.25 3.771-5.49 0-2.873-2.064-4.882-5.01-4.882-3.414 0-5.418 2.56-5.418 5.202 0 1.03.395 2.137.89 2.735a.36.36 0 01.083.345c-.091.369-.293 1.151-.335 1.312-.052.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.27 1.041-1.003 2.343-1.495 3.138C8.719 23.384 10.322 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z",
  },
  {
    label: "YouTube",
    path: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A1F12] text-white/65 pt-20 pb-0 relative overflow-hidden">
      {/* Subtle top vine accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-light-green)]/20 to-transparent" />

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-12 pb-15 border-b border-white/5">
          {/* Brand */}
          <div className="md:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="w-9 h-9 flex items-center justify-center bg-[var(--color-light-green)]/20 text-[var(--color-light-green)] rounded-full text-base backdrop-blur-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
              </span>
              <span className="font-serif text-xl font-semibold text-white tracking-tight">Organic Roots</span>
            </Link>
            <p className="text-sm text-white/45 leading-relaxed mt-5 max-w-72">
              Organic Roots is a family-owned organic farm and lifestyle brand dedicated to bringing nature&apos;s purest bounty from our soil to your soul. Since 2024.
            </p>
            <div className="flex gap-3 mt-6">
              {socialIcons.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-white/45 text-sm hover:border-[var(--color-light-green)]/40 hover:text-[var(--color-light-green)] hover:bg-[var(--color-light-green)]/8 transition-all duration-400"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base font-medium text-white/80 mb-5 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/45 hover:text-[var(--color-light-green)] inline-flex items-center transition-all duration-300 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-[var(--color-light-green)] transition-all duration-300 mr-0 group-hover:mr-2 opacity-0 group-hover:opacity-100" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-base font-medium text-white/80 mb-5 tracking-wide">Categories</h4>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat.label}>
                  <Link
                    href={cat.href}
                    className="text-sm text-white/45 hover:text-[var(--color-light-green)] inline-flex items-center transition-all duration-300 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-[var(--color-light-green)] transition-all duration-300 mr-0 group-hover:mr-2 opacity-0 group-hover:opacity-100" />
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-base font-medium text-white/80 mb-5 tracking-wide">Get in Touch</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@organicroots.com"
                  className="text-sm text-white/45 hover:text-[var(--color-light-green)] inline-flex items-center gap-2.5 transition-all duration-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[var(--color-light-green)]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  hello@organicroots.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+18005551234"
                  className="text-sm text-white/45 hover:text-[var(--color-light-green)] inline-flex items-center gap-2.5 transition-all duration-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[var(--color-light-green)]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  (800) 555-1234
                </a>
              </li>
              <li>
                <span className="text-sm text-white/45 inline-flex items-start gap-2.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[var(--color-light-green)]/60 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>1247 Harvest Lane<br />Sonoma, CA 95476</span>
                </span>
              </li>
            </ul>
            <div className="mt-5 pt-5 border-t border-white/5">
              <p className="text-xs text-white/35 leading-relaxed">
                <span className="text-white/50">Farm Store Hours</span>
                <br />Mon–Sat: 8 AM – 6 PM<br />Sunday: 9 AM – 3 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center py-6 text-xs text-white/30 gap-3">
          <p>&copy; 2024 Organic Roots. All rights reserved. Crafted with nature in mind.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-[var(--color-sage)] transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-[var(--color-sage)] transition-colors duration-300">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-[var(--color-sage)] transition-colors duration-300">
              Shipping Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
