import ContactPage from "@/features/contact/ContactPage";
import { SupportedLocale } from "@/lib/utils/apiClient";

interface Props {
  params: Promise<{ locale: SupportedLocale }>;
}

export default async function Home({ params }: Props) {
  const { locale } = await params;

  return (
    <ContactPage />
  );
}
