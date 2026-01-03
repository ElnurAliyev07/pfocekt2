'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiPhone, FiCalendar, FiAlertCircle, FiCheck, FiUsers } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

interface PatientRegistrationFormProps {
  onBack: () => void;
}

// Zod schema for form validation
const patientSchema = z.object({
  firstName: z.string().min(1, { message: 'Adınızı daxil edin' }),
  lastName: z.string().min(1, { message: 'Soyadınızı daxil edin' }),
  email: z.string().min(1, { message: 'E-poçt ünvanını daxil edin' })
    .email({ message: 'Düzgün e-poçt ünvanı daxil edin' }),
  phone: z.string().min(1, { message: 'Telefon nömrənizi daxil edin' }),
  dateOfBirth: z.string().min(1, { message: 'Doğum tarixini daxil edin' }),
  gender: z.enum(['male', 'female', 'other'], { 
    errorMap: () => ({ message: 'Cinsinizi seçin' })
  }),
  password: z.string().min(8, { message: 'Şifrə ən azı 8 simvoldan ibarət olmalıdır' }),
  confirmPassword: z.string().min(1, { message: 'Şifrənizi təkrarlayın' }),
  acceptTerms: z.boolean().refine(val => val === true, {
    message: 'Xidmət şərtlərini qəbul edin',
  })
}).refine(data => data.password === data.confirmPassword, {
  message: 'Şifrələr uyğun gəlmir',
  path: ['confirmPassword'],
});

type PatientFormData = z.infer<typeof patientSchema>;

export default function PatientRegistrationForm({ onBack }: PatientRegistrationFormProps) {
  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registrationComplete, setRegistrationComplete] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  
  // Setup React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PatientFormData>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      gender: undefined,
      password: '',
      confirmPassword: '',
      acceptTerms: false
    }
  });
  
  // Form submission handler
  const onSubmit = async (data: PatientFormData) => {
    try {
      setServerError(null);
      
      // Here you would actually call your API
      // const response = await fetch('/api/auth/register/patient', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data)
      // });
      
      // Simulate API call with timeout
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success message
      setRegistrationComplete(true);
      
    } catch (error) {
      setServerError('Qeydiyyat zamanı xəta baş verdi. Yenidən cəhd edin.');
    }
  };
  
  // Success message
  if (registrationComplete) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-4"
      >
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FiCheck className="text-green-600" size={30} />
        </div>
        <h2 className="text-xl font-bold mb-2">Qeydiyyat tamamlandı!</h2>
        <p className="text-gray-600 mb-6">
          E-poçt ünvanınıza təsdiq linki göndərildi. Hesabınızı aktivləşdirmək üçün linkə keçid edin.
        </p>
        <button
          onClick={() => window.location.href = '/login'}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Giriş səhifəsinə keçin
        </button>
      </motion.div>
    );
  }
  
  // Registration form
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header with back button */}
      <div className="flex items-center mb-4">
        <button 
          onClick={onBack}
          className="mr-3 p-1.5 rounded-full hover:bg-gray-100 transition"
          type="button"
        >
          <FiArrowLeft size={18} />
        </button>
        <h2 className="text-lg font-medium">Xəstə qeydiyyatı</h2>
      </div>
      
      {/* Server error message */}
      {serverError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start text-red-700 text-sm">
          <FiAlertCircle className="mt-0.5 mr-2 flex-shrink-0" size={16} />
          <span>{serverError}</span>
        </div>
      )}
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name fields - 2 columns */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="firstName" className="block mb-1 text-sm font-medium text-gray-700">
              Ad
            </label>
            <div className="relative">
              <input
                id="firstName"
                {...register('firstName')}
                type="text"
                className={`pl-9 w-full rounded-lg border ${errors.firstName ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                placeholder="Adınız"
                disabled={isSubmitting}
              />
              <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              
              {errors.firstName && (
                <div className="mt-1 text-xs text-red-600">
                  {errors.firstName.message}
                </div>
              )}
            </div>
          </div>
          
          <div>
            <label htmlFor="lastName" className="block mb-1 text-sm font-medium text-gray-700">
              Soyad
            </label>
            <div className="relative">
              <input
                id="lastName"
                {...register('lastName')}
                type="text"
                className={`pl-9 w-full rounded-lg border ${errors.lastName ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                placeholder="Soyadınız"
                disabled={isSubmitting}
              />
              <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              
              {errors.lastName && (
                <div className="mt-1 text-xs text-red-600">
                  {errors.lastName.message}
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Email */}
        <div>
          <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">
            E-poçt
          </label>
          <div className="relative">
            <input
              id="email"
              {...register('email')}
              type="email"
              className={`pl-9 w-full rounded-lg border ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="E-poçt ünvanınız"
              disabled={isSubmitting}
            />
            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            
            {errors.email && (
              <div className="mt-1 text-xs text-red-600">
                {errors.email.message}
              </div>
            )}
          </div>
        </div>
        
        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block mb-1 text-sm font-medium text-gray-700">
            Telefon
          </label>
          <div className="relative">
            <input
              id="phone"
              {...register('phone')}
              type="tel"
              className={`pl-9 w-full rounded-lg border ${errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="+994 XX XXX XX XX"
              disabled={isSubmitting}
            />
            <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            
            {errors.phone && (
              <div className="mt-1 text-xs text-red-600">
                {errors.phone.message}
              </div>
            )}
          </div>
        </div>
        
        {/* Date of Birth */}
        <div>
          <label htmlFor="dateOfBirth" className="block mb-1 text-sm font-medium text-gray-700">
            Doğum tarixi
          </label>
          <div className="relative">
            <input
              id="dateOfBirth"
              {...register('dateOfBirth')}
              type="date"
              className={`pl-9 w-full rounded-lg border ${errors.dateOfBirth ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
              disabled={isSubmitting}
            />
            <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            
            {errors.dateOfBirth && (
              <div className="mt-1 text-xs text-red-600">
                {errors.dateOfBirth.message}
              </div>
            )}
          </div>
        </div>
        
        {/* Gender Selection */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">
            Cins
          </label>
          <div className="relative">
            <div className="flex space-x-2">
              <div className="flex-1">
                <label className={`flex items-center p-2.5 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${errors.gender ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}>
                  <input
                    {...register('gender')}
                    type="radio"
                    value="male"
                    className="sr-only"
                    disabled={isSubmitting}
                  />
                  <div className="w-4 h-4 mr-3 border-2 rounded-full flex-shrink-0 border-gray-300 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-blue-600 hidden peer-checked:block"></div>
                  </div>
                  <FiUser className="mr-2 text-blue-600" size={16} />
                  <span>Kişi</span>
                </label>
              </div>
              <div className="flex-1">
                <label className={`flex items-center p-2.5 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${errors.gender ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}>
                  <input
                    {...register('gender')}
                    type="radio"
                    value="female"
                    className="sr-only"
                    disabled={isSubmitting}
                  />
                  <div className="w-4 h-4 mr-3 border-2 rounded-full flex-shrink-0 border-gray-300 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-pink-500 hidden peer-checked:block"></div>
                  </div>
                  <FiUser className="mr-2 text-pink-500" size={16} />
                  <span>Qadın</span>
                </label>
              </div>
            </div>
            
            {errors.gender && (
              <div className="mt-1 text-xs text-red-600">
                {errors.gender.message}
              </div>
            )}
          </div>
        </div>
        
        {/* Password */}
        <div>
          <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-700">
            Şifrə
          </label>
          <div className="relative">
            <input
              id="password"
              {...register('password')}
              type={showPassword ? "text" : "password"}
              className={`pl-9 pr-9 w-full rounded-lg border ${errors.password ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="Şifrəniz (ən azı 8 simvol)"
              disabled={isSubmitting}
            />
            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
            
            {errors.password && (
              <div className="mt-1 text-xs text-red-600">
                {errors.password.message}
              </div>
            )}
          </div>
        </div>
        
        {/* Confirm Password */}
        <div>
          <label htmlFor="confirmPassword" className="block mb-1 text-sm font-medium text-gray-700">
            Şifrəni təsdiqləyin
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              {...register('confirmPassword')}
              type={showConfirmPassword ? "text" : "password"}
              className={`pl-9 pr-9 w-full rounded-lg border ${errors.confirmPassword ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="Şifrəni təkrarlayın"
              disabled={isSubmitting}
            />
            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
            
            {errors.confirmPassword && (
              <div className="mt-1 text-xs text-red-600">
                {errors.confirmPassword.message}
              </div>
            )}
          </div>
        </div>
        
        {/* Terms Checkbox */}
        <div className="flex items-start">
          <div className="flex items-center h-5">
            <input
              id="acceptTerms"
              {...register('acceptTerms')}
              type="checkbox"
              className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              disabled={isSubmitting}
            />
          </div>
          <div className="ml-2 text-xs">
            <label htmlFor="acceptTerms" className={`font-medium ${errors.acceptTerms ? 'text-red-600' : 'text-gray-700'}`}>
              <span>Saytın </span>
              <a href="/terms" className="text-blue-600 hover:underline">Xidmət şərtləri</a>
              <span> və </span>
              <a href="/privacy" className="text-blue-600 hover:underline">Məxfilik siyasəti</a>
              <span> ilə razıyam</span>
            </label>
            
            {errors.acceptTerms && (
              <div className="mt-1 text-xs text-red-600">
                {errors.acceptTerms.message}
              </div>
            )}
          </div>
        </div>
        
        {/* Submit button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-2.5 px-4 mt-2 rounded-lg text-white font-medium transition ${
            isSubmitting ? 'bg-blue-400 cursor-wait' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Qeydiyyat...
            </span>
          ) : 'Qeydiyyatdan keç'}
        </button>
      </form>
    </motion.div>
  );
}
