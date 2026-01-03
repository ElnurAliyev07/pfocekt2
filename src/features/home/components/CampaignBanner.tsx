'use client';

import { FiArrowRight, FiClock, FiTag } from 'react-icons/fi';
import { Campaign } from '@/lib/types/campaign.type';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { formatDateTime } from '@/lib/utils/timeUtils';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface CampaignBannerProps {
  campaigns: Campaign[];
}

const CampaignBanner = ({ campaigns }: CampaignBannerProps) => {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (campaigns.length <= 1 || isHovered) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % campaigns.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [campaigns.length, isHovered]);
  
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };
  
  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      setCurrentSlide((prev) => (prev + 1) % campaigns.length);
    }
    
    if (touchEndX.current - touchStartX.current > 50) {
      setCurrentSlide((prev) => (prev - 1 + campaigns.length) % campaigns.length);
    }
  };

  if (campaigns.length === 0) return null;

  const currentCampaign = campaigns[currentSlide];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative w-full overflow-hidden mb-4 md:mb-8"
    >
      <div 
        className="relative w-full min-h-[240px] sm:min-h-[280px] md:min-h-[320px] lg:min-h-[360px] rounded-xl md:rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg md:shadow-2xl"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {/* Background Image with Enhanced Overlay */}
            <div className="absolute inset-0">
              <Image
                src={currentCampaign.image || '/images/campaigns/default.jpg'}
                alt={currentCampaign.title}
                fill
                className="object-cover"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
                priority
              />
              {/* Multi-layer Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-purple-900/30"></div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Content Container */}
        <div className="relative h-full flex items-end z-10 p-3 sm:p-4 md:p-5">
          <div className="w-full max-w-6xl mx-auto mb-6 sm:mb-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/95 backdrop-blur-md p-3 sm:p-4 md:p-5 rounded-xl shadow-xl border border-white/20"
            >
              {/* Header Section */}
              <div className="flex flex-wrap items-start justify-between gap-2 mb-2 sm:mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  {currentCampaign.discount_type === 'percentage' && (
                    <motion.span
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.3 }}
                      className="inline-flex items-center gap-1 bg-gradient-to-r from-red-600 to-pink-600 text-white text-xs sm:text-sm font-bold px-3 py-1.5 rounded-full shadow-lg"
                    >
                      <FiTag className="w-3 h-3" />
                      {currentCampaign.discount_value}% Endirim
                    </motion.span>
                  )}
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 }}
                    className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full"
                  >
                    Kampaniya
                  </motion.span>
                </div>
                
                {/* Slide Counter */}
                {campaigns.length > 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full"
                  >
                    <span className="text-xs font-semibold text-gray-700">
                      {currentSlide + 1}/{campaigns.length}
                    </span>
                  </motion.div>
                )}
              </div>
              
              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 line-clamp-2 leading-tight"
              >
                {currentCampaign.title}
              </motion.h2>
              
              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-xs text-gray-600 mb-2 sm:mb-3 line-clamp-2 leading-relaxed"
              >
                {currentCampaign.description}
              </motion.p>
              
              {/* Info Pills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 mb-3 sm:mb-4"
              >
                <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg">
                  <FiClock className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-medium">
                    {formatDateTime(currentCampaign.end_date)}
                  </span>
                </div>
                
                {currentCampaign.discounted_price > 0 ? (
                  <div className="flex items-center gap-2 bg-gradient-to-r from-red-50 to-pink-50 px-3 py-1.5 rounded-lg">
                    <span className="line-through text-gray-500 text-xs sm:text-sm">
                      {currentCampaign.original_price} ₼
                    </span>
                    <span className="text-red-600 font-bold text-sm sm:text-base">
                      {currentCampaign.discounted_price} ₼
                    </span>
                  </div>
                ) : (
                  <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-lg shadow-sm">
                    Pulsuz
                  </span>
                )}
              </motion.div>
              
              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="flex flex-col gap-2 sm:flex-row sm:gap-3"
              >
                <div className="flex gap-2 sm:gap-3 sm:flex-1">
                  <button
                    onClick={() => router.push(`/campaigns/${currentCampaign.slug}`)}
                    className="group flex-1 sm:flex-initial bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg text-xs font-medium transition-all duration-300 flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    Ətraflı məlumat
                    <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                  
                  {currentCampaign.doctor?.slug && (
                    <button
                      onClick={() => router.push(`/doctors/${currentCampaign.doctor.slug}`)}
                      className="flex-1 sm:flex-initial border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg text-xs font-medium transition-all duration-300 transform hover:scale-105"
                    >
                      Həkimə bax
                    </button>
                  )}
                </div>
                
                <button
                  onClick={() => router.push('/campaigns')}
                  className="w-full sm:w-auto sm:ml-auto border border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg text-xs font-medium transition-all duration-300 flex items-center justify-center gap-1.5"
                >
                  Hamısına bax
                  <FiArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>


        {/* Dots Indicator */}
        {campaigns.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="absolute bottom-[0] sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20 bg-black/30 backdrop-blur-sm px-2.5 py-1.5 rounded-full"
          >
            {campaigns.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-white w-6 sm:w-8' 
                    : 'bg-white/50 hover:bg-white/70 w-1.5 sm:w-2'
                }`}
                aria-label={`Kampaniya ${index + 1}`}
              />
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default CampaignBanner;