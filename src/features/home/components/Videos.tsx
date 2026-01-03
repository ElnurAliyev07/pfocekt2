import { motion } from 'framer-motion';
import { FiChevronRight, FiEye } from 'react-icons/fi';
import { Link } from '@/i18n/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Video } from '@/lib/types/video.type';
import { VideoCard } from '@/features/common/VideoCard';
import 'swiper/css';
import 'swiper/css/pagination';

interface Props {
    videos: Video[]
}

const Videos = ({ videos }: Props) => {
  // Dummy function to satisfy VideoCard props (not used anymore but kept for compatibility)
  const dummyOpenModal = () => {};

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="mb-8 md:mb-12"
    >
      <div className="flex justify-between items-center mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl font-bold flex items-center">
          <span className="bg-red-100 text-red-600 p-1.5 rounded-md mr-2">
            <FiEye size={18} />
          </span>
          Videolar
        </h2>
        <Link href="/videos" className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
          Hamısı <FiChevronRight className="ml-1" />
        </Link>
      </div>

      {/* Mobile Swiper */}
      <div className="block md:hidden">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={16}
          slidesPerView={1.15}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ 
            clickable: true,
            dynamicBullets: true
          }}
          className="pb-10 px-2"
        >
          {videos.map((video, index) => (
            <SwiperSlide key={video.id} className="h-auto">
              <div className="h-full">
                <VideoCard 
                  video={video} 
                  openModal={dummyOpenModal} 
                  delay={index * 0.1}
                  aspectRatio="4:5"
                  className="h-full"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop Carousel */}
      <div className="hidden md:block">
        <Swiper
          modules={[Pagination]}
          spaceBetween={24}
          slidesPerView={2}
          slidesPerGroup={2}
          pagination={{ 
            clickable: true,
            dynamicBullets: true
          }}
          breakpoints={{
            1280: {
              slidesPerView: 3,
              slidesPerGroup: 3,
              spaceBetween: 24
            },
            1024: {
              slidesPerView: 2.5,
              slidesPerGroup: 2,
              spaceBetween: 20
            },
            768: {
              slidesPerView: 2.2,
              slidesPerGroup: 2,
              spaceBetween: 16
            }
          }}
          className="pb-10 px-2"
        >
          {videos.map((video, index) => (
            <SwiperSlide key={video.id}>
              <VideoCard 
                video={video} 
                openModal={dummyOpenModal} 
                delay={index * 0.1}
                aspectRatio="16:9"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </motion.section>
  )
}

export default Videos