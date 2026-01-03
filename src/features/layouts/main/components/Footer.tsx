'use client';

import React, { useMemo } from 'react';
import { Link } from '@/i18n/navigation';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaWhatsapp, FaTelegram, FaTiktok, FaPinterest } from 'react-icons/fa';
import { FiArrowUp, FiChevronRight } from 'react-icons/fi';
import { SiteSettings } from '@/lib/types/core.type';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

interface FooterProps {
  siteSettings: SiteSettings;
}

// Sosyal medya ikonları componenti
const SocialIcons = React.memo(({ siteSettings }: { siteSettings: SiteSettings }) => {
  const socialLinks = [
    { key: 'facebook', url: siteSettings.social_facebook, icon: <FaFacebook size={18} />, color: 'hover:bg-[#4267B2]' },
    { key: 'instagram', url: siteSettings.social_instagram, icon: <FaInstagram size={18} />, color: 'hover:bg-gradient-to-r hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7]' },
    { key: 'twitter', url: siteSettings.social_twitter, icon: <FaTwitter size={18} />, color: 'hover:bg-[#1DA1F2]' },
    { key: 'youtube', url: siteSettings.social_youtube, icon: <FaYoutube size={18} />, color: 'hover:bg-[#FF0000]' },
    { key: 'linkedin', url: siteSettings.social_linkedin, icon: <FaLinkedin size={18} />, color: 'hover:bg-[#0A66C2]' },
    { key: 'whatsapp', url: siteSettings.whatsapp_number, icon: <FaWhatsapp size={18} />, color: 'hover:bg-[#25D366]' },
    { key: 'telegram', url: siteSettings.telegram_username, icon: <FaTelegram size={18} />, color: 'hover:bg-[#0088cc]' },
    { key: 'tiktok', url: siteSettings.social_tiktok, icon: <FaTiktok size={18} />, color: 'hover:bg-[#000000]' },
    { key: 'pinterest', url: siteSettings.social_pinterest, icon: <FaPinterest size={18} />, color: 'hover:bg-[#E60023]' }
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {socialLinks.map((social) => {
        if (!social.url) return null;
        return (
          <a
            key={social.key}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 transition-all ${social.color} hover:text-white hover:shadow-md`}
            aria-label={`Visit our ${social.key} page`}
          >
            {social.icon}
          </a>
        );
      })}
    </div>
  );
});

SocialIcons.displayName = 'SocialIcons';

// Hızlı link componenti
const QuickLink = React.memo(({ href, children }: { href: string, children: React.ReactNode }) => (
  <li className="mb-2">
    <Link 
      href={href} 
      className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors group"
    >
      <FiChevronRight className="mr-2 text-blue-500 text-opacity-0 group-hover:text-opacity-100 transition-opacity" size={14} />
      {children}
    </Link>
  </li>
));

QuickLink.displayName = 'QuickLink';

// İletişim bilgisi elementi
const ContactItem = React.memo(({ icon, children }: { icon: React.ReactNode, children: React.ReactNode }) => (
  <div className="flex items-start mb-4">
    <div className="mt-1 mr-3 text-blue-500">{icon}</div>
    <div>{children}</div>
  </div>
));

ContactItem.displayName = 'ContactItem';

const Footer = ({ siteSettings }: FooterProps) => {
  const t = useTranslations('footer');
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  
  // Get translations with fallbacks
  const getTranslation = (key: string, fallback: string) => {
    try {
      return t(key as any) || fallback;
    } catch (e) {
      return fallback;
    }
  };
  
  // Sayfa başına dön
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Alt kategori linklerine örnekler - gerçek uygulamada internationalization ile çeviriler kullanılmalı
  const quickLinks = [
    { href: '/', label: 'Ana səhifə' },
    { href: '/about', label: 'Haqqımızda' },
    { href: '/faq', label: 'Tez-tez verilən suallar' },
    { href: '/contact', label: 'Əlaqə' }
  ];

  const services = [
    { href: '/doctors', label: 'Həkimlər' },
    { href: '/campaigns', label: 'Kompaniyalar' },
    { href: '/news', label: 'Xəbərlər' },
    { href: '/patient-guide', label: 'Xəstə Təlimatı' }
  ];

  return (
    <footer className="bg-white border-t border-gray-100">
      {/* Üst Footer */}
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo ve Açıklama */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image 
                src={siteSettings.footer_logo || siteSettings.logo || '/logo.png'} 
                alt={siteSettings.site_name} 
                width={160} 
                height={50}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-gray-600 text-sm">
              {siteSettings.footer_text || 'Tibbim həyatınızın hər mərhələsində sağlamlığınız üçün yanınızdadır. Keyfiyyətli tibbi xidmət və hərtərəfli qayğı bizim əsas prioritetimizdir.'}
            </p>

            {/* Sosyal Medya İkonları */}
            <div className="pt-2">
              <SocialIcons siteSettings={siteSettings} />
            </div>
          </div>

          {/* Hızlı Linkler */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4 pb-2 border-b border-gray-100">
              Faydalı Linklər
            </h3>
            <ul>
              {quickLinks.map((link) => (
                <QuickLink key={link.href} href={link.href}>
                  {link.label}
                </QuickLink>
              ))}
            </ul>
          </div>

          {/* Servisler */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4 pb-2 border-b border-gray-100">
              Xidmətlər
            </h3>
            <ul>
              {services.map((service) => (
                <QuickLink key={service.href} href={service.href}>
                  {service.label}
                </QuickLink>
              ))}
            </ul>
          </div>

          {/* İletişim Bilgileri */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4 pb-2 border-b border-gray-100">
              Əlaqə
            </h3>
            
            {siteSettings.address && (
              <ContactItem icon={<FaMapMarkerAlt size={18} />}>
                <address className="not-italic text-gray-600 text-sm">{siteSettings.address}</address>
              </ContactItem>
            )}
            
            {siteSettings.contact_phones && siteSettings.contact_phones.length > 0 && (
              <ContactItem icon={<FaPhoneAlt size={16} />}>
                <div className="space-y-1">
                  {siteSettings.contact_phones.map((phone, idx) => (
                    <a 
                      key={idx} 
                      href={`tel:${phone.phone}`} 
                      className="block text-gray-600 hover:text-blue-600 transition-colors text-sm"
                    >
                      {phone.phone}
                    </a>
                  ))}
                </div>
              </ContactItem>
            )}
            
            {siteSettings.contact_emails && siteSettings.contact_emails.length > 0 && (
              <ContactItem icon={<FaEnvelope size={16} />}>
                <div className="space-y-1">
                  {siteSettings.contact_emails.map((email, idx) => (
                    <a 
                      key={idx} 
                      href={`mailto:${email.email}`} 
                      className="block text-gray-600 hover:text-blue-600 transition-colors text-sm"
                    >
                      {email.email}
                    </a>
                  ))}
                </div>
              </ContactItem>
            )}
          </div>
        </div>
      </div>
      
      {/* Alt Footer - Telif Hakkı */}
      <div className="border-t border-gray-100 py-6">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-500 text-sm text-center md:text-left">
  © {currentYear}{' '}
  {siteSettings.copyright_link ? (
    <a
      href={siteSettings.copyright_link}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-gray-700"
    >
      {siteSettings.copyright_text || siteSettings.site_name}
    </a>
  ) : (
    siteSettings.copyright_text || siteSettings.site_name
  )}
  . {getTranslation('all_rights_reserved', 'Bütün hüquqlar qorunur')}
</p>

          
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Link href="/privacy-policy" className="text-gray-500 hover:text-blue-600 transition-colors text-sm">
              {getTranslation('privacy_policy', 'Məxfilik Siyasəti')}
            </Link>
            <span className="text-gray-300">|</span>
            <Link href="/terms" className="text-gray-500 hover:text-blue-600 transition-colors text-sm">
              {getTranslation('terms_of_service', 'İstifadə Şərtləri')}
            </Link>
            
            <button 
              onClick={scrollToTop}
              className="ml-2 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-500 hover:text-white transition-colors focus:outline-none"
              aria-label="Scroll to top"
            >
              <FiArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default React.memo(Footer);