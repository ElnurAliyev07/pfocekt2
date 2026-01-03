"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiCalendar,
  FiMapPin,
  FiStar,
  FiPhone,
  FiMail,
  FiBriefcase,
  FiAward,
  FiHeart,
  FiMessageCircle,
  FiCheck,
  FiArrowLeft,
  FiSend,
  FiFileText,
  FiVideo,
  FiInfo,
  FiActivity,
} from "react-icons/fi";
import { DoctorDetail } from "@/lib/types/doctor.type";
import { BlogCard } from "../common/BlogCard";
import Image from "next/image";
import AppointmentDetailModal from "./components/modals/AppointmentDetailModal";
import { formatDateTime } from "@/lib/utils/timeUtils";
import { VideoCard } from "../common/VideoCard";
import VideoModal from "../common/modals/VideoModal";
import { Video } from "@/lib/types/video.type";
type TabType = "about" | "blogs" | "videos";

export default function DoctorDetailPage({ doctor }: { doctor: DoctorDetail }) {
  const [activeTab, setActiveTab] = useState<TabType>("about");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  // Helper function to render stars
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          className={`text-lg ${
            i <= rating ? "text-yellow-500" : "text-gray-300"
          }`}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  // Helper to render tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case "blogs":
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctor.blogs.map((post) => (
                <BlogCard key={post.id} post={post} categoryColor="blue" />
              ))}
            </div>
          </motion.div>
        );

      case "videos":
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctor.videos.map((video) => (
                <VideoCard key={video.id} video={video} openModal={() => {
                  setSelectedVideo(video);
                  setIsVideoModalOpen(true);
                }} />
              ))}
            </div>
          </motion.div>
        );

      default: // 'about' tab
        return (
          <div>
            {/* About section */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm p-6 mb-8"
            >
              <h2 className="text-xl font-bold mb-4">Haqqında</h2>
              <div dangerouslySetInnerHTML={{ __html: doctor.bio || "" }} className="custom-html-content text-gray-600 mb-4 leading-relaxed"></div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {doctor.specializations.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3">
                    İxtisaslar
                  </h3>
                  <ul className="space-y-2">
                    {doctor.specializations.map((subspecialty, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-blue-500 mr-2 mt-1">
                          <FiCheck size={14} />
                        </span>
                        <span>{subspecialty.title}</span>
                      </li>
                    ))}
                    </ul>
                  </div>
                )}
                {doctor.languages.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-3">Dillər</h3>
                  <ul className="space-y-2">
                    {doctor.languages.map((language, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-blue-500 mr-2 mt-1">
                          <FiCheck size={14} />
                        </span>
                        <span>{language.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              </div>
            </motion.section>

            {doctor?.services?.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-white rounded-xl shadow-sm p-6 sm:p-8 mb-8"
              >
                <div className="mb-2">
                  <h2 className="text-xl font-bold">Xidmətlər</h2>
                </div>
                <p className="text-gray-500 text-sm mb-6">Təklif olunan xidmətlər</p>

                <div className="grid grid-cols-1 gap-4 sm:gap-6">
                  {doctor.services.map((service, index) => (
                    <motion.div
                      key={service.id || index}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.05 * index }}
                      whileHover={{ y: -2 }}
                      className="group relative rounded-xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-4 sm:p-5 shadow-sm hover:shadow-md transition-all"
                    >
                      <div className="flex items-start">
                        {service.icon ? (
                          <div className="mr-3 mt-0.5 w-10 h-10 rounded-lg overflow-hidden ring-1 ring-blue-100 bg-blue-50 relative">
                            <Image
                              src={service.icon}
                              alt={service.title || 'Xidmət ikonu'}
                              fill
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <span className="mr-3 mt-0.5 w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center ring-1 ring-blue-100">
                            <FiActivity size={18} />
                          </span>
                        )}

                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors truncate">
                            {service.title}
                          </h3>
                          {service.description && (
                            <p className="text-gray-600 text-sm mt-1">
                              {service.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {doctor.educations.length > 0 && (
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  <div className="flex items-center mb-4">
                    <span className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-3">
                      <FiAward size={20} />
                    </span>
                    <h2 className="text-xl font-bold">Təhsil</h2>
                  </div>

                  <div className="space-y-4">
                    {doctor.educations.map((edu) => (
                      <div
                        key={edu.id}
                        className="border-l-2 border-blue-200 pl-4 pb-1"
                      >
                        <p className="font-semibold text-gray-800">
                          {edu.degree}
                        </p>
                        <p className="text-gray-600">{edu.institution}</p>
                        <p className="text-sm text-gray-500">
                          {edu.start_year} - {edu.finish_year}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.section>
              )}
              {doctor.experiences.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="bg-white rounded-xl shadow-sm p-6"
              >
                <div className="flex items-center mb-4">
                  <span className="bg-indigo-100 text-indigo-600 p-2 rounded-lg mr-3">
                    <FiBriefcase size={20} />
                  </span>
                  <h2 className="text-xl font-bold">İş təcrübəsi</h2>
                </div>

                <div className="space-y-4">
                  {doctor.experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="border-l-2 border-indigo-200 pl-4 pb-1"
                    >
                      <p className="font-semibold text-gray-800">
                        {exp.position}
                      </p>
                      <p className="text-gray-600">{exp.organization}</p>
                      <p className="text-sm text-gray-500">
                        {exp.start_year} - {exp.finish_year}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.section>
              )}
            </div>

            {/* Reviews section */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="bg-white rounded-xl shadow-sm p-6 mb-8"
              id="reviews"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <span className="bg-yellow-100 text-yellow-600 p-2 rounded-lg mr-3">
                    <FiStar size={20} />
                  </span>
                  <h2 className="text-xl font-bold">Pasiyent rəyləri</h2>
                </div>
              
              </div>

              <div className="mb-8">
                <div className="flex items-center mb-2">
                  <div className="flex items-center text-yellow-500 mr-2">
                    {renderStars(Number(doctor.rating))}
                  </div>
                  <span className="text-xl font-bold">{doctor.rating}</span>
                  <span className="text-gray-500 ml-2">
                    ({doctor.total_reviews} rəy)
                  </span>
                </div>

                <div className="h-2 bg-gray-200 rounded-full w-full mt-2 mb-6">
                  <div
                    className="h-2 bg-yellow-500 rounded-full"
                    style={{ width: `${(Number(doctor.rating) / 5) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-6">
                {doctor.comments.map((review) => (
                  <div
                    key={review.id}
                    className="border-b border-gray-100 pb-6 last:border-0"
                  >
                    <div className="flex items-start">
                      <div className="mr-4">
                        <img
                          src={
                            review.user_avatar ||
                            `https://ui-avatars.com/api/?name=${review.user_name}&background=random`
                          }
                          alt={review.user_name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap justify-between mb-1">
                          <h4 className="font-semibold text-gray-800">
                            {review.user_name}
                          </h4>
                          <span className="text-sm text-gray-500">
                            {formatDateTime(review.date)}
                          </span>
                        </div>
                        <div className="flex items-center mb-2">
                          {renderStars(review.rating)}
                        </div>
                        <p className="text-gray-600">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>
        );
    }
  };

  // Create the FiEye component as it seems to be missing
  const FiEye = ({
    className,
    size,
  }: {
    className?: string;
    size?: number;
  }) => (
    <svg
      stroke="currentColor"
      fill="none"
      strokeWidth="2"
      viewBox="0 0 24 24"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      height={size}
      width={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  );

  const openAppointmentModal = () => {
    setIsModalOpen(true);
  };

  const closeAppointmentModal = () => {
    setIsModalOpen(false);
  };

  const handleCallDoctor = () => {
    if (doctor.phone) {
      window.location.href = `tel:${doctor.phone}`;
    }
  };

  const handleSendMessage = () => {
    if (!doctor.phone) return;
    
    // Format phone for WhatsApp (remove spaces, dashes, etc.)
    const formattedPhone = doctor.phone.replace(/\D/g, '');
    if (formattedPhone) {
      window.location.href = `https://wa.me/${formattedPhone}`;
    }
  };

  return (
    <div className="py-2 px-2 sm:px-4 max-w-7xl mx-auto">
      {/* Back Button */}
      <Link
        href="/doctors"
        className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 transition-colors"
      >
        <FiArrowLeft className="mr-2" />
        Həkimlər siyahısına qayıt
      </Link>

      {/* Doctor Profile Header */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl shadow-lg overflow-hidden mb-6 sm:mb-10"
      >
        <div className="flex flex-col sm:flex-row">
          <div className="w-full sm:w-1/3 h-64 sm:h-auto relative bg-gray-100 flex items-center justify-center">
            {doctor.avatar ? (
              <Image
                fill
                src={doctor.avatar}
                alt={`${doctor.first_name} ${doctor.last_name}`}
                className="w-full h-full object-cover"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-600 text-4xl font-bold">
                {doctor.first_name?.[0]}{doctor.last_name?.[0]}
              </div>
            )}
          </div>
          <div className="w-full sm:w-2/3 p-4 sm:p-6 md:p-8">
            <div className="flex items-center mb-2">
              {doctor.profession && (
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium text-white bg-red-500 mr-2">
                  {doctor.profession.name}
                </span>
              )}
              <div className="flex items-center">
                <div className="flex items-center text-yellow-500 mr-1">
                  {renderStars(Number(doctor.rating))}
                </div>
                <span className="text-sm text-gray-600 ml-1">
                  ({doctor.total_reviews} rəy)
                </span>
              </div>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold mb-3">
              {doctor.first_name} {doctor.last_name}
            </h1>

            <div className="flex flex-wrap gap-y-3 text-gray-600 mb-5">
              <div className="w-full md:w-1/2 flex items-center">
                <FiBriefcase className="text-blue-500 mr-2" />
                <span>{doctor.experience} il təcrübə</span>
              </div>
              <div className="w-full md:w-1/2 flex items-center">
                <FiMapPin className="text-blue-500 mr-2" />
                <span>
                  {doctor.location?.split(",")[0]},{" "}
                  {doctor.location?.split(",")[1]}
                </span>
              </div>
              <div className="w-full md:w-1/2 flex items-center">
                <FiMail className="text-blue-500 mr-2" />
                <span>{doctor.email}</span>
              </div>
              <div className="w-full md:w-1/2 flex items-center">
                <FiPhone className="text-blue-500 mr-2" />
                <span>{doctor.phone}</span>
              </div>

              {doctor.current_works.length > 0 && (
                <div className="w-full mt-2">
                  <div className="flex items-center text-blue-500 font-medium mb-1">
                    <FiHeart className="mr-2" />
                  </div>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {doctor.current_works.map((hospital, index) => (
                      <span
                        key={index}
                        className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full"
                      >
                        {hospital.organization}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-3">
                <button
                  onClick={openAppointmentModal}
                  className="col-span-2 inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg transition-colors shadow-md text-sm sm:text-base"
                >
                  <FiCalendar className="mr-2 flex-shrink-0" />
                  <span className="truncate">Görüş təyin et</span>
                </button>
                <button 
                  onClick={handleCallDoctor}
                  className="inline-flex items-center justify-center bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-2 sm:px-4 py-2 rounded-lg transition-colors text-sm sm:text-base"
                >
                  <FiPhone className="mr-1 sm:mr-2 flex-shrink-0" />
                  <span className="truncate">Zəng et</span>
                </button>
                <button 
                  onClick={handleSendMessage}
                  className="inline-flex items-center justify-center bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-2 sm:px-4 py-2 rounded-lg transition-colors text-sm sm:text-base"
                >
                  <FiMessageCircle className="mr-1 sm:mr-2 flex-shrink-0" />
                  <span className="truncate">Mesaj</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-md mb-8 overflow-hidden">
        <div className="flex overflow-x-auto no-scrollbar border-b">
          <button
            onClick={() => setActiveTab("about")}
            className={`flex-1 sm:flex-none flex items-center justify-center px-3 sm:px-6 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === "about"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
            }`}
          >
            <FiInfo className="mr-1 sm:mr-2 flex-shrink-0" />
            <span className="text-xs sm:text-sm">Həkim haqqında</span>
          </button>
          <button
            onClick={() => setActiveTab("blogs")}
            className={`flex-1 sm:flex-none flex items-center justify-center px-3 sm:px-6 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === "blogs"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
            }`}
          >
            <FiFileText className="mr-1 sm:mr-2 flex-shrink-0" />
            <span className="text-xs sm:text-sm mr-1">Bloqlar</span>
            <span className="bg-gray-100 text-gray-700 text-xs rounded-full px-1.5 py-0.5">
              {doctor.blogs.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("videos")}
            className={`flex-1 sm:flex-none flex items-center justify-center px-3 sm:px-6 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === "videos"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
            }`}
          >
            <FiVideo className="mr-1 sm:mr-2 flex-shrink-0" />
            <span className="text-xs sm:text-sm mr-1">Videolar</span>
            <span className="bg-gray-100 text-gray-700 text-xs rounded-full px-1.5 py-0.5">
              {doctor.videos.length}
            </span>
          </button>
        </div>

        <div className="p-4 sm:p-6">{renderTabContent()}</div>
      </div>

      {/* Appointment Modal */}
      <AppointmentDetailModal
        isOpen={isModalOpen}
        doctor={doctor}
        onClose={closeAppointmentModal}
      />
      <VideoModal
        isOpen={isVideoModalOpen}
        video={selectedVideo}
       
        onClose={() => setIsVideoModalOpen(false)}
      />
    </div>
  );
}
