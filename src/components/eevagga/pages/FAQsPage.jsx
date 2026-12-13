'use client';
import Link from 'next/link';
import { PageHeader, CTASection, SectionHeader, FAQAccordion } from '../index';

const faqCategories = [
  {
    title: 'Getting started',
    items: [
      { q: 'What is Eevagga?', a: 'Eevagga is a celebration planning brand in Bengaluru. We plan baby showers, birthdays, housewarmings, faith ceremonies, engagements, weddings and more — thoughtfully and end to end.' },
      { q: 'What kinds of celebrations do you plan?', a: 'We plan across five collections: Welcoming Life (baby showers, naming ceremonies, annaprashan), Growing Together (birthdays across all ages), Faith & Traditions (baptisms, holy communion, half saree and cultural ceremonies), New Chapters (engagements, housewarmings) and Forever Moments (weddings, anniversaries, vow renewals).' },
      { q: 'How do I begin planning with Eevagga?', a: 'Fill in our planning form or call us directly. We set up a first conversation to understand your occasion, your family and what you have in mind. Everything flows from there.' },
      { q: 'Is there a minimum budget to work with Eevagga?', a: 'We plan across a range of budgets and are always honest about what is achievable within yours. Contact us with your brief and we will tell you what is possible.' },
    ],
  },
  {
    title: 'Planning & process',
    items: [
      { q: 'How far in advance should we book?', a: 'For most celebrations, 4–6 weeks gives us enough time to do our best work. Weddings and large milestone celebrations benefit from 3–6 months. We occasionally accept shorter-notice bookings — ask us.' },
      { q: 'What does the planning process look like?', a: 'First conversation → tailored proposal → revisions → confirmation → production → on-site execution. We handle everything between your brief and the final moment. Read the full process on our The Eevagga Way page.' },
      { q: 'Will I have one point of contact throughout?', a: 'Yes. You will have one dedicated team member who knows your celebration inside out from start to finish. No handoffs.' },
      { q: 'Can I make changes after the proposal is confirmed?', a: 'Yes, within reason and timeline. We accommodate reasonable changes and are transparent about any cost or feasibility implications.' },
    ],
  },
  {
    title: 'On the day',
    items: [
      { q: 'Will Eevagga be present on the day of the celebration?', a: 'Yes. Our on-site team is present from setup to close — handling everything so you can focus entirely on your celebration.' },
      { q: 'What if something goes wrong on the day?', a: 'Our on-site team is experienced in managing the unexpected. We build contingencies into every plan and handle issues without involving the family wherever possible.' },
      { q: 'Do you handle setup and breakdown?', a: 'Yes. We manage full setup before the event and complete breakdown after. You do not need to arrange anything separately.' },
    ],
  },
  {
    title: 'Pricing & logistics',
    items: [
      { q: 'How is pricing determined?', a: 'Each proposal is shaped by guest count, venue, design scope, menu, logistics and production. We share a fully defined commercial proposal after understanding your brief — no hidden additions.' },
      { q: 'What areas of Bengaluru do you serve?', a: 'We plan celebrations across Bengaluru. If you are outside the city, speak to our team and we will advise on what is possible.' },
      { q: 'Can Eevagga manage only part of the celebration — decor only, or catering only?', a: 'Yes. Tell us what you need and we will scope accordingly. We offer full coordination or support with specific elements.' },
      { q: 'Do you work with specific vendors or can we bring our own?', a: 'We work with a network of trusted partners developed over five years. We are also open to working with family-preferred vendors where it makes sense.' },
    ],
  },
];

export default function FAQsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Eevagga · FAQs"
        title="Answers before you ask."
        subtitle="Everything families typically want to know before they get in touch. If your question isn't here, we're one conversation away."
      />

      {/* FAQ categories */}
      <section className="px-5 md:px-10 py-16 max-w-4xl mx-auto space-y-16">
        {faqCategories.map(({ title, items }) => (
          <div key={title}>
            <SectionHeader eyebrow="FAQs" title={title} className="mb-6" />
            <FAQAccordion items={items} allowMultiple />
          </div>
        ))}
      </section>

      {/* Still have questions */}
      <section className="bg-[var(--eev-champagne)] px-5 md:px-10 py-14 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)]">Still have questions?</p>
          <h2
            className="text-2xl text-[var(--eev-ink)]"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
          >
            We're one conversation away.
          </h2>
          <p className="text-sm text-[var(--eev-stone)] leading-relaxed">
            Our team is happy to answer anything that isn't covered here. The quickest way is to call or fill in our planning form.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/plan"
              className="inline-flex items-center gap-2 bg-[var(--eev-forest)] px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)] hover:opacity-90 transition-opacity"
            >
              Send us your brief →
            </Link>
            <Link
              href="/the-eevagga-way"
              className="text-[11px] uppercase tracking-[0.15em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity self-center"
            >
              Read about our process →
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Let's begin"
        title="Your celebration begins with a conversation."
        body="Share a few details and our team will reach out to arrange the first call."
        primaryLabel="Plan Your Celebration"
        primaryHref="/plan"
        secondaryLabel="Browse Occasions"
        secondaryHref="/celebrations"
        variant="forest"
      />
    </>
  );
}
