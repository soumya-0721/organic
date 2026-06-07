import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";

export default function BestSellersSection() {
  const bestsellers = products.slice(0, 4);

  return (
    <section className="bg-white section-padding bg-organic-radial">
      <div className="container-site">
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4 before:inline-block before:w-6 before:h-px before:bg-[var(--color-secondary)] before:align-middle before:mr-3 after:inline-block after:w-6 after:h-px after:bg-[var(--color-secondary)] after:align-middle after:ml-3">
            Best Sellers
          </span>
          <h2 className="font-serif text-4xl md:text-[48px] font-medium leading-tight text-[var(--color-primary)] mb-4">
            Beloved by Our Community
          </h2>
          <p className="text-lg text-[var(--color-text-light)] leading-relaxed">
            Customer favorites that have become kitchen staples in homes across the country.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 grow-in">
          {bestsellers.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group bg-[var(--color-background)] rounded-xl overflow-hidden card-organic"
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
                  <span className="px-6 py-2.5 bg-[var(--color-primary)] text-white rounded-full text-sm font-medium hover:bg-[var(--color-primary-light)] transition-colors duration-300">
                    View Product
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
                <div className="flex items-center gap-1 text-[var(--color-accent)] text-xs mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 20 20" fill={i < Math.floor(product.rating) ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1}>
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-[var(--color-text-muted)] ml-1">({product.reviewCount})</span>
                </div>
                <p className="text-sm text-[var(--color-text-light)] leading-relaxed mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-semibold text-[var(--color-primary)]">${product.price.toFixed(2)}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">
                    View Details
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-[var(--color-primary)] border border-[var(--color-primary)] rounded-full text-base font-medium tracking-wide hover:bg-[var(--color-primary)] hover:text-white hover:-translate-y-0.5 transition-all duration-400"
          >
            View All Products
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
