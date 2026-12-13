export const metadata = {
  title: 'Annaprashan & First Feeding Ceremony in Bengaluru | Eevagga',
  description: 'Beautiful annaprashan and first feeding ceremony planning in Bengaluru, by Eevagga.',
  alternates: { canonical: '/annaprashan-first-feeding' },
  openGraph: {
    title: 'Annaprashan & First Feeding Ceremony in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/annaprashan-first-feeding',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'annaprashan-first-feeding';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

