"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { testimonials } from "@/data/testimonials";

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [perView, setPerView] = useState(3);
  const maxIndex = Math.max(testimonials.length - perView, 0);

  const updatePerView = useCallback(() => {
    const w = window.innerWidth;
    setPerView(w < 768 ? 1 : w < 1024 ? 2 : 3);
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const handler = () => {
      clearTimeout(timer);
      timer = setTimeout(updatePerView, 200);
    };
    updatePerView();
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("resize", handler);
      clearTimeout(timer);
    };
  }, [updatePerView]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c >= maxIndex ? 0 : c + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [maxIndex]);

  const goTo = (index: number) => {
    setCurrent(Math.max(0, Math.min(index, maxIndex)));
  };

  const visibleTestimonials = testimonials.slice(current, current + perView);

  return (
    <section className="bg-white section-padding">
      <div className="container-site">
        <div className="text-center max-w-[650px] mx-auto mb-14">
          <span className="section-label justify-center">Testimonials</span>
          <h2 className="font-serif text-3xl md:text-[40px] font-medium leading-tight text-[var(--color-primary)] mb-3">
            What Our Community Says
          </h2>
          <p className="text-base text-[var(--color-text-light)] leading-relaxed">
            Hear from families who trust us for their daily nutrition.
          </p>
        </div>

        <div className="max-w-[1100px] mx-auto overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${current * (100 / perView + 24 / (perView === 1 ? 768 : perView === 2 ? 600 : 400))}%)` }}
          >
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-[var(--color-background)] rounded-2xl p-8 shrink-0 card-organic border border-[var(--color-border-light)]"
                style={{
                  minWidth: perView === 1 ? "100%" : perView === 2 ? "calc(50% - 12px)" : "calc(33.333% - 16px)",
                }}
              >
                <div className="flex gap-0.5 text-[var(--color-accent)] text-sm mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-[var(--color-text)] leading-relaxed italic mb-6">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 ring-2 ring-[var(--color-border)]">
                    <Image src={t.avatar} alt={t.name} width={40} height={40} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <strong className="block font-serif text-sm font-semibold text-[var(--color-primary)]">{t.name}</strong>
                    <span className="text-xs text-[var(--color-text-muted)]">{t.title} &middot; {t.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => goTo(current - 1)}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300"
            aria-label="Previous testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-6 bg-[var(--color-primary)]" : "w-2 bg-[var(--color-border)]"}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={() => goTo(current + 1)}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300"
            aria-label="Next testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
