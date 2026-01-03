'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiPhone, FiCalendar, FiMapPin, FiBriefcase, FiAlertCircle, FiCheck, FiUsers, FiFileText } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

interface DoctorRegistrationFormProps {
  onBack: () => void;
}

// Zod schema for form validation
const doctorSchema = z.object({
  // Personal Information
  firstName: z.string().min(1, { message: 'Adınızı daxil edin' }),
  lastName: z.string().min(1, { message: 'Soyadınızı daxil edin' }),
  email: z.string().min(1, { message: 'E-poçt ünvanını daxil edin' })
    .email({ message: 'Düzgün e-poçt ünvanı daxil edin' }),
  phone: z.string().min(1, { message: 'Telefon nömrənizi daxil edin' }),
  dateOfBirth: z.string().min(1, { message: 'Doğum tarixini daxil edin' }),
  gender: z.enum(['male', 'female', 'other'], { 
    errorMap: () => ({ message: 'Cinsinizi seçin' })
  }),
  
  // Professional Information
  specialty: z.string().min(1, { message: 'İxtisasınızı seçin' }),
  licenseNumber: z.string().min(1, { message: 'Lisenziya nömrənizi daxil edin' }),
  experience: z.string().min(1, { message: 'İş təcrübənizi daxil edin' }),
  city: z.string().min(1, { message: 'Şəhəri daxil edin' }),
  
  // Account Information
  password: z.string().min(8, { message: 'Şifrə ən azı 8 simvoldan ibarət olmalıdır' }),
  confirmPassword: z.string().min(1, { message: 'Şifrənizi təkrarlayın' }),
  acceptTerms: z.boolean().refine(val => val === true, {
    message: 'Xidmət şərtlərini qəbul edin',
  })
}).refine(data => data.password === data.confirmPassword, {
  message: 'Şifrələr uyğun gəlmir',
  path: ['confirmPassword'],
});

type DoctorFormData = z.infer<typeof doctorSchema>;

export default function DoctorRegistrationForm({ onBack }: DoctorRegistrationFormProps) {
  // Step tracking
  const [currentStep, setCurrentStep] = useState<number>(1);
  
  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registrationComplete, setRegistrationComplete] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  
  // Specialties list
  const specialties = [
    'Kardiologiya',
    'Nevrologiya',
    'Pediatriya',
    'Dermatologiya',
    'Oftalmologiya',
    'Psixiatriya',
    'Ginekologiya',
    'Urologiya',
    'Endokrinologiya',
    'Ortopediya',
    'Cərrahiyyə',
    'Dietologiya',
    'Onkologiya',
    'Allergologiya',
    'Digər'
  ];
  
  // Setup React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    trigger,
    getValues,
  } = useForm<DoctorFormData>({
    resolver: zodResolver(doctorSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      gender: undefined,
      specialty: '',
      licenseNumber: '',
      experience: '',
      city: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false
    }
  });
  
  // Handle moving to next step
  const handleNextStep = async () => {
    // Validate fields in the current step before moving to next
    if (currentStep === 1) {
      const isValid = await trigger(['firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'gender']);
      if (isValid) {
        setCurrentStep(2);
      }
    } else if (currentStep === 2) {
      const isValid = await trigger(['specialty', 'licenseNumber', 'experience', 'city']);
      if (isValid) {
        setCurrentStep(3);
      }
    }
  };
  
  // Handle moving to previous step
  const handlePrevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };
  
  // Form submission handler
  const onSubmit = async (data: DoctorFormData) => {
    try {
      setServerError(null);
      
      // Here you would actually call your API
      // const response = await fetch('/api/auth/register/doctor', {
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.2 }}
        className="text-center py-8 px-4"
      >
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FiCheck className="text-green-600" size={30} />
        </div>
        <h2 className="text-2xl font-bold mb-2">Qeydiyyat tamamlandı!</h2>
        <p className="text-gray-600 mb-8">Hesabınız uğurla yaradıldı. İndi giriş edə bilərsiniz.</p>
        
        <button 
          onClick={() => window.location.href = '/login'}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-4 py-2.5 transition-colors"
        >
          Daxil ol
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
          onClick={currentStep === 1 ? onBack : handlePrevStep}
          className="mr-3 p-1.5 rounded-full hover:bg-gray-100 transition"
          type="button"
        >
          <FiArrowLeft size={18} />
        </button>
        <h2 className="text-lg font-medium">Həkim qeydiyyatı</h2>
        
        {/* Step indicators */}
        <div className="flex ml-auto space-x-1">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`w-6 h-1 rounded-full ${currentStep >= step ? 'bg-blue-500' : 'bg-gray-200'}`}
            />
          ))}
        </div>
      </div>
      
      {/* Server error message */}
      {serverError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start text-red-700 text-sm">
          <FiAlertCircle className="mt-0.5 mr-2 flex-shrink-0" size={16} />
          <span>{serverError}</span>
        </div>
      )}
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Step 1: Personal Information */}
        {currentStep === 1 && (
          <div className="rounded-lg bg-gray-50 p-3 pb-4 mb-1">
          <h3 className="font-medium text-sm text-gray-700 mb-3">Şəxsi məlumatlar</h3>
          
          {/* Name fields - 2 columns */}
          <div className="grid grid-cols-2 gap-3 mb-3">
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
          
          {/* Contact Information */}
          <div className="space-y-3">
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
        
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Cins
              </label>
              <div className="grid grid-cols-3 gap-3">
                <div className={`flex items-center p-2.5 rounded-lg border ${errors.gender ? 'border-red-300' : 'border-gray-200'} ${getValues('gender') === 'male' ? 'bg-blue-50 border-blue-200' : ''}`}>
                  <input
                    id="male"
                    {...register('gender')}
                    type="radio"
                    value="male"
                    className="hidden"
                    disabled={isSubmitting}
                  />
                  <label htmlFor="male" className="flex items-center cursor-pointer w-full">
                    <div className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center ${getValues('gender') === 'male' ? 'bg-blue-500' : 'bg-gray-200'}`}>
                      {getValues('gender') === 'male' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </div>
                    <span>Kişi</span>
                  </label>
                </div>
                
                <div className={`flex items-center p-2.5 rounded-lg border ${errors.gender ? 'border-red-300' : 'border-gray-200'} ${getValues('gender') === 'female' ? 'bg-blue-50 border-blue-200' : ''}`}>
                  <input
                    id="female"
                    {...register('gender')}
                    type="radio"
                    value="female"
                    className="hidden"
                    disabled={isSubmitting}
                  />
                  <label htmlFor="female" className="flex items-center cursor-pointer w-full">
                    <div className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center ${getValues('gender') === 'female' ? 'bg-blue-500' : 'bg-gray-200'}`}>
                      {getValues('gender') === 'female' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </div>
                    <span>Qadın</span>
                  </label>
                </div>
                
                <div className={`flex items-center p-2.5 rounded-lg border ${errors.gender ? 'border-red-300' : 'border-gray-200'} ${getValues('gender') === 'other' ? 'bg-blue-50 border-blue-200' : ''}`}>
                  <input
                    id="other"
                    {...register('gender')}
                    type="radio"
                    value="other"
                    className="hidden"
                    disabled={isSubmitting}
                  />
                  <label htmlFor="other" className="flex items-center cursor-pointer w-full">
                    <div className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center ${getValues('gender') === 'other' ? 'bg-blue-500' : 'bg-gray-200'}`}>
                      {getValues('gender') === 'other' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </div>
                    <span>Digər</span>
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
          </div>
        )}
        
        {/* Step navigation buttons */}
        {currentStep === 1 && (
          <button
            type="button"
            onClick={handleNextStep}
            className="w-full py-2.5 px-4 rounded-lg text-white font-medium bg-blue-600 hover:bg-blue-700 transition"
          >
            Davam et
          </button>
        )}

        {/* Password Section - moved to step 3 */}
        {currentStep === 3 && (
        <div className="rounded-lg bg-gray-50 p-3 pb-4">
          <h3 className="font-medium text-sm text-gray-700 mb-3">Hesab məlumatları</h3>
          
          <div className="space-y-3">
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
        <div className="flex items-start mt-4">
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
          </div>
        </div>
        )}
        
        {/* Step 2: Professional Information */}
        {currentStep === 2 && (
          <div className="rounded-lg bg-gray-50 p-3 pb-4">
            <h3 className="font-medium text-sm text-gray-700 mb-3">Peşə məlumatları</h3>
            
            <div className="space-y-3">
              <div>
                <label htmlFor="specialty" className="block mb-1 text-sm font-medium text-gray-700">
                  İxtisas
                </label>
                <div className="relative">
                  <select
                    id="specialty"
                    {...register('specialty')}
                    className={`pl-9 w-full rounded-lg border ${errors.specialty ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    disabled={isSubmitting}
                  >
                    <option value="">İxtisasınızı seçin</option>
                    {specialties.map((specialty) => (
                      <option key={specialty} value={specialty}>{specialty}</option>
                    ))}
                  </select>
                  <FiBriefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  
                  {errors.specialty && (
                    <div className="mt-1 text-xs text-red-600">
                      {errors.specialty.message}
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <label htmlFor="licenseNumber" className="block mb-1 text-sm font-medium text-gray-700">
                  Lisenziya nömrəsi
                </label>
                <div className="relative">
                  <input
                    id="licenseNumber"
                    {...register('licenseNumber')}
                    type="text"
                    className={`pl-9 w-full rounded-lg border ${errors.licenseNumber ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    placeholder="Lisenziya nömrəniz"
                    disabled={isSubmitting}
                  />
                  <FiFileText className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  
                  {errors.licenseNumber && (
                    <div className="mt-1 text-xs text-red-600">
                      {errors.licenseNumber.message}
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <label htmlFor="experience" className="block mb-1 text-sm font-medium text-gray-700">
                  İş təcrübəsi (il)
                </label>
                <div className="relative">
                  <input
                    id="experience"
                    {...register('experience')}
                    type="number"
                    min="0"
                    className={`pl-9 w-full rounded-lg border ${errors.experience ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    placeholder="Təcrübə illəri"
                    disabled={isSubmitting}
                  />
                  <FiUsers className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  
                  {errors.experience && (
                    <div className="mt-1 text-xs text-red-600">
                      {errors.experience.message}
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <label htmlFor="city" className="block mb-1 text-sm font-medium text-gray-700">
                  Şəhər
                </label>
                <div className="relative">
                  <input
                    id="city"
                    {...register('city')}
                    type="text"
                    className={`pl-9 w-full rounded-lg border ${errors.city ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    placeholder="İşlədiyiniz şəhər"
                    disabled={isSubmitting}
                  />
                  <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  
                  {errors.city && (
                    <div className="mt-1 text-xs text-red-600">
                      {errors.city.message}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Navigation/Submit buttons based on current step */}
        <div className="flex space-x-3">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={handlePrevStep}
              className="flex-1 py-2.5 px-4 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition"
            >
              Geri
            </button>
          )}
          
          {currentStep === 2 && (
            <button
              type="button"
              onClick={handleNextStep}
              className="flex-1 py-2.5 px-4 rounded-lg text-white font-medium bg-blue-600 hover:bg-blue-700 transition"
            >
              Davam et
            </button>
          )}
          
          {currentStep === 3 && (
        <button
          type="submit"
          disabled={isSubmitting}
              className={`flex-1 py-2.5 px-4 rounded-lg text-white font-medium transition ${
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
          )}
        </div>
      </form>
    </motion.div>
  );
}
