import { SupportedLocale } from "@/lib/utils/apiClient";
import { getBlogBySlug } from "@/lib/services/blog.service";
import BlogDetailPage from "@/features/blogs/BlogDetailPage";
import { notFound } from "next/navigation";
interface Props {
  params: Promise<{ locale: SupportedLocale; slug: string }>;
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;

  const [blog] = await Promise.all([getBlogBySlug(locale, slug)]);

  if (!blog) {
    return notFound();
  }

  return <BlogDetailPage blog={blog} />;
}
