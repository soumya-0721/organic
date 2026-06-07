import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Farm | Organic Roots",
  description: "Discover our family farm's story — three generations of organic farming, traditional wisdom, and a deep commitment to sustainable agriculture.",
};

const timeline = [
  {
    year: "1978",
    title: "The Beginning",
    desc: "Our grandfather purchased 50 acres of degraded farmland in Sonoma County. Through years of careful soil restoration and organic composting, he transformed barren land into fertile soil.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
  },
  {
    year: "1995",
    title: "Organic Certification",
    desc: "Our farm became one of the first in California to receive USDA Organic certification. We proved that farming without chemicals could produce superior crops while healing the land.",
    image: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=800&q=80",
  },
  {
    year: "2010",
    title: "Expanding Our Mission",
    desc: "We partnered with small family farms in India, Sri Lanka, and Italy, extending our organic philosophy globally. Each partner shares our commitment to traditional, sustainable methods.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80",
  },
  {
    year: "2024",
    title: "Organic Roots Launches",
    desc: "Organic Roots was born — a brand dedicated to bringing the world's finest organic products directly from family farms to your table. Three generations of wisdom, one mission.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80",
  },
];

const values = [
  {
    title: "Soil Health First",
    desc: "We believe healthy soil produces healthy food. Our regenerative practices build organic matter, sequester carbon, and support a thriving ecosystem beneath our feet.",
    icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  },
  {
    title: "Traditional Wisdom",
    desc: "We combine generational farming knowledge with modern regenerative science. Our methods honor the past while embracing the best of sustainable innovation.",
    icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  },
  {
    title: "Fair Partnerships",
    desc: "Every farmer we work with receives fair wages, long-term contracts, and investment in sustainable practices. Their success is our success.",
    icon: "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z",
  },
];

export default function FarmPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-[var(--color-background)] via-[#E8F0E4] to-[var(--color-background)] pt-32">
        <div className="container-site relative z-10">
          <div className="max-w-[700px]">
            <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4">
              Our Story
            </span>
            <h1 className="font-serif text-5xl md:text-[64px] font-medium leading-tight text-[var(--color-primary)] mb-6">
              Our Family Farm
            </h1>
            <p className="text-lg text-[var(--color-text-light)] leading-relaxed max-w-[560px]">
              Three generations of organic farmers, one mission: to nurture the land, honor tradition, and bring nature&apos;s purest harvest to your table.
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white section-padding">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80"
                alt="Our family farm with farmers working the fields at golden hour"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="font-serif text-4xl font-medium text-[var(--color-primary)] leading-tight mb-6">
                Rooted in Tradition, Growing for Tomorrow
              </h2>
              <div className="space-y-4 text-base text-[var(--color-text-light)] leading-relaxed">
                <p>
                  Our story begins with a simple belief: the best food comes from healthy soil. For three generations, our family has nurtured the land using methods that honor nature&apos;s wisdom.
                </p>
                <p>
                  Today, we work with a network of small family farms across the globe — from the olive groves of Tuscany to the spice gardens of Kerala — each selected for their commitment to traditional, organic farming practices.
                </p>
                <p>
                  Every product bearing the Organic Roots name is a testament to the farmers who grew it, the land that nurtured it, and the generations of knowledge that brought it to your table.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-[var(--color-primary)] text-white rounded-full text-base font-medium tracking-wide hover:bg-[var(--color-primary-light)] hover:-translate-y-0.5 hover:shadow-md transition-all duration-400"
              >
                Shop Our Harvest
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[var(--color-background)] section-padding">
        <div className="container-site">
          <div className="text-center max-w-[700px] mx-auto mb-16">
            <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4">
              Our Journey
            </span>
            <h2 className="font-serif text-4xl md:text-[48px] font-medium leading-tight text-[var(--color-primary)]">
              A Legacy of Organic Farming
            </h2>
          </div>

          <div className="space-y-16">
            {timeline.map((item, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <span className="font-serif text-5xl font-semibold text-[var(--color-accent)] opacity-50">{item.year}</span>
                  <h3 className="font-serif text-3xl font-medium text-[var(--color-primary)] mt-2 mb-4">{item.title}</h3>
                  <p className="text-base text-[var(--color-text-light)] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white section-padding">
        <div className="container-site">
          <div className="text-center max-w-[700px] mx-auto mb-16">
            <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4">
              Our Philosophy
            </span>
            <h2 className="font-serif text-4xl md:text-[48px] font-medium leading-tight text-[var(--color-primary)]">
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.title} className="text-center p-10">
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-[rgba(197,165,90,0.1)] rounded-full text-[var(--color-accent)]">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={v.icon} />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[var(--color-primary)] mb-4">{v.title}</h3>
                <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
