'use client'

import React from 'react';
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi';
import { motion } from 'framer-motion';

type PaginationProps = {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({ totalPages, currentPage, onPageChange }) => {
  const renderPageNumbers = (): React.ReactElement[] => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    if (endPage - startPage + 1 < maxVisiblePages && startPage > 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    // First page and ellipsis
    if (startPage > 1) {
      pages.push(
        <motion.button
          key={1}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-600 text-white hover:bg-blue-700 font-medium transition-colors"
          onClick={() => onPageChange(1)}
        >
          1
        </motion.button>
      );
      if (startPage > 2) {
        pages.push(
          <span key="start-ellipsis" className="w-10 h-10 flex items-center justify-center text-gray-600">...</span>
        );
      }
    }
    // Middle pages
    for (let i = startPage; i <= endPage; i++) {
      const isActive = currentPage === i;
      pages.push(
        <motion.button
          key={i}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            isActive
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          } font-medium transition-colors`}
          onClick={() => onPageChange(i)}
        >
          {i}
        </motion.button>
      );
    }
    // Last page and ellipsis
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(
          <span key="end-ellipsis" className="w-10 h-10 flex items-center justify-center text-gray-600">...</span>
        );
      }
      pages.push(
        <motion.button
          key={totalPages}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            currentPage === totalPages
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          } font-medium transition-colors`}
          onClick={() => onPageChange(totalPages)}
        >
          {totalPages}
        </motion.button>
      );
    }
    return pages;
  };

  if (totalPages <= 1) return null;
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-12 flex justify-center"
    >
      <nav className="flex items-center space-x-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            currentPage === 1
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-100 text-blue-600 hover:bg-gray-200'
          } transition-colors`}
          onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Əvvəlki Səhifə"
        >
          <span className="sr-only">Əvvəlki</span>
          <FiChevronLeft className="h-5 w-5" />
        </motion.button>
        {renderPageNumbers()}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            currentPage === totalPages
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-100 text-blue-600 hover:bg-gray-200'
          } transition-colors`}
          onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Növbəti Səhifə"
        >
          <span className="sr-only">Növbəti</span>
          <FiChevronRight className="h-5 w-5" />
        </motion.button>
      </nav>
    </motion.div>
  );
};

export default Pagination;