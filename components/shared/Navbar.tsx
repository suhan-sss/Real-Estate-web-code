"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import MenuTrigger from "./MenuTrigger";

const RollingText = ({ text, isLight = false, hoverTeal = false }: { text: string; isLight?: boolean; hoverTeal?: boolean }) => {
  const baseColor = isLight ? "text-white" : "text-[#21201b]";
  
  // FIXED: Removed 'transition-colors' because 'transition-all' already handles the color fade!
  const textColor = `${baseColor} ${hoverTeal ? "group-hover:text-teal-500" : ""}`;
  
  return (
    <div className="relative overflow-hidden inline-flex font-['Inter_Display',sans-serif] text-[14px] font-bold uppercase">
      <span className={`block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full ${textColor}`}>
        {text}
      </span>
      <span 
        aria-hidden="true" 
        className={`absolute left-0 top-full block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full ${textColor}`}
      >
        {text}
      </span>
    </div>
  );
};


export default function Navbar() {
  const [isButtonOpen, setIsButtonOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // NEW: State for your custom Contact button hover effect
  const [isContactHovered, setIsContactHovered] = useState(false);
  // NEW: The premium easing curve for Framer Motion
  const premiumEase = [0.22, 1, 0.36, 1];
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) setIsScrolled(true);
      else setIsScrolled(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleToggleMenu = () => {
    if (!isButtonOpen) {
      setIsButtonOpen(true);
      setTimeout(() => setIsSidebarOpen(true), 600); 
    } else {
      setIsSidebarOpen(false);
      setIsButtonOpen(false);
    }
  };

  const handleClose = () => {
    setIsSidebarOpen(false);
    setIsButtonOpen(false);
  };

  useEffect(() => {
    if (isSidebarOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [isSidebarOpen]);

  return (
    <>
      <header className="fixed top-0 w-full z-[800] px-0 pointer-events-none">
        
        
        <div 
          className={`w-full  px-6 py-3 flex items-center justify-between relative z-20 transition-all duration-500 pointer-events-auto ${
            isScrolled && !isSidebarOpen
              ? "bg-[#ffffff]/20 backdrop-blur-md  shadow-sm" 
              : "bg-transparent  shadow-none"
          }`}
        >
          
          <Link href="/" className="flex-shrink-0" onClick={handleClose}>
            <img 
              src="https://framerusercontent.com/images/O4a74LB69Vl8V9pzzArQLB6nY.png?width=358&height=116" 
              alt="Company Logo" 
              className="w-[120px] md:w-[150px] h-auto object-contain"
            />
          </Link>

         {/* Right Side: Contact Us Button & Menu Trigger */}
          <div className="flex items-center gap-6">
            
            {/* NEW CONTACT BUTTON */}
            <Link 
              href="/contact" 
              onClick={handleClose}
              className={`relative overflow-hidden flex flex-col items-center cursor-pointer text-[14px] font-bold uppercase transition-colors duration-300 ${
                isButtonOpen ? 'text-white' : 'text-[#21201b]'
              }`}
              onMouseEnter={() => setIsContactHovered(true)}
              onMouseLeave={() => setIsContactHovered(false)}
            >
              {/* Top Text (Slides up and out) */}
              <motion.div 
                animate={{ y: isContactHovered ? '-100%' : '0%' }} 
                transition={{ duration: 0.4, ease: premiumEase }} 
                className="flex items-center gap-1 whitespace-nowrap pb-[4px]"
              >
                Contact us 
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-0.5">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </motion.div>

              {/* Bottom Text (Slides up and in) */}
              <motion.div 
                initial={{ y: '100%' }} 
                animate={{ y: isContactHovered ? '0%' : '100%' }} 
                transition={{ duration: 0.4, ease: premiumEase }} 
                className="absolute inset-0 flex items-center gap-1 whitespace-nowrap pb-[4px]"
              >
                Contact us 
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-0.5">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </motion.div>

              {/* The 1px animated underline from before (tied to the new hover state) */}
              <div className={`absolute bottom-0 left-0 w-full h-[1px] origin-left transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isContactHovered ? 'scale-x-100' : 'scale-x-0'
              } ${isButtonOpen ? 'bg-white' : 'bg-[#21201b]'}`} />
            </Link>

            {/* Custom Hamburger Trigger */}
            <div className="z-[60]">
              <MenuTrigger isOpen={isButtonOpen} toggleOpen={handleToggleMenu} />
            </div>

          </div>
        </div>
      </header>

      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={handleClose}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />

            {/* SIDEBAR REMAINS FIXED TO THE RIGHT EDGE (right-0) */}
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} 
              className="fixed top-0 right-0 h-screen w-full sm:w-[400px] bg-[#172023] z-[70] flex flex-col px-0 pb-10 pt-32 shadow-2xl overflow-y-auto"
            >

            <div className="flex flex-col gap-6 pl-4 md:pl-8"> {/* Added left padding here */}
  
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
                      <Link href="/" onClick={handleClose} className="group relative flex items-center text-3xl md:text-4xl font-medium text-white/40 hover:text-teal-500 transition-colors duration-300 w-fit">
                        {/* The Teal Rectangle */}
                        <span className="absolute left-0 w-[16px] h-[4px] bg-teal-500 opacity-0 transition-all duration-300 group-hover:opacity-100 rounded-sm" />
                        {/* The Text (Shifts right on hover) */}
                        <span className="transform transition-transform duration-300 group-hover:translate-x-5">Home</span>
                      </Link>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15, duration: 0.4 }}>
                      <Link href="/about" onClick={handleClose} className="group relative flex items-center text-3xl md:text-4xl font-medium text-white/40 hover:text-teal-500 transition-colors duration-300 w-fit">
                        <span className="absolute left-0 w-[16px] h-[4px] bg-teal-500 opacity-0 transition-all duration-300 group-hover:opacity-100 rounded-sm" />
                        <span className="transform transition-transform duration-300 group-hover:translate-x-5">About Us</span>
                      </Link>
                    </motion.div>


                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15, duration: 0.4 }}>
                      <Link href="/properties" onClick={handleClose} className="group relative flex items-center text-3xl md:text-4xl font-medium text-white/40 hover:text-teal-500 transition-colors duration-300 w-fit">
                        <span className="absolute left-0 w-[16px] h-[4px] bg-teal-500 opacity-0 transition-all duration-300 group-hover:opacity-100 rounded-sm" />
                        <span className="transform transition-transform duration-300 group-hover:translate-x-5">Properties</span>
                      </Link>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.4 }}>
                      <Link href="/testimonials" onClick={handleClose} className="group relative flex items-center text-3xl md:text-4xl font-medium text-white/40 hover:text-teal-500 transition-colors duration-300 w-fit">
                        <span className="absolute left-0 w-[16px] h-[4px] bg-teal-500 opacity-0 transition-all duration-300 group-hover:opacity-100 rounded-sm" />
                        <span className="transform transition-transform duration-300 group-hover:translate-x-5">Testimonials</span>
                      </Link>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.4 }}>
                      <Link href="/blogs" onClick={handleClose} className="group relative flex items-center text-3xl md:text-4xl font-medium text-white/40 hover:text-teal-500 transition-colors duration-300 w-fit">
                        <span className="absolute left-0 w-[16px] h-[4px] bg-teal-500 opacity-0 transition-all duration-300 group-hover:opacity-100 rounded-sm" />
                        <span className="transform transition-transform duration-300 group-hover:translate-x-5">Blog</span>
                      </Link>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.4 }}>
                      <Link href="/sell" onClick={handleClose} className="group relative flex items-center text-3xl md:text-4xl font-medium text-white/40 hover:text-teal-500 transition-colors duration-300 w-fit">
                        <span className="absolute left-0 w-[16px] h-[4px] bg-teal-500 opacity-0 transition-all duration-300 group-hover:opacity-100 rounded-sm" />
                        <span className="transform transition-transform duration-300 group-hover:translate-x-5">Sell Property</span>
                      </Link>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.4 }}>
                      <Link href="/submit" onClick={handleClose} className="group relative flex items-center text-3xl md:text-4xl font-medium text-white/40 hover:text-teal-500 transition-colors duration-300 w-fit">
                        <span className="absolute left-0 w-[16px] h-[4px] bg-teal-500 opacity-0 transition-all duration-300 group-hover:opacity-100 rounded-sm" />
                        <span className="transform transition-transform duration-300 group-hover:translate-x-5">Submit Home</span>
                      </Link>
                    </motion.div>
                    
                  </div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mt-auto pt-12 flex flex-row gap-16"
              >
                {/* Contact Column */}
              <div className="flex flex-col pl-4 md:pl-8">
                <h6 className="text-white/40 uppercase text-[11px] font-bold tracking-widest mb-4">Contact</h6>
                
                <a href="mailto:hello@homely.com" className="group relative flex items-center text-white hover:text-teal-500 transition-colors text-sm mb-2 font-medium w-fit">
                  {/* Teal Rectangle */}
                  <span className="absolute left-0 w-[16px] h-[4px] bg-teal-500 opacity-0 transition-all duration-300 group-hover:opacity-100 rounded-sm" />
                  {/* Text Shift */}
                  <span className="transform transition-transform duration-300 group-hover:translate-x-5">hello@homely.com</span>
                </a>
                
                <a href="tel:+1-212-456-7890" className="group relative flex items-center text-white hover:text-teal-500 transition-colors text-sm font-medium w-fit">
                  <span className="absolute left-0 w-[16px] h-[4px] bg-teal-500 opacity-0 transition-all duration-300 group-hover:opacity-100 rounded-sm" />
                  <span className="transform transition-transform duration-300 group-hover:translate-x-5">+1-212-456-7890</span>
                </a>
              </div>

              {/* Socials Column */}
              {/* Socials Column */}
<div className="flex flex-col">
  <h6 className="text-white/40 uppercase text-[11px] font-bold tracking-widest mb-4">Socials</h6>
  
  <a href="https://x.com/" target="_blank" rel="noopener noreferrer" className="group mb-2 w-fit">
    <RollingText text="X / Twitter" isLight={true} hoverTeal={true} />
  </a>
  
  <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="group mb-2 w-fit">
    <RollingText text="Facebook" isLight={true} hoverTeal={true} />
  </a>
  
  <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="group w-fit">
    <RollingText text="Instagram" isLight={true} hoverTeal={true} />
  </a>
</div>
              </motion.div>

            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}