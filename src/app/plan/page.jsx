import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Plan Your Celebration | Eevagga',
  description: 'Start planning your celebration with Eevagga.',
  alternates: { canonical: '/plan' },
};

export default function Page() {
  redirect('/booking-form');
}
