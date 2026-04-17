"use client";

import React from "react";
import { motion } from "framer-motion";

// --- MOCK DATA EXTRACTED FROM HTML ---
const OTHER_AGENCIES = [
  "Pushy sales approach",
  "Generic listings, often outdated",
  "Complicated process full of paperwork",
  "Hard to reach agents",
  "One-size-fits-all service",
  "Focus only on closing deals",
  "Limited area knowledge",
  "Confusing websites and search tools",
];

const OUR_AGENCY = [
  "Friendly guidance with no pressure",
  "Verified listings updated daily",
  "Step-by-step support, we handle all",
  "Easy contact anytime",
  "Personalized advice for your needs",
  "Focus on building relationships",
  "Local experts who know inside-out",
  "Simple and fast property search",
];

export default function DifferencesSection() {
  return (
    <section className="relative w-full py-24 px-4 md:px-8 overflow-hidden flex justify-center items-center">
      
      {/* --- BACKGROUND IMAGE WITH OVERLAY --- */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://framerusercontent.com/images/kHLi9F9ns6H9YxtsxrO9uBnbA.png?width=1200&height=960"
          alt="A cozy house nestled in a field of wildflowers"
          className="w-full h-full object-cover"
        />
        {/* Subtle dark blur overlay so the cards pop perfectly */}
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
      </div>

      {/* --- COMPARISON CONTAINER --- */}
      <div className="relative z-10 w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        
        {/* CARD 1: OTHER AGENCIES (Light Glass) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#21201b] mb-8">
            Other agencies
          </h2>
          
          <div className="flex flex-col">
            {OTHER_AGENCIES.map((point, index) => (
              <div 
                key={index} 
                className={`flex items-center gap-4 py-4 ${
                  index !== OTHER_AGENCIES.length - 1 ? "border-b border-black/10" : ""
                }`}
              >
                {/* Cross Icon */}
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 256 256" 
                  fill="currentColor" 
                  className="w-6 h-6 text-black/60 flex-shrink-0"
                >
                  <path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
                </svg>
                <p className="text-lg text-black/70 font-medium">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CARD 2: OUR AGENCY (Dark Glass) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#172023]/95 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#fff8ed] mb-8">
            Our agency
          </h2>
          
          <div className="flex flex-col">
            {OUR_AGENCY.map((point, index) => (
              <div 
                key={index} 
                className={`flex items-center gap-4 py-4 ${
                  index !== OUR_AGENCY.length - 1 ? "border-b border-white/10" : ""
                }`}
              >
                {/* Checkmark Icon */}
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 256 256" 
                  fill="currentColor" 
                  className="w-6 h-6 text-[#fff8ed] flex-shrink-0"
                >
                  <path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm-34.34,77.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
                </svg>
                <p className="text-lg text-white/90 font-medium">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}