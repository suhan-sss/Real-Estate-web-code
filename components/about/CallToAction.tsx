"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

// --- EXTRACTED BRAND LOGOS ---
const BRANDS = [
  "https://framerusercontent.com/images/EvMjbLjSeIWU8CD2Pl25382fgM.svg",
  "https://framerusercontent.com/images/HlJ3iUvbdwmxrlFms9vBzNhtnsM.svg",
  "https://framerusercontent.com/images/oYhgGzi4Yo0rT7KeKAV4YDcOvHI.svg",
  "https://framerusercontent.com/images/XfZmMjLrlPQ1B33hHWFwylHHCM.svg",
  "https://framerusercontent.com/images/6h33aSyDLiSyAmWuKwiY3z5lgk.svg",
];

// Duplicate the array to create a seamless infinite loop
const TICKER_LOGOS = [...BRANDS, ...BRANDS, ...BRANDS];

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

export default function CallToAction() {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center overflow-hidden py-32">
      
      {/* =========================================
          1. BACKGROUND IMAGE & GRADIENT
      ========================================= */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://framerusercontent.com/images/atQq1gaOdZCnot7njXSJWBEGE.png?width=1200&height=686" 
          alt="Luxury home at sunset" 
          className="w-full h-full object-cover"
        />
        {/* The specific gradient overlay extracted from your HTML */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(123deg, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.4) 72%, rgba(0, 0, 0, 0.4) 100%)'
          }}
        />
      </div>

      {/* =========================================
          2. MAIN CONTENT
      ========================================= */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10 w-full max-w-[1000px] mx-auto px-4 md:px-8 flex flex-col items-center text-center mt-auto"
      >
        {/* Pill */}
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-5 py-2 bg-white rounded-full mb-8 shadow-lg">
          <span className="text-[13px] font-bold uppercase tracking-widest text-[#121212]">Get Started</span>
        </motion.div>

        {/* Heading */}
        <motion.h2 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-medium text-white tracking-tight leading-[1.1] mb-8">
          Are you ready to find your dream property?
        </motion.h2>

        {/* Paragraph */}
        <motion.p variants={itemVariants} className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed mb-12">
          Contact us today and let our expert team guide you through every step smoothly and confidently.
        </motion.p>

        {/* Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6 mb-24">
          <Link href="/contact" className="w-full sm:w-auto bg-white/10 backdrop-blur-xl border border-white/20 text-white font-medium px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300">
            Contact us
          </Link>
          <Link href="/agents" className="w-full sm:w-auto text-white font-medium underline underline-offset-8 hover:text-white/70 transition-colors duration-300">
            Meet agents
          </Link>
        </motion.div>
      </motion.div>

      {/* =========================================
          3. INFINITE LOGO TICKER
      ========================================= */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative z-10 w-full mt-auto flex flex-col items-center"
      >
        <p className="text-white/60 text-[15px] font-medium tracking-wide mb-8">
          Trusted by top brands
        </p>

        {/* Ticker Container with Faded Edges (Masking) */}
        <div 
          className="w-full max-w-[1200px] overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
          }}
        >
          <motion.div 
            className="flex items-center gap-16 md:gap-24 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 30, // Adjust this to make it scroll faster or slower
            }}
          >
            {TICKER_LOGOS.map((logo, index) => (
              <div key={index} className="flex-shrink-0 flex items-center justify-center h-12 w-[180px]">
                <img 
                  src={logo} 
                  alt={`Trusted Brand ${index}`} 
                  className="w-full h-full object-contain filter brightness-0 invert opacity-70" // Makes logos white
                />
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

    </section>
  );
}