"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ChevronRight } from "lucide-react";
import Link from "next/link";

// --- FULLY FLESHED OUT SERVICES DATA ---
const SERVICES = [
  {
    title: "Buy a property",
    description: "Find your dream home with local experts who understand every street, price trend, and hidden gem. We make buying smooth, transparent, and exciting.",
    features: [
      "Home search & property tours",
      "Market insights & price negotiation",
      "Mortgage & financing assistance",
      "Closing coordination & legal guidance"
    ],
    btnText: "EXPLORE PROPERTIES",
    btnLink: "/properties"
  },
  {
    title: "Sell your property",
    description: "From pricing to closing, we handle every detail to help you sell faster and for the best value — with zero guesswork.",
    features: [
      "Property valuation & comparative market analysis",
      "Professional staging & high-end photography",
      "Targeted marketing & listing syndication",
      "Offer negotiation & smooth closing support"
    ],
    btnText: "START SELLING",
    btnLink: "/sell"
  },
  {
    title: "Rent & lease",
    description: "Whether you’re finding a place to live or renting out your property, we make leasing easy, safe, and stress-free.",
    features: [
      "Comprehensive tenant screening & background checks",
      "Custom lease agreement drafting & compliance",
      "Premium property marketing for landlords",
      "Guided rental property tours for prospective tenants"
    ],
    btnText: "VIEW RENTALS",
    btnLink: "/properties"
  },
  {
    title: "Property management",
    description: "We take care of your property like it’s our own — ensuring steady returns, reliable tenants, and peace of mind all year round.",
    features: [
      "Automated rent collection & financial reporting",
      "24/7 maintenance coordination & reliable vendors",
      "Proactive tenant relations & dispute resolution",
      "Regular property inspections & preventative care"
    ],
    btnText: "MANAGE MY PROPERTY",
    btnLink: "/contact"
  }
];

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

export default function ServicesSection() {
  // Start with the first service open, or set to null for all closed initially
  const [openService, setOpenService] = useState<number | null>(null); 

  const handleToggle = (index: number) => {
    setOpenService(openService === index ? null : index);
  };

  return (
    <section id="services" className="relative w-full bg-[#f6f6f6] pt-16 pb-32">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* =========================================
            HEADER (Centered & Bordered as per Screenshot)
        ========================================= */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center text-center mb-16 border-t border-black/10 pt-16"
        >
          {/* Pill / Tag */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-2.5 bg-[#121212] rounded-[3px]" />
            <span className="text-[13px] font-bold uppercase tracking-widest text-[#121212]">Services</span>
          </motion.div>
          
          {/* Headline */}
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-[64px] font-medium text-[#121212] leading-[1.05] tracking-tight max-w-4xl">
            Service, support, and strategy —<br className="hidden md:block" /> made simple from start to finish.
          </motion.h2>
        </motion.div>

        {/* =========================================
            ACCORDION CONTAINER (White Card)
        ========================================= */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-[#fffff8] rounded-[24px] p-6 md:p-12 shadow-sm flex flex-col max-w-[1000px] mx-auto"
        >
          {SERVICES.map((service, index) => {
            const isOpen = openService === index;
            const isLast = index === SERVICES.length - 1;

            return (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className={`flex flex-col ${!isLast ? 'border-b border-black/10' : ''}`}
              >
                {/* Accordion Header (Clickable) */}
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full flex items-start gap-6 py-8 text-left focus:outline-none group"
                >
                  {/* Plus/X Icon */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border border-black/10 flex items-center justify-center transition-colors duration-300 bg-transparent mt-1">
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }} // Rotates the Plus into an X visually
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="text-[#121212] font-light"
                    >
                      <Plus size={24} strokeWidth={1} />
                    </motion.div>
                  </div>
                  
                  {/* Title & Description */}
                  <div className="flex flex-col flex-1">
                    <h3 className="text-3xl md:text-[32px] font-medium text-[#121212] mb-4 transition-colors duration-300">
                      {service.title}
                    </h3>
                    
                    {/* Description is visible even when closed */}
                    <p className="text-[17px] text-[#121212] leading-relaxed pr-4">
                      {service.description}
                    </p>
                    
                    {/* Expanded Content (Sub-lists and Button) */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-6 pb-2 pr-4">
                            {/* Features List */}
                            <ul className="flex flex-col mb-8">
                              {service.features.map((feature, fIndex) => (
                                <li 
                                  key={fIndex} 
                                  className="text-[17px] text-[#121212] py-4 border-b border-black/10 last:border-b"
                                >
                                  {feature}
                                </li>
                              ))}
                            </ul>

                            {/* Black Action Button */}
                            <Link href={service.btnLink} onClick={(e) => e.stopPropagation()}>
                              <div className="bg-[#121212] text-white px-8 py-4 rounded-xl flex items-center justify-center gap-3 w-fit hover:bg-black/80 transition-colors group/btn cursor-pointer">
                                <span className="font-bold uppercase tracking-wider text-[13px]">
                                  {service.btnText}
                                </span>
                                <ChevronRight size={16} strokeWidth={2.5} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                              </div>
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}