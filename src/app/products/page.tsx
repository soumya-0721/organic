import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "All Products | Organic Roots",
  description: "Browse our collection of organic honey, cold-pressed oils, millets, and farm-fresh spices. Each product is ethically sourced from family farms.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-[var(--color-background)] pt-40 pb-20">
        <div className="container-site">
          <div className="max-w-[700px]">
            <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4">
              Our Collection
            </span>
            <h1 className="font-serif text-4xl md:text-[56px] font-medium leading-tight text-[var(--color-primary)] mb-4">
              All Products
            </h1>
            <p className="text-lg text-[var(--color-text-light)] leading-relaxed max-w-[560px]">
              Every product in our collection is thoughtfully sourced, ethically produced, and delivered with care. From pure wild honey to cold-pressed oils and ancient grains.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="bg-white pb-20">
        <div className="container-site">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group bg-[var(--color-background)] rounded-xl overflow-hidden transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_12px_48px_rgba(27,58,45,0.14)]"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-600 group-hover:scale-108"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide bg-[var(--color-accent)] text-[var(--color-primary)] rounded-full z-10">
                      {product.badge}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-[rgba(245,240,232,0.6)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10">
                    <span className="px-6 py-2.5 bg-[var(--color-primary)] text-white rounded-full text-sm font-medium">
                      Quick View
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--color-secondary)] mb-1.5">
                    {product.category}
                  </span>
                  <h3 className="font-serif text-lg font-medium text-[var(--color-primary)] mb-1.5">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-xl font-semibold text-[var(--color-primary)]">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)] flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-300">
                      Details
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
