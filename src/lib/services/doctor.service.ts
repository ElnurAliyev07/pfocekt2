import { SupportedLocale } from '@/lib/utils/apiClient';
import api from '../utils/apiClient';
import { Doctor, DoctorDetail } from '../types/doctor.type';

interface DoctorsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Doctor[];
}

interface DoctorParams {
  page?: string;
  page_size?: string;
  search?: string;
  profession?: string;
}

/**
 * Fetch doctors with optional filtering and pagination
 */
export const getDoctors = async (
  locale: SupportedLocale,
  params: DoctorParams = {}
): Promise<DoctorsResponse> => {
  try {
    // Filter out undefined values
    const filteredParams: Record<string, string | string[]> = {};
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        filteredParams[key] = value;
      }
    });

    const response = await api.get<DoctorsResponse>('/doctors/', {
      locale,
      params: filteredParams
    });

    return response;
  } catch (error) {
    console.error('Error fetching doctors:', error);
    return {
      count: 0,
      next: null,
      previous: null,
      results: [],
    };
  }
};

/**
 * Fetch a single doctor by slug
 */
export const getDoctorBySlug = async (
  locale: SupportedLocale,
  slug: string
): Promise<DoctorDetail | null> => {
  try {
    const response = await api.get<DoctorDetail>(`/doctors/${slug}/`, {
      locale
    });
    return response;
  } catch (error) {
    console.error(`Error fetching doctor with slug ${slug}:`, error);
    return null;
  }
};

/**
 * Fetch featured doctors
 */
export const getFeaturedDoctors = async (
  locale: SupportedLocale
): Promise<Doctor[]> => {
  try {
    const response = await api.get<Doctor[]>('/doctors/featured/', {
      locale
    });
    return response;
  } catch (error) {
    console.error('Error fetching featured doctors:', error);
    return [];
  }
};

/**
 * Fetch doctor professions (specialties)
 */
export const getDoctorProfessions = async (
  locale: SupportedLocale
): Promise<{id: number, name: string, color?: string}[]> => {
  try {
    const response = await api.get<{id: number, name: string}[]>('/doctors/professions/', {
      locale
    });
    
    // Add random colors to professions for UI purposes
    return response.map(profession => ({
      ...profession,
      color: getRandomColor()
    }));
  } catch (error) {
    console.error('Error fetching doctor professions:', error);
    return [];
  }
};

// Helper to generate random colors for professions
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
