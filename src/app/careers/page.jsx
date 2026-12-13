import { Suspense } from 'react';
import { ogImages } from '../_seo';
import PageComponent from '../../components/Careers/CareersPage';

export const metadata = {
  title: 'Careers at Eevagga — Join Our Celebration Team in Bengaluru',
  description: "Join Eevagga and help build Bengaluru's most trusted celebration planning brand. We are hiring event coordinators, creative designers and client experience professionals.",
  alternates: { canonical: '/careers' },
  openGraph: {
    title: 'Careers at Eevagga — Join Our Celebration Team in Bengaluru',
    description: "Help build Bengaluru's most trusted celebration brand. Open roles in event coordination, design and client experience.",
    url: 'https://www.eevagga.com/careers',
    siteName: 'Eevagga',
    type: 'website',
    images: ogImages,
  },
};

export default function Page() {
  return <Suspense fallback={null}><PageComponent /></Suspense>;
}
