import Link from "next/link";
import Image from "next/image";
import { recipes } from "@/data/recipes";

export default function RecipesSection() {
  const featured = recipes.slice(0, 3);

  return (
    <section className="bg-white section-padding">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="section-label">From Our Kitchen</span>
            <h2 className="font-serif text-3xl md:text-[40px] font-medium leading-tight text-[var(--color-primary)] mb-3">
              Recipe Inspiration
            </h2>
            <p className="text-base text-[var(--color-text-light)] leading-relaxed max-w-[500px]">
              Discover delicious ways to bring Organic Roots products into your everyday cooking.
            </p>
          </div>
          <Link
            href="/recipes"
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-light)] transition-colors duration-300 mt-4 md:mt-0 shrink-0"
          >
            View All Recipes
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((recipe) => (
            <Link
              key={recipe.id}
              href={`/recipes/${recipe.slug}`}
              className="group bg-[var(--color-background)] rounded-2xl overflow-hidden card-organic"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={recipe.image}
                  alt={recipe.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider bg-[var(--color-primary)] text-white rounded-full z-10">
                  {recipe.badge}
                </span>
              </div>
              <div className="p-6">
                <div className="flex gap-3 text-xs text-[var(--color-text-muted)] mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {recipe.prepTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    {recipe.cookTime}
                  </span>
                </div>
                <h3 className="font-serif text-base font-semibold text-[var(--color-primary)] mb-2 leading-tight">
                  {recipe.title}
                </h3>
                <p className="text-sm text-[var(--color-text-light)] leading-relaxed mb-4 line-clamp-2">{recipe.description}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-primary)] group-hover:gap-2 transition-all duration-300">
                  Read Recipe
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10 md:hidden">
          <Link
            href="/recipes"
            className="inline-flex items-center gap-1.5 px-6 py-3 bg-transparent text-[var(--color-primary)] border border-[var(--color-primary)] rounded-full text-sm font-semibold tracking-wide hover:bg-[var(--color-primary)] hover:text-white transition-all duration-400"
          >
            View All Recipes
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
