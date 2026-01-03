'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { Link } from '@/i18n/navigation';

// Fallback error messages in case translations fail
const defaultErrorMessages = {
  title: 'Xəta baş verdi',
  description: 'Təəssüf ki, gözlənilməz bir xəta baş verdi. Zəhmət olmasa biraz sonra yenidən cəhd edin.',
  try_again: 'Yenidən yoxla',
  back_to_home: 'Ana səhifəyə qayıt',
};

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  let t;
  
  try {
    // Try to use translations
    t = useTranslations('error');
  } catch (e) {
    // If translations fail, use fallback messages
    t = (key: keyof typeof defaultErrorMessages) => defaultErrorMessages[key] || key;
  }

  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  // Safely get translation or fallback to default
  const getTranslation = (key: keyof typeof defaultErrorMessages) => {
    try {
      return t(key) || defaultErrorMessages[key] || key;
    } catch (e) {
      return defaultErrorMessages[key] || key;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-9xl font-bold text-red-500">500</h1>
          <div className="w-20 h-1 bg-red-500 mx-auto my-6"></div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            {getTranslation('title')}
          </h2>
          <p className="text-gray-600 mb-8">
            {getTranslation('description')}
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={reset}
              className="px-6 py-3 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition-all"
            >
              {getTranslation('try_again')}
            </button>
            <Link
              href="/"
              className="px-6 py-3 bg-gray-500 text-white rounded-lg shadow-md hover:bg-gray-600 transition-all"
            >
              {getTranslation('back_to_home')}
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}