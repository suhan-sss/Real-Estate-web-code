"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- MOCK DATA FROM HTML ---
const REVIEWS = [
  {
    id: 1,
    quote: "“I recommend them to everyone — even my picky cousin.”",
    name: "Mark T",
    location: "Home Owner, Chicago",
    image: "https://framerusercontent.com/images/OvJ14SOvSfoc6VdjXwl64YIg.jpeg?width=3663&height=5494",
    type: "image",
  },
  {
    id: 2,
    quote: "“Found my dream home without losing my sanity!”",
    text: "I had dealt with agents before who only pushed properties they wanted to sell, not what I needed. This was totally different. They asked the right questions, showed me homes that matched my lifestyle, and never rushed me to decide. By the end, I felt like they knew my taste better than I did.",
    name: "Malcolm Reeves",
    location: "Miami",
    image: "https://framerusercontent.com/images/e9rGNctTG8iBaQucMB7PcnWw84.jpeg?width=2325&height=2375",
    type: "text",
  },
  {
    id: 3,
    quote: "“They made me feel like my time actually mattered.”",
    name: "Evander Cruz",
    location: "Dallas",
    image: "https://framerusercontent.com/images/glqEO1E6I5ExF5ifOWbhYKmha7Q.jpeg?width=4000&height=6000",
    type: "image",
  },
  {
    id: 4,
    quote: "“...working with this team changed everything...”",
    text: "I thought the buying process would be stressful and overwhelming, but working with this team changed everything. From the very first call, they made me feel like I was in safe hands. They answered all my late-night texts, explained every step, and even reminded me to celebrate small wins along the way.",
    name: "Donovan Price",
    location: "Home Owner, NY",
    image: "https://framerusercontent.com/images/irHoC26XDYw93iqKLczEqYYk.jpg?width=136&height=129",
    type: "text",
  },
  {
    id: 5,
    quote: "“...it wasn’t just fast — it was personal...”",
    name: "Quentin Hart",
    location: "Dallas",
    image: "https://framerusercontent.com/images/dxHuHfRdDWBf2FF7s9oOIsIMmR0.jpeg?width=3139&height=3244",
    type: "video", // Framer had an iframe embed here, simulated as image for UI consistency
  },
  {
    id: 6,
    quote: "“Fastest home tour booking ever!”",
    text: "I clicked on a listing, and within hours, I was walking through the front door. That kind of speed blew my mind. But it wasn’t just fast — it was personal. The agent pointed out details I would have missed, like the morning light in the kitchen and the quiet street at night.",
    name: "Thayer Knox",
    location: "Dallas",
    image: "https://framerusercontent.com/images/cNFx9nRsQw4QlDDp6eHllNmwcY.jpeg?width=2305&height=2290",
    type: "text",
  }
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  // Track direction to animate slides left or right correctly
  const [direction, setDirection] = useState(1); 

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Setup Framer Motion Variants for smooth sliding
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      z: 0,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      z: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  // Get current active review
  const review = REVIEWS[currentIndex];

  return (
    <section className="bg-[#f6f6f6] py-24 px-4 md:px-8 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        
        {/* --- SECTION HEADER --- */}
        <div className="border-t border-black/10 pt-8 mb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-sm font-bold uppercase tracking-widest text-black/60">
              Reviews
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-medium text-[#21201b] leading-[1.1] max-w-4xl tracking-tight">
            Stories from people who found their place with us
          </h2>
        </div>

        {/* --- CAROUSEL WRAPPER --- */}
        <div className="relative w-full max-w-[900px] mx-auto h-[600px] md:h-[700px] mb-12">
          
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.4 },
              }}
              className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-xl"
            >
              
              {/* === RENDER LAYOUT BASED ON REVIEW TYPE === */}
              
              {review.type === "image" || review.type === "video" ? (
                // LAYOUT A: FULL IMAGE BACKGROUND WITH BLUR OVERLAY
                <div className="relative w-full h-full">
                  <img 
                    src={review.image} 
                    alt={review.name} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Bottom Blur Overlay matching Framer's mask */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  {/* Content positioned at bottom */}
                  <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-10">
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight max-w-2xl">
                      <mark className="bg-white/10 px-2 py-1 rounded-lg text-white" style={{ WebkitTextFillColor: 'white' }}>
                        {review.quote}
                      </mark>
                    </h3>
                    <div>
                      <p className="text-xl font-bold text-white">{review.name}</p>
                      <p className="text-lg text-white/80">{review.location}</p>
                    </div>
                  </div>

                  {/* Play Button Overlay for Video Type */}
                  {review.type === "video" && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/10 backdrop-blur-md rounded-full border border-white/50 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
                       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="white" className="w-8 h-8 ml-1">
                         <path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"/>
                       </svg>
                    </div>
                  )}
                </div>
              ) : (
                // LAYOUT B: LIGHT BACKGROUND WITH TEXT & SMALL PORTRAIT
                <div className="w-full h-full bg-[#f7f8f3] p-8 md:p-12 flex flex-col justify-between">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold text-[#21201b] mb-8 leading-tight">
                      <mark className="bg-black/5 px-2 py-1 rounded-lg text-[#21201b]" style={{ WebkitTextFillColor: 'currentColor' }}>
                        {review.quote}
                      </mark>
                    </h3>
                    <p className="text-xl text-[#21201b]/70 leading-relaxed max-w-3xl">
                      {review.text}
                    </p>
                  </div>
                  
                  {/* Client Info Row */}
                  <div className="flex items-center justify-between mt-8">
                    <div>
                      <p className="text-xl font-bold text-[#21201b]">{review.name}</p>
                      <p className="text-lg text-[#21201b]/70">{review.location}</p>
                    </div>
                    {/* Small Portrait */}
                    <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-sm">
                      <img 
                        src={review.image} 
                        alt={review.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* --- LEFT / RIGHT NAVIGATION ARROWS --- */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-20 flex z-20">
            <button 
              onClick={handlePrev}
              className="w-12 h-12 bg-black rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-xl"
              aria-label="Previous Slide"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-20 flex z-20">
            <button 
              onClick={handleNext}
              className="w-12 h-12 bg-black rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-xl"
              aria-label="Next Slide"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

        </div>

        {/* --- PAGINATION DOTS --- */}
        <div className="flex justify-center items-center gap-3 w-fit mx-auto bg-[#f7f8f3] px-6 py-3 rounded-full">
          {REVIEWS.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-opacity duration-300 ${
                index === currentIndex ? "bg-black opacity-100" : "bg-black opacity-30"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}