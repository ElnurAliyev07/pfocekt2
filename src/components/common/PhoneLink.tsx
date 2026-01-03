'use client';

import React from 'react';
import { FaPhoneAlt } from 'react-icons/fa';

export interface PhoneLinkProps {
  phoneNumber: string;
  className?: string;
}

const PhoneLink: React.FC<PhoneLinkProps> = ({ phoneNumber, className = '' }) => {
  return (
    <a
      href={`tel:${phoneNumber}`}
      className={`flex items-center justify-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-md hover:bg-blue-50 transition-colors border border-blue-200 ${className}`}
    >
      <FaPhoneAlt className="h-5 w-5" />
      {phoneNumber}
    </a>
  );
};

export default PhoneLink;
