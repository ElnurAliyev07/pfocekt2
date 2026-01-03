'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiMessageSquare, FiCalendar, FiUser, FiArrowRight } from "react-icons/fi";
import { DoctorDetail } from '@/lib/types/doctor.type';

interface AppointmentModalProps {
  isOpen: boolean;
  doctor: DoctorDetail | null;
  onClose: () => void;
}

const AppointmentModal = ({ isOpen, doctor, onClose }: AppointmentModalProps) => {
  const [bookingMethod, setBookingMethod] = useState<'whatsapp' | 'form' | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  
  const handleWhatsAppBooking = () => {
    if (doctor?.phone) {
      window.open(`https://wa.me/${doctor.phone.replace(/\D/g, '')}?text=Hörmətli ${doctor.first_name} ${doctor.last_name}, sizin qəbulunuza yazılmaq istəyirəm.`, '_blank');
    }
  };
  
  // Handle clicks outside modal to close it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && doctor && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-lg flex items-center justify-center z-50 p-4"
        >
          <motion.div 
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden"
          >
            <div className="p-5 border-b border-gray-100">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Qəbul üçün müraciət</h3>
                <button 
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FiX size={24} />
                </button>
              </div>
            </div>
            
            <div className="p-5">
              <div className="flex items-center mb-4">
                {doctor.avatar ? (
                  <img 
                    src={doctor.avatar} 
                    alt={`${doctor.first_name} ${doctor.last_name}`} 
                    className="w-12 h-12 rounded-full object-cover mr-3"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mr-3">
                    <FiUser size={20} className="text-gray-400" />
                  </div>
                )}
                <div>
                  <h4 className="font-bold leading-tight">{doctor.first_name} {doctor.last_name}</h4>
                  {doctor.profession?.name && (
                    <p className="text-sm text-gray-600">{doctor.profession.name}</p>
                  )}
                </div>
              </div>
              
              {!bookingMethod ? (
                <div className="space-y-4">
                  <p className="text-gray-700 mb-4">Qəbula yazılmaq üçün aşağıdakı variantlardan birini seçin:</p>
                  
                  {doctor.phone && (
                    <button 
                      onClick={() => setBookingMethod('whatsapp')}
                      className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white mr-3">
                          <FiMessageSquare size={20} />
                        </div>
                        <div>
                          <h4 className="font-medium">WhatsApp</h4>
                          <p className="text-sm text-gray-500">Həkim ilə birbaşa əlaqə</p>
                        </div>
                      </div>
                      <FiArrowRight />
                    </button>
                  )}
                  
                  <button 
                    onClick={() => setBookingMethod('form')}
                    className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white mr-3">
                        <FiCalendar size={20} />
                      </div>
                      <div>
                        <h4 className="font-medium">Onlayn forma</h4>
                        <p className="text-sm text-gray-500">Görüş vaxtları və form doldurmaq</p>
                      </div>
                    </div>
                    <FiArrowRight />
                  </button>
                </div>
              ) : bookingMethod === 'whatsapp' ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                    <FiMessageSquare size={28} />
                  </div>
                  <h4 className="font-medium mb-2">WhatsApp ilə əlaqə</h4>
                  <p className="text-gray-600 mb-6">
                    {doctor.first_name} {doctor.last_name} ilə birbaşa WhatsApp vasitəsilə əlaqə saxlayıb qəbul üçün müraciət edə bilərsiniz.
                  </p>
                  <button 
                    onClick={handleWhatsAppBooking}
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg transition-colors flex items-center justify-center"
                  >
                    <FiMessageSquare className="mr-2" /> WhatsApp ilə əlaqə
                  </button>
                  <button 
                    onClick={() => setBookingMethod(null)}
                    className="mt-3 text-gray-600 hover:text-gray-800"
                  >
                    Geri qayıt
                  </button>
                </div>
              ) : (
                <div>
                  <h4 className="font-medium mb-3">Boş vaxtlar:</h4>
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 -mx-1 px-1">
                    <button className="px-3 py-1.5 rounded-full text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 whitespace-nowrap">Bugün 9:00</button>
                    <button className="px-3 py-1.5 rounded-full text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 whitespace-nowrap">Bugün 11:30</button>
                    <button className="px-3 py-1.5 rounded-full text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 whitespace-nowrap">Bugün 14:00</button>
                    <button className="px-3 py-1.5 rounded-full text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 whitespace-nowrap">Sabah 10:30</button>
                    <button className="px-3 py-1.5 rounded-full text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 whitespace-nowrap">Sabah 15:00</button>
                    <button className="px-3 py-1.5 rounded-full text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 whitespace-nowrap">Sabah 16:30</button>
                  </div>

                  <form className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-gray-700 mb-1 text-sm font-medium">Ad Soyad</label>
                        <input 
                          type="text" 
                          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" 
                          placeholder="Adınız və soyadınız"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 mb-1 text-sm font-medium">Telefon</label>
                        <input 
                          type="tel" 
                          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" 
                          placeholder="+994 XX XXX XX XX"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1 text-sm font-medium">Qeyd</label>
                      <textarea 
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" 
                        placeholder="Şikayətləriniz haqqında məlumat verin"
                        rows={2}
                      ></textarea>
                    </div>

                    <div className="pt-1 flex gap-2">
                      <button 
                        type="button" 
                        onClick={() => setBookingMethod(null)}
                        className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Geri
                      </button>
                      <button 
                        type="button" 
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors"
                      >
                        Qəbul təsdiqlə
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AppointmentModal;