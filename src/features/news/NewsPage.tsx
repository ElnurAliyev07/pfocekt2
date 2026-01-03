'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiX, FiArrowRight, FiBookmark, FiFilter, FiMail, FiCheck, FiAlertCircle } from 'react-icons/fi';
import { News, NewsCategory } from '@/lib/types/news.type';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { Link, useRouter } from '@/i18n/navigation';
import NewsCard from '../common/NewsCard';
import Pagination from '@/components/ui/pagination/Pagination';

interface NewsPageProps {
  news: News[];
  mainNews: News;
  totalPages: number;
  categories: NewsCategory[];
}

export default function NewsPage({ news, mainNews, totalPages, categories }: NewsPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // State for search and UI
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('search') || '');
  const [isSearchVisible, setIsSearchVisible] = useState<boolean>(false);

  // Newsletter subscription state
  const [email, setEmail] = useState<string>('');
  const [subscriptionStatus, setSubscriptionStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const activeCategory = searchParams.get('category') || 'all';
  const page = searchParams.get('page') || '1';

  // Memoized search function to prevent recreating on every render
  const isFirstRun = React.useRef(true);
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    const handler = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (searchQuery) {
        params.set('search', searchQuery);
      } else {
        params.delete('search');
      }
      params.set('page', '1');
      router.replace(`/news?${params.toString()}`, { scroll: false });
    }, 500);
    return () => clearTimeout(handler);
  }, [searchQuery]);

 
  const handleCategoryChange = (categoryId: string | null) => {
    const params = new URLSearchParams(searchParams);
    if (categoryId) {
      params.set('category', categoryId);
    } else {
      params.delete('category');
    }
      params.set('page', '1');
      router.push(`/news?${params.toString()}`, { scroll: false });
  }

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    router.push(`/news?${params.toString()}`, { scroll: false });
  }

  const clearSearch = () => {
    setSearchQuery('');
  }
  
  // Handle newsletter subscription
  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple email validation
    if (!email || !email.includes('@') || !email.includes('.')) {
      setErrorMessage('Düzgün e-poçt ünvanı daxil edin');
      setSubscriptionStatus('error');
      return;
    }
    
    setSubscriptionStatus('loading');
    
    try {
      // In a real application, you would call your API here
      // const response = await fetch('/api/newsletter/subscribe', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email })
      // });
      
      // Simulate API call with timeout
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // if (!response.ok) throw new Error('Subscription failed');
      
      setSubscriptionStatus('success');
      setEmail('');
      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubscriptionStatus('idle');
      }, 5000);
    } catch (error) {
      setErrorMessage('Abunə olma zamanı xəta baş verdi. Yenidən cəhd edin.');
      setSubscriptionStatus('error');
  }
  };

  // Close mobile search on ESC key press
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isSearchVisible) {
        setIsSearchVisible(false);
      }
    };

    window.addEventListener('keydown', handleEscKey);
    return () => window.removeEventListener('keydown', handleEscKey);
  }, [isSearchVisible]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4 relative">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600"
        >
          Xəbərlər
        </motion.h1>
        
        {/* Desktop Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative hidden md:block md:w-64 lg:w-72"
        >
          <input
            type="text"
            placeholder="Axtar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-8 py-1.5 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 text-sm"
          />
          <FiSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
          {searchQuery && (
            <button 
              onClick={clearSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <FiX size={14} />
            </button>
          )}
        </motion.div>

        {/* Mobile Search Button */}
        <button
          onClick={() => setIsSearchVisible(true)}
          className="md:hidden p-2 bg-gray-100 rounded-lg text-gray-600 hover:bg-gray-200 transition-colors"
          aria-label="Axtarış et"
        >
          <FiSearch size={18} />
        </button>

        {/* Mobile Search Overlay */}
        {isSearchVisible && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 z-10 p-3 bg-white rounded-lg shadow-lg mt-2 border border-gray-200"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Axtar..."
                value={searchQuery}
                autoFocus
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-8 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 text-sm"
              />
              <FiSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
              <button 
                onClick={() => setIsSearchVisible(false)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <FiX size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-wrap items-center gap-2 mb-4 overflow-x-auto pb-2 no-scrollbar"
      >
        <button 
          onClick={() => handleCategoryChange(null)}
          className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full transition-colors flex items-center gap-1.5 whitespace-nowrap text-sm ${
            activeCategory === 'all' 
              ? 'bg-blue-600 text-white font-medium shadow-sm' 
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}
        >
          <FiFilter className="text-lg" />
          Bütün xəbərlər
        </button>
        
        {categories.map((category) => (
          <button 
            key={category.id}
            onClick={() => handleCategoryChange(category.id.toString())}
            className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full transition-colors flex items-center gap-1.5 whitespace-nowrap text-sm ${
              activeCategory === category.id.toString() 
                ? 'bg-blue-600 text-white font-medium shadow-sm' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
          >
            {category.title}
          </button>
        ))}
      </motion.div>
      
      {/* Search indicator */}
      {searchQuery && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4 flex items-center justify-between bg-blue-50 border border-blue-100 p-2 px-3 rounded-lg"
        >
          <span className="text-sm text-blue-700 flex items-center">
            <FiSearch className="mr-2" size={14} />
            Axtarış: <span className="font-medium ml-1">{searchQuery}</span>
          </span>
          <button 
            onClick={clearSearch}
            className="text-blue-500 hover:text-blue-700 text-sm font-medium"
          >
            Təmizlə
          </button>
        </motion.div>
      )}
      
      {/* Featured Article */}
      {mainNews && activeCategory === 'all' && !searchQuery && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative rounded-xl overflow-hidden mb-6 shadow-md"
        >
          <div className="flex flex-col md:flex-row">
            <div className="md:w-2/5 h-44 md:h-auto relative bg-gray-100 flex items-center justify-center">
              {mainNews.image ? (
                <>
                  <Image
                    src={mainNews.image}
                    alt={mainNews.title}
                    className="w-full h-full object-cover"
                    width={1000}
                    height={1000}
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent md:hidden"></div>
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-600 text-4xl font-bold">
                  {mainNews.title?.[0] || 'N'}
                </div>
              )}
              <div className="absolute top-3 left-3 bg-white/20 text-white px-2 py-0.5 rounded-full text-xs font-medium backdrop-blur-sm md:hidden">
                {mainNews.date}
              </div>
            </div>
            <div className="md:w-3/5 p-4 md:p-6 bg-gradient-to-r from-blue-700 to-indigo-700 text-white relative">
              <div className="hidden md:block absolute top-4 right-4 bg-white/20 text-white px-2 py-0.5 rounded-full text-xs font-medium backdrop-blur-sm">
                {mainNews.date}
              </div>
              
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-white text-blue-600 px-2 py-0.5 rounded-full text-xs font-bold inline-flex items-center">
                  <FiBookmark className="mr-1" size={12} /> Əsas xəbər
                </span>
              </div>
              
              <h2 className="text-xl md:text-2xl font-bold mb-2">{mainNews.title}</h2>
              <p className="text-blue-100 mb-3 text-sm md:text-base line-clamp-2 md:line-clamp-3">{mainNews.short_description}</p>
              
              <Link 
                href={`/news/${mainNews.slug}`}
                className="inline-flex items-center bg-white text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
              >
                Ətraflı oxu <FiArrowRight className="ml-1" size={16} />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
      
      {/* All Articles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4"
      >
        {news.map((article, index) => (
          <NewsCard key={article.id} article={article} index={index} />
        ))}
        
        
        {news.length === 0 && (
          <div className="col-span-1 md:col-span-2 lg:col-span-3 py-16 text-center">
            <div className="text-gray-400 text-5xl mb-4">
              <FiSearch className="mx-auto" />
            </div>
            <h3 className="text-xl font-bold mb-2">Heç bir xəbər tapılmadı</h3>
            <p className="text-gray-500">Axtarış parametrlərinizi dəyişdirməyə və ya bütün xəbərləri göstərməyə çalışın.</p>
            <button 
              onClick={clearSearch}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Bütün xəbərləri göstər
            </button>
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex justify-center mb-8"
      >
        <Pagination totalPages={totalPages} currentPage={Number(page)} onPageChange={handlePageChange} />
      </motion.div>
      
      {/* Newsletter Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-gray-50 rounded-xl p-5 md:p-6 mb-8"
      >
        <h2 className="text-xl font-bold mb-4 text-center">Yeni xəbərlərdən xəbərdar olun</h2>
        
        <div className="max-w-2xl mx-auto">
          <p className="text-gray-600 text-sm text-center mb-4">
            Tibb sahəsində ən son xəbərlərdən və yeniliklərdən xəbərdar olmaq üçün bülletenimizə abunə olun.
          </p>
          
          <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
            {subscriptionStatus === 'success' && (
              <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-lg flex items-center text-sm mb-2">
                <FiCheck className="mr-2 flex-shrink-0" size={16} />
                <span>Bülletenə uğurla abunə oldunuz. Təşəkkür edirik!</span>
              </div>
            )}
            
            {subscriptionStatus === 'error' && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg flex items-center text-sm mb-2">
                <FiAlertCircle className="mr-2 flex-shrink-0" size={16} />
                <span>{errorMessage}</span>
              </div>
            )}
          
          <div className="flex gap-2">
              <div className="relative flex-grow">
            <input
              type="email"
              placeholder="E-poçt ünvanınız"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={subscriptionStatus === 'loading'}
                  className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            />
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              </div>
              <button 
                type="submit"
                disabled={subscriptionStatus === 'loading'}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center ${
                  subscriptionStatus === 'loading' 
                    ? 'bg-blue-400 text-white cursor-wait' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {subscriptionStatus === 'loading' ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Göndərilir...
                  </span>
                ) : 'Abunə ol'}
            </button>
          </div>
            <p className="text-xs text-gray-500 text-center mt-2">
              Abunə olmaqla məxfilik siyasətimizi qəbul etmiş olursunuz.
            </p>
          </form>
        </div>
      </motion.section>
      
      
    </div>
  );
}
