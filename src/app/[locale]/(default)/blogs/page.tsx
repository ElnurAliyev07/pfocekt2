import { SupportedLocale } from "@/lib/utils/apiClient";
    import {
  getBlogs,
  getFeaturedBlogs,
  getBlogCategories,
} from "@/lib/services/blog.service";
import BlogsPage from "@/features/blogs/BlogsPage";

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

  const [blogs, featuredBlogs, categories] = await Promise.all([
    getBlogs(locale, { page, page_size, search, category }),
    getFeaturedBlogs(locale),
    getBlogCategories(locale),
  ]);
  
  const totalPages = Math.ceil(blogs.count / (Number(page_size) || 9));
  
  return (
    <BlogsPage blogs={blogs.results} featuredBlogs={featuredBlogs} totalPages={totalPages} categories={categories} />
  );
}
