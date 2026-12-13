'use client';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

/**
 * Reusable section heading block.
 * eyebrow → h2 → optional body text
 */
export default function SectionHeader({ eyebrow, title, body, center = false, className = '' }) {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      {eyebrow && (
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--eev-olive)] mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl text-[var(--eev-ink)] leading-[1.08] mb-4" style={serif}>
        {title}
      </h2>
      {body && (
        <p className={`text-[var(--eev-stone)] text-sm md:text-base leading-relaxed ${center ? 'max-w-xl mx-auto' : 'max-w-lg'}`}>
          {body}
        </p>
      )}
    </div>
  );
}
