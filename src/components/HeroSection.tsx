"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!particlesRef.current) return;
    const container = particlesRef.current;
    const colors = [
      "rgba(122, 154, 90, 0.25)",
      "rgba(197, 165, 90, 0.18)",
      "rgba(27, 58, 45, 0.12)",
      "rgba(197, 165, 90, 0.12)",
      "rgba(122, 154, 90, 0.18)",
    ];
    const leafColors = [
      "rgba(122, 154, 90, 0.15)",
      "rgba(90, 130, 70, 0.12)",
      "rgba(160, 180, 100, 0.1)",
    ];
    const count = window.innerWidth < 768 ? 30 : 60;

    for (let i = 0; i < count; i++) {
      const isLeaf = i > count * 0.6;
      const particle = document.createElement("div");
      
      if (isLeaf) {
        // Leaf-shaped particles - float upward from bottom
        const size = 6 + Math.random() * 10;
        particle.innerHTML = `<svg viewBox="0 0 24 24" fill="${leafColors[Math.floor(Math.random() * leafColors.length)]}" width="${size}" height="${size}">
          <path d="M12 2C9.5 8 4 12 4 16c0 3.3 2.7 6 6 6 2 0 3.8-1 5-2.5C16.2 21 18 22 20 22c3.3 0 6-2.7 6-6 0-4-5.5-8-8-14h-6z" transform="rotate(${Math.random() * 360} 12 12)"/>
        </svg>`;
        particle.style.cssText = `
          position: absolute;
          opacity: 0;
          left: ${Math.random() * 100}%;
          bottom: -5%;
          animation: leafFloat ${15 + Math.random() * 20}s ease-in-out ${Math.random() * 30}s infinite;
          pointer-events: none;
        `;
      } else {
        // Original circle particles
        const size = 3 + Math.random() * 10;
        particle.style.cssText = `
          position: absolute;
          border-radius: 50%;
          opacity: 0;
          width: ${size}px;
          height: ${size}px;
          left: ${Math.random() * 100}%;
          top: ${Math.random() * 100}%;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          animation: float ${8 + Math.random() * 8}s ease-in-out ${Math.random() * 10}s infinite;
          pointer-events: none;
        `;
      }
      container.appendChild(particle);
    }

    return () => { container.innerHTML = ""; };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80"
          alt="Beautiful organic farm at sunrise with golden light over fields"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-background)]/92 via-[#E8F0E4]/88 to-[var(--color-background)]/92" />
        <div ref={particlesRef} className="absolute inset-0" />
      </div>

      <div className="container-site relative z-10 w-full">
        <div className="max-w-[1200px] mx-auto text-center pt-20 pb-20">
          <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-6 px-5 py-2 border border-[rgba(122,154,90,0.3)] rounded-full">
            Organic Roots Est. 2024
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-medium leading-[1.1] text-[var(--color-primary)] mb-7 tracking-tight">
            From Soil<br />To Soul
          </h1>

          <p className="text-lg text-[var(--color-text-light)] max-w-[620px] mx-auto mb-10 leading-relaxed">
            We cultivate nature&apos;s finest harvest—pure honey, cold-pressed oils, organic millets, and farm-fresh spices—delivered from our family farms to your table with love and integrity.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <Link href="/products" className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-primary)] text-white rounded-full text-base font-medium tracking-wide hover:bg-[var(--color-primary-light)] hover:-translate-y-0.5 hover:shadow-md transition-all duration-400">
              Explore Collection
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="/farm" className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-[var(--color-primary)] border border-[var(--color-primary)] rounded-full text-base font-medium tracking-wide hover:bg-[var(--color-primary)] hover:text-white hover:-translate-y-0.5 transition-all duration-400">
              Meet Our Farmers
            </Link>
          </div>

          <div className="flex justify-center gap-8 sm:gap-16 flex-wrap">
            {[
              { number: "1200+", label: "Happy Families" },
              { number: "15+", label: "Farm Partners" },
              { number: "100%", label: "Certified Organic" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <span className="block font-serif text-3xl sm:text-4xl font-semibold text-[var(--color-primary)]">
                  {stat.number}
                </span>
                <span className="block text-sm text-[var(--color-text-muted)] font-medium tracking-wide mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--color-text-muted)] text-xs font-medium tracking-widest uppercase animate-[bounce_2s_ease-in-out_infinite]">
        <span>Scroll to explore</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
