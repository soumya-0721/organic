import Link from "next/link";
import Image from "next/image";

const timeline = [
  { step: "Seed", desc: "Heirloom seeds planted by hand in nutrient-rich soil, following lunar cycles for optimal growth." },
  { step: "Harvest", desc: "Each crop is harvested at its peak vitality, carefully selected by farmers who know every field by name." },
  { step: "Craft", desc: "Small-batch processing using traditional techniques that honor the integrity of every ingredient." },
  { step: "Deliver", desc: "Packaged in sustainable materials and delivered directly to your doorstep, farm-fresh and full of flavor." },
];

export default function FarmSection() {
  return (
    <section className="bg-white section-padding relative">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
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
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,61,46,0.3)] to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-[140px] h-[140px] md:w-[180px] md:h-[180px] rounded-xl overflow-hidden border-4 border-white shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80"
                alt="Fresh organic harvest in wooden baskets"
                width={180}
                height={180}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Traceability note */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-sm">
              <span className="trace-badge text-[9px]">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Fully Traceable
              </span>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="section-label">Our Journey</span>
            <h2 className="font-serif text-3xl md:text-[40px] font-medium leading-tight text-[var(--color-primary)] mb-4">
              From Seed to Your Table
            </h2>
            <p className="text-base text-[var(--color-text-light)] leading-relaxed mb-8">
              For three generations, our family has nurtured these lands with respect for nature&apos;s rhythms. 
              We believe the best food comes from healthy soil, clean water, and honest work. 
              Every product you buy has a verifiable story — we invite you to trace it.
            </p>

            <div className="mb-8">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-4 mb-6 last:mb-0 group">
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-3 h-3 rounded-full bg-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/20 transition-all duration-300 group-hover:scale-125 shrink-0" />
                    {i < timeline.length - 1 && (
                      <div className="w-px flex-1 bg-[var(--color-border)] my-1.5" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-semibold text-[var(--color-primary)] mb-0.5">{item.step}</h4>
                    <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/farm"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-primary)] text-white rounded-full text-sm font-semibold tracking-wide hover:bg-[var(--color-primary-light)] hover:shadow-lg hover:shadow-[var(--color-primary)]/20 transition-all duration-400"
            >
              Discover Our Farm
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
