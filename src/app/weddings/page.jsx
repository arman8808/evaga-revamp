export const metadata = {
  title: 'Wedding Planning in Bengaluru | Eevagga',
  description: 'Thoughtful and beautifully designed wedding planning in Bengaluru by Eevagga.',
  alternates: { canonical: '/weddings' },
  openGraph: {
    title: 'Wedding Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/weddings',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'weddings';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

