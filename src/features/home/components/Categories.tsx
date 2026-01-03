import React from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiGrid } from 'react-icons/fi'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import { BlogCategoryWithPost } from '@/lib/types/home.type'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'

interface Props {
  categories: BlogCategoryWithPost[]
}

const Categories = ({ categories = [] }: Props) => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mb-8 md:mb-12"
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg md:text-xl font-bold text-gray-800 flex items-center">
          <FiGrid className="mr-2 text-blue-500" />
          Kateqoriyalar
        </h2>
      </div>

      <div className="relative">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1.15}
          centeredSlides={false}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ 
            clickable: true, 
            dynamicBullets: true
          }}
          className="overflow-visible !pb-10 [&_.swiper-pagination]:bottom-0 [&_.swiper-pagination-bullet-active]:!bg-blue-500"
          breakpoints={{
            480: { slidesPerView: 1.8 },
            768: { slidesPerView: 2.5 },
            1024: { slidesPerView: 3 },
          }}
        >  
          {categories.map(category => (
            <SwiperSlide key={category.id}>
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-[280px] overflow-hidden">
                <div className="flex items-center p-4 bg-gradient-to-r from-blue-600 to-blue-700">
                  <div className="h-10 w-10 mr-3 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                    <FiGrid size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{category.title}</h3>
                    <p className="text-xs text-blue-100">{category.blog_count} məqalə</p>
                  </div>
                </div>
                {
                  category.most_popular_blog && (
                
                <div className="relative flex-grow">
                  <Image
                    fill
                    src={category.most_popular_blog.image} 
                    alt={category.most_popular_blog.title} 
                    className="absolute inset-0 w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex flex-col justify-end">
                    <h4 className="font-medium text-sm text-white mb-3 line-clamp-2">
                      {category.most_popular_blog.title}
                    </h4>
                    <div className="flex justify-between items-center">
                      <Link href={`/blogs?category=${category.id}`}>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1.5 rounded-full font-medium flex items-center group transition-colors">
                          Kateqoriyaya keç
                          <FiArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </Link>
                      <Link href={`/blogs/${category.most_popular_blog.slug}`}>
                        <button className="text-xs text-white/80 hover:text-white bg-black/30 hover:bg-black/50 px-3 py-1.5 rounded-full transition-colors">
                          Məqaləni oxu →
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
                )
              }
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </motion.section>
  )
}

export default Categories