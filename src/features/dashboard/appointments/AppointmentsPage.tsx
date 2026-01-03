'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const AppointmentsPage = () => {
  // In a real app, user type would be determined from context/session
  const [userType, setUserType] = useState<'patient' | 'doctor'>('patient');
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'canceled'>('upcoming');
  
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
  
  // Mock data for appointments
  const upcomingAppointments = userType === 'patient' ? [
    {
      id: 1,
      doctorName: 'Dr. Michael Smith',
      doctorSpecialty: 'Cardiology',
      doctorAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      date: '2025-05-10',
      time: '09:30',
      status: 'confirmed',
      location: 'Central Hospital, Floor 3, Room 302'
    },
    {
      id: 2,
      doctorName: 'Dr. Sarah Johnson',
      doctorSpecialty: 'Neurology',
      doctorAvatar: 'https://randomuser.me/api/portraits/women/33.jpg',
      date: '2025-05-15',
      time: '14:00',
      status: 'pending',
      location: 'Medical Center, Floor 2, Room 215'
    }
  ] : [
    {
      id: 1,
      patientName: 'Sarah Johnson',
      patientAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      patientAge: 35,
      date: '2025-05-09',
      time: '10:00',
      status: 'confirmed',
      purpose: 'Annual Check-up',
      location: 'Office 302'
    },
    {
      id: 2,
      patientName: 'John Davis',
      patientAvatar: 'https://randomuser.me/api/portraits/men/44.jpg',
      patientAge: 42,
      date: '2025-05-09',
      time: '11:30',
      status: 'confirmed',
      purpose: 'Follow-up',
      location: 'Office 302'
    },
    {
      id: 3,
      patientName: 'Emily Wilson',
      patientAvatar: 'https://randomuser.me/api/portraits/women/45.jpg',
      patientAge: 28,
      date: '2025-05-09',
      time: '14:00',
      status: 'confirmed',
      purpose: 'Consultation',
      location: 'Office 302'
    },
    {
      id: 4,
      patientName: 'Michael Brown',
      patientAvatar: 'https://randomuser.me/api/portraits/men/46.jpg',
      patientAge: 55,
      date: '2025-05-10',
      time: '09:30',
      status: 'confirmed',
      purpose: 'Prescription Renewal',
      location: 'Office 302'
    }
  ];
  
  const pastAppointments = userType === 'patient' ? [
    {
      id: 3,
      doctorName: 'Dr. James Wilson',
      doctorSpecialty: 'General Practice',
      doctorAvatar: 'https://randomuser.me/api/portraits/men/34.jpg',
      date: '2025-04-30',
      time: '10:00',
      status: 'completed',
      location: 'Central Hospital, Floor 2, Room 210'
    }
  ] : [
    {
      id: 5,
      patientName: 'Alex Turner',
      patientAvatar: 'https://randomuser.me/api/portraits/men/47.jpg',
      patientAge: 31,
      date: '2025-05-02',
      time: '11:00',
      status: 'completed',
      purpose: 'Check-up',
      location: 'Office 302'
    },
    {
      id: 6,
      patientName: 'Olivia Garcia',
      patientAvatar: 'https://randomuser.me/api/portraits/women/48.jpg',
      patientAge: 47,
      date: '2025-05-02',
      time: '15:30',
      status: 'completed',
      purpose: 'Follow-up',
      location: 'Office 302'
    }
  ];
  
  const canceledAppointments = userType === 'patient' ? [
    {
      id: 4,
      doctorName: 'Dr. Emily Davis',
      doctorSpecialty: 'Dermatology',
      doctorAvatar: 'https://randomuser.me/api/portraits/women/35.jpg',
      date: '2025-05-03',
      time: '16:00',
      status: 'canceled',
      location: 'Medical Center, Floor 1, Room 105'
    }
  ] : [
    {
      id: 7,
      patientName: 'Robert Johnson',
      patientAvatar: 'https://randomuser.me/api/portraits/men/49.jpg',
      patientAge: 62,
      date: '2025-05-01',
      time: '13:00',
      status: 'canceled',
      purpose: 'Consultation',
      location: 'Office 302'
    }
  ];
  
  // Get appointments based on active tab
  const getCurrentAppointments = () => {
    switch(activeTab) {
      case 'upcoming':
        return upcomingAppointments;
      case 'past':
        return pastAppointments;
      case 'canceled':
        return canceledAppointments;
      default:
        return upcomingAppointments;
    }
  };
  
  // Format date for display
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Status badge component
  const StatusBadge = ({ status }: { status: string }) => {
    let colorClass = '';
    
    switch(status) {
      case 'confirmed':
        colorClass = 'bg-green-100 text-green-800';
        break;
      case 'pending':
        colorClass = 'bg-yellow-100 text-yellow-800';
        break;
      case 'canceled':
        colorClass = 'bg-red-100 text-red-800';
        break;
      case 'completed':
        colorClass = 'bg-blue-100 text-blue-800';
        break;
      default:
        colorClass = 'bg-gray-100 text-gray-800';
    }
    
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${colorClass}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-xl font-semibold text-gray-900">
            {userType === 'patient' ? 'My Appointments' : 'Patient Appointments'}
          </h1>
          <div className="mt-3 sm:mt-0">
            <Link href="/dashboard/appointments/new" className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {userType === 'patient' ? 'Book Appointment' : 'Add Appointment'}
            </Link>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        <div className="flex space-x-2 p-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-3 py-2 text-sm font-medium rounded-md whitespace-nowrap ${activeTab === 'upcoming' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Upcoming
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`px-3 py-2 text-sm font-medium rounded-md whitespace-nowrap ${activeTab === 'past' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Past
          </button>
          <button
            onClick={() => setActiveTab('canceled')}
            className={`px-3 py-2 text-sm font-medium rounded-md whitespace-nowrap ${activeTab === 'canceled' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Canceled
          </button>
        </div>
      </div>

      {/* Appointment list */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible" 
        className="space-y-4"
      >
        {getCurrentAppointments().length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-10 border border-gray-200 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="mt-4 text-gray-700 font-medium">No appointments found</h3>
            <p className="mt-1 text-gray-500 text-sm">
              {activeTab === 'upcoming' 
                ? `You don't have any upcoming appointments.` 
                : activeTab === 'past' 
                  ? `You don't have any past appointments.`
                  : `You don't have any canceled appointments.`
              }
            </p>
          </div>
        ) : (
          <>
            {userType === 'patient' ? (
              // Patient view of appointments - simplified for mobile
              getCurrentAppointments().map((appointment: any) => (
                <motion.div
                  key={appointment.id}
                  variants={itemVariants} 
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
                >
                  <div className="lg:flex">
                    <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mr-4">
                          <Image 
                            src={appointment.doctorAvatar} 
                            alt={appointment.doctorName}
                            width={56}
                            height={56}
                            className="rounded-full"
                          />
                        </div>
                        <div>
                          <h3 className="text-base font-medium text-gray-900">{appointment.doctorName}</h3>
                          <p className="text-sm text-gray-500">{appointment.doctorSpecialty}</p>
                          
                          <div className="mt-2 flex flex-col space-y-1">
                            <div className="flex items-center text-sm text-gray-600">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span className="whitespace-nowrap">{formatDate(appointment.date)}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span>{appointment.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-4 sm:mt-0 sm:ml-auto flex flex-col sm:items-end">
                        <StatusBadge status={appointment.status} />
                        
                        <div className="mt-3 flex flex-row space-x-2">
                          <Link href={`/dashboard/appointments/${appointment.id}`} className="text-blue-600 px-3 py-1.5 border border-blue-300 rounded text-sm font-medium hover:bg-blue-50 transition-colors text-center">
                            {activeTab === 'past' ? 'Summary' : 'Details'}
                          </Link>
                          
                          {activeTab === 'upcoming' && appointment.status !== 'canceled' && (
                            <button className="text-red-600 px-3 py-1.5 border border-red-300 rounded text-sm font-medium hover:bg-red-50 transition-colors">
                              Cancel
                            </button>
                          )}
                          
                          {activeTab === 'past' && (
                            <button className="text-purple-600 px-3 py-1.5 border border-purple-300 rounded text-sm font-medium hover:bg-purple-50 transition-colors">
                              Book Again
                            </button>
                          )}
                          
                          {activeTab === 'canceled' && (
                            <button className="text-gray-600 px-3 py-1.5 border border-gray-300 rounded text-sm font-medium hover:bg-gray-50 transition-colors">
                              Reschedule
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              // Doctor view of appointments - simplified for mobile
              getCurrentAppointments().map((appointment: any) => (
                <motion.div
                  key={appointment.id}
                  variants={itemVariants} 
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
                >
                  <div className="p-4 sm:p-5">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 mr-4">
                        <Image 
                          src={appointment.patientAvatar} 
                          alt={appointment.patientName}
                          width={56}
                          height={56}
                          className="rounded-full"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <h3 className="text-base font-medium text-gray-900">{appointment.patientName}</h3>
                            <p className="text-sm text-gray-500">Age: {appointment.patientAge} • Purpose: {appointment.purpose}</p>
                          </div>
                          <StatusBadge status={appointment.status} />
                        </div>
                        
                        <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center text-gray-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>{appointment.date}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{appointment.time}</span>
                          </div>
                        </div>
                        
                        <div className="mt-3 flex flex-wrap gap-2">
                          <Link href={`/dashboard/patients/${appointment.id}`} className="text-blue-600 px-3 py-1.5 border border-blue-300 rounded text-sm font-medium hover:bg-blue-50 transition-colors text-center">
                            Records
                          </Link>
                          
                          {activeTab === 'upcoming' && (
                            <Link href={`/dashboard/appointments/${appointment.id}`} className="text-green-600 px-3 py-1.5 border border-green-300 rounded text-sm font-medium hover:bg-green-50 transition-colors text-center">
                              Start
                            </Link>
                          )}
                          
                          {activeTab === 'past' && (
                            <Link href={`/dashboard/appointments/${appointment.id}`} className="text-purple-600 px-3 py-1.5 border border-purple-300 rounded text-sm font-medium hover:bg-purple-50 transition-colors text-center">
                              Summary
                            </Link>
                          )}
                          
                          {(activeTab === 'upcoming' && appointment.status !== 'canceled') && (
                            <button className="text-red-600 px-3 py-1.5 border border-red-300 rounded text-sm font-medium hover:bg-red-50 transition-colors">
                              Reschedule
                            </button>
                          )}
                          
                          {activeTab === 'canceled' && (
                            <button className="text-gray-600 px-3 py-1.5 border border-gray-300 rounded text-sm font-medium hover:bg-gray-50 transition-colors">
                              Reschedule
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </>
        )}
      </motion.div>
    </div>
  );
};

export default AppointmentsPage;
