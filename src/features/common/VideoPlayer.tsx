'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiPause, FiVolume2, FiVolumeX, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import Image from 'next/image';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  aspectRatio: '4:5' | '16:9' | '9:16';
  autoPlay?: boolean;
  loop?: boolean;
  controls?: boolean;
  className?: string;
  onClick?: () => void;
}

const VideoPlayer = ({
  src,
  poster,
  aspectRatio = '4:5',
  autoPlay = false,
  loop = true,
  controls = false,
  className = '',
  onClick,
}: VideoPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Clean and fix malformed YouTube URLs
  const cleanYouTubeUrl = (input: string): string => {
    let url = input.trim();
    // Fix double ? to & (common malformation)
    url = url.replace(/\?([^?]*)\?/, '?$1&');
    // If malformed embed with inner URL, extract inner URL
    if (url.includes('/embed/')) {
      const match = url.match(/\/embed\/(https?:\/\/[^?\s]+)/);
      if (match) {
        return match[1];
      }
    }
    return url;
  };

  const processedSrc = cleanYouTubeUrl(src);

  // Detect if the source is a YouTube URL (broader check on processed)
  const isYouTube = typeof processedSrc === 'string' && (processedSrc.includes('youtube.com') || processedSrc.includes('youtu.be'));

  // Extract YouTube video ID using improved regex
  const getYouTubeId = (url: string): string | null => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const youTubeId = isYouTube ? getYouTubeId(processedSrc) : null;

  // If it's YouTube but invalid ID, set error
  useEffect(() => {
    if (isYouTube && !youTubeId) {
      console.error('Invalid YouTube URL:', src);
      setError('Invalid YouTube URL. Please check the link.');
    } else {
      setError(null);
    }
  }, [src, isYouTube, youTubeId]);

  // Build an autoplay-capable YouTube embed URL with preserved original params
  const getYouTubeEmbedSrc = (url: string, autoplay: boolean): string => {
    if (!youTubeId) return '';
    const base = `https://www.youtube.com/embed/${youTubeId}`;
    try {
      const urlObj = new URL(url);
      const params = new URLSearchParams(urlObj.search);
      params.set('playsinline', '1');
      params.set('rel', '0');
      params.set('modestbranding', '1');
      if (autoplay) {
        params.set('autoplay', '1');
        params.set('mute', '1');
      }
      return `${base}?${params.toString()}`;
    } catch (e) {
      // Fallback to base embed if URL parsing fails
      console.warn('Failed to parse URL params, using base embed:', e);
      const params = new URLSearchParams();
      params.set('playsinline', '1');
      params.set('rel', '0');
      params.set('modestbranding', '1');
      if (autoplay) {
        params.set('autoplay', '1');
        params.set('mute', '1');
      }
      return `${base}?${params.toString()}`;
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(error => {
          console.error('Error playing video:', error);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleVideoClick = () => {
    if (onClick) {
      onClick();
    } else {
      togglePlay();
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const { currentTime, duration } = videoRef.current;
      setCurrentTime(currentTime);
      setDuration(duration || 0);
      if (!isSeeking) {
        setProgress(duration ? (currentTime / duration) * 100 : 0);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handleVideoError = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    console.error('Video load error:', e);
    setError('Unsupported video format or invalid source.');
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || !videoRef?.current) return;
    
    const rect = progressBarRef.current.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const newTime = pos * duration;
    
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
    setProgress(pos * 100);
  };

  const handleSeekStart = () => {
    setIsSeeking(true);
  };

  const handleSeekEnd = () => {
    setIsSeeking(false);
  };

  // Handle keyboard events
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isHovered) return;
      
      switch (e.key.toLowerCase()) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay();
          break;
        case 'm':
          e.preventDefault();
          toggleMute();
          break;
        case 'f':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'arrowleft':
        case 'j':
          e.preventDefault();
          if (videoRef.current) videoRef.current.currentTime -= 5;
          break;
        case 'arrowright':
        case 'l':
          e.preventDefault();
          if (videoRef.current) videoRef.current.currentTime += 5;
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isHovered, isPlaying, isMuted]);

  // Handle fullscreen change
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Set aspect ratio
  const aspectRatioClasses = {
    '4:5': 'aspect-[4/5]',
    '16:9': 'aspect-video',
    '9:16': 'aspect-[9/16]',
  } as const;

  const aspectClass = aspectRatioClasses[aspectRatio] || 'aspect-video';

  if (error) {
    return (
      <div className={`relative w-full h-full ${aspectClass} flex items-center justify-center bg-gray-900 ${className}`}>
        <p className="text-white text-center px-4">{error}</p>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden ${className || ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onDoubleClick={toggleFullscreen}
    >
      {/* Video or YouTube Iframe */}
      {isYouTube ? (
        <div className={`w-full h-full ${aspectClass} relative`}>
          {youTubeId ? (
            <iframe
              src={getYouTubeEmbedSrc(processedSrc, autoPlay)}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              title="YouTube video player"
            />
          ) : (
            <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-gray-900">
              <p className="text-white text-center px-4">Loading YouTube video...</p>
            </div>
          )}
        </div>
      ) : (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          className={`w-full h-full ${aspectClass} object-cover`}
          onClick={handleVideoClick}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onError={handleVideoError}
          loop={loop}
          playsInline
          preload="metadata"
          autoPlay={autoPlay}
          muted={isMuted}
          controls={false}
        />
      )}

      {/* Custom Controls */}
      {controls && !isYouTube && (
        <div className="absolute inset-0 flex items-center justify-center">
          {!isPlaying && (
            <button
              onClick={togglePlay}
              className="p-3 bg-black/50 rounded-full text-white hover:bg-black/70 transition-all z-20"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <FiPause size={24} /> : <FiPlay size={24} className="ml-1" />}
            </button>
          )}
        </div>
      )}

      {/* Bottom Controls */}
      {controls && isHovered && !isYouTube && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 z-10">
          <div className="flex items-center space-x-2">
            <button
              onClick={togglePlay}
              className="text-white hover:text-gray-300 transition-colors p-1"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <FiPause size={16} /> : <FiPlay size={16} className="ml-0.5" />}
            </button>
            
            <button
              onClick={toggleMute}
              className="text-white hover:text-gray-300 transition-colors p-1"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <FiVolumeX size={16} /> : <FiVolume2 size={16} />}
            </button>
            
            <div 
              ref={progressBarRef}
              className="flex-1 h-1.5 bg-white/30 rounded-full overflow-hidden cursor-pointer"
              onClick={handleSeek}
              onMouseDown={handleSeekStart}
              onMouseUp={handleSeekEnd}
              onMouseMove={(e) => isSeeking && handleSeek(e)}
              onMouseLeave={handleSeekEnd}
            >
              <div 
                className="h-full bg-red-500 transition-all duration-200 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            
            <div className="text-white text-xs font-medium whitespace-nowrap px-2">
              {`${Math.floor(currentTime / 60).toString().padStart(2, '0')}:${Math.floor(currentTime % 60).toString().padStart(2, '0')} / ${Math.floor(duration / 60).toString().padStart(2, '0')}:${Math.floor(duration % 60).toString().padStart(2, '0')}`}
            </div>
            
            <button
              onClick={toggleFullscreen}
              className="text-white hover:text-gray-300 transition-colors p-1"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? <FiMinimize2 size={14} /> : <FiMaximize2 size={14} />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;