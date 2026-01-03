'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { FaSpinner } from 'react-icons/fa';
import { useLoadingStore } from '@/lib/store/useLoadingStore';

interface LoadingProps {
  variant?: 'default' | 'fullscreen' | 'inline';
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
  useGlobalState?: boolean;
}

const Loading = ({ 
  variant = 'default', 
  size = 'md', 
  text,
  className = '',
  useGlobalState = false
}: LoadingProps) => {
  const t = useTranslations('common.loading');
  const { isLoading, loadingText, loadingVariant, loadingSize } = useLoadingStore();

  // Eğer global state kullanılıyorsa ve loading false ise, componenti gösterme
  if (useGlobalState && !isLoading) return null;

  // Global state kullanılıyorsa, global değerleri kullan
  const currentVariant = useGlobalState ? loadingVariant : variant;
  const currentSize = useGlobalState ? loadingSize : size;
  const currentText = useGlobalState ? loadingText : text;

  // Memoize size and variant classes to prevent recalculation on every render
  const sizeClasses = useMemo(() => ({
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  }), []);

  const variantClasses = useMemo(() => ({
    default: 'fixed inset-0 bg-white/80 backdrop-blur-sm z-[1200]',
    fullscreen: 'fixed inset-0 bg-white z-50',
    inline: 'relative'
  }), []);

  const containerClasses = useMemo(() => ({
    default: 'flex items-center justify-center min-h-screen',
    fullscreen: 'flex items-center justify-center min-h-screen',
    inline: 'flex items-center justify-center'
  }), []);

  const textClasses = useMemo(() => ({
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }), []);

  // Memoize animation settings to avoid recreating objects on each render
  const animationSettings = useMemo(() => ({
    animate: { rotate: 360 },
    transition: { 
      duration: 1, 
      repeat: Infinity, 
      ease: 'linear' as const
    }
  }), []);

  // Calculate final classes once
  const finalVariantClass = useMemo(() => 
    variantClasses[currentVariant || 'default'], 
    [variantClasses, currentVariant]
  );
  
  const finalContainerClass = useMemo(() => 
    containerClasses[currentVariant || 'default'], 
    [containerClasses, currentVariant]
  );
  
  const finalSizeClass = useMemo(() => 
    sizeClasses[currentSize || 'md'], 
    [sizeClasses, currentSize]
  );
  
  const finalTextClass = useMemo(() => 
    textClasses[currentSize || 'md'], 
    [textClasses, currentSize]
  );

  return (
    <div className={`${finalVariantClass} ${className}`}>
      <div className={finalContainerClass}>
        <div className="text-center">
          <motion.div
            animate={animationSettings.animate}
            transition={animationSettings.transition}
            className={`${finalSizeClass} text-blue-500 mx-auto`}
          >
            <FaSpinner className="w-full h-full" />
          </motion.div>
          {currentText && (
            <p className={`mt-2 text-gray-600 ${finalTextClass}`}>
              {currentText}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(Loading); 