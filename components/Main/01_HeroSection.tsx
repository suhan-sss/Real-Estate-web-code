"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroSection() {
  // 1. SCROLL STATE FOR DYNAMIC BLUR
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // If scrolled down 20px or more, remove the blur
      if (window.scrollY >= 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    // Run once on mount to check initial position, then listen for scrolls
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Premium easing curve for the button animations
  const premiumEase = [0.22, 1, 0.36, 1];

  return (
    <section className="relative w-full h-screen min-h-[800px] flex flex-col items-center justify-center overflow-hidden z-10">
      
      {/* --- BACKGROUND WRAPPER --- */}
      <div className="absolute inset-0 z-0 bg-[#121212]">
        
        {/* The Hero Image (With dynamic blur & slight scale so blur doesn't show white edges) */}
        <img
          src="https://framerusercontent.com/images/ti5aAZ7euZZ0I03iyzc9k2JfAs.png?width=1200&height=1200"
          alt="A quaint house surrounded by colorful flowers"
          className={`w-full h-full object-cover transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled ? "blur-0 scale-100" : "blur-[16px] scale-105"
          }`}
        />

        {/* The Framer Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-40 pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage: `
              linear-gradient(rgb(247, 248, 243) 2px, transparent 2px), 
              linear-gradient(90deg, rgb(247, 248, 243) 2px, transparent 2px), 
              linear-gradient(rgb(247, 248, 243) 1px, transparent 1px), 
              linear-gradient(90deg, rgb(247, 248, 243) 1px, transparent 1px)
            `,
            backgroundPosition: "-2px -2px, -2px -2px, -1px -1px, -1px -1px",
            backgroundSize: "500px 500px, 500px 500px, 100px 100px, 100px 100px",
          }}
        />

        {/* Subtle dark gradient so white text is always readable over the bright image */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* --- CONTENT WRAPPER --- */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 md:px-8 mt-16">
        
        {/* Top Text: buy. sell. rent. */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: premiumEase }}
          className="font-medium text-[#fff8ed] flex items-center justify-center gap-2 md:gap-4 mb-6 leading-none"
          // Exact text sizing and tracking from the Framer CSS
          style={{ fontSize: "clamp(60px, 10vw, 132px)", letterSpacing: "-0.05em" }}
        >
          <Link href="/categories/all" className="hover:opacity-70 transition-opacity">buy</Link>.
          <Link href="/sell" className="hover:opacity-70 transition-opacity">sell</Link>.
          <Link href="/categories/all" className="hover:opacity-70 transition-opacity">rent</Link>.
        </motion.h1>

        {/* Subheading with Highlighted Marks */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: premiumEase }}
          className="text-white text-xl md:text-3xl font-medium max-w-3xl leading-relaxed mb-12"
        >
          Find your dream property with{" "}
          <mark className="bg-white/20 text-white px-2 py-1 rounded-lg bg-clip-padding" style={{ WebkitTextFillColor: 'white' }}>
            verified listings
          </mark>{" "}
          and{" "}
          <mark className="bg-white/20 text-white px-2 py-1 rounded-lg bg-clip-padding" style={{ WebkitTextFillColor: 'white' }}>
            trusted agents
          </mark>
        </motion.h2>

        {/* "VIEW PROPERTIES" Button with precise Framer animations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: premiumEase }}
        >
          <Link 
            href="/properties" 
            className="group flex items-center gap-3 bg-white text-[#21201b] px-8 py-4 rounded-xl cursor-pointer  transition-transform duration-300 shadow-xl"
          >
            {/* The Rolling Text Container */}
            <div className="relative overflow-hidden inline-flex font-['Inter_Display',sans-serif] text-[14px] font-bold uppercase tracking-wide leading-none h-[14px]">
              <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                View Properties
              </span>
              <span 
                aria-hidden="true" 
                className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
              >
                View Properties
              </span>
            </div>

            {/* The Sliding SVG Arrows (Recreated from Framer SVG) */}
            <div className="relative w-4 h-4 overflow-hidden flex items-center justify-center">
              {/* Arrow 1 (Slides out to the right) */}
              <svg 
                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" 
                className="absolute w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[150%]"
              >
                <path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" />
              </svg>
              
              {/* Arrow 2 (Slides in from the left) */}
              <svg 
                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" 
                className="absolute w-full h-full -translate-x-[150%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
              >
                <path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" />
              </svg>
            </div>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}