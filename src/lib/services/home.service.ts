import { SupportedLocale } from "../utils/apiClient";

import api from "../utils/apiClient";

import { Home } from "../types/home.type";

const DEFAULT_OPTIONS = { revalidate: 1};


export const getHome = async (locale: SupportedLocale) => {
    const response = await api.get<Home>("/home/", {
      locale: locale,
      ...DEFAULT_OPTIONS,
    });
    return response;
  };