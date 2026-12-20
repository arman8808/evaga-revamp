'use client';
import { PageHeader, CTASection, SectionHeader } from '../index';
import TestimonialsGrid from '../TestimonialsGrid';

const stats = [
  { n: '1,200+', label: 'Celebrations planned' },
  { n: '5+', label: 'Years in Bengaluru' },
  { n: '17', label: 'Occasions we serve' },
];


export default function Reviews() {
  return (
    <>
      <PageHeader
        eyebrow="Eevagga · Testimonials"
        title="What families say about us."
        subtitle="Every testimonial is a real family who trusted us with a celebration that mattered. We share these with gratitude."
      />

      {/* Stats strip */}
      <section className="border-b border-[var(--eev-line)]">
        <div className="max-w-5xl mx-auto px-5 md:px-10 py-10 grid grid-cols-3 divide-x divide-[var(--eev-line)]">
          {stats.map(({ n, label }) => (
            <div key={label} className="text-center px-6 py-2">
              <p
                className="text-3xl text-[var(--eev-ink)]"
                style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
              >
                {n}
              </p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--eev-muted)] mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews grid */}
      <section className="px-5 md:px-10 py-16 max-w-6xl mx-auto">
        <SectionHeader eyebrow="Family reviews" title="In their own words." className="mb-12" />
        <TestimonialsGrid />
      </section>

      {/* Platform links note */}
      <section className="bg-[var(--eev-champagne)] px-5 md:px-10 py-12 text-center">
        <div className="max-w-xl mx-auto space-y-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)]">More reviews</p>
          <p className="text-sm text-[var(--eev-stone)] leading-relaxed">
            Our full review history is available on Google and other platforms. We share only a selection here — with the family's permission.
          </p>
        </div>
      </section>

      <CTASection
        eyebrow="Join 1,200+ families"
        title="Let us plan something memorable for you."
        body="Tell us about your occasion and we will show you what we can do."
        primaryLabel="Plan Your Celebration"
        primaryHref="/plan"
        secondaryLabel="Browse Occasions"
        secondaryHref="/celebrations"
        variant="forest"
      />
    </>
  );
}
