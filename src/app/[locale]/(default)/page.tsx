import HomePage from "@/features/home/HomePage";
import { getHome } from "@/lib/services/home.service";
import { SupportedLocale } from "@/lib/utils/apiClient";

interface Props {
  params: Promise<{ locale: SupportedLocale }>;
}

export default async function Home({ params }: Props) {
  const { locale } = await params;

  // You can fetch data here for the homepage if needed
  const home = await getHome(locale);

  return (
    <HomePage home={home} />
  );
}
