import { SupportedLocale } from "@/lib/utils/apiClient";
import { notFound } from "next/navigation";
import CampaignDetailPage from "@/features/campaigns/CampaignDetailPage";
import { getCampaignBySlug } from "@/lib/services/campaign.service";
interface Props {
  params: Promise<{ locale: SupportedLocale; slug: string }>;
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;

  const [campaign] = await Promise.all([getCampaignBySlug(locale, slug)]);

  if (!campaign) {
    return notFound();
  }

  return <CampaignDetailPage campaign={campaign} />;
}
