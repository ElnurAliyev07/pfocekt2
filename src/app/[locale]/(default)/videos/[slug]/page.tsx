import { notFound } from 'next/navigation';
import { getVideoBySlug } from '@/lib/services/video.service';
import { Metadata, ResolvingMetadata } from 'next';
import VideoDetails from '@/features/videos/VideoDetail';
import { SupportedLocale } from '@/lib/utils/apiClient';

interface Props {
  params: Promise<{ locale: SupportedLocale; slug: string }>;
}

export async function generateMetadata(
  { params }: Props,
): Promise<Metadata> {
  const { locale, slug } = await params;
  const video = await getVideoBySlug(locale as SupportedLocale, slug).catch(() => null);

  if (!video) {
    return {
      title: 'Video tapılmadı',
    };
  }

  return {
    title: video.title,
    description: video.short_description || '',
    openGraph: {
      title: video.title,
      description: video.short_description || '',
      images: video.thumbnail ? [video.thumbnail] : [],
    },
  };
}

export default async function VideoPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const video = await getVideoBySlug(locale as SupportedLocale, slug).catch(() => null);

  if (!video) {
    notFound();
  }

  return <VideoDetails video={video} />;
}
