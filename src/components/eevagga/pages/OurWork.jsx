'use client';
// import { useState, useEffect } from 'react'; // needed when API is re-enabled
import Link from 'next/link';
// import commonApis from '../../../services/commonApis';
// const BASE_URL = process.env.NEXT_PUBLIC_API_Aws_Image_BASE_URL || '';

const STATIC_GALLERY = [
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/floral-mandap-stage_0VQQo_QjPX.jpg',     alt: 'Floral mandap stage',          category: 'Weddings' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/colorful-birthday-setup_gfXW8agXJ.jpg',   alt: 'Colourful birthday setup',      category: 'Birthdays' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/wedding-entrance-flowers_QHvQSMAPf.jpg',  alt: 'Wedding entrance with flowers', category: 'Weddings' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/elegant-table-flowers_7ytx6PBrkG.jpg',    alt: 'Elegant floral table',          category: 'Events' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/baby-shower-pink_C-dysle5F.jpg',          alt: 'Baby shower decoration',        category: 'Baby Showers' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/birthday-balloon-arch_DyLgMajOB.jpg',     alt: 'Birthday balloon arch',         category: 'Birthdays' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/housewarming-lamp_AwpGqIffk-.jpg',        alt: 'Housewarming lamp and flowers', category: 'Housewarmings' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/festive-string-lights_Hiv9W9kVB8.jpg',    alt: 'Festive string lights',         category: 'Events' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/indian-celebration-gold_ICZmGdNmsE.jpg',  alt: 'Indian celebration gold decor', category: 'Engagements' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/luxury-event-flowers_KgHnPspdey.jpg',     alt: 'Luxury event florals',          category: 'Anniversaries' },
];

const serif = { fontFamily: 'var(--font-cormorant), Georgia, serif' };

function Eyebrow({ children }) {
  return (
    <p className="text-[10px] uppercase tracking-[0.26em] text-[var(--eev-gold)]">{children}</p>
  );
}

const stats = [
  { n: '1,200+', label: 'Celebrations planned' },
  { n: '5★',     label: 'Average family review' },
  { n: '17',     label: 'Occasions we serve' },
  { n: '5+',     label: 'Years in Bengaluru' },
];

const categories = [
  { label: 'Baby Showers',        count: '80+' },
  { label: 'First Birthdays',     count: '120+' },
  { label: 'Kids\' Birthdays',    count: '350+' },
  { label: 'Milestone Birthdays', count: '90+' },
  { label: 'Faith Ceremonies',    count: '60+' },
  { label: 'Housewarmings',       count: '75+' },
  { label: 'Engagements',         count: '40+' },
  { label: 'Anniversaries',       count: '55+' },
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

function WorkGallery() {
  // API-driven gallery — uncomment when ready to wire back to backend
  // const [items, setItems] = useState(undefined);
  // useEffect(() => {
  //   commonApis.getGalleryForUser()
  //     .then((res) => {
  //       const list = res?.data?.data || res?.data?.galleries || [];
  //       setItems(list.filter((g) => g?.originalImage && !g.originalImage.includes('s3.amazonaws.com')));
  //     })
  //     .catch(() => setItems([]));
  // }, []);
  // if (items === undefined) {
  //   return (
  //     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
  //       {Array.from({ length: 8 }).map((_, i) => (
  //         <div key={i} className="aspect-[3/4] rounded-2xl bg-[var(--eev-champagne)] animate-pulse" />
  //       ))}
  //     </div>
  //   );
  // }
  // const srcs = items.slice(0, 12).map((g) => ({
  //   src: g.originalImage.startsWith('http') ? g.originalImage : BASE_URL + g.originalImage,
  //   alt: g.altText || 'Celebration by Eevagga',
  //   category: g.category || '',
  // }));

  const srcs = STATIC_GALLERY;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {srcs.map(({ src, alt, category }, i) => (
        <figure key={i} className="group overflow-hidden rounded-2xl bg-[var(--eev-champagne)] shadow-sm hover:shadow-lg transition-shadow duration-500">
          <div className="aspect-[3/4] overflow-hidden rounded-2xl">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
            />
          </div>
          {category && (
            <figcaption className="mt-2 px-1 text-[10px] uppercase tracking-[0.18em] text-[var(--eev-muted)]">
              {category}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

export default function OurWork() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="border-b border-[var(--eev-line)]">
        <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-32">
          <Eyebrow>Eevagga · Our Work</Eyebrow>
          <h1
            className="mt-5 text-[clamp(2.6rem,5vw,4.2rem)] font-normal leading-[1.1] max-w-2xl"
            style={serif}
          >
            1,200 celebrations.<br />Each one remembered.
          </h1>
          <p className="mt-6 max-w-lg text-[16px] leading-[1.8] text-[var(--eev-muted)]">
            A look at some of the celebrations we have had the privilege of planning — across Bengaluru, across occasions, across families.
          </p>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="border-b border-[var(--eev-line)]">
        <div className="mx-auto max-w-[1280px] grid grid-cols-2 md:grid-cols-4 divide-x divide-[var(--eev-line)]">
          {stats.map(({ n, label }) => (
            <div key={label} className="px-8 py-10 text-center">
              <p className="text-[2.4rem] font-light leading-none text-[var(--eev-ink)]" style={serif}>{n}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[var(--eev-muted)]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── BY OCCASION ── */}
      <section className="border-b border-[var(--eev-line)]">
        <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-32">
          <div className="mb-12">
            <Eyebrow>By occasion</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,3.5vw,2.8rem)] font-normal leading-tight" style={serif}>
              Across every kind<br className="hidden sm:block" /> of celebration.
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--eev-line)]">
            {categories.map(({ label, count }) => (
              <div
                key={label}
                className="bg-[var(--eev-ivory)] px-6 py-8 hover:bg-white transition-colors duration-200"
              >
                <p className="text-[2rem] font-light leading-none text-[var(--eev-ink)]" style={serif}>{count}</p>
                <p className="mt-3 text-[12px] text-[var(--eev-stone)]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="border-b border-[var(--eev-line)]">
        <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-32">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Our work</Eyebrow>
              <h2 className="mt-4 text-[clamp(2rem,3.5vw,2.8rem)] font-normal leading-tight" style={serif}>
                Celebrations we've<br className="hidden sm:block" /> loved creating.
              </h2>
            </div>
          </div>
          <WorkGallery />
          <p className="mt-8 text-[11px] uppercase tracking-[0.14em] text-[var(--eev-muted)] text-center">
            Photographs shared with family permission
          </p>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="border-b border-[var(--eev-line)] bg-[var(--eev-champagne)]">
        <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-32">
          <div className="mb-14 text-center">
            <Eyebrow>What families say</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,3.5vw,2.8rem)] font-normal leading-tight" style={serif}>
              In their own words.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map(({ quote, name, occasion }) => (
              <div key={name} className="bg-[var(--eev-ivory)] p-8 flex flex-col">
                <p className="text-[var(--eev-gold)] text-[2rem] leading-none" style={serif}>"</p>
                <p className="mt-4 text-[14px] leading-[1.9] text-[var(--eev-stone)] italic flex-1">{quote}</p>
                <div className="mt-8 pt-6 border-t border-[var(--eev-line)]">
                  <p className="text-[13px] text-[var(--eev-ink)]">{name}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[var(--eev-muted)]">{occasion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[var(--eev-forest)] text-[var(--eev-ivory)]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center md:px-8 md:py-20">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[var(--eev-gold)]">Your celebration next</p>
            <h2
              className="mt-5 text-[clamp(2rem,3.5vw,2.8rem)] font-normal italic leading-tight"
              style={serif}
            >
              Let us plan something memorable for you.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--eev-ivory)]/70">
              Tell us about your occasion and we will show you what we have done for similar families.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-block bg-[var(--eev-gold)] text-[var(--eev-ink)] px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] hover:bg-[var(--eev-ivory)] transition-colors duration-200"
            >
              Plan Your Celebration
            </Link>
            <Link
              href="/celebrations"
              className="inline-block border border-[var(--eev-ivory)]/40 text-[var(--eev-ivory)] px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] hover:border-[var(--eev-ivory)] transition-colors duration-200"
            >
              Browse Occasions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
