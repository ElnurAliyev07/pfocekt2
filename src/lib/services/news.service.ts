import api, { SupportedLocale } from "../utils/apiClient";
import { News, NewsCategory } from "../types/news.type";
import { PaginatedResponse } from "../types/response.type";


const DEFAULT_OPTIONS = { revalidate: 100};

export const getMainNews = async (
  locale: SupportedLocale
) => {
  const response = await api.get<News>(`/news/main/`, {
    locale: locale,
    ...DEFAULT_OPTIONS,
  });
  return response;
};

export const getNews = async (locale: SupportedLocale, 
    params?: {
        category?: string;
        page?: string;
        page_size?: string;
        search?: string;
      }
) => {
  const response = await api.get<PaginatedResponse<News>>("/news/", {
    locale: locale,
    params: params,
  });
  return response;
};

export const getNewsCategories = async (locale: SupportedLocale) => {
  const response = await api.get<NewsCategory[]>("/news/categories/", {
    locale: locale,
    ...DEFAULT_OPTIONS,
  });
  return response;
};


export const getNewsBySlug = async (locale: SupportedLocale, slug: string) => {
  const response = await api.get<News>(`/news/${slug}/`, {
    locale: locale,
    ...DEFAULT_OPTIONS,
  });
  return response;
};  