'use client';
import Link from 'next/link';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

/**
 * Occasion tile — used in collection pages and the celebrations hub.
 * Compact card linking to an individual occasion page.
 */
export default function OccasionTile({ href, title, description, image }) {
  return (
    <Link
      href={href}
      className="group flex flex-col bg-[var(--eev-warm-white)] border border-[var(--eev-line)] overflow-hidden hover:border-[var(--eev-gold)] transition-colors duration-200"
    >
      {/* Image */}
      {image && (
        <div className="relative overflow-hidden aspect-[4/3] bg-[var(--eev-champagne)] flex-shrink-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            loading="lazy"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg text-[var(--eev-ink)] leading-snug mb-2" style={serif}>
          {title}
        </h3>
        {description && (
          <p className="text-xs text-[var(--eev-stone)] leading-relaxed flex-grow line-clamp-3">
            {description}
          </p>
        )}
        <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[var(--eev-forest)] mt-4 group-hover:gap-2 transition-all duration-200">
          Explore <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
