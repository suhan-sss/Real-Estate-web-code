"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

// --- HELPER COMPONENT: ROLLING TEXT (Matching your Navbar) ---
const RollingText = ({ text, isLight = false }: { text: string; isLight?: boolean }) => {
  return (
    <div className="relative overflow-hidden inline-flex font-['Inter_Display',sans-serif] text-[14px] font-bold uppercase group-hover:!opacity-100">
      <span className={`block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full ${isLight ? "text-[#fff8ed]" : "text-[#21201b]"}`}>
        {text}
      </span>
      <span aria-hidden="true" className={`absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full ${isLight ? "text-[#fff8ed]" : "text-[#21201b]"}`}>
        {text}
      </span>
    </div>
  );
};

export default function Footer() {
  const premiumEase = [0.22, 1, 0.36, 1];

  return (
    <footer className="bg-[#f6f6f6] pt-24 pb-12 px-6 md:px-16 lg:px-24 border-t border-black/5">
      <div className="max-w-[1400px] mx-auto">
        
        {/* --- TOP SECTION: LOGO & NEWSLETTER --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <div>
            <Link href="/" className="inline-block mb-8">
              <img 
                src="https://framerusercontent.com/images/O4a74LB69Vl8V9pzzArQLB6nY.png?width=358&height=116" 
                alt="Realist Logo" 
                className="w-[180px] h-auto object-contain"
              />
            </Link>
            <p className="text-[#21201b]/60 max-w-sm text-lg font-medium leading-relaxed">
              News, stories, and inspiration for better living every day. Join our community of homeowners.
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#21201b] mb-6">Newsletter</h4>
            <div className="flex w-full max-w-md border-b border-[#21201b]/20 pb-2 group focus-within:border-black transition-colors">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-transparent border-none outline-none w-full py-2 text-[#21201b] placeholder-[#21201b]/30 font-medium"
              />
              <button className="group px-4 py-2">
                <RollingText text="Join" />
              </button>
            </div>
          </div>
        </div>

        {/* --- MIDDLE SECTION: LINKS GRID --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <h5 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#21201b]/40 mb-2">Navigation</h5>
            <Link href="/about" className="group w-fit"><RollingText text="About Us" /></Link>
            <Link href="/properties" className="group w-fit"><RollingText text="Properties" /></Link>
            <Link href="/neighborhoods" className="group w-fit"><RollingText text="Neighborhood" /></Link>
            <Link href="/agents" className="group w-fit"><RollingText text="Our Agents" /></Link>
            {/* FIXED ANCHOR LINK HERE */}
            <Link href="/#services" className="group w-fit"><RollingText text="Services" /></Link>
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-4">
            <h5 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#21201b]/40 mb-2">Categories</h5>
            <Link href="/sell" className="group w-fit"><RollingText text="Sell Property" /></Link>
            <Link href="/submit" className="group w-fit"><RollingText text="Submit Home" /></Link>
            <Link href="/testimonials" className="group w-fit"><RollingText text="Client Reviews" /></Link>
            <Link href="/blogs" className="group w-fit"><RollingText text="Latest Blog" /></Link>
          </div>

          {/* Socials */}
          <div className="flex flex-col gap-4">
            <h5 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#21201b]/40 mb-2">Socials</h5>
            <a href="#" className="group w-fit"><RollingText text="Instagram" /></a>
            <a href="#" className="group w-fit"><RollingText text="Facebook" /></a>
            <a href="#" className="group w-fit"><RollingText text="X / Twitter" /></a>
            <a href="#" className="group w-fit"><RollingText text="LinkedIn" /></a>
          </div>

          {/* Information */}
          <div className="flex flex-col gap-4">
            <h5 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#21201b]/40 mb-2">Support</h5>
            <Link href="/contact" className="group w-fit"><RollingText text="Contact Us" /></Link>
            <Link href="/privacy" className="group w-fit"><RollingText text="Privacy Policy" /></Link>
            <Link href="/terms" className="group w-fit"><RollingText text="Terms of Use" /></Link>
            <Link href="/404" className="group w-fit"><RollingText text="404" /></Link>
          </div>
        </div>

        {/* --- BOTTOM SECTION: COPYRIGHT --- */}
        <div className="pt-12 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[13px] font-medium text-[#21201b]/40">
            © 2026 REALIST REAL ESTATE AGENCY. ALL RIGHTS RESERVED.
          </p>
          
          <div className="flex items-center gap-8">
            <p className="text-[13px] font-medium text-[#21201b]/40">
              DESIGNED BY <span className="text-[#21201b] font-bold">REALMEHEDI</span>
            </p>
            <p className="text-[13px] font-medium text-[#21201b]/40">
              POWERED BY <span className="text-[#21201b] font-bold">NEXT.JS</span>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}