'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiTag, FiShare2, FiFacebook, FiTwitter, FiLinkedin, FiLink, FiArrowRight } from 'react-icons/fi';
import Link from 'next/link';
import Image from 'next/image';
import { News } from '@/lib/types/news.type';


interface Props {
  news: News;
}

export default function NewsDetailPage({ news }: Props) {

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = news.title;
    
    let shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto">
        {/* Article Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Link 
              href="/news"
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              <FiArrowRight className="mr-2 rotate-180" />
              Xəbərlərə qayıt
            </Link>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{news.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-gray-600">
            <div className="flex items-center">
              <FiCalendar className="mr-2" />
              {news.date}
            </div>
            <div className="flex items-center">
              <FiTag className="mr-2" />
              {news.category}
            </div>
          </div>
        </motion.div>
        
        {/* Featured Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative h-[400px] rounded-2xl overflow-hidden mb-8"
        >
          <Image
            src={news.image}
            alt={news.title}
            fill
            className="object-cover"
          />
        </motion.div>
        
        {/* Article Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="prose prose-lg max-w-none mb-12"
        >
          <p className="text-xl text-gray-600 mb-8">{news.short_description}</p>
             
          <div
            dangerouslySetInnerHTML={{
              __html: news.description.replace(
                /src="\/media\//g,
                `src="${process.env.NEXT_PUBLIC_API_BASE_URL}/media/`
              )
            }}
          />
        </motion.div>
        
        {/* Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {news.tags.map((tag, index) => (
            <span 
              key={index}
              className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm"
            >
              {tag.title}
            </span>
          ))}
        </motion.div>
        
        {/* Social Share */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-gray-200 pt-8"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold flex items-center">
              <FiShare2 className="mr-2" />
              Paylaş
            </h3>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleShare('facebook')}
                className="text-blue-600 hover:text-blue-800 transition-colors"
                aria-label="Facebook-da paylaş"
              >
                <FiFacebook size={24} />
              </button>
              
              <button
                onClick={() => handleShare('twitter')}
                className="text-blue-400 hover:text-blue-600 transition-colors"
                aria-label="Twitter-də paylaş"
              >
                <FiTwitter size={24} />
              </button>
              
              <button
                onClick={() => handleShare('linkedin')}
                className="text-blue-700 hover:text-blue-900 transition-colors"
                aria-label="LinkedIn-də paylaş"
              >
                <FiLinkedin size={24} />
              </button>
              
              <button
                onClick={() => handleShare('copy')}
                className="text-gray-600 hover:text-gray-800 transition-colors"
                aria-label="Linki kopyala"
              >
                <FiLink size={24} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}