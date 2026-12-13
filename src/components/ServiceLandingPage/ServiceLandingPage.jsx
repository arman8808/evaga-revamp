'use client';
import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import FAQSection from '../FAQSection/FAQSection';
import eventServicesApi from '../../services/eventServicesApi';

const BookingForm = dynamic(() => import('../../pages/BookingForm'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center py-16">
      <div className="w-6 h-6 border-2 border-[var(--eev-forest)] border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };
const WHATSAPP = '918050279101';

/* ─── BREADCRUMB ─────────────────────────────────────────────────────────── */
function Breadcrumb({ items }) {
  return (
    <nav className="border-b border-[var(--eev-line)] bg-[var(--eev-ivory)]" aria-label="Breadcrumb">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-2.5">
        <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-[var(--eev-stone)]">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-center gap-1.5">
              {idx > 0 && <span className="text-[var(--eev-line)]">/</span>}
              {item.href ? (
                <Link href={item.href} className="hover:text-[var(--eev-forest)] transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-[var(--eev-ink)]">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

/* ─── HERO ───────────────────────────────────────────────────────────────── */
function Hero({ config }) {
  const waLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    `Hi! I'm interested in ${config.title}. Can you help me plan my event?`
  )}`;

  return (
    <section className="bg-[var(--eev-ivory)] border-b border-[var(--eev-line)]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left — text */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-5">
              {config.badge}
            </p>
            <h1
              className="text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-tight text-[var(--eev-ink)] mb-5"
              style={serif}
            >
              {config.h1}
            </h1>
            <div className="h-px w-10 bg-[var(--eev-gold)] mb-6" />
            <p className="text-[15px] leading-[1.8] text-[var(--eev-stone)] mb-8 max-w-lg">
              {config.heroSubtitle}
            </p>

            {/* Stats */}
            {config.stats && config.stats.length > 0 && (
              <div className="flex flex-wrap gap-8 mb-8 pb-8 border-b border-[var(--eev-line)]">
                {config.stats.map((s, i) => (
                  <div key={i}>
                    <p className="text-[1.5rem] font-normal text-[var(--eev-forest)]" style={serif}>{s.value}</p>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--eev-stone)] mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            )}

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="/booking-form"
                className="eev-shimmer inline-flex items-center gap-2 bg-[var(--eev-forest)] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)] hover:opacity-90 transition-opacity"
              >
                Plan Your Celebration <span className="eev-arrow">→</span>
              </Link>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--eev-forest)] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-forest)] hover:bg-[var(--eev-forest)] hover:text-[var(--eev-ivory)] transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right — hero image */}
          <div className="relative aspect-[4/3] overflow-hidden bg-[var(--eev-champagne)]">
            {config.heroImage && (
              <Image
                src={config.heroImage}
                alt={config.heroImageAlt || config.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── GALLERY ────────────────────────────────────────────────────────────── */
function Gallery({ gallery }) {
  const [lightbox, setLightbox] = useState(null);

  if (!gallery || gallery.length === 0) return null;

  // Bento layout: first tile is tall-wide, rest fill in a 4-col grid
  const bentoClass = (idx) => {
    if (idx === 0) return 'col-span-2 row-span-2';
    if (idx === 3) return 'col-span-2';
    return '';
  };

  return (
    <>
      <section className="border-b border-[var(--eev-line)] bg-[var(--eev-warm-white)] py-20 px-5 md:px-8">
        <div className="max-w-[1200px] mx-auto">

          {/* header */}
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--eev-olive)] mb-2">Our creations</p>
              <h2 className="text-[clamp(1.6rem,3.2vw,2.5rem)] font-normal leading-tight text-[var(--eev-ink)]" style={serif}>
                Celebrations we've styled.
              </h2>
            </div>
            <span className="hidden md:block text-[11px] uppercase tracking-[0.18em] text-[var(--eev-stone)]">
              {gallery.length} photos
            </span>
          </div>

          {/* bento grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[220px] gap-2 md:gap-3">
            {gallery.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setLightbox(idx)}
                className={`relative overflow-hidden bg-[var(--eev-champagne)] group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--eev-gold)] ${bentoClass(idx)}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt || 'Eevagga celebration'}
                  fill
                  className="object-cover transition-all duration-700 ease-out group-hover:scale-[1.06]"
                  sizes="(max-width: 768px) 50vw, 400px"
                />
                {/* gold accent line on hover */}
                <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--eev-gold)] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                {/* caption overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--eev-ink)]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                  {item.caption && (
                    <span className="text-[var(--eev-ivory)] text-[12px] tracking-[0.08em] translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      {item.caption}
                    </span>
                  )}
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

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[999] bg-black/90 flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          {/* close */}
          <button
            className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>

          {/* prev */}
          {lightbox > 0 && (
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-2"
              onClick={(e) => { e.stopPropagation(); setLightbox(lightbox - 1); }}
              aria-label="Previous"
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>
          )}

          {/* image */}
          <div
            className="relative w-[90vw] h-[80vh] max-w-[960px]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={gallery[lightbox].src}
              alt={gallery[lightbox].alt || 'Eevagga celebration'}
              fill
              className="object-contain"
              sizes="90vw"
            />
            {gallery[lightbox].caption && (
              <p className="absolute bottom-[-2rem] inset-x-0 text-center text-[12px] tracking-[0.1em] text-white/50 uppercase">
                {gallery[lightbox].caption}
              </p>
            )}
          </div>

          {/* next */}
          {lightbox < gallery.length - 1 && (
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-2"
              onClick={(e) => { e.stopPropagation(); setLightbox(lightbox + 1); }}
              aria-label="Next"
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </button>
          )}

          {/* counter */}
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.2em] text-white/40 uppercase">
            {lightbox + 1} / {gallery.length}
          </span>
        </div>
      )}
    </>
  );
}

/* ─── FEATURES ───────────────────────────────────────────────────────────── */
function Features({ features }) {
  if (!features || features.length === 0) return null;
  return (
    <section className="border-b border-[var(--eev-line)] py-16 px-5 md:px-8 bg-[var(--eev-ivory)]">
      <div className="max-w-[1200px] mx-auto">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-3">What we handle</p>
        <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-normal text-[var(--eev-ink)] mb-10" style={serif}>
          Everything taken care of.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, idx) => (
            <div
              key={idx}
              className="eev-lift group flex items-start gap-4 border border-[var(--eev-line)] bg-[var(--eev-ivory)] p-6 hover:border-[var(--eev-gold)] transition-colors duration-300"
            >
              <span className="eev-diamond text-[var(--eev-gold)] text-sm mt-0.5 shrink-0">◆</span>
              <div>
                <h3 className="text-[var(--eev-ink)] text-[15px] mb-1.5" style={serif}>{f.title}</h3>
                <p className="text-[var(--eev-stone)] text-[13px] leading-relaxed">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── WHY EEVAGGA ────────────────────────────────────────────────────────── */
function WhyEevagga({ customPoints }) {
  const defaultPoints = [
    { title: 'End-to-End Planning', desc: 'From concept to cleanup — every detail handled by us.' },
    { title: 'Bespoke Themes', desc: 'Every celebration is designed uniquely for you, not from a template.' },
    { title: 'Flawless Execution', desc: 'Dedicated on-ground team, zero stress for you on the day.' },
    { title: 'Premium Quality', desc: 'Top-tier décor, vendors and materials at every scope.' },
    { title: '500+ Events', desc: 'Trusted by hundreds of families across Bengaluru.' },
    { title: 'Always-On Support', desc: 'From start to finish — our team is with you every step.' },
  ];
  const points = customPoints && customPoints.length > 0 ? customPoints : defaultPoints;

  return (
    <section className="border-b border-[var(--eev-line)] bg-[var(--eev-forest)] text-[var(--eev-ivory)] py-16 px-5 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid md:grid-cols-[1fr_1.5fr] gap-12 md:gap-20 items-start">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-ivory)]/50 mb-4">Why Eevagga</p>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal text-[var(--eev-ivory)] leading-tight" style={serif}>
              A trusted partner for your most important celebrations.
            </h2>
            <div className="mt-6 h-px w-10 bg-[var(--eev-gold)]" />
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {points.slice(0, 6).map((p, idx) => (
              <div key={idx} className="space-y-1.5">
                <h3 className="text-[var(--eev-ivory)] text-[15px]" style={serif}>{p.title}</h3>
                <p className="text-[var(--eev-ivory)]/60 text-[13px] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── BOOKING FORM SECTION ───────────────────────────────────────────────── */
function BookingFormSection({ config }) {
  return (
    <section id="consultation" className="border-b border-[var(--eev-line)] bg-[var(--eev-champagne)] py-16 px-5 md:px-8">
      <div className="max-w-2xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-3 text-center">Free consultation</p>
        <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-normal text-[var(--eev-ink)] mb-2 text-center" style={serif}>
          Book your {config.title}
        </h2>
        <p className="text-[13px] text-[var(--eev-stone)] text-center mb-10">
          Fill in the details below and our event specialist will reach out within 24 hours.
        </p>
        <BookingForm
          inline={true}
          defaultEventType={config.defaultEventType || 'Birthdays'}
          defaultLocation="Bangalore"
        />
        <p className="text-center text-[13px] text-[var(--eev-stone)] mt-6">
          Prefer to call?{' '}
          <a href="tel:+918050279101" className="text-[var(--eev-forest)] border-b border-[var(--eev-forest)] hover:opacity-70 transition-opacity">
            +91 80502 79101
          </a>
        </p>
      </div>
    </section>
  );
}

/* ─── RELATED LINKS ──────────────────────────────────────────────────────── */
function RelatedServices({ links }) {
  if (!links || links.length === 0) return null;
  return (
    <section className="border-b border-[var(--eev-line)] bg-[var(--eev-ivory)] py-12 px-5 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-6">Explore more</p>
        <div className="flex flex-wrap gap-3">
          {links.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              className="border border-[var(--eev-line)] px-5 py-2.5 text-[12px] text-[var(--eev-stone)] hover:border-[var(--eev-gold)] hover:text-[var(--eev-ink)] transition-colors duration-200"
            >
              {link.label} →
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── REVIEWS ────────────────────────────────────────────────────────────── */
function ReviewsSection({ reviews, pageTitle }) {
  if (!reviews || reviews.length === 0) return null;

  const avgRating = (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1);

  const reviewSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: pageTitle,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: avgRating,
      reviewCount: reviews.length.toString(),
      bestRating: '5',
      worstRating: '1',
    },
    review: reviews.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.author },
      datePublished: r.date || '2026-06-20',
      reviewBody: r.text,
      reviewRating: { '@type': 'Rating', ratingValue: r.rating.toString(), bestRating: '5', worstRating: '1' },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema).replace(/</g, '\\u003c') }}
      />
      <section className="border-b border-[var(--eev-line)] bg-[var(--eev-champagne)] py-16 px-5 md:px-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-10">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-3">What families say</p>
            <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-normal text-[var(--eev-ink)]" style={serif}>
              Rated {avgRating}/5 across {reviews.length} reviews.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((r, idx) => (
              <div key={idx} className="bg-[var(--eev-ivory)] border border-[var(--eev-line)] p-7 flex flex-col hover:border-[var(--eev-gold)] transition-colors duration-300">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-sm ${i < r.rating ? 'text-[var(--eev-gold)]' : 'text-[var(--eev-line)]'}`}>★</span>
                  ))}
                </div>
                <p className="text-[var(--eev-stone)] text-[14px] leading-relaxed flex-1">"{r.text}"</p>
                <div className="mt-6 border-t border-[var(--eev-line)] pt-4 flex items-center justify-between">
                  <span className="text-[var(--eev-ink)] text-[13px]" style={serif}>{r.author}</span>
                  {r.date && <span className="text-[var(--eev-stone)] text-[11px]">{r.date}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── MAINTENANCE ────────────────────────────────────────────────────────── */
function MaintenancePage() {
  return (
    <div className="min-h-screen bg-[var(--eev-forest)] flex items-center justify-center px-5">
      <div className="text-center max-w-md">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-ivory)]/50 mb-6">Coming back soon</p>
        <h1
          className="text-[clamp(2.5rem,6vw,4.5rem)] font-normal text-[var(--eev-ivory)] leading-tight mb-5"
          style={serif}
        >
          Under maintenance.
        </h1>
        <p className="text-[var(--eev-ivory)]/60 text-[15px] leading-relaxed mb-10">
          We are updating this page to bring you a better experience. We will be back shortly.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[var(--eev-ivory)] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-forest)] hover:bg-white transition-colors"
        >
          Return Home →
        </Link>
      </div>
    </div>
  );
}

/* ─── SKELETON ───────────────────────────────────────────────────────────── */
function SkeletonLoader() {
  return (
    <div className="w-full bg-[var(--eev-ivory)] min-h-screen animate-pulse">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-16 grid md:grid-cols-2 gap-12">
        <div className="space-y-5">
          <div className="h-3 w-28 bg-[var(--eev-line)] rounded" />
          <div className="h-10 w-full bg-[var(--eev-line)] rounded" />
          <div className="h-10 w-4/5 bg-[var(--eev-line)] rounded" />
          <div className="h-px w-10 bg-[var(--eev-line)]" />
          <div className="space-y-2">
            <div className="h-4 w-full bg-[var(--eev-line)] rounded" />
            <div className="h-4 w-11/12 bg-[var(--eev-line)] rounded" />
            <div className="h-4 w-4/5 bg-[var(--eev-line)] rounded" />
          </div>
          <div className="flex gap-4 pt-2">
            <div className="h-12 w-40 bg-[var(--eev-line)] rounded" />
            <div className="h-12 w-40 bg-[var(--eev-line)] rounded" />
          </div>
        </div>
        <div className="aspect-[4/3] bg-[var(--eev-line)] rounded" />
      </div>
    </div>
  );
}

/* ─── PAGE EXPORT ────────────────────────────────────────────────────────── */
export default function ServiceLandingPage({ config }) {
  const [dynamicConfig, setDynamicConfig] = useState(null);
  const [isMaintenance, setIsMaintenance] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchConfig = async () => {
      try {
        const path = window.location.pathname;
        const response = await eventServicesApi.getEventServicePageByPath(path);
        if (!active) return;
        if (response?.data?.isMaintenance) {
          setIsMaintenance(true);
        } else if (response?.data?.success && response?.data?.data) {
          setDynamicConfig(response.data.data);
        }
      } catch {
        // fall through to static config
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchConfig();
    return () => { active = false; };
  }, []);

  if (loading) return <SkeletonLoader />;
  if (isMaintenance) return <MaintenancePage />;

  const merged = dynamicConfig ? { ...config, ...dynamicConfig } : config;

  return (
    <div className="bg-[var(--eev-ivory)] text-[var(--eev-ink)]">
      {merged.breadcrumbs && <Breadcrumb items={merged.breadcrumbs} />}
      <Hero config={merged} />
      {merged.gallery && merged.gallery.length > 0 && <Gallery gallery={merged.gallery} />}
      {merged.features && merged.features.length > 0 && <Features features={merged.features} />}
      <WhyEevagga customPoints={merged.whyPoints} />
      <RelatedServices links={merged.relatedLinks} />
      {merged.reviews && merged.reviews.length > 0 && <ReviewsSection reviews={merged.reviews} pageTitle={merged.title} />}
      <BookingFormSection config={merged} />
      <FAQSection customFaqs={merged.faqs} />

      {/* Final CTA */}
      <section className="bg-[var(--eev-forest)] text-[var(--eev-ivory)] px-5 md:px-8 py-16">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2
              className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal italic leading-tight text-[var(--eev-ivory)]"
              style={serif}
            >
              Let's design your celebration.
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[var(--eev-ivory)]/65 max-w-md">
              Tell us what you are celebrating and we will bring it to life beautifully.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/booking-form"
              className="inline-flex items-center gap-2 bg-[var(--eev-ivory)] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-forest)] hover:bg-white transition-colors"
            >
              Start Planning →
            </Link>
            <a
              href="tel:+918050279101"
              className="inline-flex items-center gap-2 border border-[var(--eev-ivory)]/60 px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)] hover:bg-[var(--eev-ivory)]/10 transition-colors"
            >
              Talk to Our Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
