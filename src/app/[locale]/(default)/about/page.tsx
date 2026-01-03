'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FiUsers, FiAward, FiClock, FiHeart, FiCalendar, FiMapPin, FiMail, FiPhone, FiMessageSquare, FiArrowRight } from 'react-icons/fi';

// Interfaces (unchanged from previous response)
interface Stat {
  id: number;
  value: string;
  label: string;
  order: number;
}

interface Value {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  items: { id: number; subtitle: string; description: string }[];
}

interface Contact {
  id: number;
  title: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  working_hours: string;
}

interface AboutData {
  title: string;
  description: string;
  image_url: string | null;
}

interface ApiResponse {
  about: AboutData | null;
  stats: Stat[];
  values: Value[];
  contacts: Contact[];
}

const AboutPage = () => {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
        if (!baseUrl) throw new Error('API URL təyin edilməyib');
        const apiUrl = `${baseUrl}/api/about`;
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('Məlumatlar yüklənə bilmədi');
        const result: ApiResponse = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Bilinməyən xəta');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="text-center py-12">Yüklənir...</div>;
  if (error) return <div className="text-center py-12 text-red-600">Xəta: {error}</div>;
  if (!data) return null;

  // Stat icons
  const getStatIcon = (index: number) => {
    const icons = [<FiUsers />, <FiAward />, <FiHeart />, <FiClock />];
    return icons[index % icons.length];
  };

  // Contact icons
  const getContactIcon = (title: string) => {
    if (title.includes('Ünvan')) return <FiMapPin className="text-blue-600" />;
    if (title.includes('Dəstək') || title.includes('Telefon')) return <FiPhone className="text-blue-600" />;
    if (title.includes('E-mail')) return <FiMail className="text-blue-600" />;
    if (title.includes('Saat')) return <FiClock className="text-blue-600" />;
    if (title.includes('Qəbul')) return <FiCalendar className="text-blue-600" />;
    return <FiMessageSquare className="text-blue-600" />;
  };

  // Default contact data
  const defaultContacts = [
    {
      id: 1,
      title: 'Bizimlə əlaqə',
      description: 'Bizimlə əlaqə saxlamaq üçün aşağıdakı məlumatlardan istifadə edə bilərsiniz.',
      address: 'Bakı şəhəri, Nizami küçəsi 203B',
      phone: '+994 (12) 555-55-55',
      email: 'info@tibbim.az',
      working_hours: 'Həftəiçi: 09:00 - 18:00\nHəftəsonu: 10:00 - 16:00',
    },
  ];

  // Use API data if available, otherwise fallback to default
  const contactsToDisplay = data.contacts.length > 0 ? data.contacts : defaultContacts;

  return (
    <div className="pb-12">
      {/* Hero Section */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600"
          >
            Haqqımızda
          </motion.h1>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-xl md:text-2xl font-semibold mb-3 text-gray-800">{data.about?.title || 'Həkimlərlə xəstələri birləşdirən platforma'}</h2>
            <div
              className="text-gray-600 mb-4 text-sm md:text-base"
              dangerouslySetInnerHTML={{ __html: data.about?.description || '' }}
            />
            <div className="flex space-x-3 mt-6">
              <Link href="/doctors" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                Həkimlərimiz <FiArrowRight />
              </Link>
              <Link href="/contact" className="flex items-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg text-sm hover:bg-blue-50 transition-colors">
                Bizimlə əlaqə <FiMessageSquare />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative h-[240px] md:h-[320px] rounded-xl overflow-hidden shadow-md"
          >
            <Image
              src={data.about?.image_url || 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=2940&auto=format&fit=crop'}
              alt="Tibbim sağlamlıq mərkəzi"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mb-12"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {data.stats.map((stat, index) => (
            <div key={stat.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="flex justify-center text-blue-500 mb-2">
                <span className="text-xl">{getStatIcon(index)}</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800">{stat.value}</h3>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Our Values */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mb-12"
      >
        {data.values.map((value) => (
          <div key={value.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-xl md:text-2xl font-semibold mb-6 text-gray-800">{value.title}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {value.items.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                  <h3 className="text-lg font-semibold mb-2 text-gray-800">{item.subtitle}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </motion.section>

      {/* Contact Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 md:p-8">
          {contactsToDisplay.map((contact) => (
            <React.Fragment key={`contact-${contact.id}`}>
              <h2 className="text-xl md:text-2xl font-semibold mb-4 text-gray-800">{contact.title}</h2>
              <p className="text-gray-600 mb-6 text-sm md:text-base">{contact.description}</p>
            </React.Fragment>
          ))}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-start">
              <div className="bg-white p-2 rounded-lg mr-3">
                <FiMapPin className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-md font-medium text-gray-800">Ofis ünvanı</h3>
                <p className="text-sm text-gray-600">{contactsToDisplay[0].address || 'Bakı şəhəri, Nizami küçəsi 203B'}</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-white p-2 rounded-lg mr-3">
                <FiPhone className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-md font-medium text-gray-800">Dəstək xətti</h3>
                <p className="text-sm text-gray-600">{contactsToDisplay[0].phone || '+994 (12) 555-55-55'}</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-white p-2 rounded-lg mr-3">
                <FiMail className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-md font-medium text-gray-800">E-mail</h3>
                <p className="text-sm text-gray-600">{contactsToDisplay[0].email || 'info@tibbim.az'}</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-white p-2 rounded-lg mr-3">
                <FiClock className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-md font-medium text-gray-800">Dəstək saatları</h3>
                <p className="text-sm text-gray-600">
                  {(contactsToDisplay[0].working_hours || 'Həftəiçi: 09:00 - 18:00\nHəftəsonu: 10:00 - 16:00')
                    .split('\n').map((line, i) => (
                      <React.Fragment key={i}>{line}<br/></React.Fragment>
                    ))
                  }
                </p>
              </div>
            </div>

            <div className="flex items-start md:col-span-2 lg:col-span-2">
              <div className="bg-white p-2 rounded-lg mr-3">
                <FiCalendar className="text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-md font-medium text-gray-800">Həkim qəbuluna yazılın</h3>
                <p className="text-sm text-gray-600 mb-2">Platformamız vasitəsilə mütəxəssis həkimlərə yazılın</p>
                <Link href="/doctors" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                  Həkimlərə bax <FiArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default AboutPage;