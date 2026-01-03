import { BlogPost } from "./blog.type";
import { Campaign } from "./campaign.type";
import { Doctor } from "./doctor.type";
import { News } from "./news.type";
import { Video } from "./video.type";

export interface HomeSlider {
  id: number;
  title: string | null;
  description: string | null;
  image: string | null;
  related_object: 'custom' | 'blog' | 'news' | 'campaign' | 'video';
  blog: {
    id: number;
    title: string;
    short_description: string;
    slug: string;
    image: string;
  } | null;
  news: {
    id: number;
    title: string;
    short_description: string;
    slug: string;
    image: string;
  } | null;
  campaign: {
    id: number;
    title: string;
    description: string;
    slug: string;
    image: string;
  } | null;
  video: {
    id: number;
    title: string;
    short_description: string;
    slug: string;
    thumbnail: string;
    video_file: string;
  } | null;
}

export interface BlogCategoryWithPost {
    id: number;
    title: string;
    blog_count: number;
    most_popular_blog: {
      id: number;
      title: string;
      short_description: string;
      slug: string;
      image: string;
    } | null;
  };

  export interface FAQ {
    id: number;
    question: string;
    answer: string;
  }

export interface Home {
  hero_sliders: HomeSlider[];
  latest_blogs: BlogPost[];
  latest_news: News[];
  latest_campaigns: Campaign[];
  featured_doctors: Doctor[];
  popular_blogs: BlogPost[];
  blog_categories: BlogCategoryWithPost[];
  latest_videos: Video[];
  faqs: FAQ[];
}
