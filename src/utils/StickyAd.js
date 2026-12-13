'use client';
import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";

const StickyAd = () => {
  const [showAd, setShowAd] = useState(false);

  useEffect(() => {
    const adDismissed = Cookies.get("adDismissed");
    if (!adDismissed) setTimeout(() => setShowAd(true), 5000);
  }, []);

  const handleDismiss = () => {
    Cookies.set("adDismissed", "true", { expires: 3 });
    setShowAd(false);
  };

  return (
    <AnimatePresence>
      {showAd && (
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1, transition: { ease: [0.25, 0.1, 0.25, 1], duration: 0.5 } }}
          exit={{ y: 40, opacity: 0, transition: { ease: "easeIn", duration: 0.3 } }}
          className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-5"
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-2xl shadow-2xl"
            style={{
              background: "var(--eev-warm-white)",
              border: "1px solid var(--eev-champagne)",
            }}
          >
            {/* Top gold accent line */}
            <div style={{ height: 3, background: "var(--eev-gold)", opacity: 0.7 }} />

            <div className="relative px-7 py-6">
              {/* Close */}
              <button
                onClick={handleDismiss}
                aria-label="Close"
                className="absolute top-4 right-4 flex h-7 w-7 items-center justify-center rounded-full transition-colors"
                style={{
                  background: "var(--eev-champagne)",
                  color: "var(--eev-stone)",
                }}
              >
                <FiX size={14} />
              </button>

              {/* Copy */}
              <div className="text-center">
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.4 } }}
                  className="mb-1 text-xs font-medium uppercase tracking-widest"
                  style={{ color: "var(--eev-olive)" }}
                >
                  We're here
                </motion.p>

                <motion.h3
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.4 } }}
                  className="text-2xl font-normal leading-snug"
                  style={{
                    fontFamily: "var(--font-cormorant), Cormorant, Georgia, serif",
                    color: "var(--eev-ink)",
                  }}
                >
                  Too much to plan?
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: 0.4, duration: 0.4 } }}
                  className="mt-1.5 text-sm"
                  style={{ color: "var(--eev-stone)" }}
                >
                  We handle the details — you enjoy the moment.
                </motion.p>

                {/* Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.4 } }}
                  className="mt-5 flex gap-3"
                >
                  <a
                    href="https://wa.me/918050279101"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-medium transition-opacity hover:opacity-90"
                    style={{
                      background: "var(--eev-forest)",
                      color: "#fff",
                    }}
                  >
                    <FaWhatsapp size={16} />
                    Instant Chat
                  </a>

                  <a
                    href="tel:+918050279101"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-medium transition-opacity hover:opacity-90"
                    style={{
                      background: "var(--eev-champagne)",
                      color: "var(--eev-ink)",
                    }}
                  >
                    <FiPhone size={15} />
                    Instant Call
                  </a>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyAd;
