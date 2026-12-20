'use client';
import { useState, useEffect } from "react";
import Link from "next/link";
import { companyDetails } from "../utils/companyDetails";
import FAQAccordion from "../components/eevagga/FAQAccordion";
import HeroCarousel from "../components/HeroCarousel/HeroCarousel";
import TestimonialsGrid from "../components/eevagga/TestimonialsGrid";
import commonApis from "../services/commonApis";

const BASE_URL = process.env.NEXT_PUBLIC_API_Aws_Image_BASE_URL || '';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

const btnDark =
  "inline-flex items-center gap-3 bg-[var(--eev-forest)] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)] transition hover:opacity-90";
const btnLight =
  "inline-flex items-center gap-3 bg-[var(--eev-ivory)] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-forest)] transition hover:bg-white";
const btnOutline =
  "inline-flex items-center gap-3 border border-[var(--eev-forest)] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-forest)] transition hover:bg-[var(--eev-forest)] hover:text-[var(--eev-ivory)]";
const btnLineLight =
  "inline-flex items-center gap-3 border border-[var(--eev-ivory)]/70 px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)] transition hover:bg-[var(--eev-ivory)] hover:text-[var(--eev-forest)]";

const STATIC_COLLECTIONS = [
  {
    slug: "welcoming-life",
    title: "Welcoming Life",
    sub: "Baby Showers · Naming Ceremonies · Annaprashan",
    text: "Intimate, floral, and made for the family in the room.",
    href: "/celebrations/welcoming-life",
    image: "/service-pages/baby-shower-gallery-1.png",
    alt: "Floral swing prepared for a baby shower celebration",
  },
  {
    slug: "growing-together",
    title: "Growing Together",
    sub: "First Birthdays · Kids' Birthdays · Milestone Birthdays · Adult Birthdays",
    text: "A theme, a table, and a plan that lets the family stay in the moment.",
    href: "/celebrations/growing-together",
    image: "/service-pages/birthday-gallery-2.png",
    alt: "A birthday celebration setup with balloons and florals",
  },
  {
    slug: "faith-traditions",
    title: "Faith & Traditions",
    sub: "Baptisms · Holy Communion · Half Saree Ceremonies · Cultural Milestones",
    text: "Cultural milestones kept properly, calmly, and beautifully.",
    href: "/celebrations/faith-traditions",
    image: "/service-pages/house-warming-gallery-1.png",
    alt: "A family ceremony with a floral mandap",
  },
  {
    slug: "new-chapters",
    title: "New Chapters",
    sub: "Engagements · Housewarmings · Other New Beginnings",
    text: "Beginnings that deserve a door dressed properly and a house ready for guests.",
    href: "/celebrations/new-chapters",
    image: "/service-pages/house-warming-hero.png",
    alt: "Flower garlands and a lamp at a housewarming entrance",
  },
  {
    slug: "forever-moments",
    title: "Forever Moments",
    sub: "Weddings · Wedding Anniversaries · Vow Renewals",
    text: "Timeless tables, flowers, and a team that stays until the last guest leaves.",
    href: "/celebrations/forever-moments",
    image: "/service-pages/birthday-gallery-1.png",
    alt: "An elegant evening celebration",
  },
];

const units = [
  {
    title: "Eevagga Decor Co.",
    sub: "Production & Fabrication",
    text: "Bespoke concepts, in-house fabrication, and on-site styling for celebrations with presence.",
    href: "/decor-co",
  },
  {
    title: "Eevagga Feast Co.",
    sub: "Food & Catering",
    text: "Curated menus, attentive service, and the warm hospitality that makes a celebration feel looked after.",
    href: "/feast-co",
  },
  {
    title: "Eevagga Gift Studio",
    sub: "Gifting",
    text: "Return gifts, keepsakes, and the personal touches that guests take home and remember.",
    href: "/gift-studio",
  },
  {
    title: "Eevagga Spaces",
    sub: "Celebration Venues",
    text: "A curated selection of venues chosen for the feeling they bring to each type of celebration.",
    href: "/spaces",
  },
];

const steps = [
  { n: "01", title: "Tell us your vision", text: "Share the occasion, the people, and the feeling you want in the room." },
  { n: "02", title: "Concept & plan", text: "We return with a theme, a look, and a proposal you can actually use." },
  { n: "03", title: "Design & execute", text: "Our team builds it, installs it, and stays through the celebration." },
  { n: "04", title: "Celebrate", text: "You host. We handle the details around you." },
];

const STATIC_PORTFOLIO = [
  { src: "/service-pages/baby-shower-gallery-1.png", caption: "Welcoming life, at home" },
  { src: "/service-pages/house-warming-hero.png", caption: "A new chapter at the door" },
  { src: "/service-pages/birthday-gallery-1.png", caption: "One year, beautifully celebrated" },
  { src: "/service-pages/birthday-gallery-2.png", caption: "Growing together" },
];

const faqs = [
  {
    q: "What is Eevagga?",
    a: "Eevagga is a celebration company in Bengaluru. We plan birthdays, housewarmings, and baby showers end to end — décor, themes, and the day itself.",
  },
  {
    q: "Can I book a complete celebration?",
    a: "Yes. A booking can cover décor and theme, photography, entertainment, catering coordination, and an on-ground team, so the day is handled in one place.",
  },
  {
    q: "Do you work outside Bangalore?",
    a: "Event planning is currently in Bangalore. Celebration products can be delivered across India.",
  },
  {
    q: "How early should we book?",
    a: "About three weeks ahead keeps themes and dates open. Larger or fully custom celebrations are easier when they start sooner. Ask us if the date is close — we take last-minute décor when the calendar allows.",
  },
];

function Eyebrow({ children, light = false }) {
  return (
    <p
      className={`text-[11px] uppercase tracking-[0.28em] ${
        light ? "text-[var(--eev-ivory)]/60" : "text-[var(--eev-muted)]"
      }`}
    >
      {children}
    </p>
  );
}

export default function RevampHome() {
  const [collections, setCollections] = useState(STATIC_COLLECTIONS);
  const [portfolio, setPortfolio] = useState([]);

  useEffect(() => {
    // Fetch collection banner images — sync homepage grid with /celebrations
    commonApis.getCollectionBanners()
      .then(res => {
        const banners = res?.data?.banners || [];
        if (banners.length >= 3) {
          const map = {};
          banners.forEach(b => {
            if (b.categoryId && b.BannerUrl) {
              map[b.categoryId] = b.BannerUrl.startsWith('http')
                ? b.BannerUrl
                : BASE_URL + b.BannerUrl;
            }
          });
          setCollections(STATIC_COLLECTIONS.map(c => ({
            ...c,
            image: map[c.slug] || c.image,
          })));
        }
      })
      .catch(() => {});

    commonApis.getGalleryForUser()
      .then((res) => {
        const list = res?.data?.data || res?.data?.galleries || [];
        const valid = list.filter(
          (g) => g?.originalImage && !g.originalImage.includes('s3.amazonaws.com')
        );
        setPortfolio(
          valid.slice(0, 4).map((g) => ({
            src: g.originalImage.startsWith('http') ? g.originalImage : BASE_URL + g.originalImage,
            caption: g.altText || '',
          }))
        );
      })
      .catch(() => {});
  }, []);

  return (
    <div className="bg-[var(--eev-ivory)] text-[var(--eev-ink)]">

      {/* ── HERO — split panel ── */}
      <section className="flex min-h-[calc(100vh-4.5rem)] flex-col md:flex-row">

        {/* Left: text — 38% */}
        <div className="flex flex-col justify-center px-5 py-12 md:py-16 md:w-[38%] md:shrink-0 md:px-12 lg:px-16">

          <p className="text-[10px] uppercase tracking-[0.32em] text-[var(--eev-gold)]">
            Bengaluru&nbsp;&nbsp;·&nbsp;&nbsp;Est. 2019
          </p>

          <h1
            className="mt-5 text-[clamp(2.8rem,5vw,5.2rem)] font-light leading-[1.06]"
            style={serif}
          >
            Every chapter<br />of life,<br /><em>celebrated well.</em>
          </h1>

          <p className="mt-7 max-w-[380px] text-[15px] leading-[1.9] text-[var(--eev-stone)]">
            Décor, food, gifting and the day itself — end-to-end, under one trusted brand.
          </p>

          <div className="mt-9">
            <Link href="/booking-form" className={btnDark}>
              Plan your celebration <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-14 border-t border-[var(--eev-line)] pt-8 grid grid-cols-3 gap-6">
            {[
              { n: "1,200+", label: "Celebrations" },
              { n: "5+",     label: "Years" },
              { n: "17",     label: "Occasions" },
            ].map(({ n, label }) => (
              <div key={label}>
                <p className="text-[2rem] font-light leading-none text-[var(--eev-ink)]" style={serif}>{n}</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-[var(--eev-muted)]">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: image carousel */}
        <HeroCarousel />
      </section>

      {/* ── TRUST TICKER ── */}
      <div className="overflow-hidden border-y border-[var(--eev-line)] bg-[var(--eev-forest)] py-3.5 select-none">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, pass) => (
            <span key={pass} className="flex shrink-0 items-center">
              {[
                'Décor',
                'Food & Catering',
                'Gifting',
                'Celebration Venues',
                '1,200+ Celebrations',
                'Bengaluru · Est. 2019',
                'Baby Showers',
                'Birthdays',
                'Housewarmings',
                'Weddings',
                'Engagements',
                'End-to-End Planning',
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-5 px-5">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-white">{item}</span>
                  <span className="text-[var(--eev-gold)] text-[8px]">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── BRAND STORY ── */}
      <section className="border-t border-[var(--eev-line)]">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-24 md:grid-cols-2 md:items-end md:gap-24 md:px-8 md:py-32">
          <div>
            <Eyebrow>Considered from the first detail</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.15]" style={serif}>
              More than a party.<br /><em>A chapter your family will keep.</em>
            </h2>
          </div>
          <p className="max-w-md text-[16px] leading-[1.8] text-[var(--eev-muted)] md:pb-2">
            Eevagga designs, produces, and hosts celebrations in Bengaluru. Décor, food, gifting, and the last details sit with one team — so the day feels personal and already taken care of.
          </p>
        </div>
      </section>

      {/* ── COLLECTIONS — asymmetric editorial grid ── */}
      <section id="collections" className="scroll-mt-20 border-t border-[var(--eev-line)]">
        <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-32">

          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Five collections</Eyebrow>
              <h2 className="mt-4 text-[clamp(2rem,3.5vw,2.8rem)] font-normal" style={serif}>
                Celebrations for the<br className="hidden sm:block" /> <em>moments that matter.</em>
              </h2>
            </div>
            <Link
              href="/celebrations"
              className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-60 transition-opacity"
            >
              All occasions →
            </Link>
          </div>

          {/* Row 1: 1 large + 2 small */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Featured — taller */}
            <Link href={collections[0].href} className="group relative overflow-hidden rounded-2xl lg:row-span-2 bg-[var(--eev-cream)] shadow-sm hover:shadow-xl transition-shadow duration-500">
              <div className="aspect-[4/5] lg:aspect-auto lg:h-full overflow-hidden rounded-2xl">
                <img src={collections[0].image} alt={collections[0].alt} loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]" />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/65 to-transparent rounded-b-2xl" />
              <div className="absolute bottom-7 left-7 right-7">
                <p className="text-[9.5px] uppercase tracking-[0.26em] text-white/60 mb-2">{collections[0].sub.split('·')[0].trim()}</p>
                <h3 className="text-[1.6rem] font-light text-white leading-tight" style={serif}>{collections[0].title}</h3>
                <p className="mt-2 text-[12px] text-white/70 leading-relaxed hidden sm:block">{collections[0].text}</p>
              </div>
            </Link>

            {/* 4 smaller cards */}
            {collections.slice(1).map((item) => (
              <Link key={item.title} href={item.href} className="group relative overflow-hidden rounded-xl bg-[var(--eev-cream)] shadow-sm hover:shadow-lg transition-shadow duration-500">
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <img src={item.image} alt={item.alt} loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]" />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/60 to-transparent rounded-b-xl" />
                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="text-[1.2rem] font-light text-white leading-tight" style={serif}>{item.title}</h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/60">{item.sub.split('·')[0].trim()}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR UNITS — editorial brand row ── */}
      <section className="border-t border-[var(--eev-line)] bg-[var(--eev-champagne)]">
        <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-32">

          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>The Eevagga brand</Eyebrow>
              <h2 className="mt-4 text-[clamp(2rem,3.5vw,2.8rem)] font-normal leading-tight" style={serif}>
                Four specialist teams.<br className="hidden sm:block" /> <em>One seamless experience.</em>
              </h2>
            </div>
            <Link href="/our-world" className={btnDark}>
              Explore our world →
            </Link>
          </div>

          <div className="grid gap-px bg-[var(--eev-line)] sm:grid-cols-2 lg:grid-cols-4">
            {units.map((unit, i) => (
              <Link key={unit.title} href={unit.href}
                className="group bg-[var(--eev-ivory)] p-8 flex flex-col hover:bg-white transition-colors duration-300"
              >
                <span className="text-[10px] uppercase tracking-[0.26em] text-[var(--eev-gold)]">0{i + 1}</span>
                <h3 className="mt-6 text-[1.3rem] font-normal leading-snug" style={serif}>{unit.title}</h3>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[var(--eev-muted)]">{unit.sub}</p>
                <p className="mt-4 text-[13.5px] leading-[1.8] text-[var(--eev-stone)] flex-1">{unit.text}</p>
                <span className="mt-6 text-[10.5px] uppercase tracking-[0.18em] text-[var(--eev-forest)] inline-flex items-center gap-1.5 group-hover:gap-3 transition-all duration-200">
                  Explore <span aria-hidden>→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS — minimal numbered sequence ── */}
      <section className="border-t border-[var(--eev-line)]">
        <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-32">

          <div className="mb-16 max-w-lg">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,3.5vw,2.8rem)] font-normal leading-tight" style={serif}>
              From your first idea<br /><em>to the last guest leaving.</em>
            </h2>
          </div>

          <ol className="grid gap-px bg-[var(--eev-line)] sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li key={step.title} className="bg-[var(--eev-ivory)] px-8 py-10">
                <span className="text-[3rem] font-light leading-none text-[var(--eev-line)]" style={serif}>{step.n}</span>
                <h3 className="mt-6 text-[1.2rem] font-normal" style={serif}>{step.title}</h3>
                <p className="mt-3 text-[13.5px] leading-[1.8] text-[var(--eev-stone)]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── PORTFOLIO PREVIEW — editorial asymmetric ── */}
      <section className="border-t border-[var(--eev-line)] bg-[var(--eev-champagne)]">
        <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-8 md:py-32">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Selected work</Eyebrow>
              <h2 className="mt-4 text-[clamp(2rem,3.5vw,2.8rem)] font-normal leading-tight" style={serif}>
                Celebrations we've<br className="hidden sm:block" /> <em>brought to life.</em>
              </h2>
            </div>
            <Link
              href="/our-work"
              className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-60 transition-opacity"
            >
              View all work →
            </Link>
          </div>

          {/* 2×2 grid — skeletons while loading */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {portfolio.length === 0
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="aspect-[3/4] rounded-2xl bg-[var(--eev-cream)] animate-pulse" />
                ))
              : portfolio.map((img, i) => (
                  <figure key={i} className="group overflow-hidden rounded-2xl bg-[var(--eev-cream)] shadow-sm hover:shadow-lg transition-shadow duration-500">
                    <div className="aspect-[3/4] overflow-hidden rounded-2xl">
                      <img src={img.src} alt={img.caption} loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]" />
                    </div>
                    {img.caption && (
                      <figcaption className="mt-2 px-1 text-[10px] uppercase tracking-[0.14em] text-[var(--eev-muted)]">
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                ))
            }
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <TestimonialsGrid limit={3} homepage />

      {/* ── FAQ ── */}
      <section className="border-t border-[var(--eev-line)]">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-24 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-32">
          <div>
            <Eyebrow>Thoughtful answers</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-normal leading-tight" style={serif}>
              Before you write to us.
            </h2>
            <Link
              href="/faqs"
              className="mt-6 inline-block text-[11px] uppercase tracking-[0.15em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity"
            >
              All FAQs →
            </Link>
          </div>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[var(--eev-forest)] text-[var(--eev-ivory)]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center md:px-8 md:py-20">
          <div>
            <h2
              className="text-[clamp(2.2rem,4vw,3.4rem)] font-normal italic leading-tight"
              style={serif}
            >
              Let's design your <em>next celebration.</em>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--eev-ivory)]/70">
              Tell us what you are celebrating, and we'll bring it to life beautifully.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/booking-form" className={btnLight}>
              Start planning <span aria-hidden="true">→</span>
            </Link>
            <a href={`tel:${companyDetails.phone}`} className={btnLineLight}>
              Talk to our team
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
