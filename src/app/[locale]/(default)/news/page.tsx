import { SupportedLocale } from "@/lib/utils/apiClient";
    import {
    getNews,
    getMainNews,
    getNewsCategories,
    } from "@/lib/services/news.service";
import NewsPage from "@/features/news/NewsPage";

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

  const [news, mainNews, categories] = await Promise.all([
    getNews(locale, { page, page_size, search, category }),
    getMainNews(locale),
    getNewsCategories(locale),
  ]);
  const totalPages = Math.ceil(news.count / (Number(page_size) || 9));
  return (
    <NewsPage news={news.results} mainNews={mainNews} totalPages={totalPages} categories={categories} />
  );
}
