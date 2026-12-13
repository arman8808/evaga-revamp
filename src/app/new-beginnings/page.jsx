export const metadata = {
  title: 'New Beginnings Celebration Planning in Bengaluru | Eevagga',
  description: 'Celebrate meaningful new beginnings in Bengaluru — planned thoughtfully by Eevagga.',
  alternates: { canonical: '/new-beginnings' },
  openGraph: {
    title: 'New Beginnings Celebration Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/new-beginnings',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'new-beginnings';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

