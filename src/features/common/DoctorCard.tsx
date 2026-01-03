import { motion } from "framer-motion";
import { FiMapPin, FiBriefcase } from "react-icons/fi";
import { Doctor } from "@/lib/types/doctor.type";
import { Link } from "@/i18n/navigation";

// Doctor Card Component
export const DoctorCard = ({ 
    doctor, 
    delay = 0,
    specialtyColor,
    onBookAppointment
  }: { 
    doctor: Doctor, 
    delay?: number,
    specialtyColor: string,
    onBookAppointment: () => void
  }) => {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay }}
        className="bg-white rounded-xl shadow-sm sm:shadow-md overflow-hidden group hover:shadow-lg sm:hover:shadow-xl transition-shadow h-full flex flex-col border border-gray-100"
      >
        <div className="relative w-full aspect-[4/5]">
          <div className="absolute inset-0">
            <img 
              src={doctor.avatar} 
              alt={doctor.first_name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
          </div>
         
          <div className="absolute bottom-2 left-0 right-0 px-2 sm:px-3">
            <div className="w-full flex justify-start">
              <span 
                className="inline-block px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium text-white whitespace-nowrap overflow-visible shadow-sm"
                style={{ 
                  backgroundColor: specialtyColor,
                  maxWidth: '100%',
                  textShadow: '0 1px 2px rgba(0,0,0,0.2)'
                }}
                title={doctor.profession_name}
              >
                {doctor.profession_name}
              </span>
            </div>
          </div>
        </div>
        <div className="p-3 sm:p-4 md:p-5 flex-grow flex flex-col">
          <h3 className="font-bold text-base sm:text-lg mb-1 line-clamp-1" title={`${doctor.first_name} ${doctor.last_name}`}>
            {doctor.first_name} {doctor.last_name}
          </h3>
          
          <div className="flex items-center mb-1 sm:mb-2 text-xs sm:text-sm text-gray-600">
            <FiMapPin className="text-gray-400 mr-1 flex-shrink-0" size={12} />
            <span className="truncate">{doctor.location}</span>
          </div>
          
          <div className="flex items-center mb-1 sm:mb-2">
            <div className="flex items-center text-xs sm:text-sm mr-2">
              <span className="text-yellow-500 mr-0.5">★</span>
              <span className="font-medium">{doctor.rating}</span>
            </div>
            <span className="text-[10px] sm:text-xs text-gray-500 whitespace-nowrap">
              ({doctor.total_reviews} rəy)
            </span>
          </div>
          
          <div className="flex items-center mb-2 sm:mb-3 text-xs sm:text-sm">
            <FiBriefcase className="text-gray-400 mr-1 flex-shrink-0" size={12} />
            <span className="text-gray-600">{doctor.experience} il təcrübə</span>
          </div>
          
          <div className="mt-auto flex gap-1.5 sm:gap-2">
            <Link 
              href={`/doctors/${doctor.slug}`}
              className="flex-1 inline-flex items-center justify-center text-blue-600 hover:bg-blue-50 font-medium text-xs sm:text-sm border border-blue-600 py-1.5 sm:py-2 rounded-lg transition-colors whitespace-nowrap px-1"
            >
              Profilə bax
            </Link>
            <button 
              onClick={onBookAppointment}
              className="flex-1 inline-flex items-center justify-center text-white text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 py-1.5 sm:py-2 rounded-lg transition-colors whitespace-nowrap px-1"
            >
              Qəbula yazıl
            </button>
          </div>
        </div>
      </motion.div>
    );
  };