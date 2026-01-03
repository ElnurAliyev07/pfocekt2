"use client";

import React from 'react'
import AuthLayout from "@/features/layouts/auth/AuthLayout";
import DefaultLayout from "@/features/layouts/main/MainLayout";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { SiteSettings } from "@/lib/types/core.type";
import DashboardLayout from '@/features/layouts/dashboard/DashboardLayout';
import { User } from "@/lib/types/user.type";


interface LayoutProviderProps {
  children: React.ReactNode
  siteSettings: SiteSettings
  user: User | null
}

export default function LayoutProvider({ children, siteSettings, user }: LayoutProviderProps) {
    const pathname = usePathname();
    const locale = useLocale();

    // Remove locale prefix from pathname for checking routes
    const pathnameWithoutLocale = pathname.replace(`/${locale}`, '');

    // Auth routes use AuthLayout
    if (["/login", "/register", "/otp", "/verify-otp", "/google", "/verified-otp", "/reset-request", "/reset-confirm", "/reset-verify-otp"].some(path => pathnameWithoutLocale.startsWith(path))) {
        return <AuthLayout siteSettings={siteSettings}>{children}</AuthLayout>;
    }   

    // Dashboard routes use DashboardLayout
    if (pathnameWithoutLocale.startsWith("/dashboard")) {
        return <DashboardLayout siteSettings={siteSettings}>{children}</DashboardLayout>;
    }

    // Reserve routes use DefaultLayout
    if (pathnameWithoutLocale.startsWith("")) {
        return <DefaultLayout siteSettings={siteSettings} user={user}>{children}</DefaultLayout>;
    }

    // All other routes just render children directly
    return (
        <>
            {children}
        </>
    );
}