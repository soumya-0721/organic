import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: `${category.name} | Organic Roots`,
    description: category.description,
  };
}

export default async function CategoryDetailPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const products = getProductsByCategory(slug);

  return (
    <>
      <section className="bg-[var(--color-background)] pt-36 pb-6">
        <div className="container-site">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
            <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">Home</Link>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/categories" className="hover:text-[var(--color-primary)] transition-colors">Categories</Link>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-[var(--color-text)]">{category.name}</span>
          </nav>
        </div>
      </section>

      <section className="bg-[var(--color-background)] pb-10">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-secondary)] mb-2">
                Category
              </span>
              <h1 className="font-serif text-4xl md:text-[48px] font-medium text-[var(--color-primary)] leading-tight mb-4">
                {category.name}
              </h1>
              <p className="text-base text-[var(--color-text-light)] leading-relaxed mb-4">
                {category.description}
              </p>
              <p className="text-sm text-[var(--color-text-muted)]">
                {products.length} product{products.length !== 1 ? "s" : ""} in this category
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white pb-20">
        <div className="container-site">
          <h2 className="font-serif text-3xl font-medium text-[var(--color-primary)] mb-10">
            {products.length > 0 ? "Products in this Category" : "No products yet"}
          </h2>
          {products.length > 0 ? (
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
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-medium text-[var(--color-primary)] mb-1">{product.name}</h3>
                    <p className="text-sm text-[var(--color-text-light)] leading-relaxed mb-3 line-clamp-2">{product.description}</p>
                    <span className="font-serif text-xl font-semibold text-[var(--color-primary)]">${product.price.toFixed(2)}</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-[var(--color-text-muted)]">No products available in this category yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
