"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { BLOGS } from "@/data/blogs";

const CATEGORIES = ["All", "Featured", "Guide", "Lifestyle", "News"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export default function BlogsSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter logic
  const filteredBlogs = useMemo(() => {
    if (activeCategory === "All") return BLOGS;
    return BLOGS.filter(blog => blog.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="w-full bg-[#f6f6f6] min-h-screen relative pb-32">
      
      {/* Grid Background */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(black 1px, transparent 1px), linear-gradient(90deg, black 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 md:px-8 pt-32">
        
        {/* --- HEADER --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center mb-24"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/10 rounded-md mb-6">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#21201b]">Blogs & Insights</span>
            <div className="w-2 h-2 bg-black rounded-[2px]" />
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#21201b] max-w-4xl leading-[1.1] tracking-tight">
            Everything you ever wanted to know about buying, selling, and living better
          </motion.h1>
        </motion.div>

        {/* --- MAIN CONTENT (SIDEBAR + GRID) --- */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* LEFT: STICKY CATEGORY SIDEBAR */}
          <div className="lg:w-[240px] flex-shrink-0">
            <div className="sticky top-32 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 hide-scrollbar">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`flex items-center gap-3 px-5 py-4 rounded-xl transition-all whitespace-nowrap text-left
                    ${activeCategory === category 
                      ? "bg-black text-[#fff8ed]" 
                      : "bg-black/5 text-[#21201b] hover:bg-black/10"
                    }`}
                >
                  {/* The exact SVG icons from your HTML based on category */}
                  <span className="opacity-80">
                    {category === "All" && <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H56A16,16,0,0,0,40,64V184a8,8,0,0,1-16,0V88A8,8,0,0,0,8,88v96.11A24,24,0,0,0,32,208H208a24,24,0,0,0,24-24V64A16,16,0,0,0,216,48ZM176,152H96a8,8,0,0,1,0-16h80a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h80a8,8,0,0,1,0,16Z"/></svg>}
                    {category === "Featured" && <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><path d="M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z"/></svg>}
                    {category === "Guide" && <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><path d="M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"/></svg>}
                    {category === "Lifestyle" && <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><path d="M232,32a8,8,0,0,0-8-8c-44.08,0-89.31,49.71-114.43,82.63A60,60,0,0,0,32,164c0,30.88-19.54,44.73-20.47,45.37A8,8,0,0,0,16,224H92a60,60,0,0,0,57.37-77.57C182.3,121.31,232,76.08,232,32ZM92,208H34.63C41.38,198.41,48,183.92,48,164a44,44,0,1,1,44,44Zm32.42-94.45q5.14-6.66,10.09-12.55A76.23,76.23,0,0,1,155,121.49q-5.9,4.94-12.55,10.09A60.54,60.54,0,0,0,124.42,113.55Zm42.7-2.68a92.57,92.57,0,0,0-22-22c31.78-34.53,55.75-45,69.9-47.91C212.17,55.12,201.65,79.09,167.12,110.87Z"/></svg>}
                    {category === "News" && <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><path d="M200,152a31.84,31.84,0,0,0-19.53,6.68l-23.11-18A31.65,31.65,0,0,0,160,128c0-.74,0-1.48-.08-2.21l13.23-4.41A32,32,0,1,0,168,104c0,.74,0,1.48.08,2.21l-13.23,4.41A32,32,0,0,0,128,96a32.59,32.59,0,0,0-5.27.44L115.89,81A32,32,0,1,0,96,88a32.59,32.59,0,0,0,5.27-.44l6.84,15.4a31.92,31.92,0,0,0-8.57,39.64L73.83,165.44a32.06,32.06,0,1,0,10.63,12l25.71-22.84a31.91,31.91,0,0,0,37.36-1.24l23.11,18A31.65,31.65,0,0,0,168,184a32,32,0,1,0,32-32Zm0-64a16,16,0,1,1-16,16A16,16,0,0,1,200,88ZM80,56A16,16,0,1,1,96,72,16,16,0,0,1,80,56ZM56,208a16,16,0,1,1,16-16A16,16,0,0,1,56,208Zm56-80a16,16,0,1,1,16,16A16,16,0,0,1,112,128Zm88,72a16,16,0,1,1,16-16A16,16,0,0,1,200,200Z"/></svg>}
                  </span>
                  <span className="font-bold tracking-wide">{category}</span>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: BLOG GRID */}
          <div className="flex-1">
            <motion.div 
              key={activeCategory} // Force re-render of grid when category changes
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {filteredBlogs.map((blog) => (
                <motion.div key={blog.id} variants={itemVariants}>
                  <Link href={`/blogs/${blog.id}`} className="group flex flex-col h-full cursor-pointer">
                    
                    {/* Image */}
                    <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                      <img 
                        src={blog.image} 
                        alt={blog.title} 
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" 
                      />
                    </div>

                    {/* Metadata (Date & Category) */}
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-[13px] font-bold text-[#21201b]/60 uppercase tracking-widest">{blog.date}</span>
                      <div className="w-1.5 h-1.5 bg-black rounded-sm" />
                      <span className="text-[13px] font-bold text-[#21201b] uppercase tracking-widest">{blog.category}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-medium text-[#21201b] leading-[1.3] mb-8 group-hover:text-black/70 transition-colors">
                      {blog.title}
                    </h3>

                    {/* Author Box */}
                    <div className="mt-auto inline-flex items-center gap-3 bg-black/5 pr-5 pl-2 py-2 rounded-xl self-start">
                      <div className="w-8 h-8 rounded-md overflow-hidden">
                        <img src={blog.authorImage} alt={blog.author} className="w-full h-full object-cover" />
                      </div>
                      <span className="text-[14px] font-medium text-[#21201b]">{blog.author}</span>
                    </div>

                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}