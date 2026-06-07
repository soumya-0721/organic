import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { categories } from "@/data/categories";

export const metadata: Metadata = {
  title: "Categories | Organic Roots",
  description: "Explore our product categories: pure honey, cold-pressed oils, organic millets, and farm-fresh spices. Each category tells a story of tradition and quality.",
};

export default function CategoriesPage() {
  return (
    <>
      <section className="bg-[var(--color-background)] pt-40 pb-20">
        <div className="container-site">
          <div className="max-w-[700px]">
            <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4">
              Browse
            </span>
            <h1 className="font-serif text-4xl md:text-[56px] font-medium leading-tight text-[var(--color-primary)] mb-4">
              Our Categories
            </h1>
            <p className="text-lg text-[var(--color-text-light)] leading-relaxed max-w-[560px]">
              From golden honey to ancient grains, each category represents our commitment to purity, quality, and ethical sourcing.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-20">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group relative rounded-2xl overflow-hidden"
              >
                <div className="relative aspect-[16/9] md:aspect-[3/2] overflow-hidden rounded-2xl">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-600 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(27,58,45,0.85)] via-[rgba(27,58,45,0.15)] to-transparent z-10" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 z-20">
                    <h2 className="font-serif text-3xl md:text-4xl font-medium text-white mb-2">
                      {category.name}
                    </h2>
                    <p className="text-sm md:text-base text-white/80 leading-relaxed max-w-xl mb-4">
                      {category.story}
                    </p>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
                      Explore {category.name}
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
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
