'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import commonApis from '../../services/commonApis';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };
const PAGE_SIZE = 9;

function normalize(t) {
  const parts = [t.title, t.location].filter(Boolean);
  return {
    name: t.name,
    occasion: parts.join(' · '),
    quote: t.testimonial,
  };
}

const QUOTE_LIMIT = 180;

function TestimonialCard({ t }) {
  const isLong = t.quote.length > QUOTE_LIMIT;
  const [expanded, setExpanded] = useState(false);
  const displayQuote = isLong && !expanded ? t.quote.slice(0, QUOTE_LIMIT).trimEnd() + '…' : t.quote;

  return (
    <div className="border border-[var(--eev-line)] bg-[var(--eev-ivory)] p-8 flex flex-col hover:border-[var(--eev-gold)] transition-colors duration-300">
      <span className="text-[2rem] text-[var(--eev-gold)] leading-none" aria-hidden="true">"</span>
      <p className="mt-3 text-[15px] leading-[1.8] text-[var(--eev-stone)] flex-1">{displayQuote}</p>
      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-3 self-start text-[11px] uppercase tracking-[0.16em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-px hover:opacity-70 transition-opacity"
        >
          {expanded ? 'Read less ↑' : 'Read more ↓'}
        </button>
      )}
      <div className="mt-8 border-t border-[var(--eev-line)] pt-5">
        <p className="text-[13.5px] font-medium text-[var(--eev-ink)]">{t.name}</p>
        {t.occasion && (
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[var(--eev-olive)]">{t.occasion}</p>
        )}
      </div>
    </div>
  );
}

function Cards({ items }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((t, i) => (
        <TestimonialCard key={i} t={t} />
      ))}
    </div>
  );
}

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <div className="mt-12 flex items-center justify-center gap-2">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="px-4 py-2 text-[11px] uppercase tracking-[0.16em] border border-[var(--eev-line)] text-[var(--eev-forest)] hover:border-[var(--eev-forest)] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        ← Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          className={`w-9 h-9 text-[12px] border transition-colors ${
            n === page
              ? 'bg-[var(--eev-forest)] text-[var(--eev-ivory)] border-[var(--eev-forest)]'
              : 'border-[var(--eev-line)] text-[var(--eev-ink)] hover:border-[var(--eev-forest)]'
          }`}
        >
          {n}
        </button>
      ))}
      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className="px-4 py-2 text-[11px] uppercase tracking-[0.16em] border border-[var(--eev-line)] text-[var(--eev-forest)] hover:border-[var(--eev-forest)] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        Next →
      </button>
    </div>
  );
}

export default function TestimonialsGrid({ limit, homepage }) {
  const [items, setItems] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    const params = homepage ? { limit: limit || 3 } : { page, limit: PAGE_SIZE };
    commonApis.getAllTestimonialsForUser(params)
      .then((res) => {
        const data = res?.data || res;
        const list = data?.testimonials || [];
        setItems(list.map(normalize));
        setTotalPages(data?.totalPages || 1);
      })
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [page, homepage, limit]);

  const handlePageChange = (n) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) return null;
  if (!items || items.length === 0) return null;

  if (homepage) {
    return (
      <section className="border-t border-[var(--eev-line)] bg-[var(--eev-champagne)]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
          <div className="mb-12 text-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--eev-muted)]">What our families say</p>
            <h2 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] font-normal" style={serif}>
              The memories that matter most are theirs.
            </h2>
          </div>
          <Cards items={items} />
          <div className="mt-10 text-center">
            <Link
              href="/testimonials"
              className="text-[11px] uppercase tracking-[0.18em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity"
            >
              Read all testimonials →
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <Cards items={items} />
      <Pagination page={page} totalPages={totalPages} onChange={handlePageChange} />
    </>
  );
}
