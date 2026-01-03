"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FiArrowRight } from "react-icons/fi";
import { HomeSlider } from "@/lib/types/home.type";
import { Link } from "@/i18n/navigation";

interface Props {
  featuredPosts: HomeSlider[];
}

const Hero = ({ featuredPosts }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  if (videoRefs.current.length !== featuredPosts.length) {
    videoRefs.current = Array(featuredPosts.length).fill(null);
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-4 md:mb-8 lg:mb-12 overflow-hidden"
    >
      <div className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl">
        <Swiper
          modules={[Pagination, Autoplay, Navigation]}
          spaceBetween={0}
          slidesPerView={1}
          navigation={{
            enabled: true,
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
            el: ".swiper-pagination-custom",
            renderBullet: (index, className) => {
              return `<span class="${className} !w-1.5 !h-1.5 md:!w-2 md:!h-2 !bg-white !opacity-50 hover:!opacity-100 transition-all duration-300"></span>`;
            },
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="rounded-xl md:rounded-2xl overflow-hidden"
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.activeIndex);
            videoRefs.current.forEach((video) => {
              if (video) video.pause();
            });
            const currentVideo = videoRefs.current[swiper.activeIndex];
            if (currentVideo) currentVideo.play();
          }}
        >
          {featuredPosts.map((post, index) => (
            <SwiperSlide key={post.id}>
              <div className="flex flex-col md:relative w-full">
                {/* Media Container */}
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-video overflow-hidden group">
                  {/* Gradient Overlay - Desktop və Mobil */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent md:from-black/80 md:via-transparent z-10"></div>
                  
                  {/* Background Media */}
                  {post.video ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[index] = el;
                      }}
                      className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      src={post.video.video_file}
                      muted
                      loop
                      playsInline
                      autoPlay={index === 0}
                    />
                  ) : (
                    <div
                      className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700"
                      style={{ backgroundImage: `url(${getImageUrl(post)})` }}
                    ></div>
                  )}

                  {/* Content Overlay - Mobil və Desktop */}
                  {getDescription(post) && getTitle(post) && (
                    <div className="absolute inset-0 flex items-end z-20 p-4 sm:p-6 md:p-8 lg:p-12">
                      <div className="w-full max-w-2xl">
                        {/* Mobil: Badge */}
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: 0.2 }}
                          className="mb-2 md:mb-3"
                        >
                          <span className="inline-block bg-blue-600/90 backdrop-blur-sm text-white text-xs md:text-sm font-semibold px-3 py-1 rounded-full">
                            Seçilmişlər
                          </span>
                        </motion.div>

                        <motion.h2
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.3 }}
                          className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3 md:mb-4 leading-tight text-white line-clamp-2 drop-shadow-lg"
                        >
                          {getTitle(post)}
                        </motion.h2>
                        
                        {getDescription(post) && (
                          <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="text-xs sm:text-sm md:text-base text-white/95 mb-3 sm:mb-4 max-w-xl line-clamp-1 md:line-clamp-2 drop-shadow-md"
                          >
                            {getDescription(post)}
                          </motion.p>
                        )}
                        
                        {getDetailUrl(post) && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                          >
                            <Link href={getDetailUrl(post) || '/'}>
                              <button className="group bg-white hover:bg-blue-50 text-blue-600 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center shadow-lg hover:shadow-xl transform hover:scale-105">
                                Daha çox
                                <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">
                                  <FiArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                                </span>
                              </button>
                            </Link>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Progress Bar - Top Right */}
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4 md:top-6 md:right-6 z-30 flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1.5">
                    <div className="text-xs font-semibold text-white">
                      {activeIndex + 1}/{featuredPosts.length}
                    </div>
                    <div className="w-12 sm:w-16 h-1 bg-white/30 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white rounded-full transition-all duration-500"
                        style={{
                          width: `${
                            ((activeIndex + 1) / featuredPosts.length) * 100
                          }%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
          
          {/* Custom Navigation Buttons - Desktop Only */}
          <div className="swiper-button-prev-custom hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full items-center justify-center cursor-pointer hover:bg-white/30 transition-all duration-300">
  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
  </svg>
</div>

<div className="swiper-button-next-custom hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full items-center justify-center cursor-pointer hover:bg-white/30 transition-all duration-300">
  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
  </svg>
</div>

          
          {/* Pagination Dots - Hidden on Mobile */}
          <div className="swiper-pagination-custom hidden md:flex absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 gap-1.5"></div>
        </Swiper>
      </div>
    </motion.section>
  );
};

function getImageUrl(post: HomeSlider): string {
  switch (post.related_object) {
    case "campaign":
      return post.campaign?.image || "";
    case "blog":
      return post.blog?.image || "";
    case "news":
      return post.news?.image || "";
    case "video":
      return post.video?.thumbnail || "";
    case "custom":
      return post.image || "";
    default:
      return "";
  }
}

function getTitle(post: HomeSlider): string | null {
  switch (post.related_object) {
    case "campaign":
      return post.campaign?.title || "";
    case "blog":
      return post.blog?.title || "";
    case "news":
      return post.news?.title || "";
    case "video":
      return post.video?.title || "";
    case "custom":
      return post.title || "";
    default:
      return null;
  }
}

function getDescription(post: HomeSlider): string | null {
  switch (post.related_object) {
    case "campaign":
      return post.campaign?.description || post.description || "";
    case "blog":
      return post.blog?.short_description || post.description || "";
    case "news":
      return post.news?.short_description || post.description || "";
    case "video":
      return post.video?.short_description || post.description || "";
    case "custom":
      return post.description || "";
    default:
      return null;
  }
}

function getDetailUrl(post: HomeSlider): string | null {
  switch (post.related_object) {
    case "campaign":
      return `/campaigns/${post.campaign?.slug}`;
    case "blog":
      return `/blogs/${post.blog?.slug}`;
    case "news":
      return `/news/${post.news?.slug}`;
    case "video":
      return `/videos/${post.video?.slug}`;
    default:
      return null;
  }
}

export default Hero;