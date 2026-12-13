export const metadata = {
  title: 'Cultural Milestone Celebration Planning in Bengaluru | Eevagga',
  description: 'Respectful and beautiful cultural milestone ceremony planning in Bengaluru by Eevagga.',
  alternates: { canonical: '/cultural-milestones' },
  openGraph: {
    title: 'Cultural Milestone Celebration Planning in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/cultural-milestones',
    type: 'website',
  },
};

import { Suspense } from 'react';
import OccasionPageClient from '../../components/celebrations/OccasionPage';
import { occasions, occasionDetails } from '../../data/celebrations';

const slug = 'cultural-milestones';
const data = { slug, ...occasions[slug], ...occasionDetails[slug] };

export default function Page() {
  return <Suspense fallback={null}><OccasionPageClient data={data} /></Suspense>;
}

