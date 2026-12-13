'use client';
import BannerNew from "../Banner/BannerNew";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserBanner } from "../../context/redux/slices/bannerSlice";

function SliderNew() {
  const dispatch = useDispatch();
  const { userBanner, status } = useSelector((state) => state.banner);
  const [current, setCurrent] = useState(0);
  const trackRef = useRef(null);

  useEffect(() => {
    if (!userBanner || userBanner.length === 0) dispatch(fetchUserBanner());
  }, [dispatch, userBanner]);

  const items = userBanner || [];

  const advance = useCallback(() => {
    setCurrent((prev) => {
      const next = (prev + 1) % items.length;
      const el = trackRef.current;
      if (el) el.scrollTo({ left: next * el.offsetWidth, behavior: "smooth" });
      return next;
    });
  }, [items.length]);

  useEffect(() => {
    if (items.length <= 1) return;
    const id = setInterval(advance, 3000);
    return () => clearInterval(id);
  }, [advance, items.length]);

  const skeletonItem = (
    <div className="relative w-full h-[50dvh] md:h-[85dvh] overflow-hidden">
      <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-end pb-[10%] pt-20">
        <div className="text-center space-y-8">
          <div className="h-16 w-3/4 mx-auto bg-gray-300 rounded animate-pulse" />
          <div className="h-12 w-48 mx-auto bg-gray-300 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );

  if (status === "loading" || items.length === 0) {
    return <div className="flex flex-col min-h-[50dvh] md:min-h-[85dvh]">{skeletonItem}</div>;
  }

  return (
    <div className="relative overflow-hidden w-full">
      <div
        ref={trackRef}
        className="flex overflow-x-hidden w-full"
        style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
      >
        {items.map((item) => (
          <div key={item.id || item._id} style={{ scrollSnapAlign: "start", flex: "0 0 100%" }}>
            <BannerNew image={item?.BannerUrl} preview={item?.bannerPreview} />
          </div>
        ))}
      </div>
      {items.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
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

export default SliderNew;
