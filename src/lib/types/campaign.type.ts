
export interface CampaignCategory {
  id: number;
  name: string;
  slug: string;
}

export interface Campaign {
  id: number;
  slug: string;
  title: string;
  description: string;
  doctor: {
    id: number;
    slug: string;
    full_name: string;
    avatar: string | null;
    profession: string;
    short_description: string | null;
  };
  category: string;
  discount_type: string;
  discount_value: number;
  original_price: number;
  discounted_price: number;
  savings: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
  is_expired: boolean;
  image: string | null;
  featured: boolean;
}

export interface CampaignDetail {
  id: number;
  slug: string;
  title: string;
  description: string;
  doctor: {
    id: number;
    slug: string;
    full_name: string;
    avatar: string;
    profession: string;
    short_description: string;
  };
  category: string;
  discount_type: string;
  discount_value: number;
  original_price: number;
  discounted_price: number;
  savings: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
  is_expired: boolean;
  image: string;
  featured: boolean;
  created_at: string;
  updated_at: string;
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
  other_campaigns: Campaign[];
  }