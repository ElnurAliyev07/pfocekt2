import { Metadata } from 'next';
import { useTranslations } from 'next-intl';

export const metadata: Metadata = {
  title: 'İstifadə Şərtləri',
  description: 'Xidmətlərimizdən istifadə şərtləri',
};

const TermsOfServicePage = () => {
  const t = useTranslations('TermsOfService');
  const sections = t.raw('sections');
  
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
          
          {sections.map((section: { title: string; content: string }, index: number) => (
            <div key={index}>
              <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
                {section.title}
              </h2>
              <p className="text-gray-700 mb-4">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;
