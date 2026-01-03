import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import { FiArrowRight, FiHelpCircle, FiPlus, FiMinus } from 'react-icons/fi'
import { FAQ } from '@/lib/types/home.type'
import { Link } from '@/i18n/navigation'



interface Props {
    faqs: FAQ[]
}

const FAQs = ({ faqs = [] }: Props) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  
  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
    
    return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mb-8 md:mb-16"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg md:text-xl font-bold text-gray-800 flex items-center">
          <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 text-blue-600">
            <FiHelpCircle />
          </span>
          Tez-tez verilən suallar
        </h2>
      
      </div>
      
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <motion.div 
            key={faq.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >
            <div 
              onClick={() => toggleFAQ(index)}
              className={`px-5 py-4 flex justify-between items-center cursor-pointer transition-colors ${
                activeIndex === index ? 'bg-blue-50' : 'hover:bg-gray-50'
              }`}
        >
              <h3 className={`font-semibold ${activeIndex === index ? 'text-blue-700' : 'text-gray-800'}`}>
                {faq.question}
              </h3>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                activeIndex === index ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-500'
              }`}>
                {activeIndex === index ? <FiMinus size={14} /> : <FiPlus size={14} />}
              </div>
            </div>
            
            <AnimatePresence>
              {activeIndex === index && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 py-4 border-t border-blue-100 bg-gradient-to-br from-blue-50/50 to-white">
                    <p className="text-gray-600 text-sm">{faq.answer}</p>
        </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    
      {/* Support Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mt-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg text-white p-6 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-2xl"></div>
        <div className="absolute bottom-0 left-10 w-20 h-20 bg-white/10 rounded-full translate-y-10 blur-xl"></div>
        
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-2">Başqa sualınız var?</h3>
          <p className="text-blue-100 mb-4">Sualınızı göndərin və mütəxəssislərimiz qısa müddətdə sizə cavab versinlər.</p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/contact" className="bg-white text-blue-600 hover:bg-blue-50 transition-colors py-2.5 px-5 rounded-lg font-medium text-sm text-center">
              Bizimlə əlaqə saxlayın
          </Link>
          
          
          </div>
        </div>
      </motion.div>
      </motion.section>
  )
}

export default FAQs