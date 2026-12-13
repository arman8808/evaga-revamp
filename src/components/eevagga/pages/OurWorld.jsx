'use client';
import { useState, useEffect } from 'react';
import { PageHeader, CTASection, SectionHeader } from '../index';
import sitePageApi from '../../../services/sitePageApi';

const teams = [
  {
    id: 'early-years',
    eyebrow: 'Early Years',
    title: 'Baby showers, naming ceremonies & first birthdays.',
    description: 'The earliest celebrations in a family\'s story. We approach them with extra gentleness — aware that every detail matters when the guest of honour is brand new to the world.',
    href: '/celebrations/welcoming-life',
    occasions: ['Baby Showers', 'Naming Ceremonies', 'Annaprashan', 'First Birthdays'],
  },
  {
    id: 'childhood',
    eyebrow: 'Childhood & Milestones',
    title: 'Kids\' birthdays and the years of growing up.',
    description: 'From the magic of a themed birthday to the milestone of turning sixteen, we build celebrations that children genuinely remember — not just the photographs.',
    href: '/celebrations/growing-together',
    occasions: ['Kids\' Birthdays', 'Teen Milestones', 'Milestone Birthdays', 'Adult Birthdays'],
  },
  {
    id: 'traditions',
    eyebrow: 'Faith & Cultural Traditions',
    title: 'Ceremonies rooted in meaning.',
    description: 'We work respectfully within the framework of your tradition while elevating the celebration around it. Each ceremony has its own character — we learn yours.',
    href: '/celebrations/faith-traditions',
    occasions: ['Baptisms', 'Holy Communion', 'Half Saree Ceremonies', 'Cultural Milestones'],
  },
  {
    id: 'new-beginnings',
    eyebrow: 'New Beginnings',
    title: 'Engagements, housewarmings & new chapters.',
    description: 'Opening doors — literally and figuratively. We bring warmth and thoughtful detail to the celebrations that mark something new starting.',
    href: '/celebrations/new-chapters',
    occasions: ['Engagements', 'Housewarmings', 'New Beginnings'],
  },
  {
    id: 'love',
    eyebrow: 'Love & Long Commitment',
    title: 'Weddings, anniversaries & vow renewals.',
    description: 'The celebrations that honour lasting love. We approach each one with the seriousness and beauty it deserves.',
    href: '/celebrations/forever-moments',
    occasions: ['Weddings', 'Wedding Anniversaries', 'Vow Renewals'],
  },
];

const defaultValues = [
  { n: '01', heading: 'Deep specialisation', body: 'Each team plans only the kind of celebrations they know deeply — no generalists, no learning on the job.' },
  { n: '02', heading: 'A single standard', body: 'Different teams, identical standards. Every family receives the same level of care and attention, regardless of budget or occasion size.' },
  { n: '03', heading: 'Coordinated delivery', body: 'On the day, our teams work as one — so every element arrives, every detail is in place, and nothing surprises us.' },
];

export default function OurWorld() {
  const [db, setDb] = useState(null);
  useEffect(() => {
    sitePageApi.getPage('our-world')
      .then(r => { if (r?.success && r.data) setDb(r.data); })
      .catch(() => {});
  }, []);

  const header = db?.header || {};
  const dbTeams  = db?.teams?.length  ? db.teams  : teams;
  const dbValues = db?.values?.length ? db.values : defaultValues;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow || "Eevagga · Our World"}
        title={header.title || "Specialist teams. One shared standard."}
        subtitle={header.subtitle || "Inside Eevagga, each collection is led by a specialist team — people who have planned hundreds of that exact kind of celebration and care about it deeply."}
      />

      {/* Teams */}
      <section className="px-5 md:px-10 py-16 max-w-5xl mx-auto space-y-0">
        {dbTeams.map((team, i) => (
          <div
            key={team.id}
            className="grid md:grid-cols-[1fr_2fr] gap-8 py-12 border-b border-[var(--eev-line)] last:border-0"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-2">{team.eyebrow}</p>
              <h2
                className="text-xl md:text-2xl text-[var(--eev-ink)] leading-snug"
                style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
              >
                {team.title}
              </h2>
            </div>
            <div className="space-y-4">
              <p className="text-sm text-[var(--eev-stone)] leading-relaxed">{team.description}</p>
              <div className="flex flex-wrap gap-2">
                {team.occasions.map((occ) => (
                  <span
                    key={occ}
                    className="text-[11px] uppercase tracking-[0.12em] text-[var(--eev-stone)] border border-[var(--eev-line)] px-3 py-1"
                  >
                    {occ}
                  </span>
                ))}
              </div>
              <a
                href={team.href}
                className="inline-block text-[11px] uppercase tracking-[0.15em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity mt-2"
              >
                Explore this collection →
              </a>
            </div>
          </div>
        ))}
      </section>

      {/* What connects all teams */}
      <section className="bg-[var(--eev-champagne)] px-5 md:px-10 py-16">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            eyebrow="What connects us"
            title="Specialist knowledge. Shared values."
            center
            className="mb-12"
          />
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {dbValues.map(({ n, heading, body }) => (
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

      <CTASection
        eyebrow="Begin here"
        title="Tell us about your celebration."
        body="Every family's story is different. Tell us yours and we will connect you with the right team."
        primaryLabel="Plan Your Celebration"
        primaryHref="/plan"
        secondaryLabel="Browse Collections"
        secondaryHref="/celebrations"
        variant="forest"
      />
    </>
  );
}
