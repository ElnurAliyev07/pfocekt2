import { SupportedLocale } from '@/lib/utils/apiClient';
import api from '../utils/apiClient';
import { BlogCategory, BlogPost, BlogPostDetail } from '../types/blog.type';
import { PaginatedResponse } from '../types/response.type';



export const getBlogs = async (locale: SupportedLocale, 
  params?: {
      category?: string;
      page?: string;
      page_size?: string;
      search?: string;
    }
) => {
const response = await api.get<PaginatedResponse<BlogPost>>("/blogs/", {
  locale: locale,
  params: params,
});
return response;
};

export const getBlogBySlug = async (
  locale: SupportedLocale,
  slug: string
): Promise<BlogPostDetail | null> => {
  try {
    const response = await api.get<BlogPostDetail   >(`/blogs/${slug}/`, {
      locale
    });
    return response;
  } catch (error) {
    console.error(`Error fetching blog with slug ${slug}:`, error);
    return null;
  }
};

/**
 * Fetch featured blogs
 */
export const getFeaturedBlogs = async (
  locale: SupportedLocale
): Promise<BlogPost[]> => {
  try {
    const response = await api.get<BlogPost[]>('/blogs/featured/', {
      locale
    });
    return response;
  } catch (error) {
    console.error('Error fetching featured blogs:', error);
    return [];
  }
};

/**
 * Fetch blog categories
 */
export const getBlogCategories = async (
  locale: SupportedLocale
): Promise<BlogCategory[]> => {
  try {
    const response = await api.get<BlogCategory[]>('/blogs/categories/', {
      locale
    });
    
    // Add random colors to categories for UI purposes
    return response.map((category: BlogCategory) => ({
      ...category,
      color: getRandomColor()
    }));
  } catch (error) {
    console.error('Error fetching blog categories:', error);
    return [];
  }
};

// Helper to generate random colors for categories
const getRandomColor = (): string => {
  const colors = [
    '#4F46E5', // Indigo
    '#0EA5E9', // Sky
    '#10B981', // Emerald
    '#F59E0B', // Amber
    '#EF4444', // Red
    '#8B5CF6', // Violet
    '#EC4899', // Pink
    '#6366F1', // Indigo
    '#14B8A6', // Teal
    '#F97316', // Orange
    '#8B5CF6', // Violet
    '#06B6D4', // Cyan
  ];
  
  return colors[Math.floor(Math.random() * colors.length)];
};  