import LoginPage from '@/features/auth/LoginPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Giriş | Tibbim',
  description: 'Tibbim platformasına daxil olun və tibbi xidmətlərdən yararlanın.',
};

export default function Page() {
  return <LoginPage />;
}
