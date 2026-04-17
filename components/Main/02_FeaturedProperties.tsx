"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

// --- MOCK DATA FROM THE HTML ---
const FEATURED_PROPERTIES = [
  {
    id: "luxury-6-bedroom-beachfront-villa",
    title: "Luxury 6-bedroom beachfront villa for sale in Miami Beach, Florida",
    location: "240 Collins Ave, Miami Beach, FL 33139",
    price: "$12,500,000",
    beds: "5",
    baths: "6",
    sqft: "8,100 sq ft",
    tag: "For sale",
    tagBg: "bg-[#dff1c4]",
    tagColor: "text-[#599400]",
    image: "https://framerusercontent.com/images/3FYMqVQOW65dcz5TGHXDO8zeBaY.jpg?width=1200&height=797",
  },
  {
    id: "elegant-4-bedroom-single-family-home",
    title: "Elegant 4-Bedroom Single-Family Home for Rent – Highland Park, Texas",
    location: "4408 Lakeside Dr, Dallas, TX 75205",
    price: "$8,900/m",
    beds: "4",
    baths: "3.5",
    sqft: "3,000 sq ft",
    tag: "For rent",
    tagBg: "bg-[#ffc870]",
    tagColor: "text-[#593906]",
    image: "https://framerusercontent.com/images/xJTau8EOtXjhP8OIcMHUqqTYFsg.webp?width=1028&height=823",
  },
  {
    id: "elegant-5-bedroom-single-family-home",
    title: "5-Bedroom Single-Family Home for Sale – Upper East Side, New York",
    location: "985 Park Ave, New York, NY 10028",
    price: "$5,250,000",
    beds: "4",
    baths: "3.5",
    sqft: "4,200 sq ft",
    tag: "For sale",
    tagBg: "bg-[#dff1c4]",
    tagColor: "text-[#599400]",
    image: "https://framerusercontent.com/images/25XxdjbpyZorR10O1O1e9fVA.png?width=1200&height=960",
  },
  {
    id: "luxury-6-bedroom-modern-home",
    title: "Luxury 6-Bedroom Modern Home for Sale – Beverly Hills",
    location: "9420 Wilshire Blvd, Beverly Hills, CA 90212",
    price: "$9,950,000",
    beds: "6",
    baths: "7",
    sqft: "8,200 sq ft",
    tag: "For sale",
    tagBg: "bg-[#dff1c4]",
    tagColor: "text-[#599400]",
    image: "https://framerusercontent.com/images/hdTepGFjGEpgbDiUvfyzGbqajBE.png?width=904&height=1200",
  },
];

export default function FeaturedProperties() {
  const premiumEase = [0.22, 1, 0.36, 1];

  return (
    <section className="bg-[#f6f6f6] py-20 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        
        {/* --- SECTION HEADER --- */}
        <div className="border-t border-black/10 pt-8 mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-sm font-bold uppercase tracking-widest text-black/60">
              Recent Listings
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-medium text-[#21201b] leading-[1.1] max-w-3xl tracking-tight">
            Take a peek at hottest homes and discover what could be yours
          </h2>
        </div>

        {/* --- PROPERTIES GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_PROPERTIES.map((prop, index) => (
            <Link 
              key={prop.id} 
              href={`/properties/${prop.id}`}
              className="group relative block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Image Wrapper */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={prop.image} 
                  alt={prop.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Sale/Rent Tag (Absolute Top Right) */}
                <div className={`absolute top-4 right-4 ${prop.tagBg} ${prop.tagColor} px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider z-10`}>
                  {prop.tag}
                </div>

                {/* Info Overlay (Glassmorphism) */}
                <div className="absolute inset-x-4 bottom-4 bg-white/60 backdrop-blur-md rounded-2xl p-5 border border-white/20">
                  {/* Location */}
                  <div className="flex items-center gap-2 mb-4">
                    <svg className="w-4 h-4 text-black" viewBox="0 0 256 256" fill="currentColor">
                      <path d="M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" />
                    </svg>
                    <p className="text-xs font-medium text-black/70 truncate">{prop.location}</p>
                  </div>

                  {/* Details & Price Row */}
                  <div className="flex items-center justify-between border-t border-black/10 pt-4">
                    <div className="flex items-center gap-4">
                      {/* Bed */}
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-black/40" viewBox="0 0 256 256" fill="currentColor">
                          <path d="M216,72H32V48a8,8,0,0,0-16,0V208a8,8,0,0,0,16,0V176H240v32a8,8,0,0,0,16,0V112A40,40,0,0,0,216,72ZM32,88h72v72H32Zm88,72V88h96a24,24,0,0,1,24,24v48Z" />
                        </svg>
                        <span className="text-xs font-bold">{prop.beds}</span>
                      </div>
                      {/* Bath */}
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-black/40" viewBox="0 0 256 256" fill="currentColor">
                          <path d="M240,96H208a8,8,0,0,0-8-8H136a8,8,0,0,0-8,8H64V52A12,12,0,0,1,76,40a12.44,12.44,0,0,1,12.16,9.59,8,8,0,0,0,15.68-3.18A28.32,28.32,0,0,0,76,24,28,28,0,0,0,48,52V96H16a8,8,0,0,0-8,8v40a56.06,56.06,0,0,0,56,56v16a8,8,0,0,0,16,0V200h96v16a8,8,0,0,0,16,0V200a56.06,56.06,0,0,0,56-56V104A8,8,0,0,0,240,96Z" />
                        </svg>
                        <span className="text-xs font-bold">{prop.baths}</span>
                      </div>
                      {/* Sqft */}
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-black/40" viewBox="0 0 256 256" fill="currentColor">
                          <path d="M200,80v32a8,8,0,0,1-16,0V88H160a8,8,0,0,1,0-16h32A8,8,0,0,1,200,80ZM96,168H72V144a8,8,0,0,0-16,0v32a8,8,0,0,0,8,8H96a8,8,0,0,0,0-16ZM232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Z" />
                        </svg>
                        <span className="text-xs font-bold whitespace-nowrap">{prop.sqft}</span>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-black">{prop.price}</span>
                  </div>
                </div>
              </div>

              {/* Card Title (Bottom) */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#21201b] leading-snug group-hover:text-black transition-colors">
                  {prop.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {/* --- VIEW ALL PROPERTIES BUTTON --- */}
        <div className="flex justify-center mt-16">
          <Link 
            href="/properties" 
            className="group flex items-center gap-3 bg-black text-white px-8 py-4 rounded-xl cursor-pointer transition-all duration-300 shadow-xl"
          >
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