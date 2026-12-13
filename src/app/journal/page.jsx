import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Journal | Eevagga',
  description: 'Celebration ideas, planning guides, and stories from the Eevagga team.',
  alternates: { canonical: '/journal' },
};

export default function Page() {
  redirect('/blogs');
}
