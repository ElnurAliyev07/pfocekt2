'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface Patient {
  id: string;
  name: string;
  avatar: string;
  age: number;
  gender: string;
  lastVisit: string;
  condition: string;
  phone: string;
  email: string;
  appointmentsCount: number;
}

const PatientsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'lastVisit'>('lastVisit');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [isMobile, setIsMobile] = useState(false);
  
  // Check if mobile on mount and when window resizes
  React.useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    checkIfMobile();
    
    // Add event listener
    window.addEventListener('resize', checkIfMobile);
    
    // Clean up
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.05 } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };
  
  // Mock data for patients
  const allPatients: Patient[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      age: 35,
      gender: 'Female',
      lastVisit: '2025-05-02',
      condition: 'Hypertension',
      phone: '+994 50 123 4567',
      email: 'sarah.j@example.com',
      appointmentsCount: 5
    },
    {
      id: '2',
      name: 'John Davis',
      avatar: 'https://randomuser.me/api/portraits/men/44.jpg',
      age: 42,
      gender: 'Male',
      lastVisit: '2025-04-18',
      condition: 'Diabetes Type 2',
      phone: '+994 50 234 5678',
      email: 'john.davis@example.com',
      appointmentsCount: 8
    },
    {
      id: '3',
      name: 'Emily Wilson',
      avatar: 'https://randomuser.me/api/portraits/women/45.jpg',
      age: 28,
      gender: 'Female',
      lastVisit: '2025-05-05',
      condition: 'Asthma',
      phone: '+994 50 345 6789',
      email: 'emily.w@example.com',
      appointmentsCount: 3
    },
    {
      id: '4',
      name: 'Michael Brown',
      avatar: 'https://randomuser.me/api/portraits/men/46.jpg',
      age: 55,
      gender: 'Male',
      lastVisit: '2025-04-28',
      condition: 'Arthritis',
      phone: '+994 50 456 7890',
      email: 'michael.b@example.com',
      appointmentsCount: 7
    },
    {
      id: '5',
      name: 'Alex Turner',
      avatar: 'https://randomuser.me/api/portraits/men/47.jpg',
      age: 31,
      gender: 'Male',
      lastVisit: '2025-04-15',
      condition: 'Migraine',
      phone: '+994 50 567 8901',
      email: 'alex.t@example.com',
      appointmentsCount: 4
    },
    {
      id: '6',
      name: 'Olivia Garcia',
      avatar: 'https://randomuser.me/api/portraits/women/48.jpg',
      age: 47,
      gender: 'Female',
      lastVisit: '2025-05-01',
      condition: 'Hypothyroidism',
      phone: '+994 50 678 9012',
      email: 'olivia.g@example.com',
      appointmentsCount: 6
    }
  ];
  
  // Filter and sort patients
  const filteredAndSortedPatients = [...allPatients]
    .filter(patient => 
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.condition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.includes(searchQuery)
    )
    .sort((a, b) => {
      if (sortBy === 'name') {
        return sortOrder === 'asc' 
          ? a.name.localeCompare(b.name) 
          : b.name.localeCompare(a.name);
      } else { // lastVisit
        return sortOrder === 'asc' 
          ? new Date(a.lastVisit).getTime() - new Date(b.lastVisit).getTime()
          : new Date(b.lastVisit).getTime() - new Date(a.lastVisit).getTime();
      }
    });
  
  // Toggle sort order
  const toggleSort = (field: 'name' | 'lastVisit') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };
  
  // Format date for display
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  return (
    <div className="space-y-4">
      {/* Page header */}
      <div className="bg-white rounded-lg shadow-sm p-4 md:p-6 border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-xl font-semibold text-gray-900">My Patients</h1>
          
          <div className="flex flex-col sm:flex-row gap-3">
            {!isMobile && (
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search patients..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            )}
            
            <Link href="/dashboard/patients/new" className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              Add Patient
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile search - compact for mobile */}
      {isMobile && (
        <div className="bg-white rounded-lg p-3 border border-gray-200">
          <div className="relative">
            <input
              type="text"
              placeholder="Search patients..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Sort controls - simplified for mobile */}
      <div className="bg-white rounded-lg p-3 border border-gray-200 flex items-center">
        <span className="text-sm text-gray-500 mr-3">Sort by:</span>
        <div className="flex space-x-2">
          <button 
            onClick={() => toggleSort('name')}
            className={`px-3 py-1.5 text-sm rounded-md flex items-center ${
              sortBy === 'name' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            Name
            {sortBy === 'name' && (
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ml-1 ${sortOrder === 'asc' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </button>
          <button 
            onClick={() => toggleSort('lastVisit')}
            className={`px-3 py-1.5 text-sm rounded-md flex items-center ${
              sortBy === 'lastVisit' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            Last Visit
            {sortBy === 'lastVisit' && (
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ml-1 ${sortOrder === 'asc' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Patients list */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        {filteredAndSortedPatients.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-6 md:p-10 border border-gray-200 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h3 className="mt-4 text-gray-700 font-medium">No patients found</h3>
            <p className="mt-1 text-gray-500 text-sm">
              {searchQuery 
                ? `No results matching "${searchQuery}".` 
                : `You don't have any patients yet.`}
            </p>
            <div className="mt-4">
              <Link href="/dashboard/patients/new" className="inline-flex items-center text-blue-600 hover:text-blue-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                Add a patient
              </Link>
            </div>
          </div>
        ) : (
          <>
            {filteredAndSortedPatients.map(patient => (
              <motion.div
                key={patient.id}
                variants={itemVariants} 
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
              >
                <div className="p-3 md:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 mr-3 md:mr-4">
                        <Image 
                          src={patient.avatar} 
                          alt={patient.name}
                          width={isMobile ? 48 : 56}
                          height={isMobile ? 48 : 56}
                          className="rounded-full"
                        />
                      </div>
                      
                      <div>
                        <h3 className="text-base md:text-lg font-medium text-gray-900">{patient.name}</h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
                          <span>{patient.age} years • {patient.gender}</span>
                          {!isMobile && (
                            <span className="flex items-center">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              Last visit: {formatDate(patient.lastVisit)}
                            </span>
                          )}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                            {patient.condition}
                          </span>
                          <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full">
                            {patient.appointmentsCount} apps
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Mobile optimized action buttons */}
                    <div className="mt-3 sm:mt-0 flex flex-wrap gap-2 self-start">
                      <Link href={`/dashboard/patients/${patient.id}`} className="text-blue-600 px-3 py-1.5 border border-blue-300 rounded text-sm font-medium hover:bg-blue-50 transition-colors text-center flex-1 sm:flex-none flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <span className="hidden sm:inline">Records</span>
                      </Link>
                      <Link href={`/dashboard/appointments/new?patient=${patient.id}`} className="text-green-600 px-3 py-1.5 border border-green-300 rounded text-sm font-medium hover:bg-green-50 transition-colors text-center flex-1 sm:flex-none flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="hidden sm:inline">Schedule</span>
                      </Link>
                      <button className="text-gray-600 px-3 py-1.5 border border-gray-300 rounded text-sm font-medium hover:bg-gray-50 transition-colors text-center flex-1 sm:flex-none flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span className="hidden sm:inline">Message</span>
                      </button>
                    </div>
                  </div>
                  
                  {/* Contact info - only shown on non-mobile */}
                  {!isMobile && (
                    <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span className="text-gray-700">{patient.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span className="text-gray-700">{patient.email}</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </>
        )}
      </motion.div>
    </div>
  );
};

export default PatientsPage;
