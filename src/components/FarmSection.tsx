import Link from "next/link";
import Image from "next/image";

const timeline = [
  { step: "01 — Seed", desc: "Heirloom seeds planted by hand in nutrient-rich soil, following lunar cycles for optimal growth." },
  { step: "02 — Harvest", desc: "Each crop is harvested at its peak vitality, carefully selected by farmers who know every field by name." },
  { step: "03 — Craft", desc: "Small-batch processing using traditional techniques that honor the integrity of every ingredient." },
  { step: "04 — Deliver", desc: "Packaged in sustainable materials and delivered directly to your doorstep, farm-fresh and full of flavor." },
];

export default function FarmSection() {
  return (
    <section className="bg-[var(--color-background)] section-padding bg-sunlight relative">
      {/* Decorative vine divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40%] max-w-[300px]">
        <div className="vine-divider" />
      </div>
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center grow-in">
          {/* Visual */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80"
                alt="Our family farm with farmers working the fields at golden hour"
                width={800}
                height={1000}
                className="w-full h-full object-cover transition-transform duration-600 hover:scale-103"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-[160px] h-[160px] md:w-[220px] md:h-[220px] rounded-xl overflow-hidden border-4 border-white shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80"
                alt="Fresh organic harvest in wooden baskets"
                width={220}
                height={220}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="py-10">
            <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4 before:inline-block before:w-6 before:h-px before:bg-[var(--color-secondary)] before:align-middle before:mr-3 after:inline-block after:w-6 after:h-px after:bg-[var(--color-secondary)] after:align-middle after:ml-3">
              Our Journey
            </span>
            <h2 className="font-serif text-4xl md:text-[48px] font-medium leading-tight text-[var(--color-primary)] mb-5">
              From Seed to Your Table
            </h2>
            <p className="text-lg text-[var(--color-text-light)] leading-relaxed mb-10">
              For three generations, our family has nurtured these lands with respect for nature&apos;s rhythms. We believe the best food comes from healthy soil, clean water, and honest work.
            </p>

            <div className="mb-10">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-5 mb-7 last:mb-0">
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-[14px] h-[14px] rounded-full bg-[var(--color-secondary)] border-[3px] border-[var(--color-background-alt)] shadow-[0_0_0_2px_var(--color-secondary)] mt-1.5 shrink-0" />
                    {i < timeline.length - 1 && (
                      <div className="w-px flex-1 bg-[var(--color-border)] my-1.5" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-medium text-[var(--color-primary)] mb-1">{item.step}</h4>
                    <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/farm"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-primary)] text-white rounded-full text-base font-medium tracking-wide hover:bg-[var(--color-primary-light)] hover:-translate-y-0.5 hover:shadow-md transition-all duration-400"
            >
              Discover Our Farm
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
