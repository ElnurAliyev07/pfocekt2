'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

type RecordType = 'all' | 'lab' | 'imaging' | 'prescription' | 'visit';

interface MedicalRecord {
  id: string;
  type: RecordType;
  title: string;
  date: string;
  doctor: string;
  doctorSpecialty: string;
  doctorAvatar: string;
  description: string;
  fileUrl?: string;
  fileName?: string;
  fileType?: string;
  fileSize?: string;
}

const MedicalRecordsPage = () => {
  const [activeTab, setActiveTab] = useState<RecordType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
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
  
  // Mock data for medical records
  const allRecords: MedicalRecord[] = [
    {
      id: '1',
      type: 'lab',
      title: 'Complete Blood Count (CBC)',
      date: '2025-04-15',
      doctor: 'Dr. Michael Smith',
      doctorSpecialty: 'Internal Medicine',
      doctorAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      description: 'Comprehensive blood test for annual check-up',
      fileUrl: '/files/cbc_results.pdf',
      fileName: 'cbc_results.pdf',
      fileType: 'PDF',
      fileSize: '1.2 MB'
    },
    {
      id: '2',
      type: 'imaging',
      title: 'Chest X-Ray',
      date: '2025-03-20',
      doctor: 'Dr. Sarah Johnson',
      doctorSpecialty: 'Radiology',
      doctorAvatar: 'https://randomuser.me/api/portraits/women/33.jpg',
      description: 'Routine chest x-ray for respiratory symptoms',
      fileUrl: '/files/chest_xray.jpg',
      fileName: 'chest_xray.jpg',
      fileType: 'Image',
      fileSize: '3.5 MB'
    },
    {
      id: '3',
      type: 'prescription',
      title: 'Antibiotic Prescription',
      date: '2025-04-02',
      doctor: 'Dr. James Wilson',
      doctorSpecialty: 'Family Medicine',
      doctorAvatar: 'https://randomuser.me/api/portraits/men/34.jpg',
      description: 'Amoxicillin 500mg, 3 times daily for 7 days',
      fileUrl: '/files/prescription.pdf',
      fileName: 'prescription.pdf',
      fileType: 'PDF',
      fileSize: '0.5 MB'
    },
    {
      id: '4',
      type: 'visit',
      title: 'Annual Check-up',
      date: '2025-04-15',
      doctor: 'Dr. Michael Smith',
      doctorSpecialty: 'Internal Medicine',
      doctorAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      description: 'Regular annual physical examination with routine lab work',
      fileUrl: '/files/annual_checkup.pdf',
      fileName: 'annual_checkup.pdf',
      fileType: 'PDF',
      fileSize: '0.8 MB'
    }
  ];
  
  // Filter records based on active tab and search query
  const filteredRecords = allRecords
    .filter(record => activeTab === 'all' || record.type === activeTab)
    .filter(record => 
      record.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  
  // Format date for display
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  // Get icon based on record type
  const getRecordTypeIcon = (type: RecordType) => {
    switch(type) {
      case 'lab':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        );
      case 'imaging':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        );
      case 'prescription':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        );
      case 'visit':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        );
      default:
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        );
    }
  };
  
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-xl font-semibold text-gray-900">Medical Records</h1>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search records..."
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
            
            <Link href="/dashboard/records/upload" className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Upload Record
            </Link>
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        <div className="flex gap-1 p-1 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-md whitespace-nowrap flex items-center ${
              activeTab === 'all' 
                ? 'bg-blue-50 text-blue-700' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            All Records
          </button>
          <button
            onClick={() => setActiveTab('lab')}
            className={`px-4 py-2 rounded-md whitespace-nowrap flex items-center ${
              activeTab === 'lab' 
                ? 'bg-blue-50 text-blue-700' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            Lab Results
          </button>
          <button
            onClick={() => setActiveTab('imaging')}
            className={`px-4 py-2 rounded-md whitespace-nowrap flex items-center ${
              activeTab === 'imaging' 
                ? 'bg-blue-50 text-blue-700' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Imaging
          </button>
          <button
            onClick={() => setActiveTab('prescription')}
            className={`px-4 py-2 rounded-md whitespace-nowrap flex items-center ${
              activeTab === 'prescription' 
                ? 'bg-blue-50 text-blue-700' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Prescriptions
          </button>
          <button
            onClick={() => setActiveTab('visit')}
            className={`px-4 py-2 rounded-md whitespace-nowrap flex items-center ${
              activeTab === 'visit' 
                ? 'bg-blue-50 text-blue-700' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Visit Notes
          </button>
        </div>
      </div>

      {/* Records list */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        {filteredRecords.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-10 border border-gray-200 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h3 className="mt-4 text-gray-700 font-medium">No records found</h3>
            <p className="mt-1 text-gray-500 text-sm">
              {searchQuery 
                ? `No results matching "${searchQuery}".` 
                : `You don't have any ${activeTab !== 'all' ? activeTab : ''} records yet.`}
            </p>
            <div className="mt-4">
              <Link href="/dashboard/records/upload" className="inline-flex items-center text-blue-600 hover:text-blue-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                Upload a record
              </Link>
            </div>
          </div>
        ) : (
          <>
            {filteredRecords.map(record => (
              <motion.div
                key={record.id}
                variants={itemVariants} 
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
              >
                <div className="p-4 sm:p-5">
                  <div className="sm:flex sm:items-start sm:justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 rounded-full p-2 bg-blue-50 text-blue-600">
                        {getRecordTypeIcon(record.type)}
                      </div>
                      
                      <div>
                        <h3 className="text-base font-medium text-gray-900 flex items-center">
                          {record.title}
                          <span className="ml-2 px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
                            {record.type.charAt(0).toUpperCase() + record.type.slice(1)}
                          </span>
                        </h3>
                        
                        <div className="mt-1 flex items-center text-sm text-gray-500">
                          <Image 
                            src={record.doctorAvatar} 
                            alt={record.doctor}
                            width={20}
                            height={20}
                            className="rounded-full mr-1.5"
                          />
                          <span>{record.doctor} • {record.doctorSpecialty}</span>
                        </div>
                        
                        <p className="mt-1.5 text-sm text-gray-600">{record.description}</p>
                        
                        <div className="mt-2 flex items-center text-xs text-gray-500">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span>{formatDate(record.date)}</span>
                        </div>
                      </div>
                    </div>
                    
                    {record.fileUrl && (
                      <div className="mt-4 sm:mt-0 flex flex-col sm:items-end">
                        <div className="text-sm text-gray-500 flex items-center mb-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          {record.fileName} • {record.fileType} • {record.fileSize}
                        </div>
                        
                        <div className="space-x-2">
                          <Link href={record.fileUrl} className="text-blue-600 px-3 py-1.5 border border-blue-300 rounded text-sm font-medium hover:bg-blue-50 transition-colors text-center">
                            View
                          </Link>
                          <Link href={`${record.fileUrl}?download=true`} className="text-green-600 px-3 py-1.5 border border-green-300 rounded text-sm font-medium hover:bg-green-50 transition-colors text-center">
                            Download
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </>
        )}
      </motion.div>
    </div>
  );
};

export default MedicalRecordsPage;
