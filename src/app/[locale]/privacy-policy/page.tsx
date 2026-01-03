import { Metadata } from 'next';
import { useTranslations } from 'next-intl';

export const metadata: Metadata = {
  title: 'Məxfilik Siyasəti',
  description: 'Məxfilik siyasətimiz haqqında məlumat',
};

const PrivacyPolicyPage = () => {
  const t = useTranslations('PrivacyPolicy');
  
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          {t('title')}
        </h1>
        
        <div className="prose max-w-none">
          <p className="text-lg text-gray-700 mb-6">
            {t('intro')}
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
            {t('dataCollection.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('dataCollection.description')}
          </p>
          <ul className="list-disc pl-6 mb-6 text-gray-700">
            {t.raw('dataCollection.items').map((item: string, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          
          <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
            {t('dataUsage.title')}
          </h2>
          <p className="text-gray-700 mb-6">
            {t('dataUsage.description')}
          </p>
          <ul className="list-disc pl-6 mb-6 text-gray-700">
            {t.raw('dataUsage.items').map((item: string, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          
          <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
            {t('dataProtection.title')}
          </h2>
          <p className="text-gray-700 mb-6">
            {t('dataProtection.description')}
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
            {t('changes.title')}
          </h2>
          <p className="text-gray-700">
            {t('changes.description')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
