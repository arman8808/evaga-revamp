export const metadata = {
  title: 'Half Saree Ceremony Planning in Bengaluru | Eevagga',
  description: 'Traditional and beautifully planned half saree ceremonies in Bengaluru by Eevagga.',
  alternates: { canonical: '/half-saree-ceremonies' },
  openGraph: {
    title: 'Half Saree Ceremony Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/half-saree-ceremonies',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'half-saree-ceremonies';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

