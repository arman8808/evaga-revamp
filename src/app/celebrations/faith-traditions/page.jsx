export const metadata = {
  title: 'Faith & Traditions Celebrations in Bengaluru | Eevagga',
  description: 'Thoughtful planning for baptisms, holy communion, half saree ceremonies and cultural milestones in Bengaluru.',
  alternates: { canonical: '/celebrations/faith-traditions' },
  openGraph: {
    title: 'Faith & Traditions Celebrations in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/celebrations/faith-traditions',
    type: 'website',
  },
};

import { Suspense } from 'react';
import CollectionPageClient from '../../../components/celebrations/CollectionPage';
import { collections } from '../../../data/celebrations';

const collection = collections.find((c) => c.slug === 'faith-traditions');

export default function Page() {
  return <Suspense fallback={null}><CollectionPageClient collection={collection} /></Suspense>;
}

