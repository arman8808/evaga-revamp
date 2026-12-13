'use client';
import { PageHeader, CTASection, SectionHeader } from '../index';

const reviews = [
  {
    name: 'Priya & Arvind R.',
    occasion: 'Baby Shower · Koramangala',
    rating: 5,
    quote: 'Eevagga understood our vision from the very first call. The attention to detail was extraordinary — every element felt personal and considered. Our guests are still talking about it.',
  },
  {
    name: 'Rahul & Deepa M.',
    occasion: 'First Birthday · Whitefield',
    rating: 5,
    quote: 'Our daughter still talks about her first birthday. Everything was perfect — the decor, the flow, the little surprises they added. We did not have to think about a single thing on the day.',
  },
  {
    name: 'Suresh & Kavita N.',
    occasion: 'Wedding Anniversary · Indiranagar',
    rating: 5,
    quote: 'The team was professional, warm and genuinely invested. They treated our anniversary like it was their own family\'s celebration. That is rare, and we are deeply grateful.',
  },
  {
    name: 'Ananya S.',
    occasion: 'Half Saree Ceremony · Jayanagar',
    rating: 5,
    quote: 'From the mandap to the last detail on the table, everything was just right. They understood our tradition without us having to over-explain. The ceremony felt exactly as it should.',
  },
  {
    name: 'The Krishnamurthy Family',
    occasion: 'Housewarming · HSR Layout',
    rating: 5,
    quote: 'We were worried about coordinating the grahapravesham and the reception together, but Eevagga handled everything with complete ease. We could actually be present as hosts.',
  },
  {
    name: 'Meera & Rohan P.',
    occasion: 'Engagement · Sarjapur',
    rating: 5,
    quote: 'Beautiful florals, seamless coordination and a team that truly cared. Everything we imagined for our engagement — and then some. We are already planning to work with them for the wedding.',
  },
  {
    name: 'Leela J.',
    occasion: 'Milestone Birthday (60th) · Jayanagar',
    rating: 5,
    quote: 'My mother\'s 60th was a surprise party and Eevagga pulled it off flawlessly. The reveal moment was perfect. She says it was the most beautiful celebration of her life.',
  },
  {
    name: 'The D\'Souza Family',
    occasion: 'Baptism Reception · Frazer Town',
    rating: 5,
    quote: 'Such a thoughtful team. They worked around our church schedule and kept everything coordinated without us having to follow up. The reception was elegant and warm.',
  },
  {
    name: 'Nisha & Vikram A.',
    occasion: "Kids' Birthday (Jungle Theme) · Bellandur",
    rating: 5,
    quote: 'The jungle theme was incredible — every corner had something for the children to discover. Our son refused to leave. The parents were equally impressed. Truly exceptional work.',
  },
];

const stats = [
  { n: '1,200+', label: 'Celebrations planned' },
  { n: '4.9★', label: 'Average family rating' },
  { n: '5+', label: 'Years in Bengaluru' },
  { n: '17', label: 'Occasions we serve' },
];

function Stars({ count = 5 }) {
  return (
    <span className="text-[var(--eev-gold)] text-sm tracking-wide" aria-label={`${count} out of 5 stars`}>
      {'★'.repeat(count)}
    </span>
  );
}

export default function Reviews() {
  return (
    <>
      <PageHeader
        eyebrow="Eevagga · Reviews"
        title="What families say about us."
        subtitle="Every review is a real family who trusted us with a celebration that mattered. We share these with gratitude."
      />

      {/* Stats strip */}
      <section className="border-b border-[var(--eev-line)]">
        <div className="max-w-5xl mx-auto px-5 md:px-10 py-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-[var(--eev-line)]">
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map(({ name, occasion, rating, quote }) => (
            <div
              key={name}
              className="flex flex-col border border-[var(--eev-line)] bg-[var(--eev-surface)] p-6 space-y-4 hover:border-[var(--eev-gold)] transition-colors duration-300"
            >
              <Stars count={rating} />
              <p className="text-sm text-[var(--eev-stone)] leading-relaxed italic flex-1">"{quote}"</p>
              <div className="pt-3 border-t border-[var(--eev-line)]">
                <p className="text-[13px] font-medium text-[var(--eev-ink)]">{name}</p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--eev-muted)] mt-0.5">{occasion}</p>
              </div>
            </div>
          ))}
        </div>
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
