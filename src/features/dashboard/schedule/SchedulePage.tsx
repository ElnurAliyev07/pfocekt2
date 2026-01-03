'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface ScheduleEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  patientName?: string;
  patientAvatar?: string;
  type: 'appointment' | 'break' | 'meeting' | 'personal';
  location?: string;
  notes?: string;
}

type ViewType = 'day' | 'week' | 'month';
type TimeSlot = { hour: number; minute: number; formatted: string };

const SchedulePage = () => {
  const [currentView, setCurrentView] = useState<ViewType>('day');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isMobile, setIsMobile] = useState(false);
  
  // Check if mobile on mount and when window resizes
  useEffect(() => {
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
  
  // Mock schedule data
  const scheduleEvents: ScheduleEvent[] = [
    {
      id: '1',
      title: 'Patient Consultation',
      start: '2025-05-08T09:00:00',
      end: '2025-05-08T09:30:00',
      patientName: 'Sarah Johnson',
      patientAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      type: 'appointment',
      location: 'Office 302',
      notes: 'Follow-up on blood test results'
    },
    {
      id: '2',
      title: 'Lunch Break',
      start: '2025-05-08T12:00:00',
      end: '2025-05-08T13:00:00',
      type: 'break'
    },
    {
      id: '3',
      title: 'Staff Meeting',
      start: '2025-05-08T14:00:00',
      end: '2025-05-08T15:00:00',
      type: 'meeting',
      location: 'Conference Room A',
      notes: 'Weekly staff meeting to discuss patient care and department updates'
    },
    {
      id: '4',
      title: 'New Patient Consultation',
      start: '2025-05-08T16:00:00',
      end: '2025-05-08T16:45:00',
      patientName: 'John Davis',
      patientAvatar: 'https://randomuser.me/api/portraits/men/44.jpg',
      type: 'appointment',
      location: 'Office 302',
      notes: 'Initial consultation for chronic pain management'
    },
    {
      id: '5',
      title: 'Research Time',
      start: '2025-05-08T17:00:00',
      end: '2025-05-08T18:00:00',
      type: 'personal',
      notes: 'Review recent journal articles'
    },
    {
      id: '6',
      title: 'Patient Check-up',
      start: '2025-05-09T10:00:00',
      end: '2025-05-09T10:30:00',
      patientName: 'Emily Wilson',
      patientAvatar: 'https://randomuser.me/api/portraits/women/45.jpg',
      type: 'appointment',
      location: 'Office 302'
    },
    {
      id: '7',
      title: 'Patient Follow-up',
      start: '2025-05-09T11:00:00',
      end: '2025-05-09T11:30:00',
      patientName: 'Michael Brown',
      patientAvatar: 'https://randomuser.me/api/portraits/men/46.jpg',
      type: 'appointment',
      location: 'Office 302'
    }
  ];
  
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
  
  // Generate time slots for the day view (8:00 AM to 18:00 PM)
  const timeSlots: TimeSlot[] = [];
  for (let hour = 8; hour <= 18; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const formattedHour = hour % 12 === 0 ? 12 : hour % 12;
      const amPm = hour < 12 ? 'AM' : 'PM';
      timeSlots.push({
        hour,
        minute,
        formatted: `${formattedHour}:${minute.toString().padStart(2, '0')} ${amPm}`
      });
    }
  }
  
  // Navigate to previous day/week/month
  const navigatePrevious = () => {
    const newDate = new Date(currentDate);
    if (currentView === 'day') {
      newDate.setDate(newDate.getDate() - 1);
    } else if (currentView === 'week') {
      newDate.setDate(newDate.getDate() - 7);
    } else {
      newDate.setMonth(newDate.getMonth() - 1);
    }
    setCurrentDate(newDate);
  };
  
  // Navigate to next day/week/month
  const navigateNext = () => {
    const newDate = new Date(currentDate);
    if (currentView === 'day') {
      newDate.setDate(newDate.getDate() + 1);
    } else if (currentView === 'week') {
      newDate.setDate(newDate.getDate() + 7);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };
  
  // Navigate to today
  const navigateToday = () => {
    setCurrentDate(new Date());
  };
  
  // Format date for display
  const formatDate = (date: Date, format: 'long' | 'short' = 'long') => {
    const options: Intl.DateTimeFormatOptions = format === 'long'
      ? { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
      : { month: 'short', day: 'numeric' };
    
    return date.toLocaleDateString('en-US', options);
  };
  
  // Check if date is today
  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() && 
           date.getMonth() === today.getMonth() && 
           date.getFullYear() === today.getFullYear();
  };
  
  // Get events for the current day
  const getDayEvents = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    
    return scheduleEvents.filter(event => {
      const eventDate = new Date(event.start);
      return eventDate.getFullYear() === year && 
             eventDate.getMonth() === month && 
             eventDate.getDate() === day;
    });
  };
  
  // Get events for the current hour slot
  const getHourEvents = (slot: TimeSlot, date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    
    return scheduleEvents.filter(event => {
      const eventStart = new Date(event.start);
      const eventStartHour = eventStart.getHours();
      const eventStartMinute = eventStart.getMinutes();
      
      return eventStart.getFullYear() === year && 
             eventStart.getMonth() === month && 
             eventStart.getDate() === day &&
             eventStartHour === slot.hour &&
             eventStartMinute === slot.minute;
    });
  };
  
  // Get background color based on event type
  const getEventColor = (type: 'appointment' | 'break' | 'meeting' | 'personal') => {
    switch (type) {
      case 'appointment':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'break':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'meeting':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'personal':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-gray-100 text-gray-900 border-gray-200';
    }
  };
  
  // Format time for display
  const formatEventTime = (dateString: string) => {
    const date = new Date(dateString);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
    const amPm = hours < 12 ? 'AM' : 'PM';
    
    return `${formattedHours}:${minutes.toString().padStart(2, '0')} ${amPm}`;
  };
  
  // Format time range for display
  const formatTimeRange = (start: string, end: string) => {
    return `${formatEventTime(start)} - ${formatEventTime(end)}`;
  };
  
  // Get days of the current week
  const getWeekDays = () => {
    const weekStart = new Date(currentDate);
    const day = weekStart.getDay();
    weekStart.setDate(weekStart.getDate() - day + (day === 0 ? -6 : 1)); // Start with Monday
    
    const weekDays = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);
      weekDays.push(date);
    }
    
    return weekDays;
  };
  
  // Render event based on type
  const renderEvent = (event: ScheduleEvent) => {
    return (
      <motion.div
        key={event.id}
        variants={itemVariants}
        className={`p-3 rounded-lg border ${getEventColor(event.type)} mb-2`}
      >
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-medium">{event.title}</h3>
            <p className="text-xs mt-1">{formatTimeRange(event.start, event.end)}</p>
            
            {event.location && (
              <p className="text-xs mt-1 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {event.location}
              </p>
            )}
          </div>
          
          {event.type === 'appointment' && event.patientName && (
            <div className="flex items-center">
              <Image 
                src={event.patientAvatar || 'https://randomuser.me/api/portraits/lego/1.jpg'} 
                alt={event.patientName}
                width={24}
                height={24}
                className="rounded-full"
              />
            </div>
          )}
        </div>
        
        {event.type === 'appointment' && event.patientName && (
          <div className="mt-2 text-xs flex items-center">
            <span className="font-medium">Patient:</span>
            <span className="ml-1">{event.patientName}</span>
          </div>
        )}
        
        {event.notes && (
          <p className="mt-2 text-xs text-gray-600 line-clamp-2">{event.notes}</p>
        )}
        
        <div className="mt-3 pt-2 border-t border-gray-100 flex justify-end space-x-2">
          {event.type === 'appointment' && (
            <>
              <Link 
                href={`/dashboard/appointments/${event.id}`} 
                className="px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors"
              >
                Details
              </Link>
              <button className="px-2 py-1 text-xs bg-gray-50 text-gray-600 rounded hover:bg-gray-100 transition-colors">
                Reschedule
              </button>
            </>
          )}
          
          {event.type !== 'appointment' && (
            <button className="px-2 py-1 text-xs bg-gray-50 text-gray-600 rounded hover:bg-gray-100 transition-colors">
              Edit
            </button>
          )}
        </div>
      </motion.div>
    );
  };
  
  return (
    <div className="space-y-4">
      {/* Page header */}
      <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">My Schedule</h1>
            <p className="text-sm text-gray-500 mt-1">
              {currentView === 'day' 
                ? formatDate(currentDate) 
                : currentView === 'week'
                  ? `Week of ${formatDate(getWeekDays()[0], 'short')} - ${formatDate(getWeekDays()[6], 'short')}` 
                  : `${currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}`
              }
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="flex rounded-lg overflow-hidden border border-gray-200">
              <button 
                className="p-2 bg-white hover:bg-gray-50 border-r border-gray-200"
                onClick={navigatePrevious}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                className="px-3 py-2 bg-white hover:bg-gray-50 text-sm font-medium"
                onClick={navigateToday}
              >
                Today
              </button>
              <button 
                className="p-2 bg-white hover:bg-gray-50 border-l border-gray-200"
                onClick={navigateNext}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            
            <Link 
              href="/dashboard/appointments/new" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-3 py-2 rounded-lg flex items-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className={isMobile ? 'hidden' : ''}>New Appointment</span>
              <span className={isMobile ? '' : 'hidden'}>New</span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* View selector - Card-based design for mobile */}
      <div className="bg-white rounded-lg p-2 border border-gray-200 flex">
        <div className="grid grid-cols-3 gap-1 w-full">
          <button
            onClick={() => setCurrentView('day')}
            className={`rounded-lg py-2 font-medium text-center text-sm ${
              currentView === 'day' 
                ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Day
          </button>
          <button
            onClick={() => setCurrentView('week')}
            className={`rounded-lg py-2 font-medium text-center text-sm ${
              currentView === 'week' 
                ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setCurrentView('month')}
            className={`rounded-lg py-2 font-medium text-center text-sm ${
              currentView === 'month' 
                ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Month
          </button>
        </div>
      </div>
      
      {/* Schedule content based on selected view */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {/* Day View */}
        {currentView === 'day' && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="p-4"
          >
            {timeSlots.map((slot, index) => {
              const events = getHourEvents(slot, currentDate);
              
              return (
                <div key={index} className="mb-4">
                  <div className="flex items-center mb-2">
                    <div className="w-16 text-right text-sm font-medium text-gray-500 pr-3">
                      {slot.formatted}
                    </div>
                    <div className="flex-grow border-t border-gray-200"></div>
                  </div>
                  
                  <div className="ml-[4.5rem]">
                    {events.length > 0 ? (
                      <div className="space-y-2">
                        {events.map(event => renderEvent(event))}
                      </div>
                    ) : (
                      <div className="h-8"></div> 
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
        
        {/* Week View */}
        {currentView === 'week' && (
          <div className="overflow-hidden">
            <div className="grid grid-cols-7 border-b border-gray-200">
              {getWeekDays().map((date, index) => (
                <div 
                  key={index} 
                  className={`py-2 text-center ${isToday(date) ? 'bg-blue-50' : ''}`}
                >
                  <p className="text-xs text-gray-500">{date.toLocaleDateString('en-US', { weekday: isMobile ? 'short' : 'long' })}</p>
                  <p className={`text-sm mt-1 font-medium ${isToday(date) ? 'text-blue-700' : 'text-gray-900'}`}>
                    {date.getDate()}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 divide-x divide-gray-200">
              {getWeekDays().map((date, index) => {
                const events = getDayEvents(date);
                
                return (
                  <div key={index} className="min-h-[10rem] p-2">
                    {events.length > 0 ? (
                      <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-2"
                      >
                        {events.map(event => (
                          <motion.div
                            key={event.id}
                            variants={itemVariants}
                            className={`p-2 rounded-md border text-xs ${getEventColor(event.type)}`}
                          >
                            <p className="font-medium truncate">{event.title}</p>
                            <p className="mt-1">{formatTimeRange(event.start, event.end)}</p>
                            {event.type === 'appointment' && event.patientName && (
                              <p className="mt-1 truncate">{event.patientName}</p>
                            )}
                          </motion.div>
                        ))}
                      </motion.div>
                    ) : (
                      <div className="h-full flex items-center justify-center">
                        <p className="text-xs text-gray-400">No events</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
        
        {/* Month View */}
        {currentView === 'month' && (
          <div className="p-4">
            <div className="text-center mb-6">
              <h2 className="text-xl font-medium">
                {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </h2>
            </div>
            
            <p className="text-center text-gray-500 py-8">
              Coming soon...
              <br />
              Please use Day or Week view for now.
            </p>
          </div>
        )}
      </div>
      
      {/* Legend */}
      <div className="bg-white rounded-lg p-3 border border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Legend</h3>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-sm bg-blue-100 border border-blue-200 mr-1"></div>
            <span className="text-xs text-gray-600">Appointment</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-sm bg-green-100 border border-green-200 mr-1"></div>
            <span className="text-xs text-gray-600">Break</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-sm bg-purple-100 border border-purple-200 mr-1"></div>
            <span className="text-xs text-gray-600">Meeting</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-sm bg-amber-100 border border-amber-200 mr-1"></div>
            <span className="text-xs text-gray-600">Personal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchedulePage;
