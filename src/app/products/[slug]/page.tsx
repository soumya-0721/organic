import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { products, getProductBySlug } from "@/data/products";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} | Organic Roots`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  return (
    <>
      {/* Breadcrumb */}
      <section className="bg-[var(--color-background)] pt-36 pb-6">
        <div className="container-site">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
            <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">Home</Link>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/products" className="hover:text-[var(--color-primary)] transition-colors">Products</Link>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-[var(--color-text)]">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Product Detail */}
      <section className="bg-[var(--color-background)] pb-20">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {product.badge && (
                <span className="absolute top-4 left-4 px-4 py-2 text-xs font-semibold uppercase tracking-wide bg-[var(--color-accent)] text-[var(--color-primary)] rounded-full z-10">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Info */}
            <div className="lg:pt-10">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-secondary)] mb-2">
                {product.category}
              </span>
              <h1 className="font-serif text-4xl md:text-[44px] font-medium text-[var(--color-primary)] leading-tight mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1 text-[var(--color-accent)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill={i < Math.floor(product.rating) ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1}>
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-[var(--color-text-muted)]">({product.reviewCount} reviews)</span>
              </div>

              <p className="font-serif text-3xl font-semibold text-[var(--color-primary)] mb-6">
                ${product.price.toFixed(2)}
              </p>

              <p className="text-base text-[var(--color-text-light)] leading-relaxed mb-8">
                {product.longDescription}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button className="px-10 py-4 bg-[var(--color-primary)] text-white rounded-full text-base font-medium tracking-wide hover:bg-[var(--color-primary-light)] hover:-translate-y-0.5 hover:shadow-md transition-all duration-400">
                  Add to Cart — ${product.price.toFixed(2)}
                </button>
                <button className="px-10 py-4 bg-transparent text-[var(--color-primary)] border border-[var(--color-primary)] rounded-full text-base font-medium tracking-wide hover:bg-[var(--color-primary)] hover:text-white transition-all duration-400">
                  Add to Wishlist
                </button>
              </div>

              {/* Details */}
              <div className="border-t border-[var(--color-border)] pt-8 space-y-6">
                <div>
                  <h4 className="font-serif text-lg font-medium text-[var(--color-primary)] mb-2">Product Details</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><span className="text-[var(--color-text-muted)]">Weight:</span> <span className="text-[var(--color-text)]">{product.weight}</span></div>
                    <div><span className="text-[var(--color-text-muted)]">Origin:</span> <span className="text-[var(--color-text)]">{product.origin}</span></div>
                    <div><span className="text-[var(--color-text-muted)]">In Stock:</span> <span className="text-[var(--color-secondary)]">{product.inStock ? "Yes" : "No"}</span></div>
                  </div>
                </div>

                <div>
                  <h4 className="font-serif text-lg font-medium text-[var(--color-primary)] mb-2">Ingredients</h4>
                  <ul className="list-disc pl-5 text-sm text-[var(--color-text-light)] space-y-1">
                    {product.ingredients.map((ing, i) => (
                      <li key={i}>{ing}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-serif text-lg font-medium text-[var(--color-primary)] mb-2">How to Use</h4>
                  <p className="text-sm text-[var(--color-text-light)]">{product.howToUse}</p>
                </div>

                <div>
                  <h4 className="font-serif text-lg font-medium text-[var(--color-primary)] mb-2">Benefits</h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {product.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-[var(--color-text-light)]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[var(--color-secondary)] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
