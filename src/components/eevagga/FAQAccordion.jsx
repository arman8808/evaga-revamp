'use client';
import { useState } from 'react';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

/**
 * Accessible FAQ accordion.
 * Props:
 *   items: Array<{ q: string, a: string }>
 *   allowMultiple?: boolean (default false)
 */
export default function FAQAccordion({ items = [], allowMultiple = false }) {
  const [open, setOpen] = useState(new Set());

  const toggle = (i) => {
    setOpen((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      prev.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  if (!items.length) return null;

  return (
    <div className="divide-y divide-[var(--eev-line)]">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const id = `faq-${i}`;
        return (
          <div key={i}>
            <button
              id={`${id}-btn`}
              aria-expanded={isOpen}
              aria-controls={id}
              onClick={() => toggle(i)}
              className="w-full flex items-start justify-between gap-4 py-5 text-left group"
            >
              <span
                className="text-base md:text-lg text-[var(--eev-ink)] leading-snug group-hover:text-[var(--eev-forest)] transition-colors duration-200"
                style={serif}
              >
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className={`flex-shrink-0 w-5 h-5 mt-0.5 text-[var(--eev-olive)] transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                </svg>
              </span>
            </button>

            <div
              id={id}
              role="region"
              aria-labelledby={`${id}-btn`}
              className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-5' : 'max-h-0'}`}
            >
              <p className="text-sm text-[var(--eev-stone)] leading-relaxed">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
