import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { recipes } from "@/data/recipes";

export const metadata: Metadata = {
  title: "Recipes | Organic Roots",
  description: "Discover organic recipes using our pure honey, cold-pressed oils, millets, and spices. From breakfast to dinner, enjoy wholesome farm-to-table cooking.",
};

export default function RecipesPage() {
  return (
    <>
      <section className="bg-[var(--color-background)] pt-40 pb-20">
        <div className="container-site">
          <div className="max-w-[700px]">
            <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4">
              From Our Kitchen
            </span>
            <h1 className="font-serif text-4xl md:text-[56px] font-medium leading-tight text-[var(--color-primary)] mb-4">
              Recipes
            </h1>
            <p className="text-lg text-[var(--color-text-light)] leading-relaxed max-w-[560px]">
              Discover delicious ways to bring Organic Roots products into your everyday cooking. Farm-fresh ingredients, simple techniques, extraordinary flavor.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-20">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map((recipe) => (
              <Link
                key={recipe.id}
                href={`/recipes/${recipe.slug}`}
                className="group bg-[var(--color-background)] rounded-xl overflow-hidden transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_12px_48px_rgba(27,58,45,0.14)]"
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
                    <span><svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>{recipe.prepTime}</span>
                    <span><svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>{recipe.cookTime}</span>
                    <span><svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>{recipe.servings} servings</span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[var(--color-primary)] mb-2 leading-tight">
                    {recipe.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-light)] leading-relaxed mb-4 line-clamp-2">
                    {recipe.description}
                  </p>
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
        </div>
      </section>
    </>
  );
}
