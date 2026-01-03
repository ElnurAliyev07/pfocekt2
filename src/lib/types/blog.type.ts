export interface BlogCategory {
  id: number;
  title: string;
  slug: string;
  color?: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  short_description: string;
  title: string;
  image: string;
  date: string;
  category: string;
  tags: {
    id: number;
    title: string;
  }[];
  doctor: {
    id: number;
    slug: string;
    full_name: string;
    avatar: string;
    profession: string;
    short_description: string | null;
  }
}

export interface BlogPostDetail {
  id: number;
  title: string;
  category: string;
  slug: string;
  short_description: string;
  description: string;
  date: string;
  image: string;
  view_count: number;
  created: string;
  updated: string;
  is_popular: boolean;
  is_featured: boolean;
  readingTime?: string;
  seo: {
    meta_title: string;
    meta_description: string;
    meta_keywords: string;
    og_title: string;
    og_description: string;
    og_image: string;
    canonical_url: string;
    no_index: boolean;
    no_follow: boolean;
  };
  other_blogs: BlogPost[];
  tags: {
    id: number;
    title: string;
  }[];
  doctor: {
    id: number;
    slug: string;
    full_name: string;
    avatar: string;
    profession: string;
    short_description: string | null;
    phone: string | null;
  } | null;
  next_blog: string | null;
  previous_blog: string | null;
}
