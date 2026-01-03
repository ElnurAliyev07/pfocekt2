'use client';

import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { FiSearch, FiX, FiFilter, FiCalendar, FiBookOpen, FiArrowRight, FiUser } from "react-icons/fi";
import { BlogCategory, BlogPost } from '@/lib/types/blog.type';
import { BlogCard } from '@/features/common/BlogCard';
import { useSearchParams } from 'next/navigation';
import { Link, useRouter } from '@/i18n/navigation';
import Pagination from '@/components/ui/pagination/Pagination';

export interface BlogsPageProps {
  blogs: BlogPost[];
  categories: BlogCategory[];
  totalPages: number;
  featuredBlogs: BlogPost[];
}

export default function BlogsPage({ blogs, categories, totalPages, featuredBlogs }: BlogsPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // State for search and filtering
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('search') || '');
  const [activeCategory, setActiveCategory] = useState<string | null>(searchParams.get('category') || null);
  const [isSearchVisible, setIsSearchVisible] = useState<boolean>(false);
  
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
      router.replace(`/blogs?${params.toString()}`, { scroll: false });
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
    router.push(`/blogs?${params.toString()}`, { scroll: false });
  }

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    router.push(`/blogs?${params.toString()}`, { scroll: false });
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

  const getCategoryColor = (categoryId: string): string => {
    const foundCategory = categories.find(cat => cat.id.toString() === categoryId);
    return foundCategory?.color || '#6B7280';
  };

  // Display blogs based on filtering and search


  return (
    <div>
      <div className="flex items-center justify-between mb-4 relative">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600"
        >
          Bloqlar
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
          Bütün bloqlar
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
      
      {/* Featured Blogs - Only show when no filtering/search is active */}
      {featuredBlogs && featuredBlogs.length > 0 && !searchQuery && !activeCategory && (
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-500 w-8 h-8 rounded-lg flex items-center justify-center mr-3 text-white">
              <FiBookOpen />
            </span>
            Seçilmiş Məqalələr
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredBlogs.slice(0, 2).map((blog, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
                key={blog.id} 
                className="bg-white rounded-xl shadow-lg overflow-hidden group"
              >
                <Link href={`/blogs/${blog.slug}`} className="block relative h-64 overflow-hidden">
                  <img 
                    src={blog.image} 
                    alt={blog.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span 
                      className="inline-block px-3 py-1 rounded-full text-xs font-medium text-white mb-2"
                      style={{ backgroundColor: getCategoryColor(blog.category.toString()) }}
                    >
                      {blog.category}
                    </span>
                    <h3 className="text-xl font-bold text-white">{blog.title}</h3>
                  </div>
                </Link>
                
                <div className="p-6">
                  {blog.doctor && (
                    <div className="mb-3 flex items-center">
                      <div className="relative h-8 w-8 rounded-full overflow-hidden bg-blue-100 mr-2">
                        {blog.doctor.avatar ? (
                          <img
                            src={blog.doctor.avatar}
                            alt={blog.doctor.full_name}
                            className="object-cover w-full h-full"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full w-full text-blue-500">
                            <FiUser size={16} />
                          </div>
                        )}
                      </div>
                      <Link 
                        href={`/doctors/${blog.doctor.id}`}
                        className="text-sm text-gray-700 hover:text-blue-600 font-medium"
                      >
                        {blog.doctor.full_name}
                      </Link>
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center mb-3 text-sm text-gray-500">
                    <span className="flex items-center">
                      <FiCalendar className="mr-1.5" size={14} />
                      {blog.date}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-3">{blog.short_description}</p>
                  <Link 
                    href={`/blogs/${blog.slug}`}
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
                  >
                    Ətraflı oxu 
                    <FiArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}
      
      {/* All Blogs / Filtered Results */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mb-4"
      >
        {(searchQuery || activeCategory) && (
          <h2 className="text-xl font-bold mb-6">
            {searchQuery ? 'Axtarış Nəticələri' : 'Kateqoriya Bloqları'}
            <span className="text-sm font-normal text-gray-500 ml-2">
              ({blogs.length} məqalə)
            </span>
          </h2>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {blogs.map((blog, index) => (
            <BlogCard 
              key={blog.id} 
              post={blog} 
              delay={index * 0.05}
              categoryColor={getCategoryColor(blog.category.toString())}
              categoryName={blog.category}
            />
          ))}
          
          {blogs.length === 0 && (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 py-16 text-center">
              <div className="text-gray-400 text-5xl mb-4">
                <FiSearch className="mx-auto" />
              </div>
              <h3 className="text-xl font-bold mb-2">Heç bir məqalə tapılmadı</h3>
              <p className="text-gray-500">Axtarış parametrlərinizi dəyişdirməyə və ya bütün bloqları göstərməyə çalışın.</p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory(null);
                  const params = new URLSearchParams();
                  router.push(`/blogs?${params.toString()}`, { scroll: false });
                }}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Bütün bloqları göstər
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
    </div>
  );
}
