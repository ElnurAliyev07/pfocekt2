"use client";

import React, { useEffect, useState } from 'react';
import { Video } from '@/lib/types/video.type';
import Image from 'next/image';
import { FiCalendar, FiClock, FiEye, FiArrowLeft, FiYoutube } from 'react-icons/fi';
import Link from 'next/link';
import VideoPlayer from '@/features/common/VideoPlayer';

interface VideoDetailProps {
  video: Video;
}

const VideoDetail: React.FC<VideoDetailProps> = ({ video }) => {
  const [videoSource, setVideoSource] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
    
    // Determine the video source URL based on available properties
    let source: string | null = null;

    // Check for YouTube embed URL
    if (video.youtube_embed_url) {
      source = video.youtube_embed_url.startsWith('http') 
        ? video.youtube_embed_url 
        : `https:${video.youtube_embed_url}`;
    } 
    // Check for YouTube ID
    else if (video.youtube_id) {
      source = `https://www.youtube.com/embed/${video.youtube_id}?autoplay=1&rel=0`;
    }
    // Check for iframe content
    else if (video.youtube_iframe) {
      const srcMatch = video.youtube_iframe.match(/src=["']([^"']+)["']/);
      if (srcMatch && srcMatch[1]) {
        const src = srcMatch[1];
        source = src.startsWith('//') 
          ? `https:${src}`
          : src.startsWith('/') 
            ? `https://www.youtube.com${src}`
            : src;
      }
    }
    // For direct video files
    else if (video.video_file) {
      source = video.video_file.startsWith('http')
        ? video.video_file
        : `${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'}${video.video_file.startsWith('/') ? '' : '/'}${video.video_file}`;
    }

    setVideoSource(source);
  }, [video]);

  const renderVideoPlaceholder = () => (
    <div className="w-full h-full flex flex-col items-center justify-center text-white p-4 text-center bg-gray-900">
      <FiYoutube className="text-4xl mb-3 text-red-600" />
      <p className="text-lg font-medium mb-2">Video yüklənmədi</p>
      <p className="text-sm text-gray-300">Bu video mövcud deyil və ya yüklənə bilmir.</p>
      {video.thumbnail && (
        <div className="mt-4 relative w-full h-40">
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            className="object-contain"
            priority
          />
        </div>
      )}
    </div>
  );

  const renderLoading = () => (
    <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
      <div className="animate-pulse text-gray-500">
        <div className="flex items-center justify-center">
          <FiYoutube className="text-4xl" />
        </div>
        <p className="mt-2">Video yüklənir...</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link 
          href="/videos" 
          className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
        >
          Videolar siyahısına qayıt
        </Link>
      </div>
      
      <article className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="relative w-full bg-black" style={{ aspectRatio: '16/9' }}>
          {isClient ? (
            videoSource ? (
              <VideoPlayer
                src={videoSource}
                poster={video.thumbnail}
                aspectRatio="16:9"
                autoPlay={false}
                loop={false}
                controls
                className="absolute inset-0 w-full h-full"
              />
            ) : (
              renderVideoPlaceholder()
            )
          ) : (
            renderLoading()
          )}
        </div>
        
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
            <div className="flex items-center">
              <FiCalendar className="mr-1" />
              <span>{video.publish_date || 'Tarix yoxdur'}</span>
            </div>
            <div className="flex items-center">
              <FiEye className="mr-1" />
              <span>{video.view_count || 0} baxış</span>
            </div>
            {video.duration && (
              <div className="flex items-center">
                <FiClock className="mr-1" />
                <span>{video.duration}</span>
              </div>
            )}
          </div>
          
          <h1 className="text-2xl font-bold mb-4">{video.title}</h1>
          
          {video.short_description && (
            <div className="prose max-w-none">
              <p>{video.short_description}</p>
            </div>
          )}

          {video.doctor && (
            <div className="mt-6 pt-6 border-t border-gray-100">
              <h3 className="text-lg font-semibold mb-3">Həkim haqqında</h3>
              <div className="flex items-center">
                <div className="relative h-12 w-12 rounded-full overflow-hidden bg-blue-50 mr-3">
                  {video.doctor.avatar ? (
                    <Image
                      src={video.doctor.avatar}
                      alt={video.doctor.full_name}
                      width={48}
                      height={48}
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-blue-100 flex items-center justify-center text-blue-600">
                      {video.doctor.full_name.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-medium">{video.doctor.full_name}</h4>
                  {video.doctor.profession && (
                    <p className="text-sm text-gray-600">{video.doctor.profession}</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
};

export default VideoDetail;