export const metadata = {
  title: 'Housewarming Celebration Planning in Bengaluru | Eevagga',
  description: 'Premium housewarming planning in Bengaluru — traditional ceremony and reception by Eevagga.',
  alternates: { canonical: '/housewarmings' },
  openGraph: {
    title: 'Housewarming Celebration Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/housewarmings',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'housewarmings';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

