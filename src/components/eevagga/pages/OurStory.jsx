'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PageHeader, CTASection, SectionHeader } from '../index';
import sitePageApi from '../../../services/sitePageApi';

const milestones = [
  { year: '2019', heading: 'The beginning.', body: 'Eevagga was founded in Bengaluru with a single conviction: celebrations deserve the same care and thoughtfulness as the moments they mark.' },
  { year: '2020', heading: 'Growing through trust.', body: 'Despite a difficult year for the events industry, families continued choosing us — a testament to the relationships we had built.' },
  { year: '2021', heading: 'Expanding the craft.', body: "We built specialist teams for different kinds of celebrations, recognising that a baby shower and a wedding anniversary call for very different sensibilities." },
  { year: '2023', heading: 'Becoming a brand.', body: "We defined what Eevagga stands for: beauty, honesty, and a genuine investment in every family's story." },
  { year: '2024', heading: 'Setting the standard.', body: 'Named among Bengaluru\'s most trusted celebration brands. The work continues.' },
];

const values = [
  {
    n: '01',
    heading: 'Beauty in the details.',
    body: 'We believe the difference between a good celebration and a great one lives in the details. The ones most people never notice — and the ones the family always remembers.',
  },
  {
    n: '02',
    heading: 'Honesty before everything.',
    body: 'We tell families what is realistic, what will actually matter on the day, and what won\'t. Trust is built through candour, not just competence.',
  },
  {
    n: '03',
    heading: 'Your story, not ours.',
    body: 'We listen before we suggest. The best celebrations feel distinctly like the family who hosted them — not like a template someone produced.',
  },
];

export default function OurStory() {
  const [db, setDb] = useState(null);
  useEffect(() => {
    sitePageApi.getPage('our-story')
      .then(r => { if (r?.success && r.data) setDb(r.data); })
      .catch(() => {});
  }, []);

  const header     = db?.header     || {};
  const stats      = db?.stats?.length     ? db.stats      : [{ n: '1,200+', label: 'Celebrations planned' }, { n: '5', label: 'Specialist collections' }, { n: '17', label: 'Occasions we serve' }, { n: '4.9★', label: 'Average family rating' }];
  const vals       = db?.values?.length    ? db.values     : values;
  const stones     = db?.milestones?.length ? db.milestones : milestones;
  const origin     = db?.origin     || {};
  const originParagraphs = origin.paragraphs?.length ? origin.paragraphs : [
    "Eevagga was born from a simple observation: families in Bengaluru were spending significant time, money and emotional energy on celebrations — and yet, far too often, they ended the day feeling that something was missing.",
    "Not in the decorations. Not in the food. But in the feeling — the sense that the celebration was truly theirs.",
    "We set out to change that. Not by offering more options, but by offering more attention. By asking better questions. By caring about the story behind the occasion as much as the occasion itself.",
  ];

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow || "Eevagga · Our Story"}
        title={header.title || "A celebration brand built on trust."}
        subtitle={header.subtitle || "We began with the belief that celebrations deserve the same care and thought as the moments themselves. That belief still shapes everything we do."}
      />

      {/* Origin */}
      <section className="px-5 md:px-10 py-16 max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-4">How it began</p>
            <h2
              className="text-2xl md:text-3xl text-[var(--eev-ink)] leading-snug mb-6"
              style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
              dangerouslySetInnerHTML={{ __html: origin.heading || 'Bengaluru. 2019.<br />A question worth asking.' }}
            />
            <div className="space-y-4 text-sm text-[var(--eev-stone)] leading-relaxed">
              {originParagraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
          <div className="bg-[var(--eev-champagne)] p-8 space-y-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)]">By the numbers</p>
            {stats.map(({ n, label }) => (
              <div key={label} className="flex items-baseline justify-between border-b border-[var(--eev-line)] py-3 last:border-0">
                <span className="text-sm text-[var(--eev-stone)]">{label}</span>
                <span
                  className="text-2xl text-[var(--eev-ink)]"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                >
                  {n}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[var(--eev-ivory)] border-t border-b border-[var(--eev-line)] px-5 md:px-10 py-16">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="What we believe" title="Three things that shape us." center className="mb-12" />
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {vals.map(({ n, heading, body }) => (
              <div key={n} className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)]">{n}</p>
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

      {/* Timeline */}
      <section className="px-5 md:px-10 py-16 max-w-3xl mx-auto">
        <SectionHeader eyebrow="The journey" title="Five years. One purpose." className="mb-10" />
        <div className="space-y-0">
          {stones.map(({ year, heading, body }, i) => (
            <div key={year} className="flex gap-8 group">
              <div className="flex flex-col items-center">
                <div className="w-px h-5 bg-[var(--eev-line)]" style={{ visibility: i === 0 ? 'hidden' : 'visible' }} />
                <div className="w-2 h-2 rounded-full bg-[var(--eev-gold)] shrink-0" />
                <div className="w-px flex-1 bg-[var(--eev-line)]" style={{ visibility: i === stones.length - 1 ? 'hidden' : 'visible' }} />
              </div>
              <div className="pb-10 pt-0.5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-gold)]">{year}</span>
                <h3
                  className="text-lg text-[var(--eev-ink)] mt-1 mb-2"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                >
                  {heading}
                </h3>
                <p className="text-sm text-[var(--eev-stone)] leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Link to The Eevagga Way */}
      <section className="bg-[var(--eev-champagne)] px-5 md:px-10 py-12 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <p className="text-sm text-[var(--eev-stone)] leading-relaxed">
            Want to understand how we actually plan a celebration — from the first call to the final moment?
          </p>
          <Link
            href="/the-eevagga-way"
            className="inline-block text-xs uppercase tracking-[0.15em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity"
          >
            Read about our process →
          </Link>
        </div>
      </section>

      <CTASection
        eyebrow="Let's work together"
        title="Your celebration begins with a conversation."
        body="Share what you have in mind and our team will guide you through the possibilities."
        primaryLabel="Plan Your Celebration"
        primaryHref="/plan"
        secondaryLabel="See Our Work"
        secondaryHref="/our-work"
        variant="forest"
      />
    </>
  );
}
