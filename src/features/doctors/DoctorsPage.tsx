'use client';

import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { FiSearch, FiX, FiFilter } from "react-icons/fi";
import { Doctor } from '@/lib/types/doctor.type';
import { DoctorCard } from '@/features/common/DoctorCard';
import { useSearchParams } from 'next/navigation';
import { useRouter } from '@/i18n/navigation';
import Pagination from '@/components/ui/pagination/Pagination';
import AppointmentModal from '../campaigns/AppointmentModal';

export interface DoctorsPageProps {
  doctors: Doctor[];
  professions: {id: number, name: string, color?: string}[];
  totalPages: number;
}

export default function DoctorsPage({ doctors, professions, totalPages }: DoctorsPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // State for search and filtering
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('search') || '');
  const [activeProfession, setActiveProfession] = useState<string | null>(searchParams.get('profession') || null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState<boolean>(false);
  
  const page = searchParams.get('page') || '1';
  const itemsPerPage = 6; // 3 columns x 2 rows
  
  // Memoized search function to prevent recreating on every render
  const isFirstRun = React.useRef(true);
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    const handler = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (searchQuery) {
        params.set('search', searchQuery);
      } else {
        params.delete('search');
      }
      params.set('page', '1');
      router.replace(`/doctors?${params.toString()}`, { scroll: false });
    }, 500);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const handleProfessionChange = (professionId: string | null) => {
    const params = new URLSearchParams(searchParams);
    if (professionId) {
      params.set('profession', professionId);
    } else {
      params.delete('profession');
    }
    params.set('page', '1');
    setActiveProfession(professionId);
    router.push(`/doctors?${params.toString()}`, { scroll: false });
  }

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    
    // Safely scroll to top of the doctors list
    const doctorsList = document.getElementById('doctors-list');
    if (doctorsList) {
      window.scrollTo({
        top: doctorsList.offsetTop - 20,
        behavior: 'smooth'
      });
    }
    
    router.push(`/doctors?${params.toString()}`, { scroll: false });
  }

  const clearSearch = () => {
    setSearchQuery('');
  }

  // Close mobile search on ESC key press
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isSearchVisible) {
        setIsSearchVisible(false);
      }
    };

    window.addEventListener('keydown', handleEscKey);
    return () => window.removeEventListener('keydown', handleEscKey);
  }, [isSearchVisible]);

  const getProfessionColor = (professionId: number): string => {
    const foundProfession = professions.find(p => p.id === professionId);
    return foundProfession?.color || '#6B7280';
  };
  
  const openBookingModal = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
  };
  
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDoctor(null);
  };

  return (
    <div className="px-2 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-4">
        <motion.div className="w-full sm:w-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600"
          >
            Həkimlər
          </motion.h1>
        </motion.div>
          
        {/* Desktop Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative w-full sm:w-64 lg:w-72 hidden sm:block"
        >
          <input
            type="text"
            placeholder="Həkim adı və ya ixtisası üzrə axtar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm transition-all"
          />
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
          {searchQuery && (
            <button 
              onClick={clearSearch}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
              aria-label="Axtarışı təmizlə"
            >
              <FiX size={16} />
            </button>
          )}
        </motion.div>

        {/* Mobile Search Button */}
        <button
          onClick={() => setIsSearchVisible(!isSearchVisible)}
          className="sm:hidden p-2 bg-blue-50 hover:bg-blue-100 rounded-lg text-blue-600 transition-colors flex-shrink-0"
          aria-label={isSearchVisible ? 'Axtarışı bağla' : 'Axtarış et'}
        >
          {isSearchVisible ? <FiX size={20} /> : <FiSearch size={20} />}
        </button>
        </div>
        
      {/* Mobile Search Input - Full Width */}
      {isSearchVisible && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="sm:hidden mb-4 overflow-hidden"
        >
          <div className="relative w-full bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
            <div className="relative">
              <input
                type="text"
                placeholder="Həkim adı və ya ixtisası üzrə axtar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                autoFocus
              />
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              {searchQuery && (
                <button 
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                  aria-label="Axtarışı təmizlə"
                >
                  <FiX size={18} />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-wrap items-center gap-2 mb-4 overflow-x-auto pb-2 no-scrollbar"
      >
        <button
          onClick={() => handleProfessionChange(null)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${!activeProfession ? 'bg-blue-100 text-blue-700 shadow-sm' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'}`}
        >
          Hamısı
        </button>
        {professions.map((profession) => (
          <button
            key={profession.id}
            onClick={() => handleProfessionChange(profession.id.toString())}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${activeProfession === profession.id.toString() ? 'bg-blue-100 text-blue-700 shadow-sm' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'}`}
            style={{
              borderColor: activeProfession === profession.id.toString() ? 'rgba(59, 130, 246, 0.5)' : undefined,
              boxShadow: activeProfession === profession.id.toString() ? '0 1px 2px 0 rgba(0, 0, 0, 0.05)' : 'none'
            }}
          >
            {profession.name}
          </button>
        ))}
      </motion.div>
      
      {/* Search indicator */}
      {searchQuery && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4 flex items-center justify-between bg-blue-50 border border-blue-100 p-2 px-3 rounded-lg"
        >
          <span className="text-sm text-blue-700 flex items-center">
            <FiSearch className="mr-2" size={14} />
            Axtarış: <span className="font-medium ml-1">{searchQuery}</span>
          </span>
          <button 
            onClick={clearSearch}
            className="text-blue-500 hover:text-blue-700 text-sm font-medium"
          >
            Təmizlə
          </button>
        </motion.div>
      )}
      
      {/* All Doctors / Filtered Results */}
      <motion.section
        id="doctors-list"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mb-4"
      >
        {(searchQuery || activeProfession) && (
          <h2 className="text-xl font-bold mb-6">
            {searchQuery ? 'Axtarış Nəticələri' : 'İxtisas Üzrə Həkimlər'}
            <span className="text-sm font-normal text-gray-500 ml-2">
              ({doctors.length} həkim)
            </span>
          </h2>
        )}
        
        {doctors.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {doctors.map((doctor, index) => (
              <div key={doctor.id} className="h-full">
                <DoctorCard
                  doctor={doctor} 
                  delay={index * 0.05}
                  specialtyColor={getProfessionColor(doctor.profession)}
                  onBookAppointment={() => openBookingModal(doctor)}
                />
              </div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 px-4"
          >
            <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                <FiSearch size={28} />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">Uyğun həkim tapılmadı</h3>
              <p className="text-gray-600 text-sm">
                {searchQuery || activeProfession ? (
                  <>
                    "<span className="font-medium">{searchQuery || professions.find(p => p.id.toString() === activeProfession)?.name}</span>" üzrə heç bir nəticə tapılmadı. 
                    Başqa açar sözlərlə yoxlayın və ya filtrləri təmizləyin.
                  </>
                ) : (
                  'Hal-hazırda heç bir həkim yoxdur.'
                )}
              </p>
              {(searchQuery || activeProfession) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    handleProfessionChange(null);
                  }}
                  className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Filtrləri təmizlə
                </button>
              )}
            </div>
          </motion.div>
        )}
      </motion.section>
      
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 px-2 sm:px-0 flex justify-center">
          <Pagination
            currentPage={parseInt(page)}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
      
      {/* Booking Modal */}
      <AppointmentModal 
        isOpen={isModalOpen}
        doctor={selectedDoctor}
        onClose={closeModal}
      />
    </div>
  );
}

