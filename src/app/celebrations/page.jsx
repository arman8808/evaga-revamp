export const metadata = {
  title: 'Celebration Planning in Bengaluru | Occasions | Eevagga',
  description: 'Discover Eevagga\'s collections for baby showers, birthdays, cultural ceremonies, housewarmings, weddings and family milestones in Bengaluru.',
  alternates: { canonical: '/celebrations' },
  openGraph: {
    title: 'Celebration Planning in Bengaluru | Eevagga',
    description: 'Five collections of thoughtfully curated celebrations shaped around your family and story.',
    url: 'https://www.eevagga.com/celebrations',
    siteName: 'Eevagga',
    type: 'website',
  },
};

import { Suspense } from 'react';
import AllCelebrations from '../../components/celebrations/AllCelebrations';

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.eevagga.com' },
    { '@type': 'ListItem', position: 2, name: 'Celebrations', item: 'https://www.eevagga.com/celebrations' },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
      <Suspense fallback={null}><AllCelebrations /></Suspense>
    </>
  );
}
