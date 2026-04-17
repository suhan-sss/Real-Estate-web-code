"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NEIGHBORHOODS } from "@/data/neighborhoods";

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export default function NeighborhoodSection() {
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

      <div className="relative z-10 max-w-[1300px] mx-auto px-4 md:px-8 pt-32">
        
        {/* --- HEADER --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center mb-20"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/10 rounded-md mb-6">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#21201b]">Neighborhoods</span>
            <div className="w-2 h-2 bg-black rounded-[2px]" />
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#21201b] max-w-4xl leading-[1.1] tracking-tight">
            Every neighborhood has its rhythm — let’s find the one that fits you best.
          </motion.h1>
        </motion.div>

        {/* --- NEIGHBORHOODS GRID --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {NEIGHBORHOODS.map((neighborhood) => (
            <motion.div key={neighborhood.id} variants={itemVariants}>
              <Link href={`/neighborhood/${neighborhood.id}`} className="group block">
                
                {/* Image Wrapper with specific padding from HTML */}
                <div className="bg-[#f7f8f3] p-2.5 rounded-[20px] mb-5">
                  <div className="relative w-full aspect-[4/3] rounded-[14px] overflow-hidden">
                    <img 
                      src={neighborhood.image} 
                      alt={neighborhood.title} 
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" 
                    />
                  </div>
                </div>

                {/* Title and Icon Bar */}
                <div className="flex items-center justify-between px-2">
                  <h3 className="text-2xl font-medium text-[#21201b] group-hover:text-black/70 transition-colors">
                    {neighborhood.title}
                  </h3>
                  
                  {/* Sliding Arrow Icon Wrapper */}
                  <div className="w-10 h-10 bg-[#f7f8f3] rounded-xl flex items-center justify-center overflow-hidden">
                    <div className="relative w-5 h-5 flex items-center justify-center">
                      <ArrowRight 
                        size={20} 
                        strokeWidth={2.5} 
                        className="absolute text-[#21201b] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[150%] group-hover:-translate-y-[150%]" 
                      />
                      <ArrowRight 
                        size={20} 
                        strokeWidth={2.5} 
                        className="absolute text-[#21201b] -translate-x-[150%] translate-y-[150%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0" 
                      />
                    </div>
                  </div>
                </div>

              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}