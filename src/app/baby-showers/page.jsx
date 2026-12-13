export const metadata = {
  title: 'Baby Shower Planning in Bengaluru | Eevagga',
  description: 'Beautifully planned baby showers in Bengaluru — florals, decor, catering and complete coordination.',
  alternates: { canonical: '/baby-showers' },
  openGraph: {
    title: 'Baby Shower Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/baby-showers',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'baby-showers';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

