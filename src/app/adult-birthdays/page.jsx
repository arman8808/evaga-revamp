export const metadata = {
  title: 'Adult Birthday Planning in Bengaluru | Eevagga',
  description: 'Elegant and personalised adult birthday celebrations in Bengaluru, planned end to end by Eevagga.',
  alternates: { canonical: '/adult-birthdays' },
  openGraph: {
    title: 'Adult Birthday Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/adult-birthdays',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'adult-birthdays';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

