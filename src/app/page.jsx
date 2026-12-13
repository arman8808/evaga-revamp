import RevampHome from '../pages/RevampHome';

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.eevagga.com" }
  ]
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Eevagga",
  "description": "Celebration planning brand in Bengaluru — baby showers, birthdays, housewarmings, faith ceremonies and more.",
  "url": "https://www.eevagga.com",
  "address": { "@type": "PostalAddress", "addressLocality": "Bengaluru", "addressRegion": "Karnataka", "addressCountry": "IN" },
  "areaServed": "Bengaluru",
  "priceRange": "₹₹₹",
};

export const metadata = {
  title: { absolute: "Eevagga | Celebration Planners in Bengaluru — Birthday, Baby Shower & More" },
  description: "Bengaluru's trusted celebration planning brand. Baby showers, birthdays, housewarmings, faith ceremonies and more — thoughtfully designed, beautifully delivered.",
  keywords: "celebration planner Bengaluru, birthday planner Bangalore, baby shower planner Bangalore, house warming planner Bangalore, kids birthday planner Bangalore, premium celebration Bangalore, event planning Bangalore",
  alternates: {
    canonical: 'https://www.eevagga.com',
  },
  openGraph: {
    title: "Eevagga | Celebration Planners in Bengaluru",
    description: "Thoughtfully designed celebrations, beautifully delivered — baby showers, birthdays, housewarmings, faith ceremonies and weddings across Bengaluru.",
    url: 'https://www.eevagga.com',
    type: 'website',
    images: [{ url: 'https://www.eevagga.com/og-image.jpg', width: 1200, height: 630 }]
  }
};

export default function Home() {
  return (
    <main className="eev-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema).replace(/</g, '\\u003c') }} />
      <RevampHome />
    </main>
  );
}
