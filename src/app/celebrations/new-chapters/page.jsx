export const metadata = {
  title: 'New Chapters Celebrations in Bengaluru | Eevagga',
  description: 'Thoughtful planning for engagements, housewarmings and new beginnings in Bengaluru.',
  alternates: { canonical: '/celebrations/new-chapters' },
  openGraph: {
    title: 'New Chapters Celebrations in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/celebrations/new-chapters',
    type: 'website',
  },
};

import { Suspense } from 'react';
import CollectionPageClient from '../../../components/celebrations/CollectionPage';
import { collections } from '../../../data/celebrations';

const collection = collections.find((c) => c.slug === 'new-chapters');

export default function Page() {
  return <Suspense fallback={null}><CollectionPageClient collection={collection} /></Suspense>;
}

