'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiFilter, FiTag, FiUser, FiSearch, FiX, FiArrowRight } from 'react-icons/fi';
import { Link, useRouter } from '@/i18n/navigation';
import { useSearchParams } from 'next/navigation';
import { Campaign, CampaignCategory } from '@/lib/types/campaign.type';
import Image from 'next/image';
import Pagination from '@/components/ui/pagination/Pagination';
import { formatDateTime } from '@/lib/utils/timeUtils';
import CampaignCard from '@/features/common/CampaignCard';

interface Props {
  campaigns: Campaign[];
  categories: CampaignCategory[];
  totalPages: number;
  featuredCampaign: Campaign | null;
}

export default function CampaignsPage({ campaigns, categories, totalPages, featuredCampaign }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('search') || '');
  const [isSearchVisible, setIsSearchVisible] = useState<boolean>(false);
  
  const activeCategory = searchParams.get('category') || 'all';
  const page = searchParams.get('page') || '1';

  useEffect(() => {
    const handler = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (searchQuery) {
        params.set('search', searchQuery);
      } else {
        params.delete('search');
      }
      params.set('page', '1');
      router.replace(`/campaigns?${params.toString()}`, { scroll: false });
    }, 500);
    return () => clearTimeout(handler);
  }, [searchQuery, router, searchParams]);

  const handleCategoryChange = (categoryId: string) => {
    const params = new URLSearchParams(searchParams);
    if (categoryId && categoryId !== 'all') {
      params.set('category', categoryId);
    } else {
      params.delete('category');
    }
    params.set('page', '1');
    router.push(`/campaigns?${params.toString()}`, { scroll: false });
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    router.push(`/campaigns?${params.toString()}`, { scroll: false });
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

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
    <div className="container mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold text-gray-800"
          >
            Kampaniyalar
          </motion.h1>
          
          <div className="relative hidden md:flex md:w-80">
            <input
              type="text"
              placeholder="Kampaniya axtar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-all duration-300"
            />
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            {searchQuery && (
              <button 
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <FiX size={18} />
              </button>
            )}
          </div>
          
          <button 
            onClick={() => setIsSearchVisible(!isSearchVisible)}
            className="md:hidden p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
          >
            {isSearchVisible ? <FiX size={20} /> : <FiSearch size={20} />}
          </button>
        </div>
        
        {isSearchVisible && (
          <div className="relative md:hidden mb-6">
            <input
              type="text"
              placeholder="Kampaniya axtar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 bg-white border border-gray-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-all duration-300"
              autoFocus
            />
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            {searchQuery && (
              <button 
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <FiX size={18} />
              </button>
            )}
          </div>
        )}
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-gray-600 text-sm md:text-base max-w-2xl"
        >
          Həkimlərimizin xüsusi endirim kampaniyaları, pulsuz müayinələr və mövsümi təkliflər ilə sağlamlığınıza qayğı göstərin.
        </motion.p>
      </div>
      
      {/* Category Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-wrap gap-3 mb-8"
      >
        <button 
          onClick={() => handleCategoryChange('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            activeCategory === 'all' 
              ? 'bg-blue-600 text-white shadow-md' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Hamısı
        </button>
        
        {categories.map((category) => (
          <button 
            key={category.id}
            onClick={() => handleCategoryChange(category.id.toString())}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === category.id.toString() 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.name}
          </button>
        ))}
      </motion.div>
      
      {/* Featured Campaign */}
      {featuredCampaign && activeCategory === 'all' && !searchQuery && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative rounded-2xl overflow-hidden mb-10 shadow-lg bg-white"
        >
          <div className="md:flex">
            <div className="md:w-1/2 relative h-64 md:h-96">
              <Image
                src={featuredCampaign.image || '/images/campaigns/default.jpg'}
                alt={featuredCampaign.title}
                className="w-full h-full object-cover"
                width={800}
                height={600}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <span className="bg-blue-600/80 text-xs font-medium px-3 py-1 rounded-full">
                  {formatDateTime(featuredCampaign.end_date)} tarixinə qədər
                </span>
              </div>
            </div>
            <div className="md:w-1/2 p-6 md:p-8 bg-white">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  <FiTag className="mr-1" size={14} /> {featuredCampaign.discount_value}% Endirim
                </span>
                <span className="text-gray-500 text-sm">{featuredCampaign.category}</span>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-3">{featuredCampaign.title}</h2>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {featuredCampaign.description}
              </p>
              
              <div className="flex items-center gap-4 mb-4">
                {featuredCampaign.doctor.avatar ? (
                  <Image 
                    src={featuredCampaign.doctor.avatar} 
                    alt={featuredCampaign.doctor.full_name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                    width={48}
                    height={48}
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center border-2 border-gray-200">
                    <FiUser className="text-gray-500" size={24} />
                  </div>
                )}
                <div>
                  <h3 className="font-semibold text-gray-800">{featuredCampaign.doctor.full_name}</h3>
                  <p className="text-gray-500 text-sm">{featuredCampaign.doctor.profession}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 mb-6">
                <div>
                  <div className="text-xs text-gray-500">Ənənəvi qiymət</div>
                  <div className="text-sm text-gray-600 line-through">{featuredCampaign.original_price} ₼</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Endirimli qiymət</div>
                  <div className="text-lg font-bold text-blue-600">{featuredCampaign.discounted_price} ₼</div>
                </div>
              </div>
              
              <Link 
                href={`/doctors/${featuredCampaign.doctor.slug}`}
                className="inline-flex items-center bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Qəbula yazıl <FiArrowRight className="ml-2" size={16} />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
      
      {/* All Campaigns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {campaigns.map((campaign, index) => (
          <motion.div
            key={campaign.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <CampaignCard campaign={campaign} index={index} />
          </motion.div>
        ))}
        
        {campaigns.length === 0 && (
          <div className="col-span-1 md:col-span-3 py-12 text-center">
            <FiFilter className="mx-auto text-gray-400 text-4xl mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Heç bir kampaniya tapılmadı</h3>
            <p className="text-gray-500 text-sm mb-4">Axtarış parametrlərini dəyişdirin və ya hamısını göstərin.</p>
            <button 
              onClick={() => {
                clearSearch();
                router.push('/campaigns');
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Bütün kampaniyaları göstər
            </button>
          </div>
        )}
      </div>
      
      {/* Pagination */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex justify-center mb-10"
      >
        <Pagination totalPages={totalPages} currentPage={Number(page)} onPageChange={handlePageChange} />
      </motion.div>
      
      {/* How it Works Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white rounded-2xl p-6 md:p-8 shadow-sm mb-10"
      >
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 text-center">Kampaniyalardan necə faydalana bilərəm?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: FiSearch, title: 'Kampaniyanı seçin', desc: 'Sizə uyğun kampaniyanı seçin və detalları ilə tanış olun.' },
            { icon: FiCalendar, title: 'Qəbula yazılın', desc: 'Seçdiyiniz həkimə yazılın və kampaniyanı qeyd edin.' },
            { icon: FiUser, title: 'Müayinədən keçin', desc: 'Təyin olunmuş vaxtda klinikaya gəlin və xüsusi qiymətlə müayinə olunun.' },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="text-center"
            >
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <item.icon size={20} />
              </div>
              <h3 className="font-semibold text-gray-800 text-base mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
      
      {/* FAQ Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mb-10"
      >
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">Tez-tez verilən suallar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              question: 'Kampaniyalar nə vaxt bitir?',
              answer: 'Hər kampaniyanın öz bitmə tarixi var. Bu tarix kampaniya kartında göstərilir.',
            },
            {
              question: 'Kampaniyadan necə istifadə edə bilərəm?',
              answer: 'Həkimə qəbula yazılarkən kampaniyadan faydalanmaq istədiyinizi qeyd edin.',
            },
            {
              question: 'Kampaniyaları başqaları üçün istifadə edə bilərəm?',
              answer: 'Bəli, kampaniyalardan ailə üzvləriniz və dostlarınız üçün də istifadə edə bilərsiniz.',
            },
            {
              question: 'Pulsuz müayinələrə əvvəlcədən yazılmaq lazımdır?',
              answer: 'Bəli, pulsuz müayinələrə də əvvəlcədən qəbula yazılmaq lazımdır.',
            },
          ].map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="font-semibold text-gray-800 text-sm mb-2">{faq.question}</h3>
              <p className="text-gray-600 text-sm">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}