"use client";

import { useState } from "react";
import Image from "next/image";

export default function NewsletterSection() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="bg-[var(--color-primary)] section-padding relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1920&q=80"
          alt="Warm organic farm kitchen with fresh produce in wooden baskets"
          fill
          className="object-cover opacity-[0.07]"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] via-transparent to-[var(--color-primary)] z-[1]" />
      <div className="container-site relative z-[2]">
        <div className="max-w-[700px] mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[2px] uppercase text-[var(--color-accent)] mb-4">
            <span className="w-6 h-px bg-[var(--color-accent)]" />
            Stay Connected
            <span className="w-6 h-px bg-[var(--color-accent)]" />
          </span>
          <h2 className="font-serif text-3xl md:text-[40px] font-medium leading-tight text-white mb-3">
            Join the Family
          </h2>
          <p className="text-base text-white/70 leading-relaxed max-w-[480px] mx-auto mb-8">
            Be the first to discover new harvests, seasonal recipes, and exclusive offers. Plus, enjoy 10% off your first order.
          </p>

          <form onSubmit={handleSubmit} className="max-w-[480px] mx-auto mb-8">
            <div className="flex gap-2 bg-white/10 border border-white/20 rounded-full p-1.5 focus-within:border-[var(--color-accent)] focus-within:bg-white/[0.12] transition-all duration-300">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-5 py-3 bg-transparent text-white text-sm placeholder:text-white/40 outline-none min-w-0"
              />
              <button
                type="submit"
                className={`px-6 py-3 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
                  subscribed
                    ? "bg-[var(--color-secondary)] text-white"
                    : "bg-[var(--color-accent)] text-[var(--color-primary)] hover:bg-[var(--color-accent-light)]"
                }`}
              >
                {subscribed ? "Subscribed!" : "Subscribe"}
              </button>
            </div>
            <div className="flex items-center justify-center gap-1.5 mt-3 text-xs text-white/40">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              No spam. Unsubscribe anytime.
            </div>
          </form>

          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z", label: "10% Off First Order" },
              { icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", label: "Weekly Farm Updates" },
              { icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253", label: "Exclusive Recipes" },
              { icon: "M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2-1 2 1 2-1 2 1 2-1 2 1z", label: "Early Access" },
            ].map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-white/50 text-xs">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={b.icon} />
                </svg>
                {b.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
