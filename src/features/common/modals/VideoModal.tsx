import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiClock, FiUser } from 'react-icons/fi';
import { Video } from '@/lib/types/video.type';
import { useEffect, useRef, useState } from 'react';
import VideoPlayer from '../VideoPlayer';
import Link from 'next/link';
import Image from 'next/image';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  video: Video | null;
}

const VideoModal = ({ isOpen, onClose, video }: VideoModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '16:9'>('16:9');

  // Determine the video source URL based on available properties
  const getVideoSource = (): string => {
    if (!video) return '';
    
    // Check for YouTube embed URL
    if (video.youtube_embed_url) {
      return video.youtube_embed_url.startsWith('http') 
        ? video.youtube_embed_url 
        : `https:${video.youtube_embed_url}`;
    } 
    // Check for YouTube ID
    if (video.youtube_id) {
      return `https://www.youtube.com/embed/${video.youtube_id}`;
    }
    // Check for video file
    if (video.video_file) {
      return video.video_file;
    }
    
    return '';
  };

  // Format duration from seconds to MM:SS
  const formatDuration = (seconds: number | null): string => {
    if (!seconds) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Toggle between 9:16 and 16:9 aspect ratios
  const toggleAspectRatio = () => {
    setAspectRatio((prev: '9:16' | '16:9') => prev === '16:9' ? '9:16' : '16:9');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      setIsMounted(true);
    } else {
      // Add a small delay before unmounting to allow the exit animation to complete
      const timer = setTimeout(() => {
        setIsMounted(false);
      }, 300);
      return () => clearTimeout(timer);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Reset aspect ratio when video changes
  useEffect(() => {
    if (video) {
      setAspectRatio('16:9');
    }
  }, [video]);

  if (!isMounted || !video) return null;

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div 
          key="video-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md overflow-y-auto"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="relative w-full max-w-5xl max-h-[90vh] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            ref={modalRef}
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 bg-black/70 text-white rounded-full hover:bg-black/90 transition-all duration-200 backdrop-blur-sm shadow-lg"
              aria-label="Bağla"
            >
              <FiX size={24} />
            </motion.button>

            {/* Video Container */}
            <div className="relative w-full bg-black">
              <div className={`mx-auto transition-all duration-300 ${aspectRatio === '16:9' ? 'max-w-5xl' : 'max-w-md'}`}>
                <VideoPlayer
                  src={getVideoSource()}
                  poster={video.thumbnail}
                  aspectRatio={aspectRatio}
                  autoPlay={true}
                  loop={false}
                  controls={true}
                  className="w-full h-full"
                />
              </div>
              
              {/* Aspect Ratio Toggle */}
              <motion.div 
                className="absolute bottom-4 right-4 z-10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleAspectRatio}
                  className="px-3 py-1.5 bg-black/70 text-white text-sm font-medium rounded-full hover:bg-black/90 transition-all duration-200 flex items-center gap-1.5 backdrop-blur-sm shadow-lg"
                  aria-label="Nisbəti dəyiş"
                >
                  <span className="text-xs">{aspectRatio === '16:9' ? '9:16' : '16:9'}</span>
                </motion.button>
              </motion.div>
            </div>

            {/* Video Info */}
            <div className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3 leading-tight">
                {video.title}
              </h2>
              
              <div className="flex flex-wrap items-center text-gray-600 dark:text-gray-300 text-sm md:text-base mb-6 gap-4 md:gap-6">
                {video.doctor && (
                  <div className="flex items-center group">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700 mr-3 border-2 border-white dark:border-gray-800 shadow-sm group-hover:border-blue-500 transition-colors">
                      {video.doctor.avatar ? (
                        <img
                          src={video.doctor.avatar}
                          alt={video.doctor.full_name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-blue-100 dark:bg-blue-900/50">
                          <FiUser className="text-blue-500 dark:text-blue-400" size={18} />
                        </div>
                      )}
                    </div>
                    <span className="font-medium text-gray-700 dark:text-gray-200">{video.doctor.full_name}</span>
                  </div>
                )}
                
                {video.duration && (
                  <div className="flex items-center bg-gray-100 dark:bg-gray-800/50 px-3 py-1.5 rounded-full">
                    <FiClock className="mr-1.5 text-blue-500" size={14} />
                    <span className="text-gray-700 dark:text-gray-300">{formatDuration(video.duration)}</span>
                  </div>
                )}
                
                {video.publish_date && (
                  <div className="text-gray-500 dark:text-gray-400">
                    {new Date(video.publish_date).toLocaleDateString('az-AZ', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                )}
              </div>

              {video.short_description && (
                <div className="prose prose-sm sm:prose dark:prose-invert max-w-none mb-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{video.short_description}</p>
                </div>
              )}

              {video.category_title && (
                <div className="flex flex-wrap gap-2">
                  <motion.span
                    key={video.category}
                    whileHover={{ y: -2 }}
                    className="inline-block bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs px-3 py-1.5 rounded-full font-medium border border-blue-100 dark:border-blue-900/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                  >
                    {video.category_title}
                  </motion.span>
                </div>
              )}

              {video.view_count && (
                <div className="flex flex-wrap justify-between items-center mt-6 pt-4 border-t border-gray-200 gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {video.is_featured && (
                      <span className="px-3 py-1 bg-amber-100 text-amber-700 text-sm rounded-full">
                        Seçilmiş
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">
                      {video.view_count.toLocaleString()} baxış
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (typeof window !== 'undefined' && navigator.share) {
                          navigator.share({
                            title: video.title,
                            text: video.short_description || '',
                            url: window.location.href,
                          }).catch(console.error);
                        } else if (typeof window !== 'undefined' && navigator.clipboard) {
                          navigator.clipboard.writeText(window.location.href).then(() => {
                            alert('Link kopyalandı!');
                          }).catch(console.error);
                        }
                      }}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
                    >
                      Paylaş
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VideoModal;