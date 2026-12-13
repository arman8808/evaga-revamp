'use client';
import { PageHeader, OccasionTile, FAQAccordion, CTASection, SectionHeader } from '../eevagga';
import { occasions, sharedFAQs } from '../../data/celebrations';

/**
 * Reusable collection page template.
 * All 5 collection pages share this layout — only data differs.
 */
export default function CollectionPage({ collection }) {
  const { eyebrow, title, description, occasions: occasionSlugs, faqs } = collection;

  const occasionItems = (occasionSlugs || [])
    .map((slug) => occasions[slug])
    .filter(Boolean);

  const allFAQs = faqs ? [...faqs, ...sharedFAQs] : sharedFAQs;

  return (
    <>
      {/* Header */}
      <PageHeader eyebrow={`Eevagga · ${eyebrow}`} title={title} subtitle={description} />

      {/* Occasions grid */}
      <section className="px-5 md:px-10 py-16 max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Occasions"
          title="Explore the occasions."
          body="Each occasion has its own character. Tell us yours and we will begin with the right questions."
          className="mb-10"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {occasionItems.map((occ) => (
            <OccasionTile
              key={occ.href}
              href={occ.href}
              title={occ.title}
              description={occ.description}
            />
          ))}
        </div>
      </section>

      {/* Three principles */}
      <section className="bg-[var(--eev-champagne)] px-5 md:px-10 py-16">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            eyebrow="Our Approach"
            title="Beautifully imagined. Thoughtfully delivered."
            center
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { n: '01', heading: 'Thoughtful Design', body: 'Beautiful aesthetics and curated details that elevate every celebration.' },
              { n: '02', heading: 'Seamless Execution', body: 'Reliable planning and professional coordination that ensures everything runs effortlessly.' },
              { n: '03', heading: 'Meaningful Memories', body: 'Celebrations designed not just for the day, but for the memories they create long after.' },
            ].map(({ n, heading, body }) => (
              <div key={n} className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)]">{n}</p>
                <h3 className="text-xl text-[var(--eev-ink)]" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>{heading}</h3>
                <p className="text-sm text-[var(--eev-stone)] leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {allFAQs.length > 0 && (
        <section className="px-5 md:px-10 py-16 max-w-3xl mx-auto">
          <SectionHeader eyebrow="Questions" title="A few helpful answers." className="mb-8" />
          <FAQAccordion items={allFAQs} />
        </section>
      )}

      {/* CTA */}
      <CTASection
        eyebrow={eyebrow}
        title="Your celebration begins with a conversation."
        body="Share what you have in mind and our team will guide you through the possibilities."
        primaryLabel="Plan Your Celebration"
        primaryHref="/plan"
        secondaryLabel="Explore Our Work"
        secondaryHref="/our-work"
      />
    </>
  );
}
