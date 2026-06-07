import Link from "next/link";
import Image from "next/image";
import { categories } from "@/data/categories";

export default function CategoriesSection() {
  return (
    <section className="bg-white section-padding bg-organic-radial bg-sunlight relative">
      {/* Decorative leaf corners */}
      <div className="leaf-corner leaf-corner-tl" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="var(--color-secondary)" opacity="0.12">
          <path d="M20 2C16 8 8 12 6 18c-2 6 2 12 8 12 4 0 7-2 9-5 2 3 5 5 9 5 6 0 10-6 8-12-2-6-10-10-14-16H20z" transform="scale(0.6) translate(5, 0)"/>
        </svg>
      </div>
      <div className="leaf-corner leaf-corner-br" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="var(--color-secondary)" opacity="0.10">
          <path d="M20 2C16 8 8 12 6 18c-2 6 2 12 8 12 4 0 7-2 9-5 2 3 5 5 9 5 6 0 10-6 8-12-2-6-10-10-14-16H20z" transform="scale(0.5) translate(8, 4)"/>
        </svg>
      </div>
      <div className="container-site">
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4 before:inline-block before:w-6 before:h-px before:bg-[var(--color-secondary)] before:align-middle before:mr-3 after:inline-block after:w-6 after:h-px after:bg-[var(--color-secondary)] after:align-middle after:ml-3">
            Our Collection
          </span>
          <h2 className="font-serif text-4xl md:text-[48px] font-medium leading-tight text-[var(--color-primary)] mb-4">
            Nature&apos;s Finest Offerings
          </h2>
          <p className="text-lg text-[var(--color-text-light)] leading-relaxed">
            Hand-harvested with care from our family-owned farms, each product tells a story of purity and tradition.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 grow-in">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group relative rounded-xl overflow-hidden cursor-pointer card-organic"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-600 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(27,58,45,0.85)] via-[rgba(27,58,45,0.2)] to-transparent z-10" />
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                  <h3 className="font-serif text-2xl md:text-[28px] font-medium text-white mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed max-h-0 overflow-hidden opacity-0 group-hover:max-h-24 group-hover:opacity-100 group-hover:mb-4 transition-all duration-400">
                    {category.story}
                  </p>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
                    Explore Category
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
  );
}
