'use client';
import { useState, useEffect } from 'react';
import { PageHeader, CTASection, SectionHeader } from '../index';
import sitePageApi from '../../../services/sitePageApi';
import commonApis from '../../../services/commonApis';

const BASE_URL = process.env.NEXT_PUBLIC_API_Aws_Image_BASE_URL || '';

const STATIC_GRID = [
  '/service-pages/birthday-gallery-1.png',
  '/service-pages/birthday-gallery-2.png',
  '/service-pages/baby-shower-gallery-1.png',
  '/service-pages/birthday-gallery-3.png',
  '/service-pages/house-warming-hero.png',
  '/service-pages/house-warming-gallery-1.png',
  '/service-pages/birthday-gallery-4.png',
  '/service-pages/birthday-hero.png',
];

function WorkGallery() {
  const [items, setItems] = useState(null);

  useEffect(() => {
    commonApis.getGalleryForUser()
      .then((res) => {
        const list = res?.galleries || res?.data || [];
        setItems(list.filter((g) => g?.originalImage));
      })
      .catch(() => setItems([]));
  }, []);

  const srcs = items && items.length >= 4
    ? items.slice(0, 12).map((g) => ({
        src: g.originalImage.startsWith('http') ? g.originalImage : BASE_URL + g.originalImage,
        alt: g.altText || 'Celebration by Eevagga',
      }))
    : STATIC_GRID.map((s) => ({ src: s, alt: 'Celebration by Eevagga' }));

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {srcs.map(({ src, alt }, i) => (
        <div key={i} className="aspect-[3/4] overflow-hidden bg-[var(--eev-champagne)]">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover hover:scale-[1.04] transition-transform duration-500"
            onError={(e) => {
              if (!e.currentTarget.dataset.fallback) {
                e.currentTarget.dataset.fallback = '1';
                e.currentTarget.src = STATIC_GRID[i % STATIC_GRID.length];
              }
            }}
          />
        </div>
      ))}
    </div>
  );
}

const categories = [
  { label: 'Baby Showers', count: '80+' },
  { label: 'First Birthdays', count: '120+' },
  { label: 'Kids\' Birthdays', count: '350+' },
  { label: 'Milestone Birthdays', count: '90+' },
  { label: 'Faith Ceremonies', count: '60+' },
  { label: 'Housewarmings', count: '75+' },
  { label: 'Engagements', count: '40+' },
  { label: 'Anniversaries', count: '55+' },
];

const testimonials = [
  {
    quote: 'Eevagga understood our vision from the first call. The attention to detail was extraordinary — every element of the baby shower felt personal and considered.',
    name: 'Priya R.',
    occasion: 'Baby Shower · Koramangala',
  },
  {
    quote: 'Our daughter still talks about her first birthday. Everything was perfect — the decor, the flow, the little surprises they added. We didn\'t have to think about anything on the day.',
    name: 'Rahul & Deepa M.',
    occasion: 'First Birthday · Whitefield',
  },
  {
    quote: 'The team was professional, warm and genuinely invested. They treated our anniversary like it was their own family\'s celebration. That\'s rare.',
    name: 'Suresh & Kavita N.',
    occasion: 'Wedding Anniversary · Indiranagar',
  },
];

export default function OurWork() {
  const [db, setDb] = useState(null);
  useEffect(() => {
    sitePageApi.getPage('our-work')
      .then(r => { if (r?.success && r.data) setDb(r.data); })
      .catch(() => {});
  }, []);

  const header  = db?.header || {};
  const stats   = db?.stats?.length       ? db.stats       : [{ n: '1,200+', label: 'Celebrations planned' }, { n: '5★', label: 'Average family review' }, { n: '17', label: 'Occasions we serve' }, { n: '5+', label: 'Years in Bengaluru' }];
  const cats    = db?.categories?.length  ? db.categories  : categories;
  const testi   = db?.testimonials?.length ? db.testimonials : testimonials;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow || "Eevagga · Our Work"}
        title={header.title || "1,200 celebrations. Each one remembered."}
        subtitle={header.subtitle || "A look at some of the celebrations we have had the privilege of planning — across Bengaluru, across occasions, across families."}
      />

      {/* Stats strip */}
      <section className="border-b border-[var(--eev-line)]">
        <div className="max-w-5xl mx-auto px-5 md:px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-[var(--eev-line)]">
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

      {/* By occasion */}
      <section className="px-5 md:px-10 py-16 max-w-5xl mx-auto">
        <SectionHeader eyebrow="By occasion" title="Across every kind of celebration." className="mb-10" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {cats.map(({ label, count }) => (
            <div
              key={label}
              className="border border-[var(--eev-line)] p-5 hover:border-[var(--eev-gold)] transition-colors"
            >
              <p
                className="text-2xl text-[var(--eev-ink)] mb-1"
                style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
              >
                {count}
              </p>
              <p className="text-[12px] text-[var(--eev-stone)]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[var(--eev-champagne)] px-5 md:px-10 py-16">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="What families say" title="In their own words." center className="mb-12" />
          <div className="grid md:grid-cols-3 gap-6">
            {testi.map(({ quote, name, occasion }) => (
              <div key={name} className="bg-[var(--eev-surface)] p-6 space-y-4">
                <p className="text-[var(--eev-gold)] text-xl leading-none">"</p>
                <p className="text-sm text-[var(--eev-stone)] leading-relaxed italic">{quote}</p>
                <div className="pt-2 border-t border-[var(--eev-line)]">
                  <p className="text-[13px] text-[var(--eev-ink)] font-medium">{name}</p>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--eev-muted)] mt-0.5">{occasion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo gallery */}
      <section className="px-5 md:px-10 py-16 max-w-5xl mx-auto">
        <SectionHeader eyebrow="Our work" title="Celebrations we've loved creating." className="mb-10" />
        <WorkGallery />
        <p className="mt-8 text-[12px] text-[var(--eev-stone)] text-center">
          We share photographs only with family permission.
        </p>
      </section>

      <CTASection
        eyebrow="Your celebration next"
        title="Let us plan something memorable for you."
        body="Tell us about your occasion and we will show you what we have done for similar families."
        primaryLabel="Plan Your Celebration"
        primaryHref="/plan"
        secondaryLabel="Browse Occasions"
        secondaryHref="/celebrations"
        variant="forest"
      />
    </>
  );
}
