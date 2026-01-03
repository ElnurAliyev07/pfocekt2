import { SupportedLocale } from "@/lib/utils/apiClient";


import CampaignsPage from "@/features/campaigns/CampaignsPage";
import { getCampaigns, getMainCampaign,   } from "@/lib/services/campaign.service";
import { getCampaignCategories } from "@/lib/services/campaign.service";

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

  const [campaigns, categories, ] = await Promise.all([
    getCampaigns(locale, { page, page_size, search, category }),
    getCampaignCategories(locale),
  ]);
  let featuredCampaign = null;
  try {
    featuredCampaign = await getMainCampaign(locale);
  } catch (error) {
    featuredCampaign = null;
  }
  const totalPages = Math.ceil(campaigns.count / (Number(page_size) || 9));
  return (
    <CampaignsPage campaigns={campaigns.results} categories={categories} totalPages={totalPages} featuredCampaign={featuredCampaign} />
  );
}
