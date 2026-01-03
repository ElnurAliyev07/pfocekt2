'use client'
import { CampaignDetail } from '@/lib/types/campaign.type'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiClock, FiUser, FiArrowRight, FiTag, FiCalendar, FiMapPin, FiStar, FiCheck, FiShare2, FiHeart } from 'react-icons/fi'
import { Link } from '@/i18n/navigation'
import Image from 'next/image'
import { formatDateTime, formatDate } from '@/lib/utils/timeUtils'
import CampaignCard from '@/features/common/CampaignCard'
import AppointmentModal from './AppointmentModal'

interface Props {
    campaign: CampaignDetail
}

const CampaignDetailPage: React.FC<Props> = ({ campaign }) => {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const handleBookAppointment = () => {
    setIsAppointmentModalOpen(true)
  }

  const handleCloseAppointmentModal = () => {
    setIsAppointmentModalOpen(false)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: campaign.title,
        text: campaign.description,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      // You can add a toast notification here
    }
  }

  const getDiscountBadge = () => {
    if (campaign.discount_type === 'percentage') {
      return (
        <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center">
          <FiTag className="mr-1" size={14} />
          {campaign.discount_value}% Endirim
        </div>
      )
    } else if (campaign.discount_type === 'free') {
      return (
        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center">
          <FiTag className="mr-1" size={14} />
          Pulsuz
        </div>
      )
    }
    return null
  }

  const isExpired = new Date(campaign.end_date) < new Date()

  return (
    <div className="min-h-screen ">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        {/* Campaign Image */}
        <div className="relative h-64 md:h-96 lg:h-[500px] overflow-hidden">
          <Image
            src={campaign.image || '/grid.png'}
            alt={campaign.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          
          {/* Overlay Content */}
          <div className="absolute inset-0 flex items-end">
            <div className="w-full p-4 md:p-8 text-white">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-3 mb-3">
                  {getDiscountBadge()}
                  <span className="bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs">
                    {campaign.category}
                  </span>
                  {campaign.featured && (
                    <span className="bg-yellow-500 text-black px-2 py-1 rounded-full text-xs font-bold">
                      Tövsiyə olunan
                    </span>
                  )}
                </div>
                
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                  {campaign.title}
                </h1>
                
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center">
                    <FiClock className="mr-1" size={16} />
                    <span>Bitmə tarixi: {formatDateTime(campaign.end_date)}</span>
                  </div>
                  <div className="flex items-center">
                    <FiCalendar className="mr-1" size={16} />
                    <span>Başlama: {formatDate(campaign.start_date)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto py-8">
        <div className="w-full">
          {/* Main Content */}
          <div className="w-full">
            {/* Minimal Pricing Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-lg shadow-sm p-4 mb-8 border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-blue-600">{campaign.discounted_price} ₼</span>
                  <span className="text-sm text-gray-400 line-through">{campaign.original_price} ₼</span>
                  <span className="text-xs text-green-600 font-medium">
                    {Math.round((campaign.savings / campaign.original_price) * 100)}% qənaət
                  </span>
                </div>
                
                {!isExpired && campaign.is_active ? (
                  <button
                    onClick={handleBookAppointment}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                  >
                    <FiCalendar size={14} />
                    Qəbula yazıl
                  </button>
                ) : (
                  <button
                    disabled
                    className="bg-gray-300 text-gray-500 px-4 py-2 rounded-lg text-sm font-medium cursor-not-allowed"
                  >
                    Bitmişdir
                  </button>
                )}
              </div>
            </motion.div>

            {/* Campaign Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl shadow-sm p-6 mb-8"
            >
              <h2 className="text-xl font-bold mb-4">Kampaniya haqqında</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed">
                  {campaign.description}
                </p>
              </div>
            </motion.div>

            {/* Doctor Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm p-6 mb-8"
            >
              <h2 className="text-xl font-bold mb-4 flex items-center">
                <FiUser className="mr-2 text-blue-600" size={20} />
                Həkim haqqında
              </h2>
              
              <div className="flex items-start gap-4">
                <div className="relative">
                  <Image
                    src={campaign.doctor.avatar || '/images/placeholder.svg'}
                    alt={campaign.doctor.full_name}
                    width={80}
                    height={80}
                    className="rounded-full object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-1">{campaign.doctor.full_name}</h3>
                  <p className="text-gray-600 mb-2">{campaign.doctor.profession}</p>
                  <p className="text-sm text-gray-500 mb-3">{campaign.doctor.short_description}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <FiMapPin className="mr-1" size={14} />
                      <span>Bakı, Azərbaycan</span>
                    </div>
                    <div className="flex items-center">
                      <FiStar className="mr-1 text-yellow-500" size={14} />
                      <span>4.8 (120 rəy)</span>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <Link
                      href={`/doctors/${campaign.doctor.slug}`}
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
                    >
                      Profilə bax
                      <FiArrowRight className="ml-1" size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>




          </div>
        </div>

        {/* Related Campaigns */}
        {campaign.other_campaigns && campaign.other_campaigns.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Digər kampaniyalar</h2>
              <Link
                href="/campaigns"
                className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
              >
                Bütün kampaniyalar
                <FiArrowRight className="ml-1" size={16} />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campaign.other_campaigns.slice(0, 3).map((relatedCampaign, index) => (
                <CampaignCard 
                  key={relatedCampaign.id} 
                  campaign={relatedCampaign} 
                  index={index} 
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Appointment Modal */}
      <AppointmentModal
        isOpen={isAppointmentModalOpen}
        doctor={{
          id: campaign.doctor.id,
          first_name: campaign.doctor.full_name.split(' ')[0],
          last_name: campaign.doctor.full_name.split(' ').slice(1).join(' '),
          slug: campaign.doctor.slug,
          avatar: campaign.doctor.avatar,
          profession_name: campaign.doctor.profession,
          phone: null,
          email: '',
          profession: 1,
          experience: 5,
          location: 'Bakı, Azərbaycan',
          short_description: campaign.doctor.short_description,
          rating: 4.8,
          total_reviews: 120,
          price: null
        }}
        onClose={handleCloseAppointmentModal}
      />
    </div>
  )
}

export default CampaignDetailPage