export const metadata = {
  title: 'Engagement Ceremony Planning in Bengaluru | Eevagga',
  description: 'Elegant engagement ceremony and party planning in Bengaluru — by Eevagga.',
  alternates: { canonical: '/engagements' },
  openGraph: {
    title: 'Engagement Ceremony Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/engagements',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'engagements';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

