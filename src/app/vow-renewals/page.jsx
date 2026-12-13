export const metadata = {
  title: 'Vow Renewal Ceremony Planning in Bengaluru | Eevagga',
  description: 'Beautiful and intimate vow renewal ceremonies in Bengaluru, planned by Eevagga.',
  alternates: { canonical: '/vow-renewals' },
  openGraph: {
    title: 'Vow Renewal Ceremony Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/vow-renewals',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'vow-renewals';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

