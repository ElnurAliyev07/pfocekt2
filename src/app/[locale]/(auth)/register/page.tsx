import RegisterPage from '@/features/auth/RegisterPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Qeydiyyat | Tibbim',
  description: 'Tibbim platformasında qeydiyyatdan keçin və tibbi xidmətlərdən yararlanın.',
};

export default function Page() {
  return <RegisterPage />;
}
