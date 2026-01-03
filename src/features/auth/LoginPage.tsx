'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/lib/store/useAuthStore';
import { loginAction } from '@/lib/actions/auth.actions';

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useAuthStore();
  
  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  // Validation and submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{email?: string; password?: string; general?: string}>({});
  
  // Form validation
  const validateForm = () => {
    const newErrors: {email?: string; password?: string} = {};
    
    if (!email) {
      newErrors.email = 'E-poçt ünvanını daxil edin';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Düzgün e-poçt ünvanı daxil edin';
    }
    
    if (!password) {
      newErrors.password = 'Şifrəni daxil edin';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
      if (!validateForm()) return;
      
      setIsSubmitting(true);
      
      try {
        // Call login from our auth store
        const result = await loginAction({ email, password });
        
        // Redirect on successful login
        if (result.success) {
          setUser(result.user);
          router.push('/dashboard');
        } else {
          setErrors({
            general: result.error || 'Giriş zamanı xəta baş verdi'
          });
        }
      } catch (error: any) {
        setErrors({
          general: error?.message || 'Giriş zamanı xəta baş verdi'
        });
      } finally {
        setIsSubmitting(false);
      }
    };
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Error message */}
      {errors.general && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start text-red-700 text-sm">
          <FiAlertCircle className="mt-0.5 mr-2 flex-shrink-0" size={16} />
          <span>{errors.general}</span>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email field */}
        <div>
          <label htmlFor="email" className="block mb-1.5 text-sm font-medium text-gray-700">
            E-poçt
          </label>
          <div className="relative">
            <input
              id="email"
              type="email"
              className={`pl-9 w-full rounded-lg border ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="E-poçt ünvanınız"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
            />
            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            
            {errors.email && (
              <div className="mt-1 text-xs text-red-600">
                {errors.email}
              </div>
            )}
          </div>
        </div>
        
        {/* Password field */}
        <div>
          <div className="flex justify-between mb-1.5">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Şifrə
            </label>
            <Link href="/forgot-password" className="text-xs text-blue-600 hover:underline">
              Şifrəni unutmusunuz?
            </Link>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              className={`pl-9 pr-9 w-full rounded-lg border ${errors.password ? 'border-red-300 bg-red-50' : 'border-gray-200'} p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="Şifrəniz"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
                {errors.password}
              </div>
            )}
          </div>
        </div>
        
        {/* Remember me checkbox */}
        <div className="flex items-center">
          <input
            id="remember"
            type="checkbox"
            className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            disabled={isSubmitting}
          />
          <label htmlFor="remember" className="ml-2 block text-xs text-gray-600">
            Məni xatırla
          </label>
        </div>
        
        {/* Submit button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-2.5 px-4 rounded-lg text-white font-medium transition mt-4 ${
            isSubmitting ? 'bg-blue-400 cursor-wait' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Daxil olunur...
            </span>
          ) : 'Daxil ol'}
        </button>
      </form>
      
      {/* Social login options */}
      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="px-2 bg-white text-gray-500">və ya</span>
          </div>
        </div>
        
        <div className="mt-4 grid gap-2">
          <button
            type="button"
            className="w-full bg-white hover:bg-gray-50 border border-gray-200 py-2 px-3 rounded-lg flex items-center justify-center text-xs font-medium text-gray-800 transition"
          >
            <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.61z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Google ilə davam et
          </button>
          
          <button
            type="button"
            className="w-full bg-[#1877F2] hover:bg-[#166FE5] py-2 px-3 rounded-lg flex items-center justify-center text-xs font-medium text-white transition"
          >
            <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Facebook ilə davam et
          </button>
        </div>
      </div>
    </motion.div>
  );
}
