"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

// --- MOCK DATA FROM HTML ---
const BLOG_POSTS = [
  {
    id: "first-time-homebuyer-guide",
    title: "First-time homebuyer’s guide — everything you need to know before getting the keys",
    date: "Dec 5, 2024",
    category: "Guide",
    author: {
      name: "James Miller",
      image: "https://framerusercontent.com/images/Ewx7oAnSy9ynRmdAFqe6N91cc.jpg?width=231&height=240"
    },
    image: "https://framerusercontent.com/images/ZLae5XU7bX0CB03Fm6ktMpzxc4A.jpg?width=1200&height=675",
    link: "/blogs/first-time-homebuyer-s-guide-everything-you-need-to-know-before-getting-the-keys"
  },
  {
    id: "rent-out-property-guide",
    title: "How to rent out your property safely and successfully — a complete owner’s guide",
    date: "Dec 16, 2024",
    category: "Guide",
    author: {
      name: "James Miller",
      image: "https://framerusercontent.com/images/WL7yWVJrve1DzlW6Vx5B7C2ct0.jpg?width=2171&height=2261"
    },
    image: "https://framerusercontent.com/images/nSp4sX4wt9vJ2GIWh1Y2yAHSNU.jpg?width=4896&height=5150",
    link: "/blogs/how-to-rent-out-your-property-safely-and-successfully-a-complete-owner-s-guide"
  },
  {
    id: "real-estate-trends-2025",
    title: "Real estate trends 2025 — what’s shaping the property market this year",
    date: "Jul 5, 2024",
    category: "News",
    author: {
      name: "James Miller",
      image: "https://framerusercontent.com/images/MYGhZsL1TRCtGFLjgreJgPqJUGk.jpg?width=241&height=253"
    },
    image: "https://framerusercontent.com/images/hQKWW0IAdFbtbRj3GkJkAsKh90.webp?width=2400&height=1920",
    link: "/blogs/real-estate-trends-2025-what-s-shaping-the-property-market-this-year"
  }
];

export default function BlogsSection() {
  const premiumEase = [0.22, 1, 0.36, 1];

  return (
    <section className="bg-[#f6f6f6] py-24 px-4 md:px-8 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        
        {/* --- SECTION HEADER --- */}
        <div className="border-t border-black/10 pt-8 mb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-sm font-bold uppercase tracking-widest text-black/60">
              Blogs
            </span>
          </div>
          <motion.h2 
            initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: premiumEase }}
            className="text-4xl md:text-6xl font-medium text-[#21201b] leading-[1.1] max-w-4xl tracking-tight"
          >
            News, stories, and inspiration for better living every day
          </motion.h2>
        </div>

        {/* --- BLOGS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <Link 
              key={post.id} 
              href={post.link}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              {/* Image Wrapper with Hover Zoom */}
              <div className="relative aspect-[16/9] overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover scale-110 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100"
                />
              </div>

              {/* Text Content */}
              <div className="p-6 flex flex-col flex-1">
                {/* Date and Category */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-bold text-black/60 uppercase tracking-widest">{post.date}</span>
                  <div className="w-1 h-1 bg-black rounded-full" />
                  <span className="text-xs font-bold text-black/60 uppercase tracking-widest">{post.category}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-bold text-[#21201b] leading-tight mb-8 group-hover:text-black transition-colors flex-1">
                  {post.title}
                </h3>

                {/* Author Info */}
                <div className="flex items-center gap-3 mt-auto pt-6 border-t border-black/5">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-black/5">
                    <img 
                      src={post.author.image} 
                      alt={post.author.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-sm font-bold text-black/80">{post.author.name}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* --- READ ALL BLOGS BUTTON --- */}
        <div className="flex justify-center mt-16">
          <Link 
            href="/blogs" 
            className="group flex items-center gap-3 bg-black text-white px-8 py-4 rounded-xl cursor-pointer  transition-all duration-300 shadow-xl"
          >
            {/* Rolling Text */}
            <div className="relative overflow-hidden inline-flex font-['Inter_Display',sans-serif] text-[14px] font-bold uppercase tracking-wide leading-none h-[14px]">
              <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                Read All Blogs
              </span>
              <span 
                aria-hidden="true" 
                className={`absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full`}
              >
                Read All Blogs
              </span>
            </div>

            {/* Sliding Arrows */}
            <div className="relative w-4 h-4 overflow-hidden flex items-center justify-center">
              <svg 
                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" 
                className="absolute w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[150%]"
              >
                <path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" />
              </svg>
              <svg 
                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" 
                className="absolute w-full h-full -translate-x-[150%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
              >
                <path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" />
              </svg>
            </div>
          </Link>
        </div>

      </div>
    </section>
  );
}