import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { recipes, getRecipeBySlug } from "@/data/recipes";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return recipes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) return {};
  return {
    title: `${recipe.title} | Organic Roots Recipes`,
    description: recipe.description,
  };
}

export default async function RecipeDetailPage({ params }: Props) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) notFound();

  return (
    <>
      <section className="bg-[var(--color-background)] pt-36 pb-6">
        <div className="container-site">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
            <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">Home</Link>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            <Link href="/recipes" className="hover:text-[var(--color-primary)] transition-colors">Recipes</Link>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            <span className="text-[var(--color-text)]">{recipe.title}</span>
          </nav>
        </div>
      </section>

      <article className="bg-white pb-20">
        <div className="container-site">
          {/* Hero Image */}
          <div className="relative aspect-[21/9] rounded-2xl overflow-hidden mb-12">
            <Image src={recipe.image} alt={recipe.title} fill className="object-cover" sizes="100vw" priority />
            <span className="absolute top-6 left-6 px-4 py-2 text-xs font-semibold uppercase tracking-wide bg-[var(--color-primary)] text-white rounded-full">{recipe.badge}</span>
          </div>

          <div className="max-w-[700px] mx-auto">
            {/* Header */}
            <h1 className="font-serif text-4xl md:text-[48px] font-medium text-[var(--color-primary)] leading-tight mb-4">{recipe.title}</h1>
            <p className="text-lg text-[var(--color-text-light)] leading-relaxed mb-8">{recipe.description}</p>

            {/* Meta */}
            <div className="flex flex-wrap gap-6 pb-8 mb-8 border-b border-[var(--color-border)]">
              {[
                { label: "Prep Time", value: recipe.prepTime },
                { label: "Cook Time", value: recipe.cookTime },
                { label: "Servings", value: `${recipe.servings}` },
                { label: "Difficulty", value: recipe.difficulty },
              ].map((m) => (
                <div key={m.label}>
                  <span className="block text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-1">{m.label}</span>
                  <span className="font-serif text-lg font-medium text-[var(--color-primary)]">{m.value}</span>
                </div>
              ))}
              <div>
                <span className="block text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Featured Product</span>
                <Link href={`/products/${recipe.productSlug}`} className="font-serif text-lg font-medium text-[var(--color-accent)] hover:underline">
                  {recipe.productUsed}
                </Link>
              </div>
            </div>

            {/* Ingredients */}
            <h2 className="font-serif text-2xl font-medium text-[var(--color-primary)] mb-4">Ingredients</h2>
            <ul className="space-y-3 mb-10">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-start gap-3 text-base text-[var(--color-text-light)]">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[var(--color-secondary)] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {ing}
                </li>
              ))}
            </ul>

            {/* Instructions */}
            <h2 className="font-serif text-2xl font-medium text-[var(--color-primary)] mb-4">Instructions</h2>
            <ol className="space-y-6 mb-10">
              {recipe.instructions.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary)] text-white text-sm font-semibold shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-base text-[var(--color-text-light)] leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>

            {/* Product Link */}
            <div className="bg-[var(--color-background)] rounded-xl p-8 text-center">
              <p className="text-sm text-[var(--color-text-muted)] mb-2">Made with</p>
              <Link href={`/products/${recipe.productSlug}`} className="font-serif text-xl font-medium text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors">
                {recipe.productUsed}
              </Link>
              <div className="mt-4">
                <Link href={`/products/${recipe.productSlug}`} className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-primary)] text-white rounded-full text-sm font-medium hover:bg-[var(--color-primary-light)] transition-all duration-300">
                  Shop Now
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
