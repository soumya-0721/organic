export default function WhySection() {
  const pillars = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
      title: "Farm Fresh",
      text: "Harvested at peak ripeness and delivered within 48 hours. Our farm-to-table promise ensures you receive produce at its nutritional and flavorful best.",
      stat: { number: "48hr", label: "Farm to Doorstep" },
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      ),
      title: "100% Organic",
      text: "Certified organic by USDA and EU standards. No pesticides, no synthetic fertilizers, no GMOs — just pure, natural goodness grown the way nature intended.",
      stat: { number: "100%", label: "Certified Organic" },
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      ),
      title: "Ethically Sourced",
      text: "Fair wages, sustainable farming practices, and direct partnerships with small family farms. Every purchase supports rural communities and protects biodiversity.",
      stat: { number: "15+", label: "Family Farms Supported" },
    },
  ];

  return (
    <section className="bg-[var(--color-primary)] section-padding relative">
      {/* Decorative organic blob */}
      <div className="blob-nature w-64 h-64 bg-[rgba(165,214,167,0.03)] -top-20 -left-20" />
      <div className="blob-nature w-48 h-48 bg-[rgba(212,160,23,0.03)] bottom-10 -right-10" style={{ animationDelay: '-6s' }} />
      <div className="container-site">
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-accent)] mb-4 before:inline-block before:w-6 before:h-px before:bg-[var(--color-accent)] before:align-middle before:mr-3 after:inline-block after:w-6 after:h-px after:bg-[var(--color-accent)] after:align-middle after:ml-3">
            Why Organic Roots
          </span>
          <h2 className="font-serif text-4xl md:text-[48px] font-medium leading-tight text-white mb-4">
            Three Pillars of Trust
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            Every product we offer meets our uncompromising standards for quality, purity, and ethical responsibility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 grow-in">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white/10 border border-white/10 rounded-2xl px-10 py-12 text-center card-organic"
            >
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-[rgba(197,165,90,0.15)] rounded-full text-[var(--color-accent)]">
                {pillar.icon}
              </div>
              <h3 className="font-serif text-2xl md:text-[28px] font-medium text-white mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed mb-6">
                {pillar.text}
              </p>
              <div className="pt-5 border-t border-white/10">
                <span className="block font-serif text-3xl font-semibold text-[var(--color-accent)]">
                  {pillar.stat.number}
                </span>
                <span className="block text-[11px] text-white/50 font-medium uppercase tracking-wider mt-1">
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
