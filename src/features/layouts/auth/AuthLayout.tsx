'use client';

import React, { ReactNode } from 'react';
import { SiteSettings } from '@/lib/types/core.type';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import { usePathname } from '@/i18n/navigation';

interface AuthLayoutProps {
  children: ReactNode;
  siteSettings: SiteSettings;
}

export default function AuthLayout({ children, siteSettings }: AuthLayoutProps) {
  const pathname = usePathname();
  
  // Determine if we're on login or register page
  const isLoginPage = pathname.includes('/login');
  const isRegisterPage = pathname.includes('/register');
  
  // Page titles
  const pageTitle = isLoginPage ? 'Giriş' : 'Qeydiyyat';

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left side - branding and informational content */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-r from-blue-700 to-indigo-800 text-white p-8 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 to-indigo-900/30 z-0"></div>
        
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <div 
              key={i} 
              className="absolute rounded-full bg-white" 
              style={{
                width: `${Math.random() * 300 + 50}px`,
                height: `${Math.random() * 300 + 50}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5
              }}
            />
          ))}
        </div>
        
        <div className="relative z-10">
          {/* Logo and site name */}
          <Link href="/" className="flex items-center mb-12">
            <div className="relative w-10 h-10 mr-3">
              <Image 
                src={siteSettings?.logo || "/logo.svg"} 
                alt={siteSettings?.site_name || "Tibbim"}
                fill
                className="object-contain"
              />
            </div>
            <span className="text-2xl font-bold">{siteSettings?.site_name || "Tibbim"}</span>
          </Link>
          
          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold mb-6">
              {isLoginPage ? 'Tibbi xidmətlərə çatmaq üçün giriş edin' : 'Tibbi xidmətlərə qoşulun'}
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              {isLoginPage
                ? 'Hesabınıza daxil olun və ən yaxşı tibbi xidmətlərə çatın.'
                : 'Hesab yaradaraq, xüsusi tibbi xidmətlərə, həkim məsləhətlərinə və bir çox başqa özəlliklərə çıxışınız olacaq.'}
            </p>
            
            {isRegisterPage && (
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8">
                <h3 className="text-xl font-semibold mb-3">Qeydiyyatdan keçmək üçün:</h3>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <span className="w-6 h-6 flex items-center justify-center bg-blue-500 text-white rounded-full mr-3 text-sm font-bold">1</span>
                    Hesab növünüzü seçin - Xəstə və ya Həkim
                  </li>
                  <li className="flex items-center">
                    <span className="w-6 h-6 flex items-center justify-center bg-blue-500 text-white rounded-full mr-3 text-sm font-bold">2</span>
                    Şəxsi məlumatlarınızı doldurun
                  </li>
                  <li className="flex items-center">
                    <span className="w-6 h-6 flex items-center justify-center bg-blue-500 text-white rounded-full mr-3 text-sm font-bold">3</span>
                    Təsdiq e-poçtu gəldikdən sonra hesabınızı aktivləşdirin
                  </li>
                </ul>
              </div>
            )}
          </motion.div>
        </div>
        
        {/* Footer */}
        <div className="relative z-10 text-sm text-blue-200">
          <p>&copy; {new Date().getFullYear()} {siteSettings?.site_name || "Tibbim"}. Bütün hüquqlar qorunur.</p>
        </div>
      </div>
      
      {/* Right side - form content */}
      <div className="w-full lg:w-1/2 p-6 flex flex-col">
        <div className="flex-1 flex flex-col max-w-md mx-auto w-full justify-center">
          {/* Mobile logo and back button */}
          <div className="lg:hidden flex items-center justify-between mb-8">
            <Link href="/" className="flex items-center">
              <div className="relative w-8 h-8 mr-2">
                <Image 
                  src={siteSettings?.logo || "/logo.svg"} 
                  alt={siteSettings?.site_name || "Tibbim"}
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold">{siteSettings?.site_name || "Tibbim"}</span>
            </Link>
            
            <Link href="/" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <FiArrowLeft size={20} />
            </Link>
          </div>
          
          {/* Page title */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-2">{pageTitle}</h1>
            <p className="text-gray-600">
              {isLoginPage 
                ? 'Hesabınıza daxil olun.' 
                : 'Yeni hesab yaradın.'}
            </p>
          </div>
          
          {/* Main content area for the children */}
          <div className="w-full">
            {children}
          </div>
          
          {/* Sign up / sign in link */}
          <div className="mt-8 text-center">
            {isLoginPage ? (
              <p className="text-gray-600">
                Hesabınız yoxdur? <Link href="/register" className="text-blue-600 font-medium hover:underline">Qeydiyyatdan keçin</Link>
              </p>
            ) : (
              <p className="text-gray-600">
                Artıq hesabınız var? <Link href="/login" className="text-blue-600 font-medium hover:underline">Daxil olun</Link>
              </p>
            )}
          </div>
        </div>
        
        {/* Footer for mobile */}
        <div className="mt-auto pt-6 text-center text-sm text-gray-500 lg:hidden">
          <p>&copy; {new Date().getFullYear()} {siteSettings?.site_name || "Tibbim"}. Bütün hüquqlar qorunur.</p>
        </div>
      </div>
    </div>
  );
}