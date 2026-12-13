'use client';
import { PageHeader, CTASection, SectionHeader } from '../index';

const steps = [
  {
    n: '01',
    heading: 'The first conversation.',
    body: 'We start by listening. Tell us about your occasion, your family, your preferences, and anything that matters to you. No forms — just a conversation. We want to understand the feeling you are after before we talk about logistics.',
    detail: 'Usually 30–45 minutes. By phone, video or in person.',
  },
  {
    n: '02',
    heading: 'The proposal.',
    body: 'Within a few days we share a tailored proposal — not a template. It reflects what you told us: the aesthetic you described, the details that matter, and a clear understanding of the investment involved.',
    detail: 'Typically 2–4 business days after the first conversation.',
  },
  {
    n: '03',
    heading: 'Refining together.',
    body: 'We work through the proposal with you — adjusting, clarifying, substituting. The goal is a plan you are genuinely excited about, not one you have compromised on.',
    detail: 'As many revisions as needed. No rush.',
  },
  {
    n: '04',
    heading: 'Behind-the-scenes planning.',
    body: 'Once confirmed, our team coordinates every vendor, every delivery, every timeline — so you don\'t have to manage any of it. We handle the complexity so you can be fully present.',
    detail: 'Begins immediately after confirmation. You get updates at key milestones.',
  },
  {
    n: '05',
    heading: 'The day itself.',
    body: 'On the day, our on-site team handles everything. Setup, coordination, troubleshooting — we are there before anything starts and stay until everything is done. Your only job is to celebrate.',
    detail: 'Full on-site presence from setup to close.',
  },
  {
    n: '06',
    heading: 'After the celebration.',
    body: 'We follow up after the event — to hear how it went, to address anything that could have been better, and to keep the relationship going. Many of the families we work with have been with us for years.',
    detail: 'Follow-up call within 48 hours.',
  },
];

export default function EevaggaWay() {
  return (
    <>
      <PageHeader
        eyebrow="Eevagga · The Eevagga Way"
        title="From the first call to the final moment."
        subtitle="How we plan a celebration — in six steps. Transparent, thoughtful, and focused entirely on your family."
      />

      {/* Process */}
      <section className="px-5 md:px-10 py-16 max-w-4xl mx-auto">
        <div className="space-y-0">
          {steps.map((step, i) => (
            <div
              key={step.n}
              className="grid md:grid-cols-[80px_1fr] gap-6 py-10 border-b border-[var(--eev-line)] last:border-0"
            >
              <div className="pt-1">
                <p
                  className="text-4xl text-[var(--eev-champagne)]"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                >
                  {step.n}
                </p>
              </div>
              <div className="space-y-3">
                <h2
                  className="text-xl md:text-2xl text-[var(--eev-ink)]"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                >
                  {step.heading}
                </h2>
                <p className="text-sm text-[var(--eev-stone)] leading-relaxed">{step.body}</p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--eev-olive)]">{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What makes it different */}
      <section className="bg-[var(--eev-champagne)] px-5 md:px-10 py-16">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            eyebrow="Why it works"
            title="A process built around you, not around us."
            center
            className="mb-12"
          />
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              {
                heading: 'No templates.',
                body: 'Every proposal is built from scratch after we understand your family. We don\'t adapt a standard package — we start with what you told us.',
              },
              {
                heading: 'One point of contact.',
                body: 'You have one person who knows your celebration inside out. No handoffs, no repeating yourself, no slipping through gaps.',
              },
              {
                heading: 'Transparent pricing.',
                body: 'We tell you the full cost upfront. No surprises on the day, no additions you didn\'t agree to. What we quote is what you pay.',
              },
            ].map(({ heading, body }) => (
              <div key={heading} className="space-y-3">
                <h3
                  className="text-xl text-[var(--eev-ink)]"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                >
                  {heading}
                </h3>
                <p className="text-sm text-[var(--eev-stone)] leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ strip */}
      <section className="px-5 md:px-10 py-14 max-w-3xl mx-auto space-y-6">
        <SectionHeader eyebrow="Common questions" title="A few things families ask." className="mb-8" />
        {[
          { q: 'How far in advance should we book?', a: 'For most occasions, 4–6 weeks gives us enough time to do our best work. For weddings and large milestones, 3–6 months is ideal. We occasionally take on shorter-notice bookings — ask us.' },
          { q: 'Do you work within a specific budget?', a: 'We work across a range of budgets. Our goal is to be honest about what\'s possible within yours — and to make the most of every rupee.' },
          { q: 'What areas of Bengaluru do you serve?', a: 'We plan celebrations across Bengaluru. If you are outside the city, speak to our team — we may be able to help.' },
        ].map(({ q, a }) => (
          <div key={q} className="border-b border-[var(--eev-line)] pb-6">
            <p className="text-[13px] font-medium text-[var(--eev-ink)] mb-2">{q}</p>
            <p className="text-sm text-[var(--eev-stone)] leading-relaxed">{a}</p>
          </div>
        ))}
      </section>

      <CTASection
        eyebrow="Ready to begin"
        title="Your celebration begins with a conversation."
        body="Share a few details and we will reach out to arrange the first call."
        primaryLabel="Start Planning"
        primaryHref="/plan"
        secondaryLabel="Browse Occasions"
        secondaryHref="/celebrations"
        variant="forest"
      />
    </>
  );
}
