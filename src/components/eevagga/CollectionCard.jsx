'use client';
import Link from 'next/link';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

/**
 * Collection card — 3:4 image ratio, eyebrow, title, arrow link.
 * Used on the home page grid and /celebrations hub.
 */
export default function CollectionCard({ href, image, eyebrow, title, description }) {
  return (
    <Link href={href} className="group block">
      {/* Image — 3:4 aspect ratio */}
      <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-[var(--eev-champagne)] mb-5 shadow-sm group-hover:shadow-lg transition-shadow duration-500">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-[var(--eev-stone)] text-xs uppercase tracking-widest">{eyebrow}</span>
          </div>
        )}
        {/* Bottom gradient */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent" />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[var(--eev-forest)]/0 group-hover:bg-[var(--eev-forest)]/8 transition-colors duration-500" />
      </div>

      {/* Text */}
      <div className="space-y-1">
        {eyebrow && (
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--eev-olive)]">{eyebrow}</p>
        )}
        <h3 className="text-xl text-[var(--eev-ink)] leading-snug group-hover:text-[var(--eev-forest)] transition-colors duration-200" style={serif}>
          {title}
        </h3>
        {description && (
          <p className="text-xs text-[var(--eev-stone)] leading-relaxed line-clamp-2">{description}</p>
        )}
        <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[var(--eev-forest)] mt-2 group-hover:gap-2 transition-all duration-200">
          Explore <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
