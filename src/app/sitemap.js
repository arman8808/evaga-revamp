const BASE = 'https://www.eevagga.com';
const NOW = new Date().toISOString();

// Priority tiers
const P10 = { priority: 1.0, changeFrequency: 'weekly',  lastModified: NOW };
const P09 = { priority: 0.9, changeFrequency: 'weekly',  lastModified: NOW };
const P08 = { priority: 0.8, changeFrequency: 'monthly', lastModified: NOW };
const P07 = { priority: 0.7, changeFrequency: 'monthly', lastModified: NOW };
const P05 = { priority: 0.5, changeFrequency: 'monthly', lastModified: NOW };

export default function sitemap() {
  return [
    // ── Core brand pages ──
    { url: `${BASE}/`,                     ...P10 },
    { url: `${BASE}/celebrations`,         ...P09 },
    { url: `${BASE}/our-story`,            ...P08 },
    { url: `${BASE}/our-world`,            ...P08 },
    { url: `${BASE}/our-work`,             ...P08 },
    { url: `${BASE}/the-eevagga-way`,      ...P08 },
    { url: `${BASE}/reviews`,              ...P08 },
    { url: `${BASE}/faqs`,                 ...P07 },
    { url: `${BASE}/contact`,              ...P08 },

    // ── Collections ──
    { url: `${BASE}/celebrations/welcoming-life`,    ...P09 },
    { url: `${BASE}/celebrations/growing-together`,  ...P09 },
    { url: `${BASE}/celebrations/faith-traditions`,  ...P09 },
    { url: `${BASE}/celebrations/new-chapters`,      ...P09 },
    { url: `${BASE}/celebrations/forever-moments`,   ...P09 },

    // ── Occasion pages ──
    { url: `${BASE}/baby-showers`,              ...P09 },
    { url: `${BASE}/naming-ceremonies`,         ...P08 },
    { url: `${BASE}/annaprashan-first-feeding`, ...P08 },
    { url: `${BASE}/first-birthdays`,           ...P09 },
    { url: `${BASE}/kids-birthdays`,            ...P09 },
    { url: `${BASE}/milestone-birthdays`,       ...P08 },
    { url: `${BASE}/adult-birthdays`,           ...P08 },
    { url: `${BASE}/baptisms`,                  ...P08 },
    { url: `${BASE}/holy-communion`,            ...P08 },
    { url: `${BASE}/half-saree-ceremonies`,     ...P08 },
    { url: `${BASE}/cultural-milestones`,       ...P08 },
    { url: `${BASE}/engagements`,               ...P08 },
    { url: `${BASE}/housewarmings`,             ...P09 },
    { url: `${BASE}/new-beginnings`,            ...P07 },
    { url: `${BASE}/weddings`,                  ...P09 },
    { url: `${BASE}/wedding-anniversaries`,     ...P08 },
    { url: `${BASE}/vow-renewals`,              ...P08 },

    // ── Unit pages ──
    { url: `${BASE}/decor-co`,    ...P08 },
    { url: `${BASE}/feast-co`,    ...P08 },
    { url: `${BASE}/gift-studio`, ...P08 },
    { url: `${BASE}/spaces`,      ...P08 },

    // ── Legacy high-traffic service pages (keep live for SEO) ──
    { url: `${BASE}/birthday-planner-bangalore`,            ...P09 },
    { url: `${BASE}/kids-birthday-planner-bangalore`,       ...P09 },
    { url: `${BASE}/birthday-decoration-bangalore`,         ...P08 },
    { url: `${BASE}/birthday-celebration-at-home-bangalore`,...P08 },
    { url: `${BASE}/luxury-birthday-planner-bangalore`,     ...P08 },
    { url: `${BASE}/premium-birthday-planner`,              ...P08 },
    { url: `${BASE}/premium-house-warming-planner`,         ...P08 },
    { url: `${BASE}/premium-baby-shower-planner`,           ...P08 },
    { url: `${BASE}/premium-birthday-end-to-end-planner`,   ...P07 },
    { url: `${BASE}/1st-birthday-planner-bangalore`,        ...P08 },
    { url: `${BASE}/adult-birthday-planner-bangalore`,      ...P08 },
    { url: `${BASE}/kids-birthday-party-bangalore`,         ...P08 },
    { url: `${BASE}/teen-birthday-celebration-bangalore`,   ...P07 },
    { url: `${BASE}/birthday-venues-bangalore`,             ...P08 },
    { url: `${BASE}/indoor-birthday-venues-bangalore`,      ...P07 },
    { url: `${BASE}/birthday-venues-whitefield`,            ...P07 },
    { url: `${BASE}/birthday-party-resorts-bangalore`,      ...P07 },
    { url: `${BASE}/birthday-venues-under-50k-bangalore`,   ...P07 },
    { url: `${BASE}/unicorn-theme-birthday-bangalore`,      ...P07 },
    { url: `${BASE}/jungle-theme-birthday-bangalore`,       ...P07 },
    { url: `${BASE}/barbie-theme-birthday-bangalore`,       ...P07 },
    { url: `${BASE}/space-theme-birthday-bangalore`,        ...P07 },
    { url: `${BASE}/cocomelon-birthday-theme-bangalore`,    ...P07 },
    { url: `${BASE}/boss-baby-birthday-decoration-bangalore`,...P07 },
    { url: `${BASE}/birthday-planner-whitefield`,           ...P07 },
    { url: `${BASE}/birthday-planner-hsr-layout`,           ...P07 },
    { url: `${BASE}/birthday-planner-koramangala`,          ...P07 },
    { url: `${BASE}/birthday-planner-indiranagar`,          ...P07 },
    { url: `${BASE}/birthday-planner-sarjapur`,             ...P07 },
    { url: `${BASE}/birthday-planner-bellandur`,            ...P07 },
    { url: `${BASE}/birthday-planner-hebbal`,               ...P07 },
    { url: `${BASE}/birthday-planner-electronic-city`,      ...P07 },
    { url: `${BASE}/birthday-planner-hennur`,               ...P07 },
    { url: `${BASE}/birthday-planner-yellhanka`,            ...P07 },
    { url: `${BASE}/birthday-planner-jp-nagar`,             ...P07 },

    // ── Content ──
    { url: `${BASE}/blogs`,          ...P07 },
    { url: `${BASE}/press-releases`, ...P05 },

    // ── Utility ──
    { url: `${BASE}/booking-form`,          ...P08 },
    { url: `${BASE}/privacy-policy`,        ...P05 },
    { url: `${BASE}/terms-and-condition`,   ...P05 },
    { url: `${BASE}/cancellation-policy`,   ...P05 },
  ];
}
