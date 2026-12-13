export const metadata = {
  title: 'Forever Moments Celebrations in Bengaluru | Eevagga',
  description: 'Thoughtful planning for weddings, wedding anniversaries and vow renewals in Bengaluru.',
  alternates: { canonical: '/celebrations/forever-moments' },
  openGraph: {
    title: 'Forever Moments Celebrations in Bengaluru | Eevagga',
    url: 'https://www.eevagga.com/celebrations/forever-moments',
    type: 'website',
  },
};

import { Suspense } from 'react';
import CollectionPageClient from '../../../components/celebrations/CollectionPage';
import { collections } from '../../../data/celebrations';

const collection = collections.find((c) => c.slug === 'forever-moments');

export default function Page() {
  return <Suspense fallback={null}><CollectionPageClient collection={collection} /></Suspense>;
}

