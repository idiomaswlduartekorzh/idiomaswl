import type { Metadata } from 'next';
import RenewalForm from './RenewalForm';

export const metadata: Metadata = {
  title: 'Renueva tus clases | WeLearn',
  robots: { index: false, follow: false },
};

export default function RenewalPage() {
  return <RenewalForm />;
}
