'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

const steps = [
  { n: '01', title: 'Talk to Us' },
  { n: '02', title: 'Discover Options' },
  { n: '03', title: 'Get a Custom Package' },
  { n: '04', title: 'Book Our Services' },
  { n: '05', title: 'Relax' },
];

export default function HowItWorks() {
  return (
    <section className="border-t border-[var(--eev-line)] bg-[var(--eev-forest)] py-20 px-5 md:px-8">
      <div className="max-w-[1100px] mx-auto">

        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--eev-ivory)]/45 mb-3">
            How it works
          </p>
          <h2
            className="text-[clamp(1.6rem,3vw,2.4rem)] font-normal text-[var(--eev-ivory)]"
            style={serif}
          >
            Simple, transparent, reliable.
          </h2>
        </motion.div>

        {/* Steps row — single layout, no duplicate mobile block */}
        <div className="relative flex flex-col md:flex-row items-center md:items-start justify-between gap-8 md:gap-0">

          {/* Connecting line — desktop only, sits at circle centre (top-7 = 28px) */}
          <motion.div
            className="hidden md:block absolute top-7 left-[9%] right-[9%] h-px bg-[var(--eev-gold)]/20"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            style={{ originX: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />

          {steps.map((step, idx) => (
            <div key={idx} className="flex md:flex-col items-center md:text-center gap-4 md:gap-0 w-full md:w-[18%] relative z-10">

              {/* Circle with hover fill */}
              <motion.div
                className="group w-14 h-14 rounded-full border border-[var(--eev-gold)]/65 bg-[var(--eev-forest)] flex items-center justify-center shrink-0 cursor-default
                           hover:bg-[var(--eev-gold)] transition-colors duration-300 md:mx-auto md:mb-5"
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + idx * 0.1, type: 'spring', stiffness: 200, damping: 18 }}
              >
                <span className="text-[var(--eev-gold)] group-hover:text-[var(--eev-forest)] text-[13px] tracking-[0.14em] font-light transition-colors duration-300">
                  {step.n}
                </span>
              </motion.div>

              {/* Arrow — desktop only, between steps */}
              {idx < steps.length - 1 && (
                <motion.span
                  className="hidden md:block absolute top-[18px] -right-[12px] text-[var(--eev-gold)]/40 text-[18px] leading-none select-none"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.4 + idx * 0.1 }}
                >
                  ›
                </motion.span>
              )}

              {/* Label */}
              <motion.p
                className="text-[13px] leading-snug text-[var(--eev-ivory)]/70 md:px-1"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.25 + idx * 0.1 }}
              >
                {step.title}
              </motion.p>

            </div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Link
            href="/booking-form"
            className="eev-shimmer inline-flex items-center gap-2 border border-[var(--eev-ivory)]/40 px-7 py-3 text-[11px] uppercase tracking-[0.18em] text-[var(--eev-ivory)] hover:bg-[var(--eev-ivory)]/10 transition-colors"
          >
            Start Planning <span className="eev-arrow">→</span>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
