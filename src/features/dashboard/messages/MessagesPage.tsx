'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import useAuthStore from '@/lib/store/useAuthStore';

// Tip tanımlamaları
interface Message {
  id: string;
  sender: string;
  senderId: string;
  senderAvatar: string;
  senderType: 'doctor' | 'patient';
  content: string;
  timestamp: string;
  isRead: boolean;
}

interface Conversation {
  id: string;
  participantName: string;
  participantAvatar: string;
  participantType: 'doctor' | 'patient';
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

const MessagesPage = () => {
  const { user } = useAuthStore();
  const [userType, setUserType] = useState<'patient' | 'doctor'>('patient');
  const [isMobile, setIsMobile] = useState(false);
  const [activeConversation, setActiveConversation] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Mock conversations data
  const conversations: Conversation[] = [
    {
      id: '1',
      participantName: 'Dr. Michael Smith',
      participantAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      participantType: 'doctor',
      lastMessage: 'Your test results look good. No need to worry.',
      lastMessageTime: '2025-05-08T10:30:00',
      unreadCount: 0
    },
    {
      id: '2',
      participantName: 'Dr. Sarah Johnson',
      participantAvatar: 'https://randomuser.me/api/portraits/women/33.jpg',
      participantType: 'doctor',
      lastMessage: 'Please remember to take your medication regularly.',
      lastMessageTime: '2025-05-07T15:45:00',
      unreadCount: 2
    },
    {
      id: '3',
      participantName: 'Sarah Johnson',
      participantAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      participantType: 'patient',
      lastMessage: 'I\'ve been experiencing headaches since yesterday.',
      lastMessageTime: '2025-05-08T09:15:00',
      unreadCount: 1
    },
    {
      id: '4',
      participantName: 'John Davis',
      participantAvatar: 'https://randomuser.me/api/portraits/men/44.jpg',
      participantType: 'patient',
      lastMessage: 'When should I schedule my next appointment?',
      lastMessageTime: '2025-05-06T11:20:00',
      unreadCount: 0
    }
  ];
  
  // Filter conversations based on user type
  const filteredConversations = conversations.filter(convo => 
    userType === 'doctor' ? convo.participantType === 'patient' : convo.participantType === 'doctor'
  );
  
  // Mock messages for each conversation
  const messagesMap: Record<string, Message[]> = {
    '1': [
      {
        id: 'm1',
        sender: 'Dr. Michael Smith',
        senderId: 'doc1',
        senderAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        senderType: 'doctor',
        content: 'Hello! How are you feeling today?',
        timestamp: '2025-05-08T10:15:00',
        isRead: true
      },
      {
        id: 'm2',
        sender: 'You',
        senderId: 'pat1',
        senderAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        senderType: 'patient',
        content: 'I\'m feeling better today, thank you. When will my test results be available?',
        timestamp: '2025-05-08T10:20:00',
        isRead: true
      },
      {
        id: 'm3',
        sender: 'Dr. Michael Smith',
        senderId: 'doc1',
        senderAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        senderType: 'doctor',
        content: 'Your test results look good. No need to worry.',
        timestamp: '2025-05-08T10:30:00',
        isRead: true
      }
    ],
    '2': [
      {
        id: 'm4',
        sender: 'Dr. Sarah Johnson',
        senderId: 'doc2',
        senderAvatar: 'https://randomuser.me/api/portraits/women/33.jpg',
        senderType: 'doctor',
        content: 'Have you been taking your prescribed medications?',
        timestamp: '2025-05-07T15:30:00',
        isRead: true
      },
      {
        id: 'm5',
        sender: 'You',
        senderId: 'pat1',
        senderAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        senderType: 'patient',
        content: 'Yes, but I sometimes forget the evening dose.',
        timestamp: '2025-05-07T15:40:00',
        isRead: true
      },
      {
        id: 'm6',
        sender: 'Dr. Sarah Johnson',
        senderId: 'doc2',
        senderAvatar: 'https://randomuser.me/api/portraits/women/33.jpg',
        senderType: 'doctor',
        content: 'Please remember to take your medication regularly.',
        timestamp: '2025-05-07T15:45:00',
        isRead: false
      },
      {
        id: 'm7',
        sender: 'Dr. Sarah Johnson',
        senderId: 'doc2',
        senderAvatar: 'https://randomuser.me/api/portraits/women/33.jpg',
        senderType: 'doctor',
        content: 'Setting an alarm might help you remember.',
        timestamp: '2025-05-07T15:46:00',
        isRead: false
      }
    ],
    '3': [
      {
        id: 'm8',
        sender: 'Sarah Johnson',
        senderId: 'pat2',
        senderAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        senderType: 'patient',
        content: 'Hello Doctor, I need some advice.',
        timestamp: '2025-05-08T09:10:00',
        isRead: true
      },
      {
        id: 'm9',
        sender: 'You',
        senderId: 'doc1',
        senderAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        senderType: 'doctor',
        content: 'How can I help you?',
        timestamp: '2025-05-08T09:12:00',
        isRead: true
      },
      {
        id: 'm10',
        sender: 'Sarah Johnson',
        senderId: 'pat2',
        senderAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        senderType: 'patient',
        content: 'I\'ve been experiencing headaches since yesterday.',
        timestamp: '2025-05-08T09:15:00',
        isRead: false
      }
    ],
    '4': [
      {
        id: 'm11',
        sender: 'John Davis',
        senderId: 'pat3',
        senderAvatar: 'https://randomuser.me/api/portraits/men/44.jpg',
        senderType: 'patient',
        content: 'Hello Doctor, thank you for the consultation yesterday.',
        timestamp: '2025-05-06T11:10:00',
        isRead: true
      },
      {
        id: 'm12',
        sender: 'You',
        senderId: 'doc1',
        senderAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        senderType: 'doctor',
        content: 'You\'re welcome! How are you feeling today?',
        timestamp: '2025-05-06T11:15:00',
        isRead: true
      },
      {
        id: 'm13',
        sender: 'John Davis',
        senderId: 'pat3',
        senderAvatar: 'https://randomuser.me/api/portraits/men/44.jpg',
        senderType: 'patient',
        content: 'When should I schedule my next appointment?',
        timestamp: '2025-05-06T11:20:00',
        isRead: true
      }
    ]
  };
  
  // Mobile cihaz kontrolü
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);
  
  // Kullanıcı tipini belirleme
  useEffect(() => {
    if (user?.user_type === 'doctor') {
      setUserType('doctor');
    } else {
      setUserType('patient');
    }
  }, [user]);
  
  // İlk konuşmayı aktif olarak ayarla
  useEffect(() => {
    if (filteredConversations.length > 0 && !activeConversation) {
      setActiveConversation(filteredConversations[0].id);
    }
  }, [filteredConversations, activeConversation]);
  
  // Aktif konuşma değiştiğinde mesajların en altına kaydır
  useEffect(() => {
    scrollToBottom();
  }, [activeConversation]);
  
  // Mesajların en altına kaydırma fonksiyonu
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  // Zaman formatları için yardımcı fonksiyonlar
  const formatMessageTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  const formatConversationDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
      return formatMessageTime(timestamp);
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };
  
  // Yeni mesaj gönderme
  const handleSendMessage = () => {
    if (messageText.trim() === '' || !activeConversation) return;
    
    // Gerçek uygulamada, bu mesajı bir API'ye gönderecektir
    // Şimdilik sadece UI'ı güncelleyelim
    
    setMessageText('');
    
    setTimeout(() => {
      scrollToBottom();
    }, 100);
  };
  
  // Aktif konuşmanın mesajlarını al
  const activeMessages = activeConversation ? messagesMap[activeConversation] || [] : [];
  
  // Aktif konuşma verilerini al
  const activeConversationData = filteredConversations.find(c => c.id === activeConversation);
  
  // Animasyon varyantları
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.05 } 
    }
  };

  const itemVariants = {
    hidden: { y: 10, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };
  
  return (
    <div className="h-full flex flex-col">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex-grow flex flex-col md:flex-row">
        {/* Konuşmalar Listesi - Mobilde aktif konuşma varsa gizlenir */}
        {(!isMobile || !activeConversation) && (
          <div className={`w-full md:w-72 xl:w-80 border-r border-gray-200 flex flex-col ${isMobile ? 'h-full' : ''}`}>
            <div className="p-3 border-b border-gray-200">
              <h1 className="text-lg font-semibold text-gray-900">Messages</h1>
            </div>
            
            <div className="flex-grow overflow-y-auto">
              {filteredConversations.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                  <p>No conversations yet</p>
                </div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="divide-y divide-gray-200"
                >
                  {filteredConversations.map(conversation => (
                    <motion.div
                      key={conversation.id}
                      variants={itemVariants}
                      className={`p-3 cursor-pointer hover:bg-gray-50 transition-colors ${
                        activeConversation === conversation.id ? 'bg-blue-50' : ''
                      }`}
                      onClick={() => {
                        setActiveConversation(conversation.id);
                        if (isMobile) scrollToBottom();
                      }}
                    >
                      <div className="flex items-start">
                        <div className="relative flex-shrink-0">
                          <Image 
                            src={conversation.participantAvatar} 
                            alt={conversation.participantName}
                            width={48}
                            height={48}
                            className="rounded-full"
                          />
                          {conversation.unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                              {conversation.unreadCount}
                            </span>
                          )}
                        </div>
                        
                        <div className="ml-3 flex-grow min-w-0">
                          <div className="flex justify-between items-center">
                            <h3 className="text-sm font-medium text-gray-900 truncate">{conversation.participantName}</h3>
                            <span className="text-xs text-gray-500">{formatConversationDate(conversation.lastMessageTime)}</span>
                          </div>
                          <p className={`text-sm ${conversation.unreadCount > 0 ? 'font-medium text-gray-900' : 'text-gray-500'} truncate`}>
                            {conversation.lastMessage}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
            
            <div className="p-3 border-t border-gray-200">
              <Link 
                href="/dashboard/messages/new" 
                className="flex items-center justify-center w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Message
              </Link>
            </div>
          </div>
        )}
        
        {/* Aktif Konuşma - Mobilde tam genişlik, masaüstünde flex-grow */}
        {(activeConversation && activeConversationData) && (
          <div className={`flex-grow flex flex-col h-full ${isMobile ? 'w-full' : ''}`}>
            {/* Konuşma Başlığı */}
            <div className="flex items-center justify-between p-3 border-b border-gray-200">
              <div className="flex items-center">
                {isMobile && (
                  <button 
                    className="mr-2 p-1 rounded-full hover:bg-gray-100 transition-colors"
                    onClick={() => setActiveConversation(null)}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                )}
                <div className="flex items-center">
                  <Image 
                    src={activeConversationData.participantAvatar} 
                    alt={activeConversationData.participantName}
                    width={40}
                    height={40}
                    className="rounded-full mr-2"
                  />
                  <div>
                    <h2 className="text-sm font-medium text-gray-900">{activeConversationData.participantName}</h2>
                    <p className="text-xs text-gray-500">
                      {activeConversationData.participantType === 'doctor' ? 'Doctor' : 'Patient'}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center">
                <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </button>
                <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </button>
              </div>
            </div>
            
            {/* Mesajlar Alanı */}
            <div className="flex-grow overflow-y-auto p-4">
              <div className="space-y-4">
                {activeMessages.map(message => {
                  const isCurrentUser = 
                    (userType === 'patient' && message.sender === 'You' && message.senderType === 'patient') ||
                    (userType === 'doctor' && message.sender === 'You' && message.senderType === 'doctor');
                  
                  return (
                    <div key={message.id} className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                      <div className="flex items-end max-w-[80%]">
                        {!isCurrentUser && (
                          <Image 
                            src={message.senderAvatar} 
                            alt={message.sender}
                            width={32}
                            height={32}
                            className="rounded-full mr-2 flex-shrink-0 mb-1"
                          />
                        )}
                        
                        <div className={`rounded-2xl py-2 px-3 ${
                          isCurrentUser 
                            ? 'bg-blue-600 text-white rounded-br-none' 
                            : 'bg-gray-100 text-gray-800 rounded-bl-none'
                        }`}>
                          <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
                          <div className={`text-xs mt-1 ${isCurrentUser ? 'text-blue-100' : 'text-gray-500'}`}>
                            {formatMessageTime(message.timestamp)}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
            </div>
            
            {/* Mesaj Giriş Alanı */}
            <div className="p-3 border-t border-gray-200">
              <div className="flex items-end gap-2">
                <div className="flex-grow relative">
                  <textarea
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Type a message..."
                    className="w-full border border-gray-300 rounded-2xl py-2 px-3 focus:ring-blue-500 focus:border-blue-500 resize-none"
                    rows={1}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />
                </div>
                
                <button 
                  className={`p-2.5 rounded-full ${
                    messageText.trim() === '' 
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                  onClick={handleSendMessage}
                  disabled={messageText.trim() === ''}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessagesPage;