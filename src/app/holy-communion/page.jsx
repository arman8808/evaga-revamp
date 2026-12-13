export const metadata = {
  title: 'Holy Communion Celebration Planning in Bengaluru | Eevagga',
  description: 'Thoughtful holy communion reception planning in Bengaluru — elegant and personal.',
  alternates: { canonical: '/holy-communion' },
  openGraph: {
    title: 'Holy Communion Celebration Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/holy-communion',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'holy-communion';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

