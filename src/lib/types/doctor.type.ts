import { BlogPost } from "./blog.type";
import { Video } from "./video.type";
export interface Doctor {
  id: number;
  slug: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  profession: number;
  experience: number;
  location: string | null;
  short_description: string | null;
  profession_name: string;
  avatar: string;
  rating: number | null;
  total_reviews: number;
  price: number | null;
}

export interface DoctorDetail {
  id: number;
  slug: string;
  first_name: string;
  last_name: string;
  profession: {
    id: number;
    name: string;
    slug: string;
  };
  experience: number;
  current_works: {
    id: number;
    organization: string;
    position: string;
    location: string;
    start_year: number;
    finish_year: number | null;
    is_current: boolean;
    description: string;
  }[];
  services: {
    id: number;
    title: string;
    description: string;
    icon: string;
    slug: string;
  }[];
  avatar: string;
  total_reviews: number;
  phone: string;
  email: string;
  location: string | null;
  price: number | null;
  rating: number | null | string;
  bio: string | null;
  short_description: string | null;
  experiences: {
    id: number;
    organization: string;
    position: string;
    location: string;
    start_year: number;
    finish_year: number | null;
    is_current: boolean;
    description: string;
  }[];
  educations: {
    id: number;
    institution: string;
    degree: string;
    field_of_study: string;
    location: string;
    start_year: number;
    finish_year: number | null;
  }[];
  work_days: {
    id: number;
    day: number;
    day_display: string;
    start_time: string;
    end_time: string;
    is_available: boolean;
  }[];
  comments: {
    id: number;
    user: number;
    user_name: string;
    user_full_name: string;
    user_avatar: string;
    rating: number;
    comment: string;
    date: string;
    is_approved: boolean;
  }[];
  blogs: BlogPost[];
  videos: Video[];
  languages: {
    id: number;
    title: string;
  }[];
  specializations: {
    id: number;
    title: string;
  }[];
}