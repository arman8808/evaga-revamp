export const metadata = {
  title: 'Milestone Birthday Planning in Bengaluru | Eevagga',
  description: '18th, 30th, 50th and other milestone birthday celebrations in Bengaluru, planned by Eevagga.',
  alternates: { canonical: '/milestone-birthdays' },
  openGraph: {
    title: 'Milestone Birthday Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/milestone-birthdays',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'milestone-birthdays';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

