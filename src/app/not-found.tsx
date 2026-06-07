import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Organic Roots",
};

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-[var(--color-background)] pt-24">
      <div className="container-site text-center">
        <span className="font-serif text-[120px] font-semibold text-[var(--color-primary)] opacity-20 leading-none">
          404
        </span>
        <h1 className="font-serif text-4xl font-medium text-[var(--color-primary)] mt-4 mb-4">
          Page Not Found
        </h1>
        <p className="text-lg text-[var(--color-text-light)] max-w-[480px] mx-auto mb-8">
          We couldn&apos;t find the page you&apos;re looking for. It may have been moved, or perhaps it never existed — just like synthetic pesticides on our farm.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-primary)] text-white rounded-full text-base font-medium tracking-wide hover:bg-[var(--color-primary-light)] hover:-translate-y-0.5 hover:shadow-md transition-all duration-400"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Back to Home
        </Link>
      </div>
    </section>
  );
}
