import api, { SupportedLocale } from "../utils/apiClient";
import {
  Campaign,
  CampaignCategory,
  CampaignDetail,
} from "../types/campaign.type";
import { PaginatedResponse } from "../types/response.type";

const DEFAULT_OPTIONS = { revalidate: 1 };

export const getMainCampaign = async (locale: SupportedLocale) => {
  const response = await api.get<Campaign>(`/campaigns/main/`, {
    locale: locale,
    ...DEFAULT_OPTIONS,
  });
  return response;
};

export const getCampaigns = async (
  locale: SupportedLocale,
  params?: {
    category?: string;
    page?: string;
    page_size?: string;
    search?: string;
  }
) => {
  const response = await api.get<PaginatedResponse<Campaign>>("/campaigns/", {
    locale: locale,
    params: params,
  });
  return response;
};

export const getCampaignCategories = async (locale: SupportedLocale) => {
  const response = await api.get<CampaignCategory[]>("/campaigns/categories/", {
    locale: locale,
    ...DEFAULT_OPTIONS,
  });
  return response;
};

export const getCampaignBySlug = async (
  locale: SupportedLocale,
  slug: string
) => {
  const response = await api.get<CampaignDetail>(`/campaigns/${slug}/`, {
    locale: locale,
    ...DEFAULT_OPTIONS,
  });
  return response;
};
