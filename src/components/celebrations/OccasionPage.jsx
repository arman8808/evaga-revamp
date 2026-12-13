'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FAQAccordion, CTASection, SectionHeader } from '../eevagga';
import { sharedFAQs, collections } from '../../data/celebrations';
import eventServicesApi from '../../services/eventServicesApi';
import commonApis from '../../services/commonApis';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

// Per-occasion hero images — falls back to a default if not set
const heroImages = {
  'baby-showers':              '/service-pages/baby-shower-gallery-1.png',
  'naming-ceremonies':         '/service-pages/baby-shower-gallery-1.png',
  'annaprashan-first-feeding': '/service-pages/baby-shower-gallery-1.png',
  'first-birthdays':           '/service-pages/birthday-gallery-2.png',
  'kids-birthdays':            '/service-pages/birthday-gallery-2.png',
  'milestone-birthdays':       '/service-pages/birthday-gallery-1.png',
  'adult-birthdays':           '/service-pages/birthday-gallery-1.png',
  'baptisms':                  '/service-pages/house-warming-gallery-1.png',
  'holy-communion':            '/service-pages/house-warming-gallery-1.png',
  'half-saree-ceremonies':     '/service-pages/house-warming-gallery-1.png',
  'cultural-milestones':       '/service-pages/house-warming-gallery-1.png',
  'engagements':               '/service-pages/birthday-gallery-3.png',
  'housewarmings':             '/service-pages/house-warming-hero.png',
  'new-beginnings':            '/service-pages/house-warming-hero.png',
  'weddings':                  '/service-pages/birthday-gallery-4.png',
  'wedding-anniversaries':     '/service-pages/birthday-gallery-4.png',
  'vow-renewals':              '/service-pages/birthday-gallery-4.png',
};

const DEFAULT_HERO = '/service-pages/birthday-hero.png';

const BASE_URL = process.env.NEXT_PUBLIC_API_Aws_Image_BASE_URL || '';

// Per-occasion static fallback gallery images (shown when DB has none)
const staticGallery = {
  'baby-showers':              ['/service-pages/baby-shower-gallery-1.png', '/service-pages/birthday-gallery-2.png', '/service-pages/house-warming-gallery-1.png', '/service-pages/birthday-gallery-3.png'],
  'naming-ceremonies':         ['/service-pages/baby-shower-gallery-1.png', '/service-pages/birthday-gallery-2.png', '/service-pages/house-warming-gallery-1.png', '/service-pages/birthday-gallery-3.png'],
  'annaprashan-first-feeding': ['/service-pages/baby-shower-gallery-1.png', '/service-pages/house-warming-gallery-1.png', '/service-pages/birthday-gallery-2.png', '/service-pages/birthday-gallery-3.png'],
  'first-birthdays':           ['/service-pages/birthday-gallery-2.png', '/service-pages/birthday-gallery-1.png', '/service-pages/birthday-gallery-3.png', '/service-pages/baby-shower-gallery-1.png'],
  'kids-birthdays':            ['/service-pages/birthday-gallery-2.png', '/service-pages/birthday-gallery-1.png', '/service-pages/birthday-gallery-3.png', '/service-pages/birthday-gallery-4.png'],
  'milestone-birthdays':       ['/service-pages/birthday-gallery-1.png', '/service-pages/birthday-gallery-3.png', '/service-pages/birthday-gallery-4.png', '/service-pages/birthday-gallery-2.png'],
  'adult-birthdays':           ['/service-pages/birthday-gallery-1.png', '/service-pages/birthday-gallery-3.png', '/service-pages/birthday-gallery-4.png', '/service-pages/birthday-gallery-2.png'],
  'housewarmings':             ['/service-pages/house-warming-hero.png', '/service-pages/house-warming-gallery-1.png', '/service-pages/birthday-gallery-1.png', '/service-pages/birthday-gallery-2.png'],
  'new-beginnings':            ['/service-pages/house-warming-hero.png', '/service-pages/house-warming-gallery-1.png', '/service-pages/birthday-gallery-2.png', '/service-pages/birthday-gallery-3.png'],
  'engagements':               ['/service-pages/birthday-gallery-3.png', '/service-pages/birthday-gallery-4.png', '/service-pages/birthday-gallery-1.png', '/service-pages/house-warming-gallery-1.png'],
  'weddings':                  ['/service-pages/birthday-gallery-4.png', '/service-pages/birthday-gallery-3.png', '/service-pages/birthday-gallery-1.png', '/service-pages/house-warming-gallery-1.png'],
  'wedding-anniversaries':     ['/service-pages/birthday-gallery-4.png', '/service-pages/birthday-gallery-3.png', '/service-pages/birthday-gallery-1.png', '/service-pages/birthday-gallery-2.png'],
  'vow-renewals':              ['/service-pages/birthday-gallery-4.png', '/service-pages/birthday-gallery-3.png', '/service-pages/birthday-gallery-2.png', '/service-pages/birthday-gallery-1.png'],
};
const DEFAULT_GALLERY = ['/service-pages/birthday-gallery-1.png', '/service-pages/birthday-gallery-2.png', '/service-pages/house-warming-gallery-1.png', '/service-pages/birthday-gallery-3.png'];

function OccasionGallery({ slug, title, heroSrc }) {
  const [images, setImages] = useState(null);

  useEffect(() => {
    commonApis.getGalleryForUser({ category: slug })
      .then((res) => {
        const items = res?.galleries || res?.data || [];
        const valid = items.filter((g) => g?.originalImage);
        setImages(valid.length >= 2 ? valid.slice(0, 4) : []);
      })
      .catch(() => setImages([]));
  }, [slug]);

  const fallback = staticGallery[slug] || DEFAULT_GALLERY;
  const srcs = images && images.length >= 2
    ? images.map((g) => ({
        src: g.originalImage.startsWith('http') ? g.originalImage : BASE_URL + g.originalImage,
        alt: g.altText || `${title} celebration`,
      }))
    : fallback.map((s, i) => ({ src: s, alt: `${title} celebration ${i + 1}` }));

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
                e.currentTarget.src = fallback[i % fallback.length];
              }
            }}
          />
        </div>
      ))}
    </div>
  );
}

// 3 service pillars — mapped per occasion category
const servicePillars = {
  welcoming: [
    { label: 'Atmosphere & Décor', desc: 'Soft florals, calm palettes and family-friendly layouts.' },
    { label: 'Food & Hospitality', desc: 'Comfort-first catering and thoughtful refreshments.' },
    { label: 'Gifting & Keepsakes', desc: 'Personalised return gifts and celebration tokens.' },
  ],
  birthdays: [
    { label: 'Design & Styling', desc: 'Immersive themes, custom décor and picture-perfect setups.' },
    { label: 'Food & Hospitality', desc: 'Curated menus, age-appropriate options and attentive service.' },
    { label: 'Gifting & Details', desc: 'Thoughtful return gifts, keepsakes and personalised touches.' },
  ],
  faith: [
    { label: 'Ceremony Setup', desc: 'Ritual-first layouts designed around your customs and sequence.' },
    { label: 'Guest Hospitality', desc: 'Comfort and flow for relatives of every generation.' },
    { label: 'Visual Environment', desc: 'Respectful, beautiful settings that honour the occasion.' },
  ],
  chapters: [
    { label: 'Décor & Styling', desc: 'Considered settings that feel distinctly personal.' },
    { label: 'Food & Catering', desc: 'Menus and service tailored to the gathering.' },
    { label: 'Gifting & Tokens', desc: 'Welcome hampers and celebration keepsakes.' },
  ],
  forever: [
    { label: 'Design Language', desc: 'Décor, lighting and personal details working as one.' },
    { label: 'Food & Hospitality', desc: 'Dining and service in harmony with the occasion.' },
    { label: 'Coordination', desc: 'A scoped plan, clear responsibilities and an agreed timeline.' },
  ],
};

function getPillars(collectionSlug) {
  if (!collectionSlug) return servicePillars.birthdays;
  if (collectionSlug === 'welcoming-life')    return servicePillars.welcoming;
  if (collectionSlug === 'growing-together')  return servicePillars.birthdays;
  if (collectionSlug === 'faith-traditions')  return servicePillars.faith;
  if (collectionSlug === 'new-chapters')      return servicePillars.chapters;
  if (collectionSlug === 'forever-moments')   return servicePillars.forever;
  return servicePillars.birthdays;
}

export default function OccasionPage({ data }) {
  const [dbData, setDbData] = useState(null);

  useEffect(() => {
    const path = window.location.pathname;
    eventServicesApi.getEventServicePageByPath(path)
      .then((res) => {
        if (res?.success && res.data) setDbData(res.data);
      })
      .catch(() => {});
  }, []);

  // DB overrides static — only non-empty values win
  const merged = {
    slug:        data.slug,
    collectionSlug: data.collection,
    eyebrow:     dbData?.badge        || data.eyebrow,
    title:       dbData?.h1           || data.title,
    description: dbData?.heroSubtitle || data.description,
    heroImage:   dbData?.heroImage    || null,
    body:        dbData?.body?.length     ? dbData.body     : (data.body     || []),
    includes:    dbData?.includes?.length ? dbData.includes : (data.includes || []),
    faqs:        dbData?.faqs?.length     ? dbData.faqs     : (data.faqs     || []),
  };

  const {
    slug,
    eyebrow,
    title,
    description,
    body,
    includes,
    faqs: occasionFaqs,
    collectionSlug,
    heroImage: dbHeroImage,
  } = merged;

  const parentCollection = collections.find((c) => c.slug === collectionSlug);
  const allFAQs = [...occasionFaqs, ...sharedFAQs];
  const heroSrc = dbHeroImage || heroImages[slug] || DEFAULT_HERO;
  const pillars = getPillars(collectionSlug);

  return (
    <>
      {/* ── HERO — full-bleed image with text overlay ── */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden bg-[var(--eev-forest)]">
        <img
          src={heroSrc}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--eev-ink)]/80 via-[var(--eev-ink)]/30 to-transparent" />

        {/* Breadcrumb */}
        <div className="absolute top-6 left-0 w-full px-5 md:px-10 z-10">
          <div className="max-w-[1200px] mx-auto flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[var(--eev-ivory)]/60">
            <Link href="/celebrations" className="hover:text-[var(--eev-ivory)] transition-colors">Celebrations</Link>
            {parentCollection && (
              <>
                <span>/</span>
                <Link href={parentCollection.href} className="hover:text-[var(--eev-ivory)] transition-colors">
                  {parentCollection.eyebrow}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-[var(--eev-ivory)]/90">{title}</span>
          </div>
        </div>

        {/* Hero text */}
        <div className="relative z-10 w-full px-5 md:px-10 pb-14 md:pb-20">
          <div className="max-w-[1200px] mx-auto">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-gold)] mb-4">
              Eevagga · {eyebrow}
            </p>
            <h1
              className="text-[clamp(2.4rem,5.5vw,4.5rem)] font-normal leading-[1.08] text-[var(--eev-ivory)] max-w-3xl"
              style={serif}
            >
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[var(--eev-ivory)]/75">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/booking-form"
                className="inline-flex items-center gap-2 bg-[var(--eev-ivory)] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-forest)] hover:bg-white transition-colors"
              >
                Plan Your Celebration →
              </Link>
              <Link
                href="/our-work"
                className="inline-flex items-center gap-2 border border-[var(--eev-ivory)]/60 px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)] hover:bg-[var(--eev-ivory)]/10 transition-colors"
              >
                View Our Work →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE EEVAGGA APPROACH ── */}
      <section className="border-b border-[var(--eev-line)] px-5 md:px-10 py-16 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 text-center">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-3">The Eevagga Approach</p>
            <h2
              className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal text-[var(--eev-ink)] leading-tight max-w-2xl mx-auto"
              style={serif}
            >
              More than an event. A moment your family keeps.
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-[15px] leading-[1.75] text-[var(--eev-stone)]">
              We bring together design, food, experiences and thoughtful details — so the day feels personal, seamless and truly special.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Bespoke Concepts', icon: '◆' },
              { label: 'End-to-End Planning', icon: '◆' },
              { label: 'Expert Execution', icon: '◆' },
              { label: 'Stress-Free for You', icon: '◆' },
            ].map((p) => (
              <div key={p.label} className="border border-[var(--eev-line)] px-5 py-6 text-center">
                <span className="text-[var(--eev-gold)] text-sm">{p.icon}</span>
                <p className="mt-3 text-[13px] text-[var(--eev-ink)]" style={serif}>{p.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE PILLARS — 3 cards ── */}
      <section className="bg-[var(--eev-champagne)] px-5 md:px-10 py-16 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-10">What we bring together</p>
          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((p) => (
              <div key={p.label} className="bg-[var(--eev-ivory)] border border-[var(--eev-line)] p-8">
                <div className="w-8 h-px bg-[var(--eev-gold)] mb-6" />
                <h3 className="text-xl text-[var(--eev-ink)]" style={serif}>{p.label}</h3>
                <p className="mt-3 text-[14px] text-[var(--eev-stone)] leading-relaxed">{p.desc}</p>
                <Link
                  href="/our-world"
                  className="mt-5 inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-[var(--eev-forest)] hover:gap-3 transition-all"
                >
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BODY COPY ── */}
      {body.length > 0 && (
        <section className="px-5 md:px-10 py-16 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-[1fr_1.6fr] gap-12 items-start">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-4">What we do</p>
              <h2
                className="text-2xl md:text-3xl text-[var(--eev-ink)] leading-snug"
                style={serif}
              >
                Planning {title.toLowerCase()} in Bengaluru.
              </h2>
            </div>
            <div className="space-y-4">
              {body.map((para, i) => (
                <p key={i} className="text-sm text-[var(--eev-stone)] leading-relaxed">{para}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── WHAT'S INCLUDED ── */}
      {includes.length > 0 && (
        <section className="border-t border-[var(--eev-line)] px-5 md:px-10 py-16">
          <div className="max-w-5xl mx-auto">
            <SectionHeader
              eyebrow="What's included"
              title="Everything coordinated in one place."
              body="We handle each of these elements — or just the ones you need. Tell us your brief and we will scope accordingly."
              className="mb-10"
            />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {includes.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 bg-[var(--eev-champagne)] border border-[var(--eev-line)] px-5 py-4"
                >
                  <span className="text-[var(--eev-gold)] mt-0.5 shrink-0">◆</span>
                  <span className="text-[13px] text-[var(--eev-stone)] leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── GALLERY PLACEHOLDER ── */}
      <section className="border-t border-[var(--eev-line)] px-5 md:px-10 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-2">Our Work</p>
              <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-normal text-[var(--eev-ink)]" style={serif}>
                {title} celebrations we've loved creating.
              </h2>
            </div>
            <Link
              href="/our-work"
              className="hidden md:inline-block text-[11px] uppercase tracking-[0.16em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity"
            >
              View full gallery →
            </Link>
          </div>
          <OccasionGallery slug={slug} title={title} heroSrc={heroSrc} />
          <Link
            href="/our-work"
            className="mt-6 md:hidden inline-block text-[11px] uppercase tracking-[0.16em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5"
          >
            View full gallery →
          </Link>
        </div>
      </section>

      {/* ── PROCESS STRIP ── */}
      <section className="bg-[var(--eev-forest)] text-[var(--eev-ivory)] px-5 md:px-10 py-14 md:py-16">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-ivory)]/50 mb-10 text-center">The process</p>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { n: '01', heading: 'Tell us your vision', body: 'Share the occasion, the people and the feeling you want in the room.' },
              { n: '02', heading: 'Concept & plan', body: 'A tailored concept and proposal, built after understanding your brief.' },
              { n: '03', heading: 'Design & execute', body: 'Our team builds it, installs it and stays through the celebration.' },
              { n: '04', heading: 'Celebrate', body: 'You host. We handle the details around you.' },
            ].map(({ n, heading, body: stepBody }) => (
              <div key={n} className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-ivory)]/40">{n}</p>
                <div className="h-px w-6 bg-[var(--eev-gold)] mx-auto" />
                <h3 className="text-lg text-[var(--eev-ivory)]" style={serif}>{heading}</h3>
                <p className="text-[13px] leading-relaxed text-[var(--eev-ivory)]/65">{stepBody}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      {allFAQs.length > 0 && (
        <section className="px-5 md:px-10 py-16 max-w-3xl mx-auto">
          <SectionHeader eyebrow="Questions" title="A few helpful answers." className="mb-8" />
          <FAQAccordion items={allFAQs} />
        </section>
      )}

      {/* ── COLLECTION CROSSLINK ── */}
      {parentCollection && (
        <section className="bg-[var(--eev-ivory)] border-t border-[var(--eev-line)] px-5 md:px-10 py-10 text-center">
          <p className="text-sm text-[var(--eev-stone)] mb-3">
            {title} is part of our <strong className="text-[var(--eev-ink)]">{parentCollection.eyebrow}</strong> collection.
          </p>
          <Link
            href={parentCollection.href}
            className="text-[11px] uppercase tracking-[0.15em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity"
          >
            Explore {parentCollection.eyebrow} →
          </Link>
        </section>
      )}

      <CTASection
        eyebrow={eyebrow}
        title={`Let's create something unforgettable.`}
        body="Share a few details and our celebration expert will get in touch with a bespoke proposal."
        primaryLabel={`Plan Your ${title}`}
        primaryHref="/booking-form"
        secondaryLabel="Browse All Occasions"
        secondaryHref="/celebrations"
        variant="forest"
      />
    </>
  );
}
