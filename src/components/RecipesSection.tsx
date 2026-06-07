import Link from "next/link";
import Image from "next/image";
import { recipes } from "@/data/recipes";

export default function RecipesSection() {
  const featured = recipes.slice(0, 3);

  return (
    <section className="bg-[var(--color-background)] section-padding">
      <div className="container-site">
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4 before:inline-block before:w-6 before:h-px before:bg-[var(--color-secondary)] before:align-middle before:mr-3 after:inline-block after:w-6 after:h-px after:bg-[var(--color-secondary)] after:align-middle after:ml-3">
            From Our Kitchen
          </span>
          <h2 className="font-serif text-4xl md:text-[48px] font-medium leading-tight text-[var(--color-primary)] mb-4">
            Recipe Inspiration
          </h2>
          <p className="text-lg text-[var(--color-text-light)] leading-relaxed">
            Discover delicious ways to bring Organic Roots products into your everyday cooking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 grow-in">
          {featured.map((recipe) => (
            <Link
              key={recipe.id}
              href={`/recipes/${recipe.slug}`}
              className="group bg-white rounded-xl overflow-hidden card-organic"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={recipe.image}
                  alt={recipe.title}
                  fill
                  className="object-cover transition-transform duration-600 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute top-4 left-4 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide bg-[var(--color-primary)] text-white rounded-full z-10">
                  {recipe.badge}
                </span>
              </div>
              <div className="p-6">
                <div className="flex gap-4 text-xs text-[var(--color-text-muted)] mb-3">
                  <span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {recipe.prepTime}
                  </span>
                  <span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    {recipe.cookTime}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-medium text-[var(--color-primary)] mb-2 leading-tight">
                  {recipe.title}
                </h3>
                <p className="text-sm text-[var(--color-text-light)] leading-relaxed mb-4 line-clamp-2">{recipe.description}</p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">
                  Read Recipe
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href="/recipes"
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-[var(--color-primary)] border border-[var(--color-primary)] rounded-full text-base font-medium tracking-wide hover:bg-[var(--color-primary)] hover:text-white hover:-translate-y-0.5 transition-all duration-400"
          >
            View All Recipes
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
