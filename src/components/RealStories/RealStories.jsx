'use client';
import { motion } from "framer-motion";

import { useEffect, useRef, useState } from "react";
import useServices from "../../hooks/useServices";
import commonApis from "../../services/commonApis";

const RealStories = () => {
  const [stories, setStories] = useState([]);
  const [hasFetched, setHasFetched] = useState(false);
  const trackRef = useRef(null);
  const scroll = (dir) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * 340, behavior: "smooth" });
  };
  const getTestimonialsForUserApi = useServices(commonApis.getAllTestimonialsForUser);

  const fetchStories = async () => {
    if (hasFetched) return;
    setHasFetched(true);
    try {
      const response = await getTestimonialsForUserApi.callApi();
      setStories(response?.testimonials || []);
    } catch (error) {
      console.error("Failed to fetch user testimonials", error);
    }
  };


  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#fffbf0]">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          onViewportEnter={fetchStories}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 space-y-4"
        >
          <h2 className="text-[var(--eev-forest)] text-4xl font-normal text-center">
            Real Stories, Unforgettable Memories
          </h2>
          <motion.p
            className="text-gray-600 md:text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            See how Eevagga brought celebrations to life for real people just
            like you.
          </motion.p>
        </motion.div>

        {/* Stories — scroll-snap carousel, no external library */}
        <div className="relative">
          <button
            onClick={() => scroll(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white shadow-md rounded-full w-9 h-9 flex items-center justify-center text-[var(--eev-forest)] hover:bg-[var(--eev-gold)] hover:text-white transition-colors hidden md:flex"
            aria-label="Previous"
          >&#8249;</button>
          <button
            onClick={() => scroll(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white shadow-md rounded-full w-9 h-9 flex items-center justify-center text-[var(--eev-forest)] hover:bg-[var(--eev-gold)] hover:text-white transition-colors hidden md:flex"
            aria-label="Next"
          >&#8250;</button>
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto pb-4 scroll-snap-x-mandatory"
            style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
          >
            {getTestimonialsForUserApi.loading
              ? [1, 2, 3].map((item) => (
                  <div key={`skeleton-${item}`} style={{ scrollSnapAlign: "start", minWidth: "300px", flex: "0 0 300px" }} className="bg-white rounded-xl shadow-lg h-96 overflow-hidden animate-pulse">
                    <div className="h-64 bg-gray-200" />
                    <div className="p-6 space-y-4">
                      <div className="h-6 bg-gray-300 rounded w-3/4" />
                      <div className="h-4 bg-gray-300 rounded w-full" />
                    </div>
                  </div>
                ))
              : stories.length > 0
              ? stories.map((story, index) => (
                  <div
                    key={index}
                    style={{ scrollSnapAlign: "start", minWidth: "300px", flex: "0 0 300px" }}
                    className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden cursor-pointer"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={
                          story.image
                            ? process.env.NEXT_PUBLIC_API_Aws_Image_BASE_URL + story.image
                            : '/service-pages/birthday-gallery-1.png'
                        }
                        alt={story.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          if (!e.currentTarget.dataset.fallback) {
                            e.currentTarget.dataset.fallback = '1';
                            e.currentTarget.src = '/service-pages/birthday-gallery-1.png';
                          }
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="text-xl font-semibold text-[var(--eev-forest)]">{story.title}</h3>
                      <p className="text-gray-600 text-sm line-clamp-3">{story.testimonial}</p>
                      <p className="text-[var(--eev-forest)] text-sm font-medium">— {story.name}</p>
                    </div>
                  </div>
                ))
              : (
                  <p className="text-center py-10 text-gray-500 w-full">No stories found.</p>
                )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealStories;
