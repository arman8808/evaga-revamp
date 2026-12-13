export const metadata = {
  title: 'Welcoming Life Celebrations in Bengaluru | Eevagga',
  description: 'Thoughtful planning and distinctive settings for baby showers, naming ceremonies and annaprashan in Bengaluru.',
  alternates: { canonical: '/celebrations/welcoming-life' },
  openGraph: {
    title: 'Welcoming Life Celebrations in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/celebrations/welcoming-life',
    type: 'website',
  },
};

import { Suspense } from 'react';
import CollectionPageClient from '../../../components/celebrations/CollectionPage';
import { collections } from '../../../data/celebrations';

const collection = collections.find((c) => c.slug === 'welcoming-life');

export default function Page() {
  return <Suspense fallback={null}><CollectionPageClient collection={collection} /></Suspense>;
}

