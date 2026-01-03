import { SupportedLocale } from "@/lib/utils/apiClient";
import { getNewsBySlug } from "@/lib/services/news.service";
import NewsDetailPage from "@/features/news/NewsDetailPage";

interface Props {
  params: Promise<{ locale: SupportedLocale; slug: string }>;
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;

  const [news] = await Promise.all([getNewsBySlug(locale, slug)]);
  return <NewsDetailPage news={news} />;
}
