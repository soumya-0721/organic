"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[var(--color-background)] pt-24">
      <div className="container-site text-center">
        <span className="font-serif text-[100px] font-semibold text-[var(--color-primary)] opacity-20 leading-none">
          Oops
        </span>
        <h1 className="font-serif text-3xl font-medium text-[var(--color-primary)] mt-4 mb-4">
          Something Went Wrong
        </h1>
        <p className="text-base text-[var(--color-text-light)] max-w-[480px] mx-auto mb-8">
          We encountered an unexpected error. It&apos;s not you—it&apos;s us. Please try again.
        </p>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-primary)] text-white rounded-full text-base font-medium tracking-wide hover:bg-[var(--color-primary-light)] hover:-translate-y-0.5 hover:shadow-md transition-all duration-400"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
