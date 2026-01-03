import { SupportedLocale } from "@/lib/utils/apiClient";

import DoctorsPage from "@/features/doctors/DoctorsPage";
import { getDoctors } from "@/lib/services/doctor.service";
import { getDoctorProfessions } from "@/lib/services/doctor.service";

interface Props {
  params: Promise<{ locale: SupportedLocale }>;
  searchParams: Promise<{
    categories: string[];
    page: string;
    page_size: string;  
    search: string;
    profession: string;
  }>;
}

export default async function Page({ params, searchParams }: Props) {
  const { locale } = await params;  
  const { page, page_size, search, profession } = await searchParams;

  const [doctors, professions] = await Promise.all([
    getDoctors(locale, { page, page_size, search, profession }),
    getDoctorProfessions(locale),
  ]);
  const totalPages = Math.ceil(doctors.count / (Number(page_size) || 9));
  return (
    <DoctorsPage doctors={doctors.results} professions={professions} totalPages={totalPages} />
  );
}
