import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowRight, FiFileText, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Link } from '@/i18n/navigation'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import NewsCard from '@/features/common/NewsCard'
import { News as NewsType } from '@/lib/types/news.type'

interface Props {
  news: NewsType[]
}

const News = ({ news }: Props) => {
  const [isMobile, setIsMobile] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(1)

  // Handle responsive items per view
  useEffect(() => {
    const updateItemsPerView = () => {
      const width = window.innerWidth
      if (width >= 1536) {
        setItemsPerView(4)
      } else if (width >= 1024) {
        setItemsPerView(3)
      } else if (width >= 768) {
        setItemsPerView(2)
      } else {
        setItemsPerView(1)
      }
      setIsMobile(width < 1024)
    }

    updateItemsPerView()
    window.addEventListener('resize', updateItemsPerView)
    return () => window.removeEventListener('resize', updateItemsPerView)
  }, [])

  // Auto-advance slides
  useEffect(() => {
    if (news.length <= itemsPerView) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= news.length - itemsPerView ? 0 : prev + 1
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [news.length, itemsPerView, currentIndex])

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev >= news.length - itemsPerView ? 0 : prev + 1
    )
  }

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev <= 0 ? Math.max(0, news.length - itemsPerView) : prev - 1
    )
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-8 md:mb-12"
    >
      {/* Başlıq və naviqasiya */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg md:text-xl font-bold text-gray-800 flex items-center">
          <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3 text-green-600">
            <FiFileText />
          </span>
          Ən son xəbərlər
        </h2>
        <div className="flex items-center space-x-2">
          <Link
            href="/news"
            className="text-green-600 hover:text-green-800 text-sm font-medium transition-colors flex items-center group"
          >
            Bütün xəbərlər
            <FiArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
          {news.length > itemsPerView && !isMobile && (
            <div className="flex space-x-2">
              <button
                onClick={prevSlide}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                aria-label="Əvvəlki xəbərlər"
              >
                <FiChevronLeft size={18} />
              </button>
              <button
                onClick={nextSlide}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                aria-label="Növbəti xəbərlər"
              >
                <FiChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobil görünüş – Swiper ilə yarım slayd effektli */}
      {isMobile ? (
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1.15}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          className="overflow-visible !pb-10 
                     [&_.swiper-pagination]:bottom-0 
                     [&_.swiper-pagination-bullet-active]:!bg-green-500"
        >
          {news.map((item) => (
            <SwiperSlide key={item.id} className="pb-1">
              <NewsCard article={item} index={item.id} />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        /* Tablet & Desktop – Grid layout */
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5"
          >
            {news.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity:
                    index >= currentIndex && index < currentIndex + itemsPerView
                      ? 1
                      : 0.5,
                  y: 0,
                  scale:
                    index >= currentIndex && index < currentIndex + itemsPerView
                      ? 1
                      : 0.98,
                }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.02,
                  scale: { duration: 0.2 },
                }}
                className={`transition-all duration-300 ${
                  index >= currentIndex && index < currentIndex + itemsPerView
                    ? 'block opacity-100'
                    : 'hidden lg:block lg:opacity-50 lg:hover:opacity-70'
                }`}
              >
                <NewsCard article={item} index={index} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </motion.section>
  )
}

export default News