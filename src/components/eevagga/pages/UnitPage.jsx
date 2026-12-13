'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { CTASection } from '../index';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

function UnitGallery({ gallery }) {
  const [lightbox, setLightbox] = useState(null);

  const bentoClass = (idx) => {
    if (idx === 0) return 'col-span-2 row-span-2';
    if (idx === 3) return 'col-span-2';
    return '';
  };

  return (
    <>
      <section className="border-t border-[var(--eev-line)] bg-[var(--eev-warm-white)] py-20 px-5 md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--eev-olive)] mb-2">Our creations</p>
              <h2 className="text-[clamp(1.6rem,3.2vw,2.5rem)] font-normal leading-tight text-[var(--eev-ink)]" style={serif}>
                Celebrations we've styled.
              </h2>
            </div>
            <Link
              href="/our-work"
              className="hidden md:inline text-[11px] uppercase tracking-[0.16em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity"
            >
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[220px] gap-2 md:gap-3">
            {gallery.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setLightbox(idx)}
                className={`relative overflow-hidden bg-[var(--eev-champagne)] group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--eev-gold)] ${bentoClass(idx)}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt || 'Eevagga celebration'}
                  fill
                  className="object-cover transition-all duration-700 ease-out group-hover:scale-[1.06]"
                  sizes="(max-width: 768px) 50vw, 400px"
                />
                <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--eev-gold)] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--eev-ink)]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                  <span className="ml-auto text-[var(--eev-ivory)]/70">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                    </svg>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[999] bg-black/90 flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors" onClick={() => setLightbox(null)} aria-label="Close">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
          {lightbox > 0 && (
            <button className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white p-2" onClick={(e) => { e.stopPropagation(); setLightbox(lightbox - 1); }} aria-label="Previous">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
          )}
          <div className="relative w-[90vw] h-[80vh] max-w-[960px]" onClick={(e) => e.stopPropagation()}>
            <Image src={gallery[lightbox].src} alt={gallery[lightbox].alt || 'Eevagga celebration'} fill className="object-contain" sizes="90vw" />
          </div>
          {lightbox < gallery.length - 1 && (
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white p-2" onClick={(e) => { e.stopPropagation(); setLightbox(lightbox + 1); }} aria-label="Next">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          )}
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.2em] text-white/40 uppercase">
            {lightbox + 1} / {gallery.length}
          </span>
        </div>
      )}
    </>
  );
}

/**
 * Reusable unit page template for Decor Co., Feast Co., Gift Studio, Spaces.
 * Props: config object with all section data.
 */
export default function UnitPage({ config }) {
  const {
    eyebrow,
    headline,
    heroSubtitle,
    heroImage,
    heroImageAlt,
    philosophy,
    capabilities = [],
    process = [],
    gallery = [],
    ctaHeadline,
    ctaBody,
    ctaLabel,
  } = config;

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[72vh] flex items-end overflow-hidden bg-[var(--eev-forest)]">
        {heroImage && (
          <img
            src={heroImage}
            alt={heroImageAlt || headline}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--eev-ink)]/85 via-[var(--eev-ink)]/30 to-transparent" />
        <div className="relative z-10 w-full px-5 md:px-10 pb-16 md:pb-24">
          <div className="max-w-[1200px] mx-auto">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-gold)] mb-5">{eyebrow}</p>
            <h1
              className="text-[clamp(2.6rem,6vw,5rem)] font-normal leading-[1.07] text-[var(--eev-ivory)] max-w-3xl"
              style={serif}
            >
              {headline}
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-[1.75] text-[var(--eev-ivory)]/70">
              {heroSubtitle}
            </p>
            <div className="mt-8">
              <Link
                href="/booking-form"
                className="inline-flex items-center gap-2 bg-[var(--eev-ivory)] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-forest)] hover:bg-white transition-colors"
              >
                Enquire Now →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PHILOSOPHY ── */}
      <section className="border-b border-[var(--eev-line)] px-5 md:px-10 py-16 md:py-20">
        <div className="mx-auto max-w-[1200px] grid md:grid-cols-[1fr_1.5fr] gap-12 md:gap-20 items-start">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-4">The philosophy</p>
            <h2
              className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal text-[var(--eev-ink)] leading-tight"
              style={serif}
            >
              {philosophy.heading}
            </h2>
          </div>
          <div className="space-y-4 md:pt-2">
            {philosophy.body.map((para, i) => (
              <p key={i} className="text-[15px] leading-[1.8] text-[var(--eev-stone)]">{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAPABILITIES ── */}
      <section className="bg-[var(--eev-champagne)] px-5 md:px-10 py-16 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-10">Our capabilities</p>
          <div className="grid md:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div key={cap.title} className="bg-[var(--eev-ivory)] border border-[var(--eev-line)] p-8">
                <div className="w-8 h-px bg-[var(--eev-gold)] mb-6" />
                <h3 className="text-xl text-[var(--eev-ink)]" style={serif}>{cap.title}</h3>
                <p className="mt-3 text-[14px] text-[var(--eev-stone)] leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      {process.length > 0 && (
        <section className="border-t border-b border-[var(--eev-line)] px-5 md:px-10 py-16">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-10 text-center">
              From first sketch to final detail
            </p>
            <div className="grid md:grid-cols-3 gap-10 text-center">
              {process.map(({ n, title: stepTitle, desc }) => (
                <div key={n} className="space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)]">{n}</p>
                  <div className="h-px w-6 bg-[var(--eev-gold)] mx-auto" />
                  <h3 className="text-lg text-[var(--eev-ink)]" style={serif}>{stepTitle}</h3>
                  <p className="text-[13px] text-[var(--eev-stone)] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── GALLERY ── */}
      {gallery.length > 0 && <UnitGallery gallery={gallery} />}

      {/* ── INTERNAL LINKS ── */}
      <section className="border-t border-[var(--eev-line)] bg-[var(--eev-ivory)] px-5 md:px-10 py-10">
        <div className="mx-auto max-w-[1200px] flex flex-wrap gap-6 items-center justify-between">
          <p className="text-[13px] text-[var(--eev-stone)]">
            Part of the Eevagga family of specialist units.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/our-world" className="text-[11px] uppercase tracking-[0.14em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity">
              All Units →
            </Link>
            <Link href="/celebrations" className="text-[11px] uppercase tracking-[0.14em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity">
              Celebrations →
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow={eyebrow}
        title={ctaHeadline}
        body={ctaBody}
        primaryLabel={ctaLabel}
        primaryHref="/booking-form"
        secondaryLabel="Explore Our Work"
        secondaryHref="/our-work"
        variant="forest"
      />
    </>
  );
}
