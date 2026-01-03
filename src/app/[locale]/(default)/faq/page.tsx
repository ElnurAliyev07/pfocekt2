import React from 'react';
import { useTranslations } from 'next-intl';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Tez-tez verilən suallar',
  description: 'Tez-tez verilən suallar və cavabları',
};

const FAQPage = () => {
  const t = useTranslations('FAQ');
  
  // Get FAQ items from translations
  const faqItems = t.raw('items');

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">
          {t('pageTitle')}
        </h1>
        
        <div className="space-y-6">
          {faqItems.map((item: { question: string; answer: string }, index: number) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {item.question}
                </h3>
                <p className="text-gray-600">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 bg-blue-50 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            {t('additionalQuestions.title')}
          </h2>
          <p className="text-gray-600 mb-4">
            {t('additionalQuestions.description')}
          </p>
          <Link 
            href="/contact" 
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
          >
            {t('additionalQuestions.contactUs')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
