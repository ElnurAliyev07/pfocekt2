import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowRight, FiBookOpen, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { BlogCard } from '@/features/common/BlogCard'
import { BlogPost } from '@/lib/types/blog.type'

interface Props {
  latestPosts: BlogPost[]
}

const LatestPosts = ({ latestPosts }: Props) => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-8 md:mb-12"
    >
      {/* Başlıq */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg md:text-xl font-bold text-gray-800 flex items-center">
          <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 text-blue-600">
            <FiBookOpen />
          </span>
          Ən son məqalələr
        </h2>

        <Link
          href="/blogs"
          className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors flex items-center group"
        >
          Hamısına bax
          <FiArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* ✅ Mobil görünüş – yarım slayd effektli Swiper */}
      {isMobile ? (
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1.15}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{
            clickable: true,
            dynamicBullets: true
          }}
          className="overflow-visible !pb-10 
                     [&_.swiper-pagination]:bottom-0 
                     [&_.swiper-pagination-bullet-active]:!bg-blue-500"
        >
          {latestPosts.map((post) => (
            <SwiperSlide key={post.id} className="pb-1">
              <BlogCard categoryColor={post.category} post={post} />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        /* ✅ Tablet & Desktop – əvvəlki grid layout */
        <AnimatePresence mode="wait">
          <motion.div
            key="desktop-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5"
          >
            {latestPosts.map((post) => (
              <BlogCard key={post.id} categoryColor={post.category} post={post} />
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </motion.section>
  )
}

export default LatestPosts
