export interface Video {
  id: number;
  title: string;
  slug: string;
  thumbnail: string;
  short_description: string;
  category: number;
  category_title: string;
  doctor: {
    id: number;
    slug: string;
    full_name: string;
    avatar: string;
    profession: string;
    short_description: string;
  };
  source_type: string;
  youtube_id: string | null;
  youtube_embed_url: string | null;
  youtube_iframe: string | null;
  video_file: string | null;
  is_featured: boolean;
  is_popular: boolean;
  view_count: number;
  duration: number | null;
  publish_date: string;
}

export interface VideoCategory {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string;
}
