'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiPackage, FiX, FiCheck, FiSend, FiCalendar, FiFilter } from 'react-icons/fi';
import Link from 'next/link';

interface Package {
  id: number;
  title: string;
  description: string;
  image: string;
  category: 'marketing' | 'events' | 'advertising';
  price?: string;
  features?: string[];
}

export default function PackagesPage() {
  const [activePackage, setActivePackage] = useState<Package | null>(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactType, setContactType] = useState<'whatsapp' | 'form' | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // These would come from an API in production
  const packages: Package[] = [
    {
      id: 1,
      title: "Əsas SMM Paketi",
      description: "Kiçik biznesiniz üçün sosial media marketinq həlləri ilə onlayn varlığınızı gücləndirin. Bu paket sosial media hesablarınızın idarə edilməsi və kontentin yaradılmasını əhatə edir.",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2574&auto=format&fit=crop",
      category: "marketing",
      price: "300 AZN/ay",
      features: ['Sosial media idarəetməsi', 'Kontentin yaradılması', 'Həftəlik hesabatlar', 'Commentlərin idarəsi']
    },
    {
      id: 2,
      title: "Premium TV Reklam Kampaniyası",
      description: "Brendinizi geniş auditoriyaya çatdırmaq üçün professional TV reklam paketimiz. Məzmun yaradılmasından yayımlanmasına qədər tam xidmət.",
      image: "https://images.unsplash.com/photo-1586899028174-e7098604235b?q=80&w=2671&auto=format&fit=crop",
      category: "advertising",
      price: "5000 AZN",
      features: ['30 saniyəlik reklam çarxı', 'Professional çəkiliş', 'Tam prodakşn', 'Strateji yayım planı']
    },
    {
      id: 3,
      title: "Korporativ Tədbir Təşkili",
      description: "Şirkətiniz üçün yaddaqalan və professional təşkil olunmuş korporativ tədbirlər. İşçilərinizin motivasiyasını və komanda ruhunu artırın.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2670&auto=format&fit=crop",
      category: "events",
      price: "Müraciət əsasında",
      features: ['Tam tədbir planlaması', 'Məkan təşkili', 'Texniki avadanlıq', 'Ketering xidmətləri']
    },
    {
      id: 4,
      title: "Sosial Media Reklam Kampaniyaları",
      description: "Facebook, Instagram və digər sosial şəbəkələrdə hədəflənmiş reklam kampaniyaları ilə satışlarınızı və müştəri bazanızı artırın.",
      image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?q=80&w=2670&auto=format&fit=crop",
      category: "marketing",
      price: "500 AZN/ay",
      features: ['Reklam strategiyası', 'A/B testləri', 'Hədəfli reklam', 'ROI analizi']
    },
    {
      id: 5,
      title: "Radio Reklam Paketi",
      description: "Məhsul və xidmətlərinizi radio dinləyicilərinə çatdırmaq üçün effektiv radio reklam həlləri. Tam paket xidmət təqdim edirik.",
      image: "https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?q=80&w=2670&auto=format&fit=crop",
      category: "advertising",
      price: "1500 AZN",
      features: ['Radio çarxı hazırlanması', 'Səsləndirmə xidməti', 'Strategiyalı yayım planı', 'Effektivlik ölçməsi']
    },
    {
      id: 6,
      title: "Açılış Mərasimi Təşkili",
      description: "Yeni ofis, filial və ya mağazanızın açılışını unudulmaz bir tədbir kimi həyata keçirək. Bütün təşkilati işləri biz öz üzərimizə götürürük.",
      image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=2562&auto=format&fit=crop",
      category: "events",
      price: "Müraciət əsasında",
      features: ['Qonaq siyahısı', 'Dəvətnamələr', 'Press-reliz', 'Fotoreportaj']
    },
    {
      id: 7,
      title: "İnfluencer Marketinq Kampaniyası",
      description: "Məhsul və ya xidmətlərinizi tanıtmaq üçün tanınmış influencerlərlə əməkdaşlıq edin. Biz sizin üçün ən uyğun influencerləri tapırıq.",
      image: "https://images.unsplash.com/photo-1590650213165-c1fef80648c4?q=80&w=2574&auto=format&fit=crop",
      category: "marketing",
      price: "2000 AZN",
      features: ['İnfluencer seçimi', 'Kampaniya strategiyası', 'Məzmun hazırlanması', 'Nəticələrin analizi']
    },
    {
      id: 8,
      title: "Digital Billboard Reklamı",
      description: "Şəhərin ən işlək nöqtələrində yerləşən digital bilboardlarda reklam yerləşdirmə xidməti ilə brendinizin görünürlüyünü artırın.",
      image: "https://images.unsplash.com/photo-1617913547154-a8f498549595?q=80&w=2670&auto=format&fit=crop",
      category: "advertising",
      price: "3000 AZN/ay",
      features: ['Strategiyalı yerləşdirmə', 'Reklam dizaynı', 'Statistik analiz', 'Rotasiya imkanı']
    },
    {
      id: 9,
      title: "Konfrans və Seminar Təşkili",
      description: "Professional konfrans və seminarların təşkili ilə brendinizi və ekspertliyinizi vurğulayın. Bütün logistika və təşkilati məsələləri həll edirik.",
      image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=2670&auto=format&fit=crop",
      category: "events",
      price: "Müraciət əsasında",
      features: ['Spiker əlaqələndirilməsi', 'Qeydiyyat sistemi', 'Məkan icarəsi', 'Texniki dəstək']
    }
  ];

  const categories = [
    { id: 'all', name: 'Hamısı' },
    { id: 'marketing', name: 'SMM' },
    { id: 'advertising', name: 'TV Reklam' },
    { id: 'events', name: 'Xüsusi Tədbirlər' }
  ];

  const filteredPackages = activeCategory === 'all' 
    ? packages 
    : packages.filter(pkg => pkg.category === activeCategory);

  const openContactModal = (pkg: Package) => {
    setActivePackage(pkg);
    setShowContactModal(true);
  };

  const closeModal = () => {
    setShowContactModal(false);
    setTimeout(() => {
      setContactType(null);
      setActivePackage(null);
    }, 300);
  };

  return (
    <div className="py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 mb-4 md:mb-0"
        >
          Paketlər
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full md:w-auto"
        >
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button 
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full transition-colors flex items-center text-sm ${
                  activeCategory === category.id 
                    ? 'bg-indigo-600 text-white font-medium' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {activeCategory === category.id && (
                  <FiCheck className="mr-1" />
                )}
                {category.name}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-10"
      >
        <p className="text-gray-600 max-w-3xl">
          Brendinizin inkişafı üçün professional marketinq, reklam və tədbir paketlərimiz. Hər bir biznesin tələblərinə uyğun həllər təklif edirik.
        </p>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
      >
        {filteredPackages.map((pkg, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            key={pkg.id}
          >
            <PackageCard 
              pkg={pkg} 
              openContactModal={openContactModal} 
            />
          </motion.div>
        ))}
        
        {filteredPackages.length === 0 && (
          <div className="col-span-3 py-20 text-center">
            <p className="text-gray-500">Bu kateqoriyada heç bir paket tapılmadı.</p>
          </div>
        )}
      </motion.div>
      
      {/* Custom Package CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl mb-12"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Xüsusi tələblər üçün paket hazırlayaq?</h2>
          <p className="mb-6 text-indigo-100">
            Biznesinizin spesifik ehtiyaclarına uyğun xüsusi paket yarada bilərik. Bizimlə əlaqə saxlayın və sizə uyğun həll təklif edək.
          </p>
          <button
            onClick={() => openContactModal({
              id: 0,
              title: "Xüsusi Paket",
              description: "Biznesinizin ehtiyaclarına uyğun xüsusi hazırlanmış həllər",
              image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop",
              category: "marketing"
            })}
            className="bg-white text-indigo-600 hover:bg-indigo-50 px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center"
          >
            <FiCalendar className="mr-2" />
            Bizə müraciət edin
          </button>
        </div>
      </motion.div>
      
      {/* FAQ Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mb-12"
      >
        <h2 className="text-2xl font-bold mb-6">Tez-tez verilən suallar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="font-bold mb-2">Paketlər necə işləyir?</h3>
            <p className="text-gray-600">Hər bir paket müəyyən xidmətlər toplusunu əhatə edir. Sizə uyğun paketi seçdikdən sonra bizimlə əlaqə saxlayaraq daha ətraflı məlumat ala bilərsiniz.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="font-bold mb-2">Ödəniş necə həyata keçirilir?</h3>
            <p className="text-gray-600">Paketdən asılı olaraq ödəniş müxtəlif ola bilər. Bəzi paketlər üçün avans ödənişi tələb olunur, bəziləri üçün isə aylıq ödəniş mümkündür.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="font-bold mb-2">Xüsusi paketlər sifariş edə bilərəmmi?</h3>
            <p className="text-gray-600">Bəli, biznesinizin ehtiyaclarına uyğun xüsusi paketlər hazırlaya bilərik. Bunun üçün bizimlə əlaqə saxlayın.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="font-bold mb-2">Paketləri necə müqayisə edə bilərəm?</h3>
            <p className="text-gray-600">Hər bir paketin təfərrüatları ilə tanış olduqdan sonra suallarınızı bizə ünvanlaya bilərsiniz. Sizə ən uyğun paketi seçməkdə kömək edəcəyik.</p>
          </div>
        </div>
      </motion.section>
      
      {/* Contact Modal */}
      {showContactModal && activePackage && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden"
          >
            {/* Modal Header */}
            <div className="bg-indigo-600 p-4 text-white relative">
              <button 
                onClick={closeModal} 
                className="absolute right-4 top-4 bg-white/20 hover:bg-white/30 rounded-full p-1.5 transition-colors"
              >
                <FiX className="text-white" />
              </button>
              <h3 className="text-lg font-bold">{activePackage.title}</h3>
              <p className="text-indigo-100 text-sm mt-1">Əlaqə üsulunu seçin</p>
            </div>

            {contactType === null ? (
              <div className="p-6">
                <div className="mb-5">
                  <div className="bg-indigo-50 p-4 rounded-xl">
                    <p className="text-gray-700 text-sm">{activePackage.description}</p>
                    
                    {activePackage.features && (
                      <ul className="mt-3 space-y-1">
                        {activePackage.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <FiCheck className="text-indigo-600 mr-2 mt-1 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    
                    {activePackage.price && (
                      <div className="mt-3 text-center">
                        <span className="text-gray-500 text-sm">Başlanğıc qiyməti</span>
                        <p className="text-indigo-600 font-bold text-xl">{activePackage.price}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-3 mt-6">
                  <button 
                    onClick={() => setContactType('whatsapp')}
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg flex items-center justify-center font-medium transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                    </svg>
                    WhatsApp ilə əlaqə
                  </button>
                  <button 
                    onClick={() => setContactType('form')}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg flex items-center justify-center font-medium transition-colors"
                  >
                    <FiSend className="mr-2 text-lg" /> 
                    Onlayn form ilə müraciət
                  </button>
                </div>
              </div>
            ) : contactType === 'whatsapp' ? (
              <div className="p-6">
                <div className="bg-green-50 p-5 rounded-xl mb-5">
                  <div className="flex items-center mb-3">
                    <div className="bg-green-500 text-white p-2 rounded-full mr-3">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                      </svg>
                    </div>
                    <h4 className="font-bold text-green-800">WhatsApp əlaqə</h4>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">
                    Aşağıdakı nömrə ilə WhatsApp vasitəsilə əlaqə saxlayın:
                  </p>
                  <a 
                    href={`https://wa.me/994501234567?text=Salam, ${activePackage.title} paketi haqqında ətraflı məlumat almaq istəyirəm.`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-lg font-bold text-green-600 block bg-white py-3 rounded-lg text-center border border-green-200 hover:bg-green-100 transition-colors"
                  >
                    +994 50 123 45 67
                  </a>
                </div>
                <button 
                  onClick={() => setContactType(null)}
                  className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center mx-auto"
                >
                  <FiArrowRight className="mr-1 rotate-180" />
                  Geri qayıt
                </button>
              </div>
            ) : (
              <div className="p-6">
                <h4 className="font-medium mb-4 text-gray-800">Əlaqə formu</h4>
                
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ad, Soyad</label>
                    <input 
                      type="text" 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Ad və soyadınızı daxil edin"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">E-poçt</label>
                    <input 
                      type="email" 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Email ünvanınızı daxil edin"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
                    <input 
                      type="tel" 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="+994 XX XXX XX XX"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Qeydlər</label>
                    <textarea 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 h-24"
                      placeholder="Əlavə qeydlərinizi buraya yazın"
                    ></textarea>
                  </div>
                  
                  <div className="flex justify-between pt-2">
                    <button 
                      type="button"
                      onClick={() => setContactType(null)}
                      className="text-gray-600 hover:text-gray-800 font-medium"
                    >
                      Geri qayıt
                    </button>
                    <button 
                      type="button"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-medium"
                    >
                      Göndər
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}

// Extracted card component
const PackageCard = ({ pkg, openContactModal, delay = 0 }: { 
  pkg: Package, 
  openContactModal: (pkg: Package) => void,
  delay?: number 
}) => {
  const categoryColors = {
    marketing: { bg: 'bg-blue-600', text: 'text-blue-600' },
    advertising: { bg: 'bg-purple-600', text: 'text-purple-600' },
    events: { bg: 'bg-amber-600', text: 'text-amber-600' }
  };
  
  const color = categoryColors[pkg.category] || { bg: 'bg-indigo-600', text: 'text-indigo-600' };
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col"
    >
      {/* Package Image */}
      <div className="relative">
        <div className="relative h-44 overflow-hidden">
          <img 
            src={pkg.image} 
            alt={pkg.title} 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        </div>
        
        {/* Category Badge */}
        <div className={`absolute top-3 left-3 z-10 ${color.bg} text-white text-xs px-2.5 py-1 rounded-md uppercase font-medium tracking-wide`}>
          {pkg.category === 'marketing' ? 'SMM' : 
           pkg.category === 'advertising' ? 'TV Reklam' : 'Tədbir'}
        </div>
        
        {/* Package title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="font-bold text-lg">{pkg.title}</h3>
        </div>
      </div>
      
      {/* Package Details */}
      <div className="p-4 flex-grow flex flex-col justify-between">
        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">{pkg.description}</p>
        
        {/* Features quick preview */}
        {pkg.features && pkg.features.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center space-x-1">
              {pkg.features.slice(0, 3).map((feature, index) => (
                <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-700">{feature.split(' ')[0]}</span>
              ))}
              {pkg.features.length > 3 && (
                <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-700">+{pkg.features.length - 3}</span>
              )}
            </div>
          </div>
        )}
        
        {/* Price */}
        {pkg.price && (
          <div className="mb-4">
            <p className="text-xs text-gray-500">Başlanğıc qiyməti</p>
            <p className={`font-bold text-lg ${color.text}`}>{pkg.price}</p>
          </div>
        )}
        
        {/* Action Buttons */}
        <div className="mt-auto">
          <button 
            onClick={() => openContactModal(pkg)}
            className={`w-full ${color.bg} hover:bg-opacity-90 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center`}
          >
            <FiCalendar className="mr-2" />
            Ətraflı məlumat al
          </button>
        </div>
      </div>
    </motion.div>
  );
};