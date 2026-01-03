'use client';

import React, { useState, useEffect } from 'react';
import { FaPlay } from "react-icons/fa";
import { FiSearch, FiX, FiClock, FiCalendar, FiTag, FiFilter } from "react-icons/fi";
import { motion } from "framer-motion";
import { VideoCard } from '@/features/common/VideoCard';
import { Video, VideoCategory } from '@/lib/types/video.type';
import { useSearchParams } from 'next/navigation';
import { useRouter } from '@/i18n/navigation';
import Pagination from '@/components/ui/pagination/Pagination';
import VideoModal from '@/features/common/modals/VideoModal';

interface VideosPageProps {
  videos: Video[];
  categories: VideoCategory[];
  totalPages: number;
  featuredVideos: Video[];
}

export default function VideosPage({ videos, categories, totalPages, featuredVideos }: VideosPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // State for search and filtering
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('search') || '');
  const [activeCategory, setActiveCategory] = useState<string | null>(searchParams.get('category') || null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isSearchVisible, setIsSearchVisible] = useState<boolean>(false);
  
  const page = searchParams.get('page') || '1';
  
  // Video modal handlers
  const openModal = (video: Video) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
  };
  
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedVideo(null);
  };
  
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
      router.replace(`/videos?${params.toString()}`, { scroll: false });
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
    setActiveCategory(categoryId);
    router.push(`/videos?${params.toString()}`, { scroll: false });
  }

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    router.push(`/videos?${params.toString()}`, { scroll: false });
  }

  const clearSearch = () => {
    setSearchQuery('');
  }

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
          className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600"
        >
          Videolar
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
          onClick={() => setIsSearchVisible(!isSearchVisible)}
          className="md:hidden p-2 bg-gray-100 rounded-lg text-gray-600 hover:bg-gray-200 transition-colors"
          aria-label="Axtarış et"
        >
          {isSearchVisible ? <FiX size={18} /> : <FiSearch size={18} />}
        </button>
      </div>
      
      {/* Mobile Search Input */}
      {isSearchVisible && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative md:hidden mb-4"
        >
          <input
            type="text"
            placeholder="Axtar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-8 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 text-sm"
            autoFocus
          />
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <FiX size={16} />
            </button>
          )}
        </motion.div>
      )}
      
      {/* Video Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-wrap items-center gap-2 mb-4 overflow-x-auto pb-2 no-scrollbar"
      >
        <button 
          onClick={() => handleCategoryChange(null)}
          className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full transition-colors flex items-center gap-1.5 whitespace-nowrap text-sm ${
            !activeCategory 
              ? 'bg-blue-600 text-white font-medium shadow-sm' 
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}
        >
          <FiFilter className="text-lg" />
          Bütün videolar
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
      
      {/* Featured Videos - Only show when no filtering/search is active */}
      {featuredVideos && featuredVideos.length > 0 && !searchQuery && !activeCategory && (
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <span className="bg-gradient-to-r from-red-600 to-red-500 w-8 h-8 rounded-lg flex items-center justify-center mr-3 text-white">
              <FaPlay />
            </span>
            Əsas Videolar
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredVideos.slice(0, 2).map((video, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
                key={video.id} 
                className="bg-white rounded-xl shadow-lg overflow-hidden group"
              >
                <div 
                  className="relative h-72 overflow-hidden cursor-pointer"
                  onClick={() => openModal(video)}
                >
                  <img 
                    src={video.thumbnail} 
                    alt={video.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                      <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                        <FaPlay className="text-white ml-1" size={24} />
                      </div>
                    </div>
                  </div>
                  {video.duration && (
                    <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm text-white text-sm font-medium px-3 py-1 rounded-full flex items-center">
                      <FiClock className="mr-1.5" size={14} />
                      {video.duration}
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-center mb-3">
                    <span 
                      className="text-sm px-3 py-1 rounded-full font-medium"
                      style={{ 
                        backgroundColor: '#6B7280' + '20', 
                        color: '#6B7280' 
                      }}
                    >
                      {video.category_title || video.category}
                    </span>
                    <span className="text-sm text-gray-500 flex items-center">
                      <FiCalendar className="mr-1.5" size={14} />
                      {video.publish_date}
                    </span>
                  </div>
                  <h3 className="font-bold text-xl mb-3 group-hover:text-blue-600 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{video.short_description}</p>
                  <button
                    onClick={() => openModal(video)}
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
                  >
                    İzlə
                    <FaPlay className="ml-2" size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}
      
      {/* All Videos / Filtered Results */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mb-4"
      >
        {(searchQuery || activeCategory) && (
          <h2 className="text-xl font-bold mb-6">
            {searchQuery ? 'Axtarış Nəticələri' : 'Kateqoriya Videoları'}
            <span className="text-sm font-normal text-gray-500 ml-2">
              ({videos.length} video)
            </span>
          </h2>
        )}
        
        {!searchQuery && !activeCategory && (
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <span className="bg-gradient-to-r from-blue-600 to-blue-500 w-8 h-8 rounded-lg flex items-center justify-center mr-3 text-white">
              <FiTag />
            </span>
            Ən son videolar
          </h2>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {videos.map((video, index) => (
            <VideoCard 
              key={video.id} 
              video={video} 
              openModal={openModal} 
              delay={index * 0.05}
            />
          ))}
          
          {videos.length === 0 && (searchQuery || activeCategory) && (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 py-16 text-center">
              <div className="text-gray-400 text-5xl mb-4">
                <FiSearch className="mx-auto" />
              </div>
              <h3 className="text-xl font-bold mb-2">Heç bir video tapılmadı</h3>
              <p className="text-gray-500">Axtarış parametrlərinizi dəyişdirməyə və ya bütün videoları göstərməyə çalışın.</p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory(null);
                  const params = new URLSearchParams();
                  router.push(`/videos?${params.toString()}`, { scroll: false });
                }}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Bütün videoları göstər
              </button>
            </div>
          )}
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex justify-center mb-8"
      >
        <Pagination totalPages={totalPages} currentPage={Number(page)} onPageChange={handlePageChange} />
      </motion.div>
      
      {/* Video Modal */}
      <VideoModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        video={selectedVideo} 
      />
    </div>
  );
}

