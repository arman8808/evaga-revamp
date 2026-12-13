export const metadata = {
  title: 'Kids\' Birthday Party Planning in Bengaluru | Eevagga',
  description: 'Themed kids birthday parties in Bengaluru — planned end to end by Eevagga.',
  alternates: { canonical: '/kids-birthdays' },
  openGraph: {
    title: 'Kids\' Birthday Party Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/kids-birthdays',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'kids-birthdays';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

