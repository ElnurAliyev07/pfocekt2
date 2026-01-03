'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react'
import { SiteSettings } from '@/lib/types/core.type';
import Image from 'next/image';
import Loading from '@/components/common/Loading';
import { motion, AnimatePresence } from 'framer-motion';
import useAuthStore from '@/lib/store/useAuthStore';
import { FiMenu, FiX, FiUser, FiLogOut, FiBell, FiGlobe, FiHome, FiCalendar, FiUsers, FiClock, FiMail, FiFileText, FiSettings } from 'react-icons/fi';
import Link from 'next/link';
import { usePathname, useRouter } from '@/i18n/navigation';

interface DashboardLayoutProps {
    children: React.ReactNode;
    siteSettings: SiteSettings;
}

const DashboardLayout = ({ children, siteSettings }: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen]= useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [userType, setUserType] = useState<'patient' | 'doctor'>('patient'); // Default to patient, should be determined from user data
  
  // Handle responsive behavior with modern approach using resize observer
  useEffect(() => {
    // Check if we're in a browser environment
    if (typeof window === 'undefined') return;
    
    // Initial check for mobile
    const checkIfMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      // Auto manage sidebar state based on screen size
      setSidebarOpen(!mobile);
    };
    
    // Run initial check
    checkIfMobile();
    
    // Setup resize observer for more efficient resize handling
    const resizeObserver = new ResizeObserver((entries) => {
      window.requestAnimationFrame(() => {
        checkIfMobile();
      });
    });
    
    // Observe document body for size changes
    resizeObserver.observe(document.body);
    
    // Cleanup
    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, []);
  
  // Close sidebar on route changes in mobile view
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [pathname, isMobile]);
  
  // Handle clicks outside sidebar to close it (mobile only)
  useEffect(() => {
    if (!isMobile) return;
    
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sidebarOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        setSidebarOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [sidebarOpen, isMobile]);
  
  // Handle logout
  const handleLogout = useCallback(async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, [logout, router]);

  // Determine user type from auth store user
  useEffect(() => {
    if (user?.user_type === 'doctor') {
      setUserType('doctor');
    } else {
      setUserType('patient');
    }
  }, [user]);

  // Navigation items based on user type
  const navigationItems = {
    patient: [
      { name: 'Ana səhifə', href: '/dashboard', icon: 'home' },
      { name: 'Profil', href: '/dashboard/profile', icon: 'user' },
      { name: 'Görüşlərim', href: '/dashboard/appointments', icon: 'calendar' },
      { name: 'Tibbi qeydlər', href: '/dashboard/records', icon: 'clipboard' },
      { name: 'Bildirişlər', href: '/dashboard/notifications', icon: 'bell' },
      { name: 'Xəbərlər', href: '/dashboard/news', icon: 'newspaper' },
      { name: 'Mesajlar', href: '/dashboard/messages', icon: 'mail' },
    ],
    doctor: [
      { name: 'Ana səhifə', href: '/dashboard', icon: 'home' },
      { name: 'Profil', href: '/dashboard/profile', icon: 'user' },
      { name: 'Xəstələr', href: '/dashboard/patients', icon: 'users' },
      { name: 'Görüşlər', href: '/dashboard/appointments', icon: 'calendar' },
      { name: 'Cədvəl', href: '/dashboard/schedule', icon: 'clock' },
      { name: 'Bildirişlər', href: '/dashboard/notifications', icon: 'bell' },
      { name: 'Xəbərlər', href: '/dashboard/news', icon: 'newspaper' },
      { name: 'Mesajlar', href: '/dashboard/messages', icon: 'mail' },
    ]
  };

  // Get the appropriate navigation items based on user type
  const navItems = navigationItems[userType];

  // Navigation icons mapping using react-icons
  const getIcon = (iconName: string) => {
    const size = 20;
    
    switch(iconName) {
      case 'home':
        return <FiHome size={size} />;
      case 'user':
        return <FiUser size={size} />;
      case 'users':
        return <FiUsers size={size} />;
      case 'calendar':
        return <FiCalendar size={size} />;
      case 'clipboard':
        return <FiFileText size={size} />;
      case 'mail':
        return <FiMail size={size} />;
      case 'clock':
        return <FiClock size={size} />;
      case 'newspaper':
        return <FiFileText size={size} />;
      case 'settings':
        return <FiSettings size={size} />;
      case 'bell':
        return <FiBell size={size} />;
      default:
        return <FiUser size={size} />;
    }
  };

  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  
  // Handle click outside for dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Close language menu when clicking outside
      if (languageMenuOpen && 
          languageMenuRef.current && 
          !languageMenuRef.current.contains(event.target as Node)) {
        setLanguageMenuOpen(false);
      }
      
      // Close notifications when clicking outside
      if (notificationsOpen && 
          notificationsRef.current && 
          !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [languageMenuOpen, notificationsOpen]);
  
  // Toggle functions for dropdowns
  const toggleLanguageMenu = useCallback((e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent event from bubbling
    setLanguageMenuOpen(prev => !prev);
    if (notificationsOpen) setNotificationsOpen(false); // Close other dropdown if open
  }, [notificationsOpen]);
  
  const toggleNotifications = useCallback((e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent event from bubbling 
    setNotificationsOpen(prev => !prev);
    if (languageMenuOpen) setLanguageMenuOpen(false); // Close other dropdown if open
  }, [languageMenuOpen]);
  
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && isMobile && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div 
        ref={sidebarRef}
        initial={false}
        animate={{
          width: sidebarOpen ? '16rem' : isMobile ? '0' : '4.5rem',
          x: sidebarOpen || !isMobile ? 0 : '-100%'
        }}
        transition={{ 
          type: "spring", 
          stiffness: 400, 
          damping: 30,
          duration: 0.2 
        }}
        className={`fixed inset-y-0 left-0 z-30 bg-white flex-shrink-0 overflow-hidden md:relative shadow-sm`}
      >
        {/* Sidebar Header with Logo */}
        <div className="flex h-16 items-center justify-between border-b border-gray-200 px-4">
          <motion.div 
            animate={{ opacity: (!sidebarOpen && !isMobile) ? 0 : 1 }}
            className="flex items-center gap-2.5"
          >
            {siteSettings.logo && (
              <div className="relative h-8 w-8 overflow-hidden rounded-md">
                <Image 
                  src={siteSettings.logo}
                  alt={siteSettings.site_name || 'Tibbim'}
                  fill
                  className="object-contain"
                />
              </div>
            )}
            <motion.span 
              initial={false}
              animate={{ opacity: (!sidebarOpen && !isMobile) ? 0 : 1 }}
              className="text-lg font-semibold whitespace-nowrap"
            >
              {siteSettings.site_name || 'Tibbim'}
            </motion.span>
          </motion.div>

          {/* Close sidebar button - only on mobile */}
          {isMobile && sidebarOpen && (
            <button 
              className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              onClick={() => setSidebarOpen(false)}
            >
              <FiX size={20} />
            </button>
          )}
        </div>

        {/* Sidebar Content */}
        <div className="h-full overflow-y-auto pb-16">
          {/* Navigation */}
          <nav className="mt-5 px-2">
            <ul className="space-y-1.5">
              {navItems.map((item) => {
                const isActive = 
                  pathname === item.href || 
                  (pathname?.startsWith(item.href + '/') && item.href !== '/dashboard');
                
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${isActive 
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md' 
                        : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'}`}
                    >
                      <span className={`${isActive ? 'text-white' : 'text-current'}`}>{getIcon(item.icon)}</span>
                      {sidebarOpen && (
                        <motion.span 
                          initial={false}
                          animate={{ opacity: (!sidebarOpen && !isMobile) ? 0 : 1 }}
                          className="whitespace-nowrap"
                        >
                          {item.name}
                        </motion.span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* User Profile Section */}
          <div className="absolute bottom-0 left-0 right-0 border-t border-gray-200 bg-white p-4">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 overflow-hidden flex-shrink-0">
                {user?.avatar ? (
                  <Image 
                    src={user.avatar}
                    alt={user.first_name || 'User'}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <FiUser size={20} />
                )}
              </div>
              {sidebarOpen && (
                <motion.div 
                  initial={false}
                  animate={{ opacity: (!sidebarOpen && !isMobile) ? 0 : 1, width: (!sidebarOpen && !isMobile) ? 0 : 'auto' }}
                  className="flex-1 min-w-0 overflow-hidden"
                >
                  <p className="font-medium text-sm text-gray-900 truncate">
                    {user?.first_name} {user?.last_name}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {user?.email}
                  </p>
                </motion.div>
              )}
              <button
                onClick={handleLogout}
                className="p-2 rounded-full text-gray-400 hover:text-red-500 hover:bg-gray-100 transition-colors"
                aria-label="Logout"
              >
                <FiLogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm z-10">
          <div className="h-16 px-4 md:px-6 flex items-center justify-between">
            {/* Left Side - Toggle Button (Mobile) and Page Title */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-gray-500 p-2 rounded-md hover:bg-gray-100 transition-colors"
                aria-label="Toggle sidebar"
              >
                <FiMenu size={20} />
              </button>
              
              <h1 className="text-lg font-medium text-gray-900 hidden md:block">
                {/* Extract the current page title from pathname */}
                {navItems.find(item => 
                  pathname === item.href || pathname?.startsWith(item.href + '/'))?.name || 'Ana səhifə'
                }
              </h1>
            </div>

            {/* Right Side - Actions */}
            <div className="flex items-center gap-2">
              {/* Notifications */}
              <div className="relative" ref={notificationsRef}>
                <button 
                  className="p-2 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={toggleNotifications}
                  aria-label="Notifications"
                >
                  <FiBell size={20} />
                  {/* Notification indicator */}
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
                </button>
                
                {/* Notifications Dropdown */}
                <AnimatePresence>
                  {notificationsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="fixed md:absolute right-4 md:right-0 top-16 md:top-auto md:mt-2 w-[calc(100vw-2rem)] md:w-80 origin-top-right rounded-md bg-white shadow-lg border border-gray-200 focus:outline-none z-50"
                    >
                      <div className="py-1 divide-y divide-gray-100">
                        <div className="px-4 py-3">
                          <p className="text-sm font-medium">Bildirişlər</p>
                        </div>
                        
                        <div className="max-h-60 overflow-y-auto">
                          {userType === 'patient' ? (
                            <>
                              <div className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50">
                                <div className="flex-shrink-0 rounded-full bg-blue-100 p-2">
                                  <FiCalendar className="h-4 w-4 text-blue-600" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium">Qəbul təsdiqləndi</p>
                                  <p className="text-xs text-gray-500">1 saat əvvəl</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50">
                                <div className="flex-shrink-0 rounded-full bg-green-100 p-2">
                                  <FiMail className="h-4 w-4 text-green-600" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium">Yeni mesaj</p>
                                  <p className="text-xs text-gray-500">2 saat əvvəl</p>
                                </div>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50">
                                <div className="flex-shrink-0 rounded-full bg-green-100 p-2">
                                  <FiUsers className="h-4 w-4 text-green-600" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium">Yeni xəstə qəbulu</p>
                                  <p className="text-xs text-gray-500">30 dəqiqə əvvəl</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50">
                                <div className="flex-shrink-0 rounded-full bg-purple-100 p-2">
                                  <FiCalendar className="h-4 w-4 text-purple-600" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium">Cədvəl yeniləndi</p>
                                  <p className="text-xs text-gray-500">1 gün əvvəl</p>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                        
                        <div className="px-4 py-2">
                          <Link href="/dashboard/notifications" 
                            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                            onClick={() => setNotificationsOpen(false)}
                          >
                            Bütün bildirişlərə bax
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Language Selector */}
              <div className="relative" ref={languageMenuRef}>
                <button 
                  className="p-2 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={toggleLanguageMenu}
                  aria-label="Change language"
                >
                  <FiGlobe size={20} />
                </button>
                
                {/* Language Menu Dropdown */}
                <AnimatePresence>
                  {languageMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="fixed md:absolute right-4 md:right-0 top-16 md:top-auto md:mt-2 w-48 origin-top-right rounded-md bg-white shadow-lg border border-gray-200 focus:outline-none z-50"
                    >
                      <div className="py-1">
                        <button
                          className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 font-medium"
                          onClick={() => setLanguageMenuOpen(false)}
                        >
                          <span className="mr-2 text-xs font-bold text-gray-500">AZ</span> Azərbaycan
                        </button>
                        <button
                          className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                          onClick={() => setLanguageMenuOpen(false)}
                        >
                          <span className="mr-2 text-xs font-bold text-gray-500">RU</span> Русский
                        </button>
                        <button
                          className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                          onClick={() => setLanguageMenuOpen(false)}
                        >
                          <span className="mr-2 text-xs font-bold text-gray-500">EN</span> English
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* User Avatar - Mobile Only */}
              <button 
                className="md:hidden p-1 rounded-full overflow-hidden border border-gray-200"
                onClick={() => setSidebarOpen(true)}
              >
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 overflow-hidden">
                  {user?.avatar ? (
                    <Image 
                      src={user.avatar}
                      alt={user.first_name || 'User'}
                      width={32}
                      height={32}
                      className="object-cover rounded-full"
                    />
                  ) : (
                    <FiUser size={18} />
                  )}
                </div>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 pb-6">
          <div className="py-6 px-4 md:px-6 lg:px-8 max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
      
      <Loading useGlobalState size='lg' />
    </div>
  )
}

export default DashboardLayout