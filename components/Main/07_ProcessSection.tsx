"use client";

import React from "react";
import { motion } from "framer-motion";

// --- MOCK DATA EXTRACTED FROM HTML ---
const PROCESS_STEPS = [
  {
    id: "01",
    title: "Search & explore",
    description: "Browse verified property listings by price, location, and lifestyle. Filter easily with smart tools and discover homes that fit your vibe. Start your journey from anywhere, right on your screen.",
    image: "https://framerusercontent.com/images/XYWwvdxgDefLRL0pgZVjb26phs.png?width=1456&height=816",
    align: "left",
  },
  {
    id: "02",
    title: "Book a tour",
    description: "Pick your favorite properties and schedule tours online in seconds. Our team confirms quickly and arranges convenient times for you. See homes in person or through guided virtual tours.",
    image: "https://framerusercontent.com/images/w5ssN1VcgEVtzH0fwdQIzw3vg8.png?width=1456&height=816",
    align: "right",
  },
  {
    id: "03",
    title: "Make your move",
    description: "Get expert help with offers, negotiations, and all the paperwork. We guide you step by step, keeping everything clear and stress-free. From first offer to final signature, we’re with you all the way.",
    image: "https://framerusercontent.com/images/8NxoJTuIiw8YEBZU0idwISohqEg.jpeg?width=4899&height=3266",
    align: "left",
  },
  {
    id: "04",
    title: "Close & celebrate",
    description: "Sign the deal and receive your new keys with confidence. We’ll ensure a smooth closing process without last-minute surprises. Enjoy the moment — your new home is officially yours!",
    image: "https://framerusercontent.com/images/kAuAbsdJ0RTn2ohlfsU2M6H9mg.jpeg?width=4445&height=6667",
    align: "right",
  },
];

export default function ProcessSection() {
  return (
    <section id="step" className="bg-[#f6f6f6] py-24 px-4 md:px-8 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        
        {/* --- SECTION HEADER --- */}
        <div className="border-t border-black/10 pt-8 mb-20 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-sm font-bold uppercase tracking-widest text-black/60">
              Process
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-medium text-[#21201b] leading-[1.1] max-w-4xl mx-auto tracking-tight">
            Starting with browsing and ending with move-in day
          </h2>
        </div>

        {/* --- TIMELINE CONTAINER --- */}
        <div className="relative w-full">
          
          {/* Central Vertical Line (Desktop Only) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-black/10 -translate-x-1/2" />

          <div className="flex flex-col gap-16 md:gap-32">
            {PROCESS_STEPS.map((step, index) => {
              const isLeft = step.align === "left";
              
              return (
                <div 
                  key={step.id} 
                  className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 w-full ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  
                  {/* Timeline Number Node (Center on Desktop, Hidden on Mobile) */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-black rounded-xl z-10 items-center justify-center shadow-lg">
                    <span className="text-3xl font-bold text-[#f8f8f5]/80">
                      {step.id}
                    </span>
                  </div>

                  {/* 1. Image Container */}
                  <motion.div 
                    initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full md:w-1/2"
                  >
                    <div className="bg-[#f6f6f6] p-2 rounded-2xl">
                      <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden shadow-sm">
                        <img 
                          src={step.image} 
                          alt={step.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* 2. Text Content Container */}
                  <motion.div 
                    initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full md:w-1/2 flex flex-col"
                  >
                    {/* Step Number Tag (Visible inside the card) */}
                    <div className={`w-fit bg-[#f0efeb] px-4 py-2 mb-6 ${isLeft ? "rounded-bl-xl rounded-tr-xl self-end md:self-start" : "rounded-br-xl rounded-tl-xl self-end"}`}>
                       <div className="bg-black px-3 py-1 rounded-md">
                         <span className="text-[#dff1c4] font-bold text-sm">
                           Step {step.id}
                         </span>
                       </div>
                    </div>

                    {/* Text block */}
                    <div className={`bg-white p-8 md:p-10 rounded-2xl shadow-sm ${
                      isLeft ? "text-left" : "md:text-right text-left"
                    }`}>
                      <h3 className="text-3xl font-medium text-[#21201b] mb-4">
                        {step.title}
                      </h3>
                      <p className="text-lg text-black/70 leading-relaxed whitespace-pre-line">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}