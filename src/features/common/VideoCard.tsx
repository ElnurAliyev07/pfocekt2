// Video Card Component
import { motion } from "framer-motion";
import { FiClock, FiUser, FiCalendar, FiMaximize2 } from "react-icons/fi";
import { Video } from "@/lib/types/video.type";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import VideoPlayer from "./VideoPlayer";
import { useState, useRef } from "react";

interface VideoCardProps {
  video: Video;
  openModal: (video: Video) => void;
  delay?: number;
  aspectRatio?: '4:5' | '16:9';
  className?: string;
}

export const VideoCard = ({ 
  video, 
  openModal, 
  delay = 0, 
  aspectRatio = '4:5',
  className = '' 
}: VideoCardProps) => {
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      videoContainerRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Determine the video source URL based on available properties
  const getVideoSource = (): string => {
    if (video.video_file) return video.video_file;
    if (video.youtube_embed_url) return video.youtube_embed_url;
    if (video.youtube_id) return `https://www.youtube.com/embed/${video.youtube_id}`;
    return '';
  };

  // Format duration from seconds to MM:SS
  const formatDuration = (seconds: number | null): string => {
    if (!seconds) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate aspect ratio class
  const aspectRatioClass = aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[4/5]';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`bg-white rounded-xl shadow-lg overflow-hidden group flex flex-col h-full ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`relative w-full ${aspectRatioClass} bg-black`} ref={videoContainerRef}>
        <div className="absolute inset-0 w-full h-full">
          <VideoPlayer
            src={getVideoSource()}
            poster={video.thumbnail}
            aspectRatio={aspectRatio}
            autoPlay={false}
            loop={false}
            controls={true}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="absolute bottom-3 right-3 flex items-center space-x-2 z-10">
          <div className="bg-black/70 text-white text-xs font-medium px-2 py-1 rounded-full flex items-center">
            <FiClock className="mr-1" size={12} />
            {formatDuration(video.duration)}
          </div>
          
          <button 
            onClick={(e) => {
              e.stopPropagation();
              toggleFullscreen();
            }}
            className="bg-black/70 hover:bg-black/80 text-white p-2 rounded-full transition-colors"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          >
            <FiMaximize2 size={16} />
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <Link 
          href={`/videos/${video.slug}`}
          className="block font-semibold text-gray-900 hover:text-blue-600 line-clamp-2 mb-2 transition-colors"
        >
          {video.title}
        </Link>
        
        {video.doctor && (
          <div className="flex items-center text-sm text-gray-600">
            <div className="relative h-7 w-7 rounded-full overflow-hidden bg-blue-100 mr-2">
              {video.doctor.avatar ? (
                <Image
                  src={video.doctor.avatar}
                  alt={video.doctor.full_name}
                  width={28}
                  height={28}
                  className="object-cover"
                  />
                ) : (
                  <FiUser className="absolute inset-0 m-auto text-blue-500" size={16} />
                )}
              </div>
              <Link 
                href={`/doctors/${video.doctor.slug}`}
                className="text-xs text-gray-700 hover:text-blue-600 font-medium"
              >
                {video.doctor.full_name}
              </Link>
            </div>
          )}

          <div className="flex justify-between items-center mb-2">
            <span className="text-xs bg-blue-50 text-blue-600 font-medium px-2 py-0.5 rounded-full">
              {video.category_title}
            </span>
            <span className="text-xs text-gray-500 flex items-center">
              <FiCalendar className="mr-1" size={12} />
              {video.publish_date}
            </span>
          </div>
          <Link href={`/videos/${video.slug}`} className="block">
            <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">{video.title}</h3>
          </Link>
          
        </div>
      </motion.div>
    );
  }; 