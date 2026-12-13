'use client';
import Link from 'next/link';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

const openRoles = [
  {
    title: 'Event Coordinator',
    type: 'Full-time · Bengaluru',
    desc: 'On-ground coordination for celebrations across decor, catering and venue teams. 1–3 years event experience preferred.',
  },
  {
    title: 'Creative Designer',
    type: 'Full-time · Bengaluru',
    desc: 'Concept and visual design for celebration themes, printed collateral and social content. Portfolio required.',
  },
  {
    title: 'Client Experience Executive',
    type: 'Full-time · Bengaluru',
    desc: 'First point of contact for families planning with Eevagga — discovery calls, briefing and post-event follow-up.',
  },
];

const values = [
  { n: '01', heading: 'Craft over speed', body: 'We take the time to get the details right. Every celebration deserves that care.' },
  { n: '02', heading: 'Families first', body: 'Our clients are trusting us with their most meaningful moments. That shapes how we work.' },
  { n: '03', heading: 'Grow together', body: 'A small, ambitious team. The people who join early shape what Eevagga becomes.' },
];

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[var(--eev-forest)] text-[var(--eev-ivory)] px-5 md:px-10 py-24 md:py-32">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-ivory)]/50 mb-6">
            Eevagga · Careers
          </p>
          <h1
            className="text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[1.1] max-w-2xl"
            style={serif}
          >
            Help us build something that matters.
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-[var(--eev-ivory)]/65">
            Eevagga plans celebrations for Bengaluru families — births, childhoods, milestones, weddings and everything in between. We are building a small team of people who care deeply about craft and service.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-[var(--eev-line)] px-5 md:px-10 py-16">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-10">
            How we work
          </p>
          <div className="grid md:grid-cols-3 gap-10">
            {values.map(({ n, heading, body }) => (
              <div key={n} className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)]">{n}</p>
                <h3
                  className="text-xl text-[var(--eev-ink)]"
                  style={serif}
                >
                  {heading}
                </h3>
                <p className="text-sm text-[var(--eev-stone)] leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="px-5 md:px-10 py-16 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-3">
            Open roles
          </p>
          <h2
            className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal text-[var(--eev-ink)] leading-tight mb-10"
            style={serif}
          >
            Current opportunities.
          </h2>
          <div className="divide-y divide-[var(--eev-line)] border-t border-[var(--eev-line)]">
            {openRoles.map((role) => (
              <div
                key={role.title}
                className="py-7 flex flex-col md:flex-row md:items-start md:justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <h3
                    className="text-xl text-[var(--eev-ink)]"
                    style={serif}
                  >
                    {role.title}
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--eev-olive)]">
                    {role.type}
                  </p>
                  <p className="text-sm text-[var(--eev-stone)] leading-relaxed max-w-lg">
                    {role.desc}
                  </p>
                </div>
                <a
                  href={`mailto:careers@eevagga.com?subject=Application — ${role.title}`}
                  className="shrink-0 inline-block border border-[var(--eev-forest)] text-[var(--eev-forest)] text-[11px] uppercase tracking-[0.15em] px-6 py-3 hover:bg-[var(--eev-forest)] hover:text-[var(--eev-ivory)] transition-colors duration-200 self-start"
                >
                  Apply
                </a>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-[var(--eev-stone)]">
            Don't see a role that fits?{' '}
            <a
              href="mailto:careers@eevagga.com"
              className="text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity"
            >
              Write to us anyway.
            </a>{' '}
            We keep strong applications on file.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--eev-champagne)] border-t border-[var(--eev-line)] px-5 md:px-10 py-16 text-center">
        <div className="mx-auto max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-5">
            Get to know us
          </p>
          <h2
            className="text-[clamp(1.75rem,3vw,2.5rem)] font-normal text-[var(--eev-ink)] leading-tight mb-6"
            style={serif}
          >
            Before you apply, get to know the brand.
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/our-story"
              className="border border-[var(--eev-forest)] text-[var(--eev-forest)] text-[11px] uppercase tracking-[0.15em] px-6 py-3 hover:bg-[var(--eev-forest)] hover:text-[var(--eev-ivory)] transition-colors duration-200"
            >
              Our Story
            </Link>
            <Link
              href="/the-eevagga-way"
              className="border border-[var(--eev-forest)] text-[var(--eev-forest)] text-[11px] uppercase tracking-[0.15em] px-6 py-3 hover:bg-[var(--eev-forest)] hover:text-[var(--eev-ivory)] transition-colors duration-200"
            >
              The Eevagga Way
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
