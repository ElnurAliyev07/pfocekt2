import { motion } from "framer-motion";
import React from "react";
import { News } from "@/lib/types/news.type";
import { FiCalendar, FiArrowRight } from "react-icons/fi";
import { Link } from "@/i18n/navigation";
import Image from "next/image";


interface NewsCardProps {
  article: News;
  index: number;
}

const NewsCard = ({ article, index }: NewsCardProps) => {
  return (
    <motion.div
      key={article.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all"
    >
      <div className="relative h-40 bg-gray-100">
        {article.image ? (
          <>
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="w-full h-full object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-600 text-4xl font-bold">
            {article.title?.[0] || 'N'}
          </div>
        )}
        
        {article.category && (
          <div className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">
            {article.category}
          </div>
        )}
      </div>

      <div className="p-5">
        <Link href={`/news/${article.slug}`}>
          <h3 className="font-bold text-lg mb-2">{article.title}</h3>
        </Link>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {article.short_description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-gray-500 text-sm">
            <FiCalendar className="mr-1" size={14} />
            {article.date}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          {article.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs"
            >
              {tag.title}
            </span>
          ))}
        </div>

        <Link
          href={`/news/${article.slug}`}
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
        >
          Ətraflı oxu
          <FiArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};

export default NewsCard;
