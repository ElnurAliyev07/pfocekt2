import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BlogCategoryWithPost } from "@/lib/types/home.type";

interface Props {
  categories: BlogCategoryWithPost[];
}

const Search = ({ categories }: Props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="mb-6 md:mb-8"
    >
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        {/* Simple Search Form */}
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            placeholder="Simptomlar, xəstəliklər, həkimlər..."
            className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-700 text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-xs"
          >
            Axtar
          </button>
        </form>

        {/* Horizontal Scrollable Categories */}
        <div
          className="mt-3 overflow-x-auto pb-0.5"
          style={{
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <div
            className="flex space-x-2 pb-1"
            style={{ minWidth: "max-content" }}
          >
            <Link
              href="/categories"
              className="px-3 py-1 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-full text-xs whitespace-nowrap transition flex items-center"
            >
              Hamısı
            </Link>
            {categories.slice(0, 8).map((category) => (
              <Link
                key={category.id}
                href={`/blogs?category=${category.id}`}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-xs whitespace-nowrap transition"
              >
                {category.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Search;
