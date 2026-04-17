"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

// --- MOCK DATA FROM THE HTML ---
const NEIGHBORHOODS = [
  {
    id: "miami-beach",
    title: "Miami Beach, Florida",
    image: "https://framerusercontent.com/images/7Pw6LBuAGZTxzKnkZGU4zSa86WQ.png?width=1200&height=1200",
  },
  {
    id: "beverly-hills",
    title: "Beverly Hills, California",
    image: "https://framerusercontent.com/images/fcdiFs9qzEgrlNNijXQqUqqShcQ.png?width=1200&height=1200",
  },
  {
    id: "malibu",
    title: "Malibu, California",
    image: "https://framerusercontent.com/images/sfVY6NSSCTg6R2MzoTvs14QM01E.png?width=1200&height=1200",
  },
  {
    id: "hawaii",
    title: "Hawaii",
    image: "https://framerusercontent.com/images/kkG54l6ypQ4vMmIb4QxfwWPljI.png?width=1200&height=1200",
  },
  {
    id: "brickell",
    title: "Brickell, Miami",
    image: "https://framerusercontent.com/images/rctsLFwBLdjTDpRctSoJW5v66w.png?width=1200&height=1200",
  },
  {
    id: "soho",
    title: "SoHo, New York City",
    image: "https://framerusercontent.com/images/AFbI0ZidjME5kcJXbMtNVsTQ3E.png?width=1200&height=800",
  },
];

export default function NeighborhoodSection() {
  return (
    <section className="bg-[#f6f6f6] py-20 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        
        {/* --- SECTION HEADER --- */}
        <div className="border-t border-black/10 pt-8 mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-sm font-bold uppercase tracking-widest text-black/60">
              Neighborhood
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-medium text-[#21201b] leading-[1.1] max-w-4xl tracking-tight">
            Where you live matters — pick the perfect spot
          </h2>
        </div>

        {/* --- NEIGHBORHOODS GRID --- */}
        {/* Uses a responsive grid: 1 col on mobile, 2 cols on tablet, 3 cols on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {NEIGHBORHOODS.map((neighborhood) => (
            <Link 
              key={neighborhood.id} 
              href={`/neighborhood/${neighborhood.id}`}
              className="group flex flex-col cursor-pointer"
            >
              {/* Image Container with inner padding (light gray border effect) */}
              <div className="bg-[#f7f8f3] p-2 rounded-2xl mb-4 overflow-hidden">
                {/* Inner Image Wrapper */}
                <div className="relative aspect-square rounded-xl overflow-hidden">
                  <img 
                    src={neighborhood.image} 
                    alt={neighborhood.title}
                    // The scale starts slightly zoomed (scale-110) like in your Framer code, 
                    // and zooms in slightly more on hover (scale-[1.15])
                    className="w-full h-full object-cover scale-110 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.15]"
                  />
                </div>
              </div>

              {/* Title and Arrow Icon Row */}
              <div className="flex items-center justify-between px-2">
                <h3 className="text-xl font-bold text-[#21201b]">
                  {neighborhood.title}
                </h3>
                
                {/* Small Arrow Icon Wrapper */}
                <div className="w-10 h-10 bg-[#f7f8f3] rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" 
                    className="w-4 h-4 text-black"
                  >
                    <path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* --- VIEW ALL NEIGHBORHOODS BUTTON --- */}
        <div className="flex justify-center mt-16">
          <Link 
            href="/neighborhood" 
            className="group flex items-center gap-3 bg-black text-white px-8 py-4 rounded-xl cursor-pointer  transition-transform duration-300 shadow-xl"
          >
            {/* Rolling Text */}
            <div className="relative overflow-hidden inline-flex font-['Inter_Display',sans-serif] text-[14px] font-bold uppercase tracking-wide leading-none h-[14px]">
              <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                View All Neighborhoods
              </span>
              <span 
                aria-hidden="true" 
                className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
              >
                View All Neighborhoods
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