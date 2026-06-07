import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Organic Roots",
  description: "Organic Roots is a family-owned organic farm and lifestyle brand dedicated to bringing nature's purest bounty from our soil to your soul.",
};

const team = [
  { name: "Amara Singh", role: "Co-Founder & Head of Farming", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80", bio: "Third-generation farmer with a degree in Sustainable Agriculture from UC Davis. Amara oversees all farm partnerships and quality standards." },
  { name: "James Chen", role: "Co-Founder & Head of Product", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80", bio: "Former executive chef turned organic food advocate. James leads product development and recipe creation." },
  { name: "Mariamma Thomas", role: "Master Spice Grower", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80", bio: "Third-generation spice farmer from Kerala, India. Mariamma oversees the cultivation of our turmeric and spices." },
  { name: "Marco Rossi", role: "Olive Oil Master", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80", bio: "From a family of Tuscan olive oil producers with over 400 years of history. Marco ensures every bottle meets our exacting standards." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-[var(--color-background)] pt-40 pb-20">
        <div className="container-site">
          <div className="max-w-[700px]">
            <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4">
              About
            </span>
            <h1 className="font-serif text-4xl md:text-[56px] font-medium leading-tight text-[var(--color-primary)] mb-6">
              Our Mission
            </h1>
            <p className="text-lg text-[var(--color-text-light)] leading-relaxed max-w-[560px]">
              Organic Roots was born from a simple belief: that the purest food comes from healthy soil, clean water, and honest work. We&apos;re here to reconnect people with the source of their food.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80" alt="Organic Roots farm at sunrise" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
            <div>
              <h2 className="font-serif text-4xl font-medium text-[var(--color-primary)] leading-tight mb-6">From Soil to Soul</h2>
              <div className="space-y-4 text-base text-[var(--color-text-light)] leading-relaxed">
                <p>Organic Roots is more than a brand — it&apos;s a family of farmers, artisans, and food lovers united by a shared commitment to organic, regenerative agriculture.</p>
                <p>We partner directly with small family farms around the world, ensuring fair wages, sustainable practices, and the highest quality products. Every item in our collection is traceable back to the farm and farmer who produced it.</p>
                <p>Our mission is to make organic, ethically sourced food accessible while supporting the farmers who nurture our land and grow our food. We believe that every purchase is a vote for the kind of world we want to live in.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-background)] section-padding">
        <div className="container-site">
          <div className="text-center max-w-[700px] mx-auto mb-16">
            <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4">Our Team</span>
            <h2 className="font-serif text-4xl md:text-[48px] font-medium leading-tight text-[var(--color-primary)]">The People Behind Organic Roots</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image src={member.avatar} alt={member.name} width={128} height={128} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-serif text-lg font-medium text-[var(--color-primary)]">{member.name}</h3>
                <p className="text-xs text-[var(--color-secondary)] font-semibold uppercase tracking-wider mb-2">{member.role}</p>
                <p className="text-sm text-[var(--color-text-light)] leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-site text-center">
          <div className="max-w-[700px] mx-auto">
            <h2 className="font-serif text-4xl md:text-[48px] font-medium leading-tight text-[var(--color-primary)] mb-6">Join Our Journey</h2>
            <p className="text-lg text-[var(--color-text-light)] leading-relaxed mb-8">Whether you&apos;re a farmer, a food lover, or someone who cares about the future of our planet, we&apos;d love to connect.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-primary)] text-white rounded-full text-base font-medium tracking-wide hover:bg-[var(--color-primary-light)] hover:-translate-y-0.5 hover:shadow-md transition-all duration-400">
              Get in Touch
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
