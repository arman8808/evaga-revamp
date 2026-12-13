'use client';
import React, { useEffect, useRef, useState } from "react";
import Banner from "../Banner/Banner";
import BannerSkeleton from "../Banner/BannerSkeleton";

function Slider({ bannerData, height, isLoading }) {
  const trackRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const items = isLoading === "loading"
    ? Array.from({ length: 3 }, (_, i) => i)
    : (bannerData || []);

  useEffect(() => {
    if (items.length <= 1) return;
    const id = setInterval(() => {
      setCurrent((prev) => {
        const next = (prev + 1) % items.length;
        const el = trackRef.current;
        if (el) el.scrollTo({ left: next * el.offsetWidth, behavior: "smooth" });
        return next;
      });
    }, 4000);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <div className="relative overflow-hidden w-full" style={{ height }}>
      <div
        ref={trackRef}
        className="flex overflow-x-auto w-full h-full"
        style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
      >
        {isLoading === "loading"
          ? items.map((_, i) => (
              <div key={i} style={{ scrollSnapAlign: "start", flex: "0 0 100%" }}>
                <BannerSkeleton height={height} />
              </div>
            ))
          : items.map((item) => (
              <div key={item?.BannerId} style={{ scrollSnapAlign: "start", flex: "0 0 100%" }}>
                <Banner image={item?.BannerUrl} category={item?.categoryId} height={height} />
              </div>
            ))}
      </div>
      {items.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrent(i);
                const el = trackRef.current;
                if (el) el.scrollTo({ left: i * el.offsetWidth, behavior: "smooth" });
              }}
              className={`w-2 h-2 rounded-full transition-colors ${i === current ? "bg-white" : "bg-white/40"}`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Slider;
