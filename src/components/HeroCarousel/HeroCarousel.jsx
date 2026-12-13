'use client';
import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserBanner } from '../../context/redux/slices/bannerSlice';

const BASE_URL = process.env.NEXT_PUBLIC_API_Aws_Image_BASE_URL || '';

const STATIC_SLIDES = [
  {
    src: '/service-pages/birthday-gallery-1.png',
    alt: 'An elegant evening celebration by Eevagga',
    label: 'Forever Moments',
  },
  {
    src: '/service-pages/baby-shower-gallery-1.png',
    alt: 'Floral swing prepared for a baby shower celebration',
    label: 'Welcoming Life',
  },
  {
    src: '/service-pages/birthday-gallery-2.png',
    alt: 'A birthday celebration setup with balloons and florals',
    label: 'Growing Together',
  },
  {
    src: '/service-pages/house-warming-hero.png',
    alt: 'Flower garlands and a lamp at a housewarming entrance',
    label: 'New Chapters',
  },
  {
    src: '/service-pages/house-warming-gallery-1.png',
    alt: 'A family ceremony with a floral mandap',
    label: 'Faith & Traditions',
  },
];

const INTERVAL = 5000;

export default function HeroCarousel() {
  const dispatch = useDispatch();
  const { userBanner } = useSelector((state) => state.banner);

  useEffect(() => {
    if (!userBanner || userBanner.length === 0) {
      dispatch(fetchUserBanner());
    }
  }, [dispatch, userBanner]);

  const dbSlides = (userBanner || [])
    .filter((b) => b?.BannerUrl)
    .map((b) => ({
      src: BASE_URL + b.BannerUrl,
      alt: b.altText || 'Celebration by Eevagga',
      label: b.altText || '',
      preview: b.bannerPreview,
    }));

  const [useStatic, setUseStatic] = useState(false);
  const slides = (!useStatic && dbSlides.length > 0) ? dbSlides : STATIC_SLIDES;

  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  // Reset index when slides change (e.g. DB banners load in)
  useEffect(() => { setCurrent(0); setProgress(0); }, [slides.length]);

  const advance = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
    setProgress(0);
  }, [slides.length]);

  /* progress bar tick */
  useEffect(() => {
    if (paused) return;
    const step = 100 / (INTERVAL / 50);
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { advance(); return 0; }
        return p + step;
      });
    }, 50);
    return () => clearInterval(id);
  }, [paused, advance]);

  const goTo = (i) => { setCurrent(i); setProgress(0); };

  return (
    <div
      className="relative h-[55vw] min-h-[320px] overflow-hidden md:h-auto md:flex-1 select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* slides */}
      <AnimatePresence initial={false}>
        {!useStatic && slides[current].preview && (
          <img
            key={current + '-preview'}
            src={slides[current].preview?.src || slides[current].preview}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center blur-md scale-105"
          />
        )}
        <motion.img
          key={current}
          src={slides[current].src}
          alt={slides[current].alt}
          className="absolute inset-0 h-full w-full object-cover object-center"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          onError={() => setUseStatic(true)}
        />
      </AnimatePresence>

      {/* dark gradient overlay at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />

      {/* label */}
      <AnimatePresence mode="wait">
        <motion.p
          key={current + '-label'}
          className="absolute bottom-12 left-5 md:left-8 text-[10px] uppercase tracking-[0.24em] text-white/80"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.4 }}
        >
          {slides[current].label}
        </motion.p>
      </AnimatePresence>

      {/* dot navigation */}
      <div className="absolute bottom-5 right-5 md:right-6 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current
                ? 'w-6 bg-white'
                : 'w-1.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* progress bar */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] bg-white/10">
        <div
          className="h-full bg-[var(--eev-gold)] transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
