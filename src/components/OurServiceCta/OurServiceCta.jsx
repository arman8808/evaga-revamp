'use client';
import Link from 'next/link';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

const OurServiceCta = () => {
  return (
    <section className="border-t border-[var(--eev-line)] bg-[var(--eev-champagne)] px-5 md:px-8 py-16">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)] mb-4">
            Start planning
          </p>
          <h2
            className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal text-[var(--eev-ink)] leading-tight"
            style={serif}
          >
            Let's begin your celebration journey.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--eev-stone)]">
            Connect with our trusted event advisors to bring your dream celebration to life.
          </p>
        </div>
        <Link
          href="/booking-form"
          className="eev-shimmer inline-flex items-center gap-2 bg-[var(--eev-forest)] px-8 py-4 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)] hover:opacity-90 transition-opacity shrink-0"
        >
          Book Free Consultation <span className="eev-arrow">→</span>
        </Link>
      </div>
    </section>
  );
};

export default OurServiceCta;
