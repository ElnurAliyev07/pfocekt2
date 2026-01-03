import api, { SupportedLocale } from "../utils/apiClient";
import { Video, VideoCategory } from "../types/video.type";
import { PaginatedResponse } from "../types/response.type";

const DEFAULT_OPTIONS = { revalidate: 100};

export const getVideos = async (locale: SupportedLocale, 
    params?: {
        category?: string;
        page?: string;
        page_size?: string;
        search?: string;
      }
) => {
  const response = await api.get<PaginatedResponse<Video>>("/videos/", {
    locale: locale,
    params: params,
  });
  return response;
};

export const getVideoCategories = async (locale: SupportedLocale) => {
  const response = await api.get<VideoCategory[]>("/videos/categories/", {
    locale: locale,
    ...DEFAULT_OPTIONS,
  });
  return response;
};


export const getVideoBySlug = async (locale: SupportedLocale, slug: string) => {
  const response = await api.get<Video>(`/videos/${slug}/`, {
    locale: locale,
    ...DEFAULT_OPTIONS,
  });
  return response;
};  

export const getFeaturedVideos = async (locale: SupportedLocale) => {
  const response = await api.get<Video[]>("/videos/featured/", {
    locale: locale,
    ...DEFAULT_OPTIONS,
  });
  return response;
};