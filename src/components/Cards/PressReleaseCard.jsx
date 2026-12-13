'use client';
import axios from "axios";
import React, { memo, useEffect, useState } from "react";

const PressReleaseCard = memo(({ articleUrl }) => {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const response = await axios.get(`https://api.linkpreview.net/`, {
          params: {
            key: process.env.NEXT_PUBLIC_Link_previwer,
            q: articleUrl,
          },
          withCredentials: false,
        });

        const data = response.data;
        console.log(data);

        setTitle(data.title || "No Title Available");
        setImage(data.image || "https://via.placeholder.com/150");
      } catch (error) {
        console.error("Error fetching article metadata:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMetadata();
  }, [articleUrl]);

  if (loading)
    return (
      <div className="w-80 h-96 max-w-sm overflow-hidden border border-[var(--eev-line)] bg-[var(--eev-champagne)] animate-pulse flex-shrink-0">
        <div className="relative h-48 bg-gray-300"></div>
        <div className="p-6">
          <div className="h-8 bg-gray-300 rounded-md mb-4 w-3/4"></div>
          <div className="h-10 bg-gray-300 rounded-lg w-24"></div>
        </div>
      </div>
    );
  
  

  return (
    <div className="eev-lift w-80 overflow-hidden border border-[var(--eev-line)] bg-[var(--eev-ivory)] flex-shrink-0">
      <div className="relative h-48">
        <img className="w-full h-full object-cover" src={image?.src || image} alt={title} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>
      <div className="p-6">
        <h2 className="text-[14px] font-semibold mb-4 text-[var(--eev-ink)] leading-snug">{title}</h2>
        <a
          href={articleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="eev-shimmer inline-flex items-center gap-1.5 px-5 py-2 bg-[var(--eev-forest)] text-[var(--eev-ivory)] text-[11px] uppercase tracking-[0.14em] hover:opacity-90 transition-opacity"
        >
          Read More <span className="eev-arrow">→</span>
        </a>
      </div>
    </div>
  );
});

export default PressReleaseCard;
