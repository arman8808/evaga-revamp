'use client';
import { useEffect, useState } from 'react';

const THEMES = {
  studio: {
    label: 'Studio',
    swatch1: '#F7F3EC',
    swatch2: '#3A4A2E',
    swatch3: '#B59A6A',
  },
  warm: {
    label: 'Warm',
    swatch1: '#FAF0E0',
    swatch2: '#243A18',
    swatch3: '#C69B3A',
  },
};

export default function ThemeToggle() {
  const [theme, setTheme] = useState('studio');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('eev-theme') || 'studio';
    setTheme(saved);
    document.documentElement.setAttribute('data-theme', saved === 'studio' ? '' : saved);
  }, []);

  const toggle = () => {
    const next = theme === 'studio' ? 'warm' : 'studio';
    setTheme(next);
    localStorage.setItem('eev-theme', next);
    document.documentElement.setAttribute('data-theme', next === 'studio' ? '' : next);
  };

  if (!mounted) return null;

  const active = THEMES[theme];
  const other = THEMES[theme === 'studio' ? 'warm' : 'studio'];

  return (
    <button
      onClick={toggle}
      title={`Switch to ${other.label} palette`}
      aria-label={`Theme: ${active.label}. Click to switch to ${other.label}`}
      className="hidden md:flex items-center gap-1.5 border border-[var(--eev-line)] px-2.5 py-1.5 rounded-full hover:border-[var(--eev-gold)] transition-colors group"
    >
      {/* three stacked swatches */}
      <span className="relative flex">
        <span
          className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-sm"
          style={{ background: active.swatch1 }}
        />
        <span
          className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-sm -ml-1"
          style={{ background: active.swatch2 }}
        />
        <span
          className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-sm -ml-1"
          style={{ background: active.swatch3 }}
        />
      </span>
      <span className="text-[9px] uppercase tracking-[0.18em] text-[var(--eev-stone)] group-hover:text-[var(--eev-ink)] transition-colors">
        {active.label}
      </span>
      {/* swap icon */}
      <svg width="10" height="10" viewBox="0 0 16 16" fill="none" className="text-[var(--eev-stone)] group-hover:text-[var(--eev-gold)] transition-colors">
        <path d="M4 3v10M4 3L2 5M4 3l2 2M12 13V3M12 13l-2-2M12 13l2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}
