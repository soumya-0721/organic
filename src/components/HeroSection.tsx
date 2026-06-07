"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!particlesRef.current) return;
    const container = particlesRef.current;
    const count = 20;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement("div");
      const size = 2 + Math.random() * 4;
      particle.style.cssText = `
        position: absolute;
        border-radius: 50%;
        opacity: 0;
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        background: rgba(201, 149, 60, ${0.04 + Math.random() * 0.06});
        animation: float ${10 + Math.random() * 10}s ease-in-out ${Math.random() * 10}s infinite;
        pointer-events: none;
      `;
      container.appendChild(particle);
    }

    return () => { container.innerHTML = ""; };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--color-background)]">
      {/* Background Image with subtle overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80"
          alt="Beautiful organic farm at sunrise with golden light over fields"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-background)]/90 via-[#E8F0E4]/85 to-[var(--color-background)]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-background)]/20 via-transparent to-[var(--color-background)]/20" />
        <div ref={particlesRef} className="absolute inset-0" />
      </div>

      <div className="container-site relative z-10 w-full">
        <div className="max-w-[1100px] mx-auto pt-24 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div>
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded-full text-[11px] font-semibold tracking-wide">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Certified Organic
                </span>
                <span className="w-px h-3 bg-[var(--color-border)]" />
                <span className="text-[11px] font-medium text-[var(--color-text-muted)]">Est. 2024</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-medium leading-[1.08] text-[var(--color-primary)] mb-5 tracking-tight">
                Fresh Organic Grocery
                <span className="block text-[var(--color-accent)]">Delivered Direct</span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--color-text-light)] max-w-[520px] mb-8 leading-relaxed">
                We believe in radical honesty. Every product comes with a verifiable supply ledger — 
                from the farm where it was grown to the moment it arrives at your doorstep.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[var(--color-primary)] text-white rounded-full text-sm font-semibold tracking-wide hover:bg-[var(--color-primary-light)] hover:shadow-lg hover:shadow-[var(--color-primary)]/20 transition-all duration-400"
                >
                  Shop the Harvest
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/farm"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-transparent text-[var(--color-primary)] border border-[var(--color-primary)] rounded-full text-sm font-semibold tracking-wide hover:bg-[var(--color-primary)] hover:text-white transition-all duration-400"
                >
                  Trace Your Food
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </Link>
              </div>

              {/* Trust bar */}
              <div className="flex flex-wrap gap-5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[var(--color-sage)]/30 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-[var(--color-text)]">Direct from Farms</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[var(--color-sage)]/30 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-[var(--color-text)]">48hr Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[var(--color-sage)]/30 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-[var(--color-text)]">Traceable Supply</span>
                </div>
              </div>
            </div>

            {/* Right: Product Showcase */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-400">
                  <Image
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80"
                    alt="Wild Forest Honey"
                    width={300}
                    height={380}
                    className="w-full h-[220px] object-cover"
                  />
                  <div className="bg-white p-4">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-serif text-sm font-semibold text-[var(--color-primary)]">Wild Forest Honey</h3>
                      <span className="trace-badge text-[9px]">Traceable</span>
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)]">Western Ghats, India</p>
                  </div>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-400">
                  <Image
                    src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80"
                    alt="Extra Virgin Olive Oil"
                    width={300}
                    height={380}
                    className="w-full h-[200px] object-cover"
                  />
                  <div className="bg-white p-4">
                    <h3 className="font-serif text-sm font-semibold text-[var(--color-primary)]">Extra Virgin Olive Oil</h3>
                    <p className="text-xs text-[var(--color-text-muted)]">Tuscany, Italy</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-400">
                  <Image
                    src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&q=80"
                    alt="Pearl Millet"
                    width={300}
                    height={380}
                    className="w-full h-[200px] object-cover"
                  />
                  <div className="bg-white p-4">
                    <h3 className="font-serif text-sm font-semibold text-[var(--color-primary)]">Pearl Millet Flour</h3>
                    <p className="text-xs text-[var(--color-text-muted)]">Rajasthan, India</p>
                  </div>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-400">
                  <Image
                    src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80"
                    alt="Golden Turmeric"
                    width={300}
                    height={380}
                    className="w-full h-[220px] object-cover"
                  />
                  <div className="bg-white p-4">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-serif text-sm font-semibold text-[var(--color-primary)]">Golden Turmeric</h3>
                      <span className="trace-badge text-[9px]">Traceable</span>
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)]">Kerala, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--color-text-muted)] text-[10px] font-medium tracking-widest uppercase animate-[bounce_2s_ease-in-out_infinite]">
        <span>Scroll</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
