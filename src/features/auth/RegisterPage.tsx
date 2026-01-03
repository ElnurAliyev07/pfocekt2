'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiUserPlus } from 'react-icons/fi';
import PatientRegistrationForm from './components/PatientRegistrationForm';
import DoctorRegistrationForm from './components/DoctorRegistrationForm';

type UserType = 'patient' | 'doctor' | null;

export default function RegisterPage() {
  // User type selection state
  const [userType, setUserType] = useState<UserType>(null);
  
  // Render user type selection screen
  const renderUserTypeSelection = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      <h2 className="text-lg font-medium text-gray-800 mb-4">Hesab növünüzü seçin</h2>
      
      <div className="grid md:grid-cols-2 gap-4">
        {/* Patient Option */}
        <button
          onClick={() => setUserType('patient')}
          className="flex flex-col items-center p-5 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="button"
          aria-label="Xəstə hesabı yaratmaq üçün seçin"
        >
          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-3">
            <FiUser className="text-blue-600" size={24} />
          </div>
          <h3 className="font-medium text-base mb-1">Xəstə</h3>
          <p className="text-gray-500 text-sm text-center">
            Həkimlərlə əlaqə saxlamaq və randevu təyin etmək üçün
          </p>
        </button>
        
        {/* Doctor Option */}
        <button
          onClick={() => setUserType('doctor')}
          className="flex flex-col items-center p-5 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="button"
          aria-label="Həkim hesabı yaratmaq üçün seçin"
        >
          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-3">
            <FiUserPlus className="text-blue-600" size={24} />
          </div>
          <h3 className="font-medium text-base mb-1">Həkim</h3>
          <p className="text-gray-500 text-sm text-center">
            Xəstələr qəbul etmək və onlayn tibbi xidmətlər göstərmək üçün
          </p>
        </button>
      </div>
      
      <p className="text-xs text-gray-500 text-center mt-6">
        Qeydiyyatdan keçməklə, saytın <a href="/terms" className="text-blue-600 hover:underline">istifadə şərtləri</a> və <a href="/privacy" className="text-blue-600 hover:underline">məxfilik siyasəti</a> ilə razılaşmış olursunuz.
      </p>
    </motion.div>
  );
  
  // Handle back to user type selection
  const handleBackToSelection = () => {
    setUserType(null);
  };
  
  // Render appropriate form based on user type
  return (
    <div>
      {userType === null && renderUserTypeSelection()}
      
      {userType === 'patient' && (
        <PatientRegistrationForm onBack={handleBackToSelection} />
      )}
      
      {userType === 'doctor' && (
        <DoctorRegistrationForm onBack={handleBackToSelection} />
      )}
    </div>
  );
}
