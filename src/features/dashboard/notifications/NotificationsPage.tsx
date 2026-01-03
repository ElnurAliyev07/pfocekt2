'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'appointment' | 'message' | 'system' | 'reminder' | 'news';
  isRead: boolean;
  actionUrl?: string;
  senderImage?: string;
}

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Appointment Reminder',
      message: 'Your appointment with Dr. Michael Smith is tomorrow at 10:30 AM.',
      time: '2025-05-08T09:00:00',
      type: 'appointment',
      isRead: false,
      actionUrl: '/dashboard/appointments/1'
    },
    {
      id: '2',
      title: 'New Message',
      message: 'Dr. Sarah Johnson sent you a new message regarding your recent lab results.',
      time: '2025-05-07T15:45:00',
      type: 'message',
      isRead: false,
      actionUrl: '/dashboard/messages',
      senderImage: 'https://randomuser.me/api/portraits/women/33.jpg'
    },
    {
      id: '3',
      title: 'Prescription Refill',
      message: 'Your prescription for Amoxicillin has been refilled and is ready for pickup.',
      time: '2025-05-06T14:20:00',
      type: 'reminder',
      isRead: true
    },
    {
      id: '4',
      title: 'Medical Record Updated',
      message: 'Your medical record was updated with recent lab results.',
      time: '2025-05-05T11:15:00',
      type: 'system',
      isRead: true,
      actionUrl: '/dashboard/records'
    },
    {
      id: '5',
      title: 'New Medical Research',
      message: 'New research on diabetes management shows promising results.',
      time: '2025-05-04T16:45:00',
      type: 'news',
      isRead: true,
      actionUrl: '/dashboard/news'
    }
  ]);
  
  const [filter, setFilter] = useState<string>('all');
  const [isMobile, setIsMobile] = useState<boolean>(false);
  
  React.useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    checkIfMobile();
    
    // Add event listener
    window.addEventListener('resize', checkIfMobile);
    
    // Clean up
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.05 } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };
  
  // Format date for display
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    
    // Check if it's today
    if (date.toDateString() === now.toDateString()) {
      return `Today at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    
    // Check if it's yesterday
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    if (date.toDateString() === yesterday.toDateString()) {
      return `Yesterday at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    
    // Otherwise, show the full date
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' }) + 
           ' at ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  // Filter notifications
  const filteredNotifications = filter === 'all' 
    ? notifications 
    : filter === 'unread'
      ? notifications.filter(notification => !notification.isRead)
      : notifications.filter(notification => notification.type === filter);
  
  // Mark a notification as read
  const markAsRead = (id: string) => {
    setNotifications(prevNotifications => 
      prevNotifications.map(notification => 
        notification.id === id 
          ? { ...notification, isRead: true } 
          : notification
      )
    );
  };
  
  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications(prevNotifications => 
      prevNotifications.map(notification => ({ ...notification, isRead: true }))
    );
  };
  
  // Get icon for notification type
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'appointment':
        return (
          <div className="p-2 bg-blue-100 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        );
      case 'message':
        return (
          <div className="p-2 bg-green-100 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
        );
      case 'system':
        return (
          <div className="p-2 bg-gray-100 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
        );
      case 'reminder':
        return (
          <div className="p-2 bg-purple-100 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
        );
      case 'news':
        return (
          <div className="p-2 bg-amber-100 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
          </div>
        );
      default:
        return (
          <div className="p-2 bg-gray-100 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        );
    }
  };
  
  return (
    <div className="space-y-4">
      {/* Page header */}
      <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Notifications</h1>
            <p className="text-sm text-gray-500 mt-1">
              Stay updated with your medical appointments and important information
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            {!isMobile && (
              <button 
                onClick={markAllAsRead}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Mark all as read
              </button>
            )}
            
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Filter tabs - Card-based design for better mobile experience */}
      <div className="bg-white rounded-lg p-2 border border-gray-200">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1">
          <button
            onClick={() => setFilter('all')}
            className={`rounded-lg py-2 font-medium text-center text-sm ${
              filter === 'all' 
                ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`rounded-lg py-2 font-medium text-center text-sm ${
              filter === 'unread' 
                ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Unread
          </button>
          <button
            onClick={() => setFilter('appointment')}
            className={`rounded-lg py-2 font-medium text-center text-sm ${
              filter === 'appointment' 
                ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Appointments
          </button>
          <button
            onClick={() => setFilter('message')}
            className={`rounded-lg py-2 font-medium text-center text-sm ${
              filter === 'message' 
                ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Messages
          </button>
          <button
            onClick={() => setFilter('reminder')}
            className={`rounded-lg py-2 font-medium text-center text-sm ${
              filter === 'reminder' 
                ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Reminders
          </button>
          <button
            onClick={() => setFilter('news')}
            className={`rounded-lg py-2 font-medium text-center text-sm ${
              filter === 'news' 
                ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            News
          </button>
        </div>
      </div>
      
      {/* Mobile only: Mark all as read button */}
      {isMobile && (
        <button 
          onClick={markAllAsRead}
          className="w-full py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors bg-white"
        >
          Mark all as read
        </button>
      )}
      
      {/* Notifications list */}
      {filteredNotifications.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200 text-center">
          <div className="inline-flex justify-center items-center p-4 bg-gray-100 rounded-full mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900">No notifications</h3>
          <p className="text-gray-500 mt-2">
            {filter === 'all' 
              ? "You don't have any notifications at the moment." 
              : filter === 'unread'
                ? "You don't have any unread notifications."
                : `You don't have any ${filter} notifications.`
            }
          </p>
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          {filteredNotifications.map(notification => (
            <motion.div
              key={notification.id}
              variants={itemVariants}
              className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 ${
                !notification.isRead ? 'border-l-4 border-l-blue-500' : ''
              }`}
              onClick={() => markAsRead(notification.id)}
            >
              <div className="flex items-start gap-3">
                {notification.type === 'message' && notification.senderImage ? (
                  <Image 
                    src={notification.senderImage} 
                    alt="Sender" 
                    width={40} 
                    height={40} 
                    className="rounded-full"
                  />
                ) : (
                  getNotificationIcon(notification.type)
                )}
                
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <h3 className={`font-medium ${!notification.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                      {notification.title}
                    </h3>
                    <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                      {formatTime(notification.time)}
                    </span>
                  </div>
                  
                  <p className={`mt-1 text-sm ${!notification.isRead ? 'text-gray-800' : 'text-gray-600'}`}>
                    {notification.message}
                  </p>
                  
                  <div className="mt-3 flex justify-between items-center">
                    {notification.actionUrl ? (
                      <Link 
                        href={notification.actionUrl}
                        className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        {notification.type === 'appointment' 
                          ? 'View Appointment' 
                          : notification.type === 'message'
                            ? 'Reply'
                            : notification.type === 'news'
                              ? 'Read Article'
                              : 'View Details'
                        }
                      </Link>
                    ) : (
                      <div></div>
                    )}
                    
                    {!notification.isRead && (
                      <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
                        New
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default NotificationsPage;
