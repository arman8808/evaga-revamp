export const metadata = {
  title: 'Wedding Anniversary Celebration Planning in Bengaluru | Eevagga',
  description: 'Beautifully planned wedding anniversary celebrations in Bengaluru by Eevagga.',
  alternates: { canonical: '/wedding-anniversaries' },
  openGraph: {
    title: 'Wedding Anniversary Celebration Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/wedding-anniversaries',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'wedding-anniversaries';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

