'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PageHeader, CollectionCard, SectionHeader, CTASection } from '../eevagga';
import { collections as staticCollections } from '../../data/celebrations';
import sitePageApi from '../../services/sitePageApi';
// import commonApis from '../../services/commonApis';
// const BASE_URL = process.env.NEXT_PUBLIC_API_Aws_Image_BASE_URL || '';

const COLLECTION_IMAGES = {
  'welcoming-life':  'https://ik.imagekit.io/foqnby5dt/eevagga-hero/baby-shower-pink_C-dysle5F.jpg',
  'growing-together':'https://ik.imagekit.io/foqnby5dt/eevagga-hero/colorful-birthday-setup_gfXW8agXJ.jpg',
  'faith-traditions':'https://ik.imagekit.io/foqnby5dt/eevagga-hero/floral-mandap-stage_0VQQo_QjPX.jpg',
  'new-chapters':    'https://ik.imagekit.io/foqnby5dt/eevagga-hero/housewarming-lamp_AwpGqIffk-.jpg',
  'forever-moments': 'https://ik.imagekit.io/foqnby5dt/eevagga-hero/wedding-entrance-flowers_QHvQSMAPf.jpg',
};

export default function AllCelebrations() {
  const [db, setDb] = useState(null);
  // const [imageMap, setImageMap] = useState({});

  useEffect(() => {
    sitePageApi.getPage('celebrations')
      .then(r => { if (r?.success && r.data) setDb(r.data); })
      .catch(() => {});

    // API-driven collection images — uncomment when ready to wire back to backend
    // commonApis.getCollectionBanners()
    //   .then(res => {
    //     const banners = res?.data?.banners || [];
    //     const map = {};
    //     banners.forEach(b => {
    //       if (b.categoryId && b.BannerUrl) {
    //         map[b.categoryId] = b.BannerUrl.startsWith('http') ? b.BannerUrl : BASE_URL + b.BannerUrl;
    //       }
    //     });
    //     setImageMap(map);
    //   })
    //   .catch(() => {});
  }, []);

  const header      = db?.header || {};
  const collections = db?.collections?.length ? db.collections : staticCollections;
  const brand       = db?.brandStatement || {};

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow || "Eevagga · Celebrations"}
        title={header.title || "Every occasion has a story worth celebrating."}
        subtitle={header.subtitle || "We shape celebrations across five collections — each one thoughtfully suited to the moments that matter most to your family."}
      />

      {/* Collections grid */}
      <section className="px-5 md:px-10 py-16 max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Collections"
          title="Browse by occasion."
          body="Choose a collection to explore the occasions within it, or tell us about your celebration and we will guide you."
          className="mb-12"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((col) => (
            <CollectionCard
              key={col.slug}
              href={col.href}
              eyebrow={col.eyebrow}
              title={col.title}
              description={col.description}
              image={COLLECTION_IMAGES[col.slug] || null}
            />
          ))}
        </div>
      </section>

      {/* Brief brand statement */}
      <section className="bg-[var(--eev-champagne)] px-5 md:px-10 py-16 text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-olive)]">Why Eevagga</p>
          <h2
            className="text-3xl md:text-4xl text-[var(--eev-ink)] leading-snug"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
            dangerouslySetInnerHTML={{ __html: brand.title || 'More than a service.<br />A celebration shaped around you.' }}
          />
          <p className="text-sm text-[var(--eev-stone)] leading-relaxed max-w-xl mx-auto">
            {brand.body || "We plan celebrations with the same care you put into the moments themselves — attentive to the details others miss, honest about what it takes, and always focused on creating something genuinely meaningful."}
          </p>
          <div className="pt-2">
            <Link
              href="/the-eevagga-way"
              className="text-xs uppercase tracking-[0.15em] text-[var(--eev-forest)] border-b border-[var(--eev-forest)] pb-0.5 hover:opacity-70 transition-opacity"
            >
              How we work →
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Let's Begin"
        title="Your celebration begins with a conversation."
        body="Share what you have in mind and our team will guide you through the possibilities."
        primaryLabel="Plan Your Celebration"
        primaryHref="/plan"
        secondaryLabel="See Our Work"
        secondaryHref="/our-work"
        variant="forest"
      />
    </>
  );
}
