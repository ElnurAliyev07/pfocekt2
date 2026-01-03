import { motion } from 'framer-motion'
import React from 'react'
import Image from 'next/image'
import { Campaign } from '@/lib/types/campaign.type'
import { FiClock, FiUser, FiArrowRight } from 'react-icons/fi'
import { Link } from '@/i18n/navigation'
import { formatDateTime } from '@/lib/utils/timeUtils'

interface Props {
  campaign: Campaign
  index: number
}

const CampaignCard = ({ campaign, index }: Props) => {
  return (
    <motion.div
      key={campaign.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 mx-3 sm:mx-0"
    >
      {/* Şəkil bölməsi */}
      <div className="relative h-40 sm:h-44 md:h-48">
        <Image 
          src={campaign.image || '/images/campaigns/default.jpg'} 
          alt={campaign.title} 
          className="w-full h-full object-cover"
          width={400}
          height={300}
          priority={index < 4} // İlk 4 kart üçün priority
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Endirim badge-i */}
        {campaign.discount_type === 'percentage' && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2.5 py-1 rounded-full text-xs font-semibold shadow-lg">
            {campaign.discount_value}% Endirim
          </div>
        )}
        
        {campaign.discount_type === 'free' && (
          <div className="absolute top-3 left-3 bg-green-500 text-white px-2.5 py-1 rounded-full text-xs font-semibold shadow-lg">
            Pulsuz
          </div>
        )}
        
        {/* Bitiş tarixi */}
        <div className="absolute bottom-3 right-3 text-xs bg-white/90 backdrop-blur-sm text-gray-800 px-2 py-1 rounded-full shadow-sm">
          <FiClock className="inline mr-1" size={10} /> 
          <span className="font-medium">{formatDateTime(campaign.end_date)}</span>
        </div>
      </div>
      
      {/* Məzmun bölməsi */}
      <div className="p-4 space-y-3">
        {/* Başlıq */}
        <Link href={`/campaigns/${campaign.slug}`}>
          <h3 className="font-bold text-base sm:text-lg leading-snug line-clamp-2 hover:text-blue-600 transition-colors duration-200">
            {campaign.title}
          </h3>
        </Link>
        
        {/* Təsvir */}
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
          {campaign.description}
        </p>
        
        {/* Həkim məlumatı */}
        <div className="flex items-center space-x-3 py-2">
          <Link 
            href={`/doctors/${campaign.doctor.slug}`} 
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            {campaign.doctor.avatar ? (
              <div className="relative">
                <Image 
                  src={campaign.doctor.avatar} 
                  alt={campaign.doctor.full_name} 
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100"
                  width={40}
                  height={40}
                />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                <FiUser className="text-blue-600" size={18} />
              </div>
            )}
            
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm text-gray-900 truncate">
                {campaign.doctor.full_name}
              </div>
              <div className="text-gray-500 text-xs truncate">
                {campaign.doctor.profession}
              </div>
            </div>
          </Link>
        </div>
        
        {/* Qiymət və əməliyyat düymələri */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          {/* Qiymət */}
          <div className="flex flex-col">
            {campaign.discounted_price > 0 ? (
              <>
                <span className="text-xs text-gray-500 mb-1">Qiymət</span>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-400 line-through text-sm">
                    {campaign.original_price} ₼
                  </span>
                  <span className="text-blue-600 font-bold text-lg">
                    {campaign.discounted_price} ₼
                  </span>
                </div>
              </>
            ) : (
              <div className="text-green-600 font-semibold text-base">
                Pulsuz
              </div>
            )}
          </div>
          
          {/* Qəbula yazıl düyməsi */}
          <Link 
            href={`/campaigns/${campaign.slug}`}
            className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm hover:shadow-md"
          >
            <span>Qəbula yazıl</span>
            <FiArrowRight className="ml-2" size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default CampaignCard