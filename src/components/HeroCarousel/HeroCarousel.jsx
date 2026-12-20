'use client';
import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchUserBanner } from '../../context/redux/slices/bannerSlice';
// const BASE_URL = process.env.NEXT_PUBLIC_API_Aws_Image_BASE_URL || '';

const INTERVAL = 5000;

const STATIC_SLIDES = [
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/floral-mandap-stage_0VQQo_QjPX.jpg',      alt: 'Floral mandap stage',          label: 'Floral Mandap Stage' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/colorful-birthday-setup_gfXW8agXJ.jpg',   alt: 'Colourful birthday setup',      label: 'Birthday Celebration' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/wedding-entrance-flowers_QHvQSMAPf.jpg',  alt: 'Wedding entrance with flowers', label: 'Wedding Entrance' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/elegant-table-flowers_7ytx6PBrkG.jpg',    alt: 'Elegant floral table setup',    label: 'Elegant Table Florals' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/baby-shower-pink_C-dysle5F.jpg',          alt: 'Baby shower decoration',        label: 'Baby Shower' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/birthday-balloon-arch_DyLgMajOB.jpg',     alt: 'Birthday balloon arch',         label: 'Birthday Balloon Arch' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/housewarming-lamp_AwpGqIffk-.jpg',        alt: 'Housewarming lamp and flowers', label: 'Housewarming Ceremony' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/festive-string-lights_Hiv9W9kVB8.jpg',    alt: 'Festive string lights',         label: 'Festive Lighting' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/indian-celebration-gold_ICZmGdNmsE.jpg',  alt: 'Indian celebration gold decor', label: 'Indian Celebration' },
  { src: 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/luxury-event-flowers_KgHnPspdey.jpg',     alt: 'Luxury event florals',          label: 'Luxury Event Florals' },
];

export default function HeroCarousel() {
  // API-driven slides — uncomment when ready to wire back to backend
  // const dispatch = useDispatch();
  // const { userBanner } = useSelector((state) => state.banner);
  // useEffect(() => {
  //   if (!userBanner || userBanner.length === 0) dispatch(fetchUserBanner());
  // }, [dispatch, userBanner]);
  // const dbSlides = (userBanner || [])
  //   .filter((b) => b?.BannerUrl)
  //   .map((b) => ({
  //     src: b.BannerUrl.startsWith('http') ? b.BannerUrl : BASE_URL + b.BannerUrl,
  //     alt: b.altText || 'Celebration by Eevagga',
  //     label: b.altText || '',
  //     preview: b.bannerPreview,
  //   }));
  // const slides = dbSlides;

  const slides = STATIC_SLIDES;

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

  if (slides.length === 0) return (
    <div className="relative h-[55vw] min-h-[320px] md:h-auto md:flex-1 bg-[var(--eev-cream)]" />
  );

  return (
    <div
      className="relative h-[55vw] min-h-[320px] overflow-hidden md:h-auto md:flex-1 select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* slides */}
      <AnimatePresence initial={false}>
        <motion.img
          key={current}
          src={slides[current].src}
          alt={slides[current].alt}
          className="absolute inset-0 h-full w-full object-cover object-center"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        />
      </AnimatePresence>

      {/* gradient overlay */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

      {/* slide counter — top right */}
      <div className="absolute top-6 right-6 flex items-center gap-2">
        <span className="text-[10px] tracking-[0.2em] text-white/70 tabular-nums">
          {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </span>
      </div>

      {/* label + dots — bottom left */}
      <div className="absolute bottom-7 left-5 md:left-8 flex items-end justify-between w-[calc(100%-2.5rem)] md:w-[calc(100%-4rem)]">
        <AnimatePresence mode="wait">
          <motion.p
            key={current + '-label'}
            className="text-[9.5px] uppercase tracking-[0.26em] text-white/70"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {slides[current].label}
          </motion.p>
        </AnimatePresence>

        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-[2px] rounded-full transition-all duration-300 ${
                i === current ? 'w-6 bg-white' : 'w-2 bg-white/35 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* progress bar */}
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-white/10">
        <div
          className="h-full bg-[var(--eev-gold)] transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
