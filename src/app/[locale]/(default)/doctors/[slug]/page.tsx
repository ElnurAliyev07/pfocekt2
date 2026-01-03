import { SupportedLocale } from "@/lib/utils/apiClient";
import { getDoctorBySlug } from "@/lib/services/doctor.service";
import DoctorDetailPage from "@/features/doctors/DoctorDetailPage";
import { notFound } from "next/navigation";
interface Props {
  params: Promise<{ locale: SupportedLocale; slug: string }>;
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;

  const [doctor] = await Promise.all([getDoctorBySlug(locale, slug)]);
  if (!doctor) {
    return notFound();
  }
  return <DoctorDetailPage doctor={doctor} />;
}
