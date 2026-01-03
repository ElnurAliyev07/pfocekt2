'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useAuthStore from '@/lib/store/useAuthStore';
import Link from 'next/link';
import Image from 'next/image';

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

// News categories
const categories = [
  { id: 'all', name: 'All News' },
  { id: 'health', name: 'Health' },
  { id: 'research', name: 'Research' },
  { id: 'technology', name: 'Technology' },
  { id: 'events', name: 'Events' },
  { id: 'tips', name: 'Tips' }
];

// Mock news data
const newsList = [
  {
    id: 1,
    title: 'New Research Shows Promise in Cancer Treatment',
    excerpt: 'Recent studies reveal a breakthrough approach in cancer treatment with targeted immunotherapy.',
    image: 'https://placehold.co/600x400/png',
    author: 'Dr. Sarah Johnson',
    date: '2023-08-15',
    category: 'research',
    readTime: '5 min',
    featured: true
  },
  {
    id: 2,
    title: 'Advancements in Telemedicine Post-Pandemic',
    excerpt: 'How virtual healthcare is evolving and becoming a permanent fixture in modern medicine.',
    image: 'https://placehold.co/600x400/png',
    author: 'Dr. Michael Chen',
    date: '2023-08-12',
    category: 'technology',
    readTime: '4 min'
  },
  {
    id: 3,
    title: 'Tips for Maintaining Heart Health',
    excerpt: 'Cardiologists share key lifestyle changes to improve cardiovascular health.',
    image: 'https://placehold.co/600x400/png',
    author: 'Dr. Emily Brooks',
    date: '2023-08-10',
    category: 'tips',
    readTime: '3 min'
  },
  {
    id: 4,
    title: 'Annual Medical Conference Highlights',
    excerpt: 'Summary of key presentations and innovations from this year\'s international medical conference.',
    image: 'https://placehold.co/600x400/png',
    author: 'Medical Association',
    date: '2023-08-08',
    category: 'events',
    readTime: '6 min'
  },
  {
    id: 5,
    title: 'Understanding Mental Health in 2023',
    excerpt: 'New perspectives on mental health diagnosis and treatment approaches.',
    image: 'https://placehold.co/600x400/png',
    author: 'Dr. Robert Williams',
    date: '2023-08-05',
    category: 'health',
    readTime: '5 min'
  },
  {
    id: 6,
    title: 'COVID-19: Long-term Effects and Research',
    excerpt: 'Ongoing studies examining the long-term impacts of COVID-19 on various body systems.',
    image: 'https://placehold.co/600x400/png',
    author: 'Dr. Lisa Patel',
    date: '2023-08-02',
    category: 'research',
    readTime: '7 min'
  }
];

const NewsPage = () => {
  const { user } = useAuthStore();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobile, setIsMobile] = useState(false);
  
  // Check if the device is mobile
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    
    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);
  
  // Filter news based on category and search term
  const filteredNews = newsList.filter(news => {
    const matchesCategory = selectedCategory === 'all' || news.category === selectedCategory;
    const matchesSearch = news.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          news.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  
  // Get featured news article
  const featuredArticle = newsList.find(news => news.featured);
  
  return (
    <div className="p-4 sm:p-6 md:p-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-bold text-gray-900">Medical News</h1>
        <p className="text-sm text-gray-600">Stay updated with the latest medical news and research</p>
      </motion.div>
      
      {/* Category Filter - Scrollable on mobile */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
      >
        <div className="flex space-x-2 whitespace-nowrap">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category.id 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </motion.div>
      
      {/* Search Bar - Only shown on desktop */}
      {!isMobile && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="mb-6"
        >
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="search"
              className="block w-full p-2.5 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Search medical news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </motion.div>
      )}
      
      {/* Featured Article - Only show if one exists */}
      {featuredArticle && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="mb-6"
        >
          <Link href={`/news/${featuredArticle.id}`} className="block group">
            <div className="relative rounded-xl overflow-hidden aspect-[16/9] sm:aspect-[21/9]">
              <Image 
                src={featuredArticle.image} 
                alt={featuredArticle.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4 sm:p-6">
                <span className="text-xs font-medium text-blue-300 mb-1">{featuredArticle.category.toUpperCase()} • {featuredArticle.readTime}</span>
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">{featuredArticle.title}</h2>
                <p className="text-sm text-gray-300 mb-2 line-clamp-2">{featuredArticle.excerpt}</p>
                <div className="flex items-center">
                  <div className="h-7 w-7 rounded-full bg-gray-300 mr-2"></div>
                  <span className="text-xs text-white">{featuredArticle.author} • {new Date(featuredArticle.date).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      )}
      
      {/* News Grid - Compact on mobile, more spaced on desktop */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
      >
        {filteredNews.map(article => (
          <motion.div 
            key={article.id} 
            variants={item}
            className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-200"
          >
            <Link href={`/news/${article.id}`} className="block">
              <div className="relative aspect-[16/10]">
                <Image 
                  src={article.image} 
                  alt={article.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
                <div className="absolute top-2 left-2">
                  <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-600/90 text-white">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                  <span>{new Date(article.date).toLocaleDateString()}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1.5 line-clamp-2">{article.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{article.excerpt}</p>
                <div className="mt-3 pt-2 border-t border-gray-100 flex items-center">
                  <div className="h-6 w-6 rounded-full bg-gray-200 mr-2"></div>
                  <span className="text-xs text-gray-600">{article.author}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
      
      {/* Empty State */}
      {filteredNews.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-10 text-center"
        >
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m0 16v1m-9-9h1m16 0h1m-2.947-7.053l-.708.708M5.22 5.22l-.708.708m12.796 12.796l-.708.708M5.22 18.016l-.708-.708M17.012 4.93l.708-.708" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No results found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search or filter to find what you're looking for.
          </p>
          <div className="mt-6">
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchTerm('');
              }}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Reset filters
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default NewsPage;
