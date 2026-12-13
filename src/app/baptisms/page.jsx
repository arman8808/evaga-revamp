export const metadata = {
  title: 'Baptism Party Planning in Bengaluru | Eevagga',
  description: 'Beautifully planned baptism celebrations and reception parties in Bengaluru by Eevagga.',
  alternates: { canonical: '/baptisms' },
  openGraph: {
    title: 'Baptism Party Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/baptisms',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'baptisms';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

