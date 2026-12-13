export const metadata = {
  title: 'Naming Ceremony Planning in Bengaluru | Eevagga',
  description: 'Thoughtful naming ceremony planning in Bengaluru — traditional, personal and beautifully coordinated.',
  alternates: { canonical: '/naming-ceremonies' },
  openGraph: {
    title: 'Naming Ceremony Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/naming-ceremonies',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'naming-ceremonies';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

