import React from 'react';
import { useTranslations } from 'next-intl';
import { Metadata } from 'next';
import Link from 'next/link';
import ClientPhoneLink from '@/components/common/ClientPhoneLink';

export const metadata: Metadata = {
  title: 'Xəstə Təlimatı',
  description: 'Xəstələr üçün faydalı məlumatlar və təlimatlar',
};

const PatientGuidePage = () => {
  const t = useTranslations('PatientGuide');
  
  // Guide sections - these should be moved to a separate data file or fetched from an API in a real application
  const guideSections = [
    {
      key: 'appointment',
      contentKey: 'appointmentContent'
    },
    {
      key: 'beforeExamination',
      contentKey: 'beforeExaminationContent'
    },
    {
      key: 'emergency',
      contentKey: 'emergencyContent'
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {t('pageTitle')}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('pageDescription')}
          </p>
        </div>
        
        <div className="space-y-8">
          {guideSections.map((section, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h2 className="text-2xl font-semibold text-blue-600 mb-3">
                  {t(`sections.${section.key}`)}
                </h2>
                <p className="text-gray-700">
                  {t(`sections.${section.contentKey}`)}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 bg-blue-50 p-8 rounded-lg">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              {t('faq.title')}
            </h2>
            <p className="text-gray-600 mb-6">
              {t('faq.description')}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <ClientPhoneLink phoneNumber="+994 12 345 67 89" />
              <Link 
                href="/contact"
                className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                {t('faq.contactPage')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientGuidePage;
