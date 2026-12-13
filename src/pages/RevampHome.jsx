import Link from "next/link";
import { companyDetails } from "../utils/companyDetails";
import FAQAccordion from "../components/eevagga/FAQAccordion";
import RealStories from "../components/RealStories/RealStories";
import HeroCarousel from "../components/HeroCarousel/HeroCarousel";

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

const btnDark =
  "inline-flex items-center gap-3 bg-[var(--eev-forest)] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)] transition hover:opacity-90";
const btnLight =
  "inline-flex items-center gap-3 bg-[var(--eev-ivory)] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-forest)] transition hover:bg-white";
const btnOutline =
  "inline-flex items-center gap-3 border border-[var(--eev-forest)] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-forest)] transition hover:bg-[var(--eev-forest)] hover:text-[var(--eev-ivory)]";
const btnLineLight =
  "inline-flex items-center gap-3 border border-[var(--eev-ivory)]/70 px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)] transition hover:bg-[var(--eev-ivory)] hover:text-[var(--eev-forest)]";

const collections = [
  {
    title: "Welcoming Life",
    sub: "Baby Showers · Naming Ceremonies · Annaprashan",
    text: "Intimate, floral, and made for the family in the room.",
    href: "/celebrations/welcoming-life",
    image: "/service-pages/baby-shower-gallery-1.png",
    alt: "Floral swing prepared for a baby shower celebration",
  },
  {
    title: "Growing Together",
    sub: "First Birthdays · Kids' Birthdays · Milestone Birthdays · Adult Birthdays",
    text: "A theme, a table, and a plan that lets the family stay in the moment.",
    href: "/celebrations/growing-together",
    image: "/service-pages/birthday-gallery-2.png",
    alt: "A birthday celebration setup with balloons and florals",
  },
  {
    title: "Faith & Traditions",
    sub: "Baptisms · Holy Communion · Half Saree Ceremonies · Cultural Milestones",
    text: "Cultural milestones kept properly, calmly, and beautifully.",
    href: "/celebrations/faith-traditions",
    image: "/service-pages/house-warming-gallery-1.png",
    alt: "A family ceremony with a floral mandap",
  },
  {
    title: "New Chapters",
    sub: "Engagements · Housewarmings · Other New Beginnings",
    text: "Beginnings that deserve a door dressed properly and a house ready for guests.",
    href: "/celebrations/new-chapters",
    image: "/service-pages/house-warming-hero.png",
    alt: "Flower garlands and a lamp at a housewarming entrance",
  },
  {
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

const portfolio = [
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
  return (
    <div className="bg-[var(--eev-ivory)] text-[var(--eev-ink)]">

      {/* ── HERO — split panel ── */}
      <section className="flex min-h-[calc(100vh-4.5rem)] flex-col md:flex-row">

        {/* Left: text + badges */}
        <div className="flex flex-1 flex-col justify-center px-5 py-16 md:max-w-[55%] md:px-14 lg:px-20">
          <Eyebrow>The celebration brand</Eyebrow>

          <h1
            className="mt-5 text-[clamp(2.8rem,5.5vw,5.2rem)] font-light leading-[1.06] tracking-[0.01em]"
            style={serif}
          >
            For every beautiful chapter of <em>life.</em>
          </h1>

          <p className="mt-6 max-w-[480px] text-[16px] leading-[1.8] text-[var(--eev-muted)]">
            Thoughtfully designed celebrations, seamlessly brought to life — from the first birthday to the grandest wedding, all under one trusted brand.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/booking-form" className={btnDark}>
              Plan your celebration <span aria-hidden="true">→</span>
            </Link>
            <a href="#collections" className={btnOutline}>
              Explore celebrations
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-10 border-t border-[var(--eev-line)] pt-8">
            <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {[
                "End-to-End Experience",
                "Specialised Celebration Teams",
                "Curated Designs",
                "Trusted by Families & Brands",
              ].map((label) => (
                <div key={label} className="flex items-start gap-2">
                  <span className="mt-0.5 text-[var(--eev-gold)]" aria-hidden="true">◆</span>
                  <span className="text-[9.5px] uppercase tracking-[0.16em] text-[var(--eev-muted)] leading-[1.5]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: auto carousel */}
        <HeroCarousel />
      </section>

      {/* ── BRAND STORY ── */}
      <section className="border-t border-[var(--eev-line)]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-20 md:grid-cols-2 md:items-end md:gap-20 md:px-8 md:py-28">
          <div>
            <Eyebrow>Considered from the first detail</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.15]" style={serif}>
              More than a party. A chapter your family will keep.
            </h2>
          </div>
          <p className="max-w-md text-[16px] leading-[1.8] text-[var(--eev-muted)] md:pb-2">
            Eevagga designs, produces, and hosts celebrations in Bengaluru. Décor, food, gifting, and the last details sit with one team — so the day feels personal and already taken care of.
          </p>
        </div>
      </section>

      {/* ── COLLECTIONS — 5-column card grid ── */}
      <section id="collections" className="scroll-mt-20 border-t border-[var(--eev-line)]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-[var(--eev-gold)]" />
                <Eyebrow>The Eevagga collections</Eyebrow>
              </div>
              <h2 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] font-normal" style={serif}>
                Celebrations for the moments that matter.
              </h2>
              <p className="mt-3 max-w-xl text-[15px] text-[var(--eev-muted)]">
                Five collections, designed around life's most meaningful occasions.
              </p>
            </div>
            <Link
              href="/celebrations"
              className="text-[11px] uppercase tracking-[0.18em] underline decoration-[var(--eev-line)] underline-offset-[6px] transition hover:decoration-[var(--eev-forest)]"
            >
              View all collections →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {collections.map((item) => (
              <article
                key={item.title}
                className="group flex flex-col overflow-hidden border border-[var(--eev-line)] bg-[var(--eev-surface)] hover:border-[var(--eev-gold)] transition-colors duration-300"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[var(--eev-cream)]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-[1.05rem] font-normal" style={serif}>{item.title}</h3>
                  <p className="mt-2 text-[10.5px] leading-[1.65] text-[var(--eev-muted)]">{item.sub}</p>
                  <Link
                    href={item.href}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-[10.5px] uppercase tracking-[0.18em] text-[var(--eev-forest)] transition hover:gap-3"
                  >
                    Explore collection <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR UNITS ── */}
      <section className="border-t border-[var(--eev-line)] bg-[var(--eev-cream)]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>The Eevagga difference</Eyebrow>
              <h2 className="mt-4 text-[clamp(2rem,4vw,3.1rem)] font-normal leading-tight" style={serif}>
                Design, curate, produce<br className="hidden sm:block" /> and deliver — end to end.
              </h2>
            </div>
            <Link href="/our-world" className={btnDark}>
              Our specialist teams <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {units.map((unit, i) => (
              <div key={unit.title} className="border border-[var(--eev-line)] bg-[var(--eev-ivory)] p-6 hover:border-[var(--eev-gold)] transition-colors duration-300">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-gold)]">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-[1.1rem] font-normal" style={serif}>{unit.title}</h3>
                <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[var(--eev-muted)]">{unit.sub}</p>
                <p className="mt-4 text-[14px] leading-[1.75] text-[var(--eev-muted)]">{unit.text}</p>
                <Link
                  href={unit.href}
                  className="mt-5 inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-[var(--eev-forest)] transition hover:gap-3"
                >
                  Learn more <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="bg-[var(--eev-forest)] text-[var(--eev-ivory)]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
          <div className="mb-14">
            <Eyebrow light>The process</Eyebrow>
            <h2 className="mt-4 max-w-xl text-[clamp(2rem,4vw,3.1rem)] font-normal leading-tight" style={serif}>
              A seamless experience, from idea to celebration.
            </h2>
          </div>
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li key={step.title}>
                <span className="text-[11px] tracking-[0.24em] text-[var(--eev-ivory)]/40">{step.n}</span>
                <div className="mt-3 h-px w-8 bg-[var(--eev-gold)]" />
                <h3 className="mt-5 text-[1.2rem] font-normal" style={serif}>{step.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.75] text-[var(--eev-ivory)]/65">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── PORTFOLIO PREVIEW ── */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Selected celebrations</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.1rem)] font-normal leading-tight" style={serif}>
              A glimpse into the celebrations<br className="hidden sm:block" /> we've brought to life.
            </h2>
          </div>
          <Link
            href="/our-work"
            className="text-[11px] uppercase tracking-[0.18em] underline decoration-[var(--eev-line)] underline-offset-[6px] transition hover:decoration-[var(--eev-forest)]"
          >
            Explore our work →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.map((img) => (
            <figure key={img.caption}>
              <div className="aspect-[3/4] overflow-hidden bg-[var(--eev-cream)]">
                <img
                  src={img.src}
                  alt={img.caption}
                  className="h-full w-full object-cover transition duration-500 hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3 text-[12px] text-[var(--eev-muted)]">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="border-t border-[var(--eev-line)] bg-[var(--eev-champagne)]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
          <div className="mb-12 text-center">
            <Eyebrow>What our families say</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] font-normal" style={serif}>
              The memories that matter most are theirs.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                quote: "Eevagga made our baby shower a truly heartwarming and luxurious experience. Every detail was so thoughtfully done.",
                name: "Ananya R.",
                location: "Bengaluru",
                occasion: "Baby Shower",
              },
              {
                quote: "From concept to execution, the entire wedding was seamless, elegant and deeply personal. A team you can truly trust.",
                name: "Rohit & Meera S.",
                location: "Bengaluru",
                occasion: "Wedding",
              },
              {
                quote: "Our housewarming felt so special and effortless with Eevagga. The décor, food and overall experience were simply outstanding.",
                name: "Lakshmi P.",
                location: "Bengaluru",
                occasion: "Housewarming",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="border border-[var(--eev-line)] bg-[var(--eev-ivory)] p-8 flex flex-col"
              >
                <span className="text-[2rem] text-[var(--eev-gold)] leading-none" aria-hidden="true">"</span>
                <p className="mt-3 text-[15px] leading-[1.8] text-[var(--eev-stone)] flex-1">{t.quote}</p>
                <div className="mt-8 border-t border-[var(--eev-line)] pt-5">
                  <p className="text-[13.5px] font-medium text-[var(--eev-ink)]" style={serif}>{t.name}</p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[var(--eev-olive)]">
                    {t.occasion} · {t.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/reviews"
              className="text-[11px] uppercase tracking-[0.18em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity"
            >
              Read all reviews →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Real Stories ── */}
      <section className="border-t border-[var(--eev-line)]">
        <RealStories />
      </section>

      {/* ── FAQ ── */}
      <section className="border-t border-[var(--eev-line)]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-24">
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
              Let's design your next celebration.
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
