'use client';
import Link from 'next/link';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

/**
 * Split editorial hero — copy left (5 cols), image right (7 cols).
 * On mobile stacks: image first, text below.
 *
 * Props:
 *   eyebrow, title, body, primaryCTA { label, href }, secondaryCTA { label, href }
 *   image: src string
 *   imageAlt: string
 *   imagePriority?: boolean (preload)
 *   flip?: boolean — image left, text right
 */
export default function EditorialHero({
  eyebrow,
  title,
  body,
  primaryCTA,
  secondaryCTA,
  image,
  imageAlt = '',
  flip = false,
  minHeight = '80vh',
}) {
  const imgCol = (
    <div className="relative overflow-hidden bg-[var(--eev-champagne)]" style={{ minHeight: 320 }}>
      {image ? (
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover absolute inset-0"
          style={{ aspectRatio: '4/5', objectPosition: 'center' }}
        />
      ) : (
        <div className="w-full h-full absolute inset-0 flex items-center justify-center">
          <span className="text-[var(--eev-stone)] text-xs uppercase tracking-widest">Image</span>
        </div>
      )}
    </div>
  );

  const textCol = (
    <div className="flex flex-col justify-center px-8 md:px-14 py-16 md:py-24">
      {eyebrow && (
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--eev-olive)] mb-5">{eyebrow}</p>
      )}
      <h1 className="text-4xl md:text-5xl lg:text-6xl text-[var(--eev-ink)] leading-[1.02] mb-5" style={serif}>
        {title}
      </h1>
      {body && (
        <p className="text-sm md:text-base text-[var(--eev-stone)] leading-relaxed max-w-sm mb-8">{body}</p>
      )}
      {(primaryCTA || secondaryCTA) && (
        <div className="flex flex-wrap gap-4">
          {primaryCTA && (
            <Link
              href={primaryCTA.href}
              className="inline-flex items-center gap-2 bg-[var(--eev-forest)] text-[var(--eev-ivory)] px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] hover:opacity-90 transition-opacity"
            >
              {primaryCTA.label} <span aria-hidden="true">→</span>
            </Link>
          )}
          {secondaryCTA && (
            <Link
              href={secondaryCTA.href}
              className="inline-flex items-center gap-2 border border-[var(--eev-forest)] text-[var(--eev-forest)] px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] hover:bg-[var(--eev-forest)] hover:text-[var(--eev-ivory)] transition-colors"
            >
              {secondaryCTA.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );

  return (
    <section
      className="grid grid-cols-1 md:grid-cols-2 bg-[var(--eev-ivory)]"
      style={{ minHeight }}
    >
      {/* Mobile: image first, desktop: respect flip */}
      <div className="order-1 md:order-none">{flip ? textCol : imgCol}</div>
      <div className="order-2 md:order-none">{flip ? imgCol : textCol}</div>
    </section>
  );
}
