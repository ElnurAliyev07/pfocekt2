'use client'

import { useState } from 'react'
import { useSettingsStore } from "@/lib/store/useSettingsStore"
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaFacebook, FaInstagram, FaYoutube, FaPinterest, FaTiktok, FaTelegram, FaLinkedin, FaWhatsapp, FaTwitter } from "react-icons/fa"
import { FiSend, FiUser, FiMail, FiMessageSquare, FiEdit } from "react-icons/fi"
import { motion } from "framer-motion"

export default function ContactPage() {
  const { setting } = useSettingsStore()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const socialLinks = [
    { key: 'facebook', url: setting?.social_facebook, icon: <FaFacebook size={18} />, color: 'hover:bg-[#4267B2]' },
    { key: 'instagram', url: setting?.social_instagram, icon: <FaInstagram size={18} />, color: 'hover:bg-gradient-to-r hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7]' },
    { key: 'twitter', url: setting?.social_twitter, icon: <FaTwitter size={18} />, color: 'hover:bg-[#1DA1F2]' },
    { key: 'youtube', url: setting?.social_youtube, icon: <FaYoutube size={18} />, color: 'hover:bg-[#FF0000]' },
    { key: 'linkedin', url: setting?.social_linkedin, icon: <FaLinkedin size={18} />, color: 'hover:bg-[#0A66C2]' },
    { key: 'whatsapp', url: setting?.whatsapp_number, icon: <FaWhatsapp size={18} />, color: 'hover:bg-[#25D366]' },
    { key: 'telegram', url: setting?.telegram_username, icon: <FaTelegram size={18} />, color: 'hover:bg-[#0088cc]' },
    { key: 'tiktok', url: setting?.social_tiktok, icon: <FaTiktok size={18} />, color: 'hover:bg-[#000000]' },
    { key: 'pinterest', url: setting?.social_pinterest, icon: <FaPinterest size={18} />, color: 'hover:bg-[#E60023]' }
  ].filter(social => social.url);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400"
      >
        Əlaqə
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-gray-600 mb-8 max-w-3xl"
      >
        Hər hansı bir sualınız və ya təklifiniz varsa, bizimlə əlaqə saxlayın. Komandamız sizə ən qısa zamanda cavab verəcək.
      </motion.p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <h2 className="text-xl md:text-2xl font-semibold mb-6 flex items-center">
              <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 text-blue-600">
                <FiUser />
              </span>
              Bizimlə əlaqə saxlayın
            </h2>
            
            <div className="space-y-5">
              <motion.div 
                className="flex items-start"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex-shrink-0 mt-1 w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                  <FaMapMarkerAlt className="text-blue-600 text-lg" />
                </div>
                <div className="ml-4">
                  <h3 className="font-medium text-gray-800">Ünvan</h3>
                  <p className="text-gray-600">{setting?.address || "Bakı şəhəri, Səməd Vurğun küçəsi"}</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-start"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex-shrink-0 mt-1 w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                  <FaPhone className="text-blue-600 text-lg" />
                </div>
                <div className="ml-4">
                  <h3 className="font-medium text-gray-800">Telefon</h3>
                  {setting?.contact_phones && setting.contact_phones.length > 0 ? (
                    setting.contact_phones.map((phone) => (
                      <p key={phone.id} className="text-gray-600">{phone.phone}</p>
                    ))
                  ) : (
                    <p className="text-gray-600">+994 50 123 45 67</p>
                  )}
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-start"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex-shrink-0 mt-1 w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                  <FaEnvelope className="text-blue-600 text-lg" />
                </div>
                <div className="ml-4">
                  <h3 className="font-medium text-gray-800">E-poçt</h3>
                  {setting?.contact_emails && setting.contact_emails.length > 0 ? (
                    setting.contact_emails.map((email) => (
                      <p key={email.id} className="text-gray-600">{email.email}</p>
                    ))
                  ) : (
                    <p className="text-gray-600">info@tibbim.az</p>
                  )}
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-start"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex-shrink-0 mt-1 w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                  <FaClock className="text-blue-600 text-lg" />
                </div>
                <div className="ml-4">
                  <h3 className="font-medium text-gray-800">İş saatlarımız</h3>
                  {setting?.working_hours && setting.working_hours.length > 0 ? (
                    setting.working_hours.map((hour) => hour.opening_time && hour.closing_time && (
                      <p key={hour.id} className="text-gray-600">
                        {hour.day_display}: {hour.opening_time?.split(":").slice(0, 2).join(":")} - {hour.closing_time?.split(":").slice(0, 2).join(":")}
                      </p>
                    ))
                  ) : (
                    <>
                      <p className="text-gray-600">Bazar ertəsi - Cümə: 09:00 - 18:00</p>
                      <p className="text-gray-600">Şənbə: 10:00 - 15:00</p>
                    </>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
          
          {socialLinks.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <h2 className="text-xl md:text-2xl font-semibold mb-6">Sosial şəbəkələr</h2>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a 
                    key={social.key} 
                    href={social.url || ""} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 transition-all ${social.color} hover:text-white hover:shadow-md`} 
                    aria-label={`Visit our ${social.key} page`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
        
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
        >
          <h2 className="text-xl md:text-2xl font-semibold mb-6 flex items-center">
            <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 text-blue-600">
              <FiMessageSquare />
            </span>
            Bizə yazın
          </h2>
          
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Ad və Soyad</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiUser className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Adınız və soyadınız"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">E-poçt</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiMail className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="E-poçt ünvanınız"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
              </div>
            </div>
            
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Mövzu</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiEdit className="text-gray-400" />
                </div>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Müraciətinizin mövzusu"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  required
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Mesaj</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                placeholder="Sizə necə kömək edə bilərik? Müraciətinizi ətraflı yazın..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                required
              ></textarea>
            </div>
            
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
              >
                <FiSend className="mr-2" />
                Göndər
              </button>
            </motion.div>
          </form>
        </motion.div>
      </div>
      
      {/* Map */}
      {setting?.map_src && typeof setting.map_src === 'string' && (
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <iframe
              src={setting.map_src}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg"
            ></iframe>
          </div>
        </motion.div>
      )}
    </div>
  );
} 