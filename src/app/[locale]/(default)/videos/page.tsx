import { SupportedLocale } from "@/lib/utils/apiClient";
import VideosPage from "@/features/videos/VideosPage";
import { getVideos, getFeaturedVideos, getVideoCategories } from "@/lib/services/video.service";
interface Props {
  params: Promise<{ locale: SupportedLocale }>;
  searchParams: Promise<{
    categories: string[];
    page: string;
    page_size: string;  
    search: string;
    category: string;
  }>;
}

export default async function Page({ params, searchParams }: Props) {
  const { locale } = await params;  
  const { page, page_size, search, category } = await searchParams;

  const [videos, featuredVideos, categories] = await Promise.all([
    getVideos(locale, { page, page_size, search, category }),
    getFeaturedVideos(locale),
    getVideoCategories(locale),
  ]);
  
  const totalPages = Math.ceil(videos.count / (Number(page_size) || 9));
    
  return (
    <VideosPage videos={videos.results} categories={categories} totalPages={totalPages} featuredVideos={featuredVideos} />
  );
}
