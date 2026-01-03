"use client";

import React, { ReactNode, useMemo } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { SiteSettings } from "@/lib/types/core.type";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import Loading from "@/components/common/Loading";
import Image from "next/image";
import { isImageUrl, isVideoUrl } from "@/lib/utils/mediaUtils";
import { User } from "@/lib/types/user.type";

interface MainLayoutProps {
  children: ReactNode;
  siteSettings: SiteSettings;
  user: User | null;
}

export default function MainLayout({ children, siteSettings, user }: MainLayoutProps) {
  const renderAd = useMemo(() => {
    return (file?: string, link?: string) => {
      if (!file) return null;

      const content = isImageUrl(file) ? (
        <Image
          src={file}
          alt="Reklam"
          width={220}
          height={600}
          className="w-[220px] h-[600px] object-cover rounded-lg shadow-md border border-gray-200 dark:border-gray-700"
        />
      ) : isVideoUrl(file) ? (
        <video
          src={file}
          autoPlay
          muted
          loop
          playsInline
          className="w-[220px] h-[600px] object-cover rounded-lg shadow-md border border-gray-200 dark:border-gray-700"
        />
      ) : null;

      return link ? (
        <a href={link} target="_blank" rel="noopener noreferrer" className="block">
          {content}
        </a>
      ) : (
        content
      );
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header siteSettings={siteSettings} user={user} />

      {/* Content + Reklamlar */}
      <div className="flex-1 w-full flex justify-center px-2 sm:px-4">
        <div className="flex w-full max-w-[90rem] gap-2 sm:gap-4">
          {/* Sol reklam - Gizli mobilde, göster büyük ekranlarda */}
          <aside className="hidden lg:flex lg:w-[120px] xl:w-[160px] 2xl:w-[200px] sticky top-[95px] self-start transition-all duration-300">
            <div className="w-full h-full flex items-center justify-center">
              {renderAd(
                siteSettings.left_layout_reklam?.file,
                siteSettings.left_layout_reklam?.link
              )}
            </div>
          </aside>

          {/* Ana məzmun - Tam genişlik mobilde, orta genişlik büyük ekranlarda */}
          <main className="flex-1 w-full max-w-full lg:max-w-[calc(100%-280px)] xl:max-w-[calc(100%-320px)] 2xl:max-w-[calc(100%-400px)] pt-18">
            {children}
          </main>

          {/* Sağ reklam - Gizli mobilde, göster büyük ekranlarda */}
          <aside className="hidden lg:flex lg:w-[120px] xl:w-[160px] 2xl:w-[200px] sticky top-[95px] self-start transition-all duration-300">
            <div className="w-full h-full flex items-center justify-center">
              {renderAd(
                siteSettings.right_layout_reklam?.file,
                siteSettings.right_layout_reklam?.link
              )}
            </div>
          </aside>
        </div>
      </div>

      <Footer siteSettings={siteSettings} />
      <Loading useGlobalState size="lg" />
      {siteSettings.whatsapp_number && (
        <WhatsAppButton phoneNumber={siteSettings.whatsapp_number} />
      )}
    </div>
  );
}