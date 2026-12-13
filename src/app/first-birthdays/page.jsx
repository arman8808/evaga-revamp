export const metadata = {
  title: 'First Birthday Planning in Bengaluru | Eevagga',
  description: 'Beautifully planned first birthday parties in Bengaluru — themes, decor and complete coordination.',
  alternates: { canonical: '/first-birthdays' },
  openGraph: {
    title: 'First Birthday Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/first-birthdays',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'first-birthdays';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

