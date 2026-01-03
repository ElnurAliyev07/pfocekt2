import { Link } from "@/i18n/navigation";
import { BlogPost } from "@/lib/types/blog.type";
import { motion } from "framer-motion";
import { FiCalendar, FiArrowRight, FiUser } from "react-icons/fi";
import Image from "next/image";

// Blog Card Component
export const BlogCard = ({ 
    post, 
    delay = 0,
    categoryColor,
    categoryName
  }: { 
    post: BlogPost, 
    delay?: number,
    categoryColor: string,
    categoryName?: string
  }) => {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay }}
        className="bg-white rounded-xl shadow-lg overflow-hidden group h-full flex flex-col"
      >
        <Link href={`/blogs/${post.slug}`} className="block relative h-48 overflow-hidden">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
          <div className="absolute bottom-3 left-3">
            <span 
              className="inline-block px-2.5 py-1 rounded-full text-xs font-medium text-white"
              style={{ backgroundColor: categoryColor }}
            >
              {categoryName || post.category}
            </span>
          </div>
        </Link>
        <div className="p-5 flex-grow flex flex-col">
          {post.doctor && (
            <div className="mb-3 flex items-center">
              <div className="relative h-7 w-7 rounded-full overflow-hidden bg-blue-100 mr-2">
                {post.doctor.avatar ? (
                  <Image
                    src={post.doctor.avatar}
                    alt={post.doctor.full_name}
                    width={28}
                    height={28}
                    className="object-cover"
                  />
                ) : (
                  <FiUser className="absolute inset-0 m-auto text-blue-500" size={16} />
                )}
              </div>
              <Link 
                href={`/doctors/${post.doctor.slug}`}
                className="text-xs text-gray-700 hover:text-blue-600 font-medium"
              >
                {post.doctor.full_name}
              </Link>
            </div>
          )}
          
          <div className="flex justify-between items-center mb-2 text-xs text-gray-500">
            <span className="flex items-center">
              <FiCalendar className="mr-1" size={12} />
              {post.date}
            </span>
          </div>
          <Link href={`/blogs/${post.slug}`} className="block group-hover:text-blue-600 transition-colors mb-2">
            <h3 className="font-bold text-lg line-clamp-2">{post.title}</h3>
          </Link>
          <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-grow">{post.short_description}</p>
          <Link 
            href={`/blogs/${post.slug}`}
            className="mt-auto inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
          >
            Ətraflı oxu 
            <FiArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>
    );
  }; 