export default function WhySection() {
  const pillars = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "100% Traceable",
      text: "Every product comes with a complete supply ledger. Know exactly which farm, which harvest, and which hands brought your food from soil to doorstep.",
      stat: { number: "48hr", label: "Farm to Doorstep" },
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      ),
      title: "Certified Organic",
      text: "Certified organic by USDA and EU standards. No pesticides, no synthetic fertilizers, no GMOs — just pure, natural goodness grown the way nature intended.",
      stat: { number: "100%", label: "Certified Organic" },
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      ),
      title: "Ethically Sourced",
      text: "Fair wages, sustainable farming practices, and direct partnerships with small family farms. Every purchase supports rural communities and protects biodiversity.",
      stat: { number: "15+", label: "Family Farms Supported" },
    },
  ];

  return (
    <section className="bg-[var(--color-primary)] section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob-nature w-72 h-72 bg-[rgba(149,213,178,0.03)] -top-24 -left-24" />
        <div className="blob-nature w-56 h-56 bg-[rgba(201,149,60,0.03)] bottom-10 -right-10" style={{ animationDelay: '-6s' }} />
      </div>
      <div className="container-site relative z-10">
        <div className="text-center max-w-[650px] mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[2px] uppercase text-[var(--color-accent)] mb-4">
            <span className="w-6 h-px bg-[var(--color-accent)]" />
            Why Organic Roots
            <span className="w-6 h-px bg-[var(--color-accent)]" />
          </span>
          <h2 className="font-serif text-3xl md:text-[40px] font-medium leading-tight text-white mb-3">
            Radical Honesty, Real Food
          </h2>
          <p className="text-base text-white/70 leading-relaxed max-w-[500px] mx-auto">
            We don&apos;t just sell organic — we prove it. Every product is traceable from farm to fork.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white/[0.06] border border-white/[0.08] rounded-2xl px-8 py-10 text-center card-organic hover:bg-white/[0.08]"
            >
              <div className="w-12 h-12 mx-auto mb-5 flex items-center justify-center bg-[var(--color-accent)]/15 rounded-xl text-[var(--color-accent)]">
                {pillar.icon}
              </div>
              <h3 className="font-serif text-xl md:text-2xl font-medium text-white mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm text-white/65 leading-relaxed mb-6">
                {pillar.text}
              </p>
              <div className="pt-5 border-t border-white/[0.08]">
                <span className="block font-serif text-2xl font-semibold text-[var(--color-accent)]">
                  {pillar.stat.number}
                </span>
                <span className="block text-[10px] text-white/45 font-medium uppercase tracking-wider mt-1">
                  {pillar.stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
