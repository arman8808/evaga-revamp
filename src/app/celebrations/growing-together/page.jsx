export const metadata = {
  title: 'Growing Together Celebrations in Bengaluru | Eevagga',
  description: 'Thoughtful planning and distinctive settings for first birthdays, kids birthdays and milestone birthdays in Bengaluru.',
  alternates: { canonical: '/celebrations/growing-together' },
  openGraph: {
    title: 'Growing Together Celebrations in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/celebrations/growing-together',
    type: 'website',
  },
};

import { Suspense } from 'react';
import CollectionPageClient from '../../../components/celebrations/CollectionPage';
import { collections } from '../../../data/celebrations';

const collection = collections.find((c) => c.slug === 'growing-together');

export default function Page() {
  return <Suspense fallback={null}><CollectionPageClient collection={collection} /></Suspense>;
}

