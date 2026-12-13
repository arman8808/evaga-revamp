'use client';
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

const ThankYou = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[var(--eev-ivory)] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-md w-full bg-white border border-[var(--eev-line)] rounded-2xl shadow-sm p-10 text-center"
      >
        {/* Checkmark */}
        <div className="w-16 h-16 rounded-full bg-[var(--eev-forest)]/10 flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-[var(--eev-forest)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Label */}
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-gold)] mb-3">Enquiry Received</p>

        {/* Heading */}
        <h1 className="text-3xl md:text-4xl text-[var(--eev-ink)] mb-4 leading-snug" style={serif}>
          Thank You for Reaching Out
        </h1>

        {/* Body */}
        <p className="text-[var(--eev-muted)] text-sm leading-relaxed mb-4">
          Your enquiry has been successfully submitted. Our expert team will get in touch with you shortly to understand your needs and craft an unforgettable celebration experience.
        </p>
        <p className="text-[var(--eev-muted)] text-sm leading-relaxed mb-8">
          Need immediate assistance?{" "}
          <a
            href="tel:+918050279101"
            className="text-[var(--eev-forest)] font-medium hover:underline"
          >
            +91 8050279101
          </a>
        </p>

        {/* Divider */}
        <div className="border-t border-[var(--eev-line)] mb-8" />

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => router.push("/")}
          className="inline-flex items-center gap-2 bg-[var(--eev-forest)] text-[var(--eev-ivory)] text-[11px] uppercase tracking-[0.18em] px-8 py-3.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          Return Home <span aria-hidden="true">→</span>
        </motion.button>
      </motion.div>
    </div>
  );
};

export default ThankYou;
