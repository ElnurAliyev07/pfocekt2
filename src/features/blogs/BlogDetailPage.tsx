'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiMessageCircle, FiShare2, FiBookmark, FiHeart, FiChevronLeft, FiChevronRight, FiArrowLeft, FiArrowRight, FiTag } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { BlogPostDetail } from '@/lib/types/blog.type';
import { Link } from '@/i18n/navigation';
import axios from 'axios';
import toast from 'react-hot-toast'; // For user notifications

export default function BlogDetailPage({ blog }: { blog: BlogPostDetail }) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(83);

  // Function to handle WhatsApp click and send POST request to backend
  const handleWhatsAppClick = async (blogId: number) => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/blogs/${blogId}/click/`,
        {},
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      toast.success('WhatsApp kliki qeydə alındı!');
      return true; // Allow WhatsApp link to open
    } catch (error: any) {
      if (error.response?.status === 429) {
        toast.error('Bu IP ilə qısa müddətdə təkrar klik edilə bilməz.');
      } else {
        toast.error('Klik qeydə alınarkən xəta baş verdi.');
      }
      return false; // Prevent WhatsApp link from opening on error
    }
  };

  // Function to render blog content
  const renderBlogContent = (content: string): React.ReactElement => {
    if (!content) {
      return React.createElement('div');
    }

    // Replace line breaks with <br> tags if they don't exist
    let processedContent = content;
    if (!processedContent.includes('<br>') && !processedContent.includes('<p>')) {
      processedContent = processedContent.replace(/\n/g, '<br>');
    }

    // Detect WhatsApp links and replace with custom section
    const whatsappRegex = /(https?:\/\/wa\.me\/[^\s]+)/g;
    processedContent = processedContent.replace(
      whatsappRegex,
      () => `
        <section class="mb-16 p-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-gray-200 shadow-sm">
          <div class="max-w-3xl mx-auto text-center">
            <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
              <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 16 16" class="text-2xl" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.185-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.88.326 1.184.426.304.102.629.097.862-.008.233-.11.552-.347.692-.662.14-.307.143-.671.1-.983-.043-.312-.182-.495-.379-.594z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-2">Həkimə sualınız var?</h3>
            <p class="text-gray-600 mb-6">Məqalə ilə bağlı suallarınız varsa, həkimimizə WhatsApp vasitəsilə yaza bilərsiniz.</p>
            ${
              blog.doctor?.phone
                ? `<a href="https://wa.me/${blog.doctor.phone}?text=Salam%2C%20tibbim.az%20sayt%C4%B1nda%20yay%C4%B1mlanan%20${encodeURIComponent(
                    blog.title
                  )}%20m%C9%99qal%C9%99si%20il%C9%99%20ba%C4%9Fl%C4%B1%20sual%C4%B1m%20var." 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    class="whatsapp-button inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 shadow-md hover:shadow-lg" 
                    aria-label="WhatsApp ilə əlaqə saxla"
                    data-blog-id="${blog.id}">
                    <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 16 16" class="text-xl" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.185-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.88.326 1.184.426.304.102.629.097.862-.008.233-.11.552-.347.692-.662.14-.307.143-.671.1-.983-.043-.312-.182-.495-.379-.594z"></path>
                    </svg>
                    <span>Həkimə yazın</span>
                  </a>`
                : `<p class="text-yellow-600">Həkimin əlaqə nömrəsi qeyd edilməyib.</p>`
            }
          </div>
        </section>
      `
    );

    return React.createElement('div', { dangerouslySetInnerHTML: { __html: processedContent } });
  };

  // Add event listener for WhatsApp buttons after content is rendered
  React.useEffect(() => {
    const buttons = document.querySelectorAll('.whatsapp-button');
    
    const handleWhatsAppButtonClick = async (e: Event) => {
      e.preventDefault();
      const button = e.currentTarget as HTMLElement;
      const blogId = button.getAttribute('data-blog-id');
      if (blogId) {
        const shouldOpenLink = await handleWhatsAppClick(Number(blogId));
        if (shouldOpenLink && button.getAttribute('href')) {
          window.open(button.getAttribute('href') || '', '_blank');
        }
      }
    };

    buttons.forEach((button) => {
      button.addEventListener('click', handleWhatsAppButtonClick);
    });

    // Cleanup event listeners
    return () => {
      buttons.forEach((button) => {
        button.removeEventListener('click', handleWhatsAppButtonClick);
      });
    };
  }, [handleWhatsAppClick]);

  // Function to render short description for related posts
  const renderShortDescription = (content: string): React.ReactElement => {
    if (!content) {
      return React.createElement('div');
    }

    // Clean HTML tags for preview display
    const cleanContent = content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    return React.createElement('p', { className: 'text-gray-600 text-sm line-clamp-2' }, cleanContent);
  };

  const handleLike = () => {
    if (isLiked) {
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
    }
    setIsLiked(!isLiked);
  };

  // Helper function to get category color
  const getCategoryColor = (category: string) => {
    const categories = {
      Sağlamlıq: '#10B981',
      Psixologiya: '#8B5CF6',
      Pediatriya: '#3B82F6',
      Kardiologiya: '#EF4444',
      Endokrinologiya: '#F59E0B',
      Ginekologiya: '#EC4899',
      'İnfeksion xəstəliklər': '#6366F1',
      Ortopediya: '#0EA5E9',
    };
    return categories[category as keyof typeof categories] || '#6B7280';
  };

  return (
    <div className="py-4">
      {/* Back Button */}
      <Link href="/blogs" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 transition-colors">
        <FiArrowLeft className="mr-2" />
        Bloqlar siyahısına qayıt
      </Link>

      {/* Blog Header */}
      <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-medium text-white"
            style={{ backgroundColor: getCategoryColor(blog.category) }}
          >
            {blog.category}
          </span>
          <span className="text-gray-500 flex items-center text-sm">
            <FiCalendar className="mr-1" size={14} />
            {blog.date}
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-6">{blog.title}</h1>
        {blog.doctor && (
          <div className="flex items-center mb-6">
            <img src={blog.doctor.avatar} alt={blog.doctor.full_name} className="w-12 h-12 rounded-full mr-4 object-cover" />
            <div>
              <h3 className="font-medium">{blog.doctor.full_name}</h3>
              <p className="text-sm text-gray-600">{blog.doctor.profession}</p>
            </div>
          </div>
        )}
      </motion.header>

      {/* Featured Image */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="mb-10">
        <div className="rounded-xl overflow-hidden h-80 md:h-96">
          <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        </div>
      </motion.div>

      {/* Social Sharing Sidebar */}
      <div className="relative">
        {/* Blog Content with WhatsApp Button Detection */}
        <motion.article
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-lg max-w-none mb-16 blog-content"
        >
          {renderBlogContent(blog.description.replace(/src="\/media\//g, `src="${process.env.NEXT_PUBLIC_API_BASE_URL}/media/`))}
        </motion.article>

        {/* Mobile Action Bar */}
        <div className="lg:hidden flex justify-between items-center border-t border-b border-gray-200 py-4 px-2 my-10">
          <div className="flex items-center space-x-4">
            <button className={`flex items-center space-x-1 ${isLiked ? 'text-red-500' : 'text-gray-500'}`} onClick={handleLike}>
              <FiHeart size={20} />
              <span className="text-sm">{likeCount}</span>
            </button>
            <button className="text-gray-500">
              <FiMessageCircle size={20} />
            </button>
          </div>
          <div className="flex items-center space-x-4">
            <button
              className={`text-gray-500 ${isBookmarked ? 'text-blue-600' : ''}`}
              onClick={() => setIsBookmarked(!isBookmarked)}
            >
              <FiBookmark size={20} />
            </button>
            <button
              className="text-gray-500"
              onClick={() => window.navigator.share?.({ title: blog.title, url: window.location.href })}
            >
              <FiShare2 size={20} />
            </button>
          </div>
        </div>

        {/* Tags */}
        <div className="mb-10">
          <h3 className="text-lg font-semibold mb-3 flex items-center">
            <FiTag className="mr-2 text-blue-500" />
            Teqlər
          </h3>
          <div className="flex flex-wrap gap-2">
            {blog.tags.map((tag, index) => (
              <Link
                key={index}
                href={`/blogs?tag=${tag.title}`}
                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 transition-colors"
              >
                {tag.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Comments */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="mb-10"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <span className="bg-gradient-to-r from-indigo-600 to-indigo-500 w-8 h-8 rounded-lg flex items-center justify-center mr-3 text-white">
              <FiMessageCircle />
            </span>
            Şərhlər
          </h2>

          <div className="mb-8">
            <form className="space-y-4">
              <textarea
                placeholder="Şərhinizi yazın..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                rows={4}
              ></textarea>
              <div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
                >
                  Şərh yazın
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-6">
            <p className="text-center text-gray-500 py-6">Hal-hazırda heç bir şərh yoxdur. İlk şərh yazan olun!</p>
          </div>
        </motion.section>

        {/* Related Posts */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mb-10"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-500 w-8 h-8 rounded-lg flex items-center justify-center mr-3 text-white">
              <FiBookmark />
            </span>
            Oxşar məqalələr
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blog.other_blogs.map((post, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                key={post.id}
                className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-lg transition-shadow"
              >
                <Link href={`/blogs/${post.slug}`} className="block relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-3 left-3">
                    <span
                      className="inline-block px-2.5 py-1 rounded-full text-xs font-medium text-white"
                      style={{ backgroundColor: getCategoryColor(post.category) }}
                    >
                      {post.category}
                    </span>
                  </div>
                </Link>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-2 text-xs text-gray-500">
                    <span className="flex items-center">
                      <FiCalendar className="mr-1" size={12} />
                      {post.date}
                    </span>
                  </div>
                  <Link href={`/blogs/${post.slug}`} className="block group-hover:text-blue-600 transition-colors">
                    <h3 className="font-bold line-clamp-2 mb-2">{post.title}</h3>
                  </Link>
                  {renderShortDescription(post.short_description)}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Navigation buttons */}
        <div className="flex justify-between mt-16 border-t border-gray-200 pt-8">
          {blog.previous_blog ? (
            <Link
              href={`/blogs/${blog.previous_blog}`}
              className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
            >
              <FiChevronLeft className="mr-2" />
              Əvvəlki məqalə
            </Link>
          ) : (
            <span className="inline-flex items-center text-gray-300 cursor-not-allowed">
              <FiChevronLeft className="mr-2" />
              Əvvəlki məqalə
            </span>
          )}

          {blog.next_blog ? (
            <Link
              href={`/blogs/${blog.next_blog}`}
              className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
            >
              Növbəti məqalə
              <FiChevronRight className="ml-2" />
            </Link>
          ) : (
            <span className="inline-flex items-center text-gray-300 cursor-not-allowed">
              Növbəti məqalə
              <FiChevronRight className="ml-2" />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}