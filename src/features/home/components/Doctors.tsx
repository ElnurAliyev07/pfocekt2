import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiCalendar, FiUser, FiX, FiMessageCircle, FiMapPin, FiStar } from 'react-icons/fi'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import { Doctor } from '@/lib/types/doctor.type'
import { DoctorCard } from '@/features/common/DoctorCard'
import Image from 'next/image'
import AppointmentModal from '@/features/campaigns/AppointmentModal'

interface Props {
  doctors: Doctor[]
}

const Doctors = ({ doctors = [] }: Props) => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);


  const specialties = [
    { name: 'Kardiologiya', color: '#FF5733' },
    { name: 'Dermotologiya', color: '#3498DB' },
    { name: 'Pediatriya', color: '#2ECC71' },
    { name: 'Ginekologiya', color: '#9B59B6' },
    { name: 'Ortopediya', color: '#E74C3C' },   
  ];
  
  const getSpecialtyColor = (specialty: string) => {
    const foundSpecialty = specialties.find(s => s.name === specialty);
    return foundSpecialty ? foundSpecialty.color : '#6B7280';
  };

  const openBookingModal = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedDoctor(null);
    }, 300);
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mb-8 md:mb-12"
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg md:text-xl font-bold text-gray-800 flex items-center">
          <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 text-blue-600">
            <FiUser />
          </span>
          Həkimlər
        </h2>
        <Link href="/doctors" className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors flex items-center group">
          Hamısına bax
          <FiArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="relative">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1.15}
          centeredSlides={false}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ 
            clickable: true, 
            dynamicBullets: true
          }}
          className="overflow-visible !pb-10 [&_.swiper-pagination]:bottom-0 [&_.swiper-pagination-bullet-active]:!bg-blue-500"
          breakpoints={{
            480: { slidesPerView: 1.5, spaceBetween: 20 },
            768: { slidesPerView: 2.3, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
          }}
        >  
          {doctors.map((doctor, index) => (
            <SwiperSlide key={doctor.id} className="pb-1">
                <DoctorCard 
                    key={doctor.id} 
                    doctor={doctor} 
                    delay={index * 0.05}
                    specialtyColor={getSpecialtyColor(doctor.profession_name)}
                    onBookAppointment={() => openBookingModal(doctor)}
                />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Appointment Modal */}
      {isModalOpen && selectedDoctor && (
        <AppointmentModal
          doctor={selectedDoctor}
          onClose={closeModal}
          isOpen={isModalOpen}
        />
      )}
    </motion.section>
  )
}

export default Doctors