'use client';

import React, { useState } from 'react'
import { motion } from 'framer-motion';
import Image from 'next/image';

// Define type interfaces for patient and doctor data
interface PatientData {
  name: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  bloodType: string;
  address: string;
  emergencyContact: string;
  allergies: string[];
  chronicConditions: string[];
  avatar: string;
}

interface DoctorData {
  name: string;
  email: string;
  phone: string;
  specialization: string;
  experience: string;
  languages: string[];
  education: string;
  certifications: string[];
  hospitalAffiliations: string[];
  about: string;
  avatar: string;
}

type UserData = PatientData | DoctorData;

const ProfilePage = () => {
  // In a real app, this would come from context/session 
  const [userType, setUserType] = useState<'patient' | 'doctor'>('patient');
  
  // Create a typed function to determine if userData is PatientData
  const isPatientData = (data: UserData): data is PatientData => {
    return 'allergies' in data && 'chronicConditions' in data;
  };
  
  // Create a typed function to determine if userData is DoctorData
  const isDoctorData = (data: UserData): data is DoctorData => {
    return 'hospitalAffiliations' in data && 'languages' in data && 'certifications' in data;
  };
  
  // Dummy user data - would come from API/backend in real implementation
  const userData: UserData = userType === 'patient' ? {
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    phone: '+994 50 123 4567',
    dob: '1985-05-15',
    gender: 'Female',
    bloodType: 'O+',
    address: 'Baku, Azerbaijan',
    emergencyContact: 'John Johnson (+994 50 765 4321)',
    allergies: ['Penicillin', 'Pollen'],
    chronicConditions: ['Asthma'],
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
  } : {
    name: 'Dr. Michael Smith',
    email: 'dr.smith@tibbim.az',
    phone: '+994 50 987 6543',
    specialization: 'Cardiology',
    experience: '15 years',
    languages: ['Azerbaijani', 'Russian', 'English'],
    education: 'Azerbaijan Medical University, 2005',
    certifications: ['Board Certified in Cardiology', 'Advanced Cardiac Life Support'],
    hospitalAffiliations: ['Central Hospital, Baku'],
    about: 'Specialized in non-invasive cardiac care and preventative cardiology.',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  };

  // Tabs for profile sections
  const [activeTab, setActiveTab] = useState('general');

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1 
      } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  // Render appropriate profile section based on active tab
  const renderProfileContent = () => {
    if (activeTab === 'general') {
      if (isPatientData(userData)) {
        // Patient view - using type guard to ensure TypeScript knows it's PatientData
        return (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Full Name</h3>
                <p className="text-gray-900">{userData.name}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Email</h3>
                <p className="text-gray-900">{userData.email}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Phone</h3>
                <p className="text-gray-900">{userData.phone}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Date of Birth</h3>
                <p className="text-gray-900">{userData.dob}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Gender</h3>
                <p className="text-gray-900">{userData.gender}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Blood Type</h3>
                <p className="text-gray-900">{userData.bloodType}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 md:col-span-2">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Address</h3>
                <p className="text-gray-900">{userData.address}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 md:col-span-2">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Emergency Contact</h3>
                <p className="text-gray-900">{userData.emergencyContact}</p>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <h3 className="text-md font-medium text-gray-800 mb-3">Medical Information</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm text-gray-500 font-medium mb-1">Allergies</h4>
                  <div className="flex flex-wrap gap-2">
                    {userData.allergies.map((allergy: string) => (
                      <span key={allergy} className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-sm">
                        {allergy}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm text-gray-500 font-medium mb-1">Chronic Conditions</h4>
                  <div className="flex flex-wrap gap-2">
                    {userData.chronicConditions.map((condition: string) => (
                      <span key={condition} className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-sm">
                        {condition}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      } else if (isDoctorData(userData)) {
        // Doctor view - using type guard to ensure TypeScript knows it's DoctorData
        return (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Full Name</h3>
                <p className="text-gray-900">{userData.name}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Email</h3>
                <p className="text-gray-900">{userData.email}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Phone</h3>
                <p className="text-gray-900">{userData.phone}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Specialization</h3>
                <p className="text-gray-900">{userData.specialization}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Experience</h3>
                <p className="text-gray-900">{userData.experience}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Education</h3>
                <p className="text-gray-900">{userData.education}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 md:col-span-2">
                <h3 className="text-sm text-gray-500 font-medium mb-1">Hospital Affiliations</h3>
                <p className="text-gray-900">{userData.hospitalAffiliations.join(', ')}</p>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <h3 className="text-md font-medium text-gray-800 mb-3">Additional Information</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm text-gray-500 font-medium mb-1">Languages</h4>
                  <div className="flex flex-wrap gap-2">
                    {userData.languages.map((language: string) => (
                      <span key={language} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm">
                        {language}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm text-gray-500 font-medium mb-1">Certifications</h4>
                  <div className="flex flex-wrap gap-2">
                    {userData.certifications.map((cert: string) => (
                      <span key={cert} className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-sm">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm text-gray-500 font-medium mb-1">About</h4>
                  <p className="text-gray-700">{userData.about}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      }
      // Return null as fallback (though this should never happen)
      return null;
    } else if (activeTab === 'security') {
      return (
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Change Password</h3>
          <form className="space-y-4">
            <div>
              <label htmlFor="current-password" className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
              <input type="password" id="current-password" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label htmlFor="new-password" className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
              <input type="password" id="new-password" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
              <input type="password" id="confirm-password" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div className="pt-2">
              <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition duration-200">
                Update Password
              </button>
            </div>
          </form>
        </div>
      );
    } else if (activeTab === 'preferences') {
      return (
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Notification Preferences</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <div>
                <p className="text-sm font-medium text-gray-800">Email Notifications</p>
                <p className="text-xs text-gray-500">Get notified about appointments, messages, and updates</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <div>
                <p className="text-sm font-medium text-gray-800">SMS Notifications</p>
                <p className="text-xs text-gray-500">Get text messages for appointment reminders</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-gray-800">Marketing Communications</p>
                <p className="text-xs text-gray-500">Receive newsletters, promotions, and health tips</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>

          <h3 className="text-lg font-medium text-gray-800 mt-8 mb-4">Language Preferences</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 border-2 border-blue-500 p-3 rounded-lg text-center cursor-pointer">
              <p className="text-blue-700 font-medium">Azerbaijani</p>
            </div>
            <div className="bg-white border border-gray-200 p-3 rounded-lg text-center cursor-pointer hover:bg-gray-50 transition duration-150">
              <p className="text-gray-700 font-medium">Russian</p>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile header with avatar */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        {/* Cover photo - a colored banner */}
        <div className="h-24 md:h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        
        {/* Profile info */}
        <div className="relative px-4 py-5 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end space-y-4 sm:space-y-0">
            {/* Avatar with border */}
            <div className="absolute -top-16 ring-4 ring-white rounded-full overflow-hidden">
              <Image 
                src={userData.avatar} 
                alt={userData.name}
                width={96}
                height={96}
                className="rounded-full"
              />
            </div>
            
            <div className="mt-16 sm:ml-32 sm:mt-0">
              <h1 className="text-2xl font-bold text-gray-900">{userData.name}</h1>
              <p className="text-sm text-gray-500">
                {isPatientData(userData) ? 'Patient' : isDoctorData(userData) ? userData.specialization : ''}
              </p>
            </div>
            
            <div className="sm:ml-auto">
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md transition duration-200">
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Profile tabs */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        <div className="px-4 py-2 sm:px-6 flex space-x-4 overflow-x-auto no-scrollbar">
          <button 
            onClick={() => setActiveTab('general')}
            className={`px-4 py-2 transition duration-200 border-b-2 whitespace-nowrap ${activeTab === 'general' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-700'}`}
          >
            General Information
          </button>
          <button 
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2 transition duration-200 border-b-2 whitespace-nowrap ${activeTab === 'security' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-700'}`}
          >
            Security
          </button>
          <button 
            onClick={() => setActiveTab('preferences')}
            className={`px-4 py-2 transition duration-200 border-b-2 whitespace-nowrap ${activeTab === 'preferences' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-700'}`}
          >
            Preferences
          </button>
        </div>
      </div>
      
      {/* Profile content based on active tab */}
      {renderProfileContent()}
    </div>
  )
}

export default ProfilePage