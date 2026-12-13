'use client';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

/**
 * Full-width editorial page header.
 * eyebrow → h1 → subtitle → optional CTAs
 */
export default function PageHeader({ eyebrow, title, subtitle, children, center = true }) {
  return (
    <header className={`px-5 md:px-10 pt-16 pb-12 border-b border-[var(--eev-line)] bg-[var(--eev-ivory)] ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--eev-olive)] mb-4">
          {eyebrow}
        </p>
      )}
      <h1
        className="text-4xl md:text-5xl lg:text-6xl text-[var(--eev-ink)] max-w-3xl leading-[1.05] mb-4"
        style={{ ...serif, margin: center ? '0 auto 1rem' : undefined }}
      >
        {title}
      </h1>
      {subtitle && (
        <p className={`text-[var(--eev-stone)] text-sm md:text-base leading-relaxed max-w-xl ${center ? 'mx-auto' : ''} mt-2`}>
          {subtitle}
        </p>
      )}
      {children && <div className="mt-8">{children}</div>}
    </header>
  );
}
