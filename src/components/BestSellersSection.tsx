import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";

export default function BestSellersSection() {
  const bestsellers = products.slice(0, 4);

  return (
    <section className="bg-[var(--color-background)] section-padding">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="section-label">Best Sellers</span>
            <h2 className="font-serif text-3xl md:text-[40px] font-medium leading-tight text-[var(--color-primary)] mb-3">
              Beloved by Our Community
            </h2>
            <p className="text-base text-[var(--color-text-light)] leading-relaxed max-w-[500px]">
              Customer favorites that have become kitchen staples — each with a fully traceable supply chain.
            </p>
          </div>
          <Link
            href="/products"
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-light)] transition-colors duration-300 mt-4 md:mt-0 shrink-0"
          >
            View All Products
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group bg-white rounded-2xl overflow-hidden card-organic"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider bg-[var(--color-accent)] text-white rounded-full z-10">
                    {product.badge}
                  </span>
                )}
                {/* Origin badge */}
                <div className="absolute top-3 right-3 z-10">
                  <span className="trace-badge">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Traceable
                  </span>
                </div>
                <div className="absolute inset-0 bg-white/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10">
                  <span className="px-5 py-2.5 bg-[var(--color-primary)] text-white rounded-full text-xs font-semibold tracking-wide hover:bg-[var(--color-primary-light)] transition-colors duration-300 shadow-lg">
                    Quick View
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-1.5">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[var(--color-secondary)] mb-1">
                      {product.category}
                    </span>
                    <h3 className="font-serif text-base font-semibold text-[var(--color-primary)]">
                      {product.name}
                    </h3>
                  </div>
                  <span className="font-serif text-lg font-bold text-[var(--color-primary)]">${product.price.toFixed(2)}</span>
                </div>
                <p className="text-xs text-[var(--color-text-muted)] mb-0.5">{product.origin}</p>
                <div className="flex items-center gap-1 text-[var(--color-accent)] text-[11px] mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" viewBox="0 0 20 20" fill={i < Math.floor(product.rating) ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1}>
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-[var(--color-text-muted)] ml-1">({product.reviewCount})</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10 md:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 px-6 py-3 bg-transparent text-[var(--color-primary)] border border-[var(--color-primary)] rounded-full text-sm font-semibold tracking-wide hover:bg-[var(--color-primary)] hover:text-white transition-all duration-400"
          >
            View All Products
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
