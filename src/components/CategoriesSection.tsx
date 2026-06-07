import Link from "next/link";
import Image from "next/image";
import { categories } from "@/data/categories";

export default function CategoriesSection() {
  return (
    <section className="bg-white section-padding relative">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="section-label">Our Collection</span>
            <h2 className="font-serif text-3xl md:text-[40px] font-medium leading-tight text-[var(--color-primary)] mb-3">
              Nature&apos;s Finest Offerings
            </h2>
            <p className="text-base text-[var(--color-text-light)] leading-relaxed max-w-[500px]">
              Hand-harvested with care from our family-owned farms, each product tells a story of purity and tradition.
            </p>
          </div>
          <Link
            href="/categories"
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-light)] transition-colors duration-300 mt-4 md:mt-0 shrink-0"
          >
            Browse All Categories
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group relative rounded-2xl overflow-hidden card-organic bg-[var(--color-background)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-107"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,61,46,0.8)] via-[rgba(10,61,46,0.1)] to-transparent z-10" />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <h3 className="font-serif text-xl md:text-2xl font-medium text-white mb-1">
                    {category.name}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed max-h-0 overflow-hidden opacity-0 group-hover:max-h-24 group-hover:opacity-100 group-hover:mb-3 transition-all duration-400">
                    {category.story}
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/60">{category.productCount} Products</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent)] group-hover:gap-1.5 transition-all duration-300">
                      Explore
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10 md:hidden">
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 px-6 py-3 bg-transparent text-[var(--color-primary)] border border-[var(--color-primary)] rounded-full text-sm font-semibold tracking-wide hover:bg-[var(--color-primary)] hover:text-white transition-all duration-400"
          >
            Browse All Categories
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
