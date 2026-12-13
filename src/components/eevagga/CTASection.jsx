'use client';
import Link from 'next/link';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

/**
 * Full-width editorial CTA section.
 * Used as the final section on every page.
 * variant: 'forest' (dark green bg) | 'ivory' (light bg)
 */
export default function CTASection({
  eyebrow = 'Begin Here',
  title = 'Your next beautiful memory begins here.',
  body = 'Tell us what you are celebrating. We will take it from there, thoughtfully.',
  primaryLabel = 'Plan Your Celebration',
  primaryHref = '/plan',
  secondaryLabel,
  secondaryHref,
  variant = 'forest',
}) {
  const dark = variant === 'forest';

  return (
    <section
      className={`px-5 md:px-10 py-20 md:py-28 text-center ${
        dark ? 'bg-[var(--eev-forest)]' : 'bg-[var(--eev-champagne)]'
      }`}
    >
      {eyebrow && (
        <p className={`text-[11px] uppercase tracking-[0.22em] mb-4 ${dark ? 'text-[var(--eev-gold)]' : 'text-[var(--eev-olive)]'}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl max-w-2xl mx-auto leading-[1.08] mb-5 ${dark ? 'text-[var(--eev-ivory)]' : 'text-[var(--eev-ink)]'}`}
        style={serif}
      >
        {title}
      </h2>
      {body && (
        <p className={`max-w-md mx-auto text-sm leading-relaxed mb-10 ${dark ? 'text-[var(--eev-ivory)]/70' : 'text-[var(--eev-stone)]'}`}>
          {body}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href={primaryHref}
          className={`inline-flex items-center gap-2 px-8 py-3.5 text-[11px] uppercase tracking-[0.18em] transition-opacity duration-200 hover:opacity-80 ${
            dark
              ? 'bg-[var(--eev-ivory)] text-[var(--eev-forest)]'
              : 'bg-[var(--eev-forest)] text-[var(--eev-ivory)]'
          }`}
        >
          {primaryLabel} <span aria-hidden="true">→</span>
        </Link>
        {secondaryLabel && secondaryHref && (
          <Link
            href={secondaryHref}
            className={`inline-flex items-center gap-2 px-8 py-3.5 text-[11px] uppercase tracking-[0.18em] border transition-colors duration-200 ${
              dark
                ? 'border-[var(--eev-ivory)]/40 text-[var(--eev-ivory)] hover:border-[var(--eev-ivory)]'
                : 'border-[var(--eev-forest)] text-[var(--eev-forest)] hover:bg-[var(--eev-forest)] hover:text-[var(--eev-ivory)]'
            }`}
          >
            {secondaryLabel}
          </Link>
        )}
      </div>
    </section>
  );
}
