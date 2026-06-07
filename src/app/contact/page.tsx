import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Organic Roots",
  description: "Get in touch with the Organic Roots team. Visit our farm store, call us, or send a message. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[var(--color-background)] pt-40 pb-20">
        <div className="container-site">
          <div className="max-w-[700px]">
            <span className="inline-block font-sans text-xs font-semibold uppercase tracking-[3px] text-[var(--color-secondary)] mb-4">
              Connect
            </span>
            <h1 className="font-serif text-4xl md:text-[56px] font-medium leading-tight text-[var(--color-primary)] mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-[var(--color-text-light)] leading-relaxed max-w-[560px]">
              Have a question about our products, want to visit the farm, or interested in a partnership? We&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-20">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-3xl font-medium text-[var(--color-primary)] mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="font-serif text-3xl font-medium text-[var(--color-primary)] mb-6">Visit or Call</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-[rgba(197,165,90,0.1)] rounded-full text-[var(--color-accent)] shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-[var(--color-primary)] mb-1">Farm Store</h3>
                    <p className="text-sm text-[var(--color-text-light)]">1247 Harvest Lane, Sonoma, CA 95476</p>
                    <div className="mt-2 text-sm text-[var(--color-text-muted)]">
                      <p>Mon–Sat: 8 AM – 6 PM</p>
                      <p>Sunday: 9 AM – 3 PM</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-[rgba(197,165,90,0.1)] rounded-full text-[var(--color-accent)] shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-[var(--color-primary)] mb-1">Phone</h3>
                    <a href="tel:+18005551234" className="text-sm text-[var(--color-text-light)] hover:text-[var(--color-accent)] transition-colors">(800) 555-1234</a>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">Available during farm store hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-[rgba(197,165,90,0.1)] rounded-full text-[var(--color-accent)] shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-[var(--color-primary)] mb-1">Email</h3>
                    <a href="mailto:hello@organicroots.com" className="text-sm text-[var(--color-text-light)] hover:text-[var(--color-accent)] transition-colors">hello@organicroots.com</a>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">We respond within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
