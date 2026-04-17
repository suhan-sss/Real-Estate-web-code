"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Footer from "@/components/Main/10_Footer"; // Make sure this path matches your project!

// --- IMAGES FOR THE MOUSE TRAIL ---
const TRAIL_IMAGES = [
  "https://framerusercontent.com/images/3FYMqVQOW65dcz5TGHXDO8zeBaY.jpg?width=600&height=400",
  "https://framerusercontent.com/images/xJTau8EOtXjhP8OIcMHUqqTYFsg.webp?width=600&height=400",
  "https://framerusercontent.com/images/25XxdjbpyZorR10O1O1e9fVA.png?width=600&height=400",
  "https://framerusercontent.com/images/hdTepGFjGEpgbDiUvfyzGbqajBE.png?width=600&height=400",
  "https://framerusercontent.com/images/xDQR0pbwTq1Ba5gnJC2x2U0sY.png?width=600&height=400"
];

interface TrailItem {
  id: number;
  x: number;
  y: number;
  imgSrc: string;
}

export default function NotFoundPage() {
  const [trail, setTrail] = useState<TrailItem[]>([]);
  const [isHoveringText, setIsHoveringText] = useState(false);
  const lastPosition = useRef({ x: 0, y: 0 });
  const imageIndex = useRef(0);

  // --- MOUSE TRAIL LOGIC ---
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // If hovering over the text/button, stop dropping images!
    if (isHoveringText) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const distance = Math.hypot(x - lastPosition.current.x, y - lastPosition.current.y);

    if (distance > 150) {
      lastPosition.current = { x, y };
      
      const newImage: TrailItem = {
        id: Date.now(), 
        x: x,
        y: y,
        imgSrc: TRAIL_IMAGES[imageIndex.current % TRAIL_IMAGES.length],
      };

      imageIndex.current += 1;
      setTrail((prev) => [...prev, newImage]);

      setTimeout(() => {
        setTrail((prev) => prev.filter((item) => item.id !== newImage.id));
      }, 800);
    }
  };

  useEffect(() => {
    return () => setTrail([]);
  }, []);

  return (
    <div className="w-full bg-[#f6f6f6] flex flex-col">
      
      {/* =========================================
          1. THE 404 MAIN CONTENT (FULL SCREEN HEIGHT)
      ========================================= */}
      <main 
        onMouseMove={handleMouseMove}
        className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden cursor-default"
      >
        
        {/* The Image Trail Layer (Z-Index 0) */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <AnimatePresence>
            {trail.map((item) => (
              <motion.img
                key={item.id}
                src={item.imgSrc}
                alt="Property Trail"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  left: item.x,
                  top: item.y,
                  x: "-50%",
                  y: "-50%",
                }}
                className="w-[200px] md:w-[280px] aspect-[4/3] object-cover rounded-2xl shadow-2xl"
              />
            ))}
          </AnimatePresence>
        </div>

        {/* The 404 Text Content (Z-Index 10) */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 w-full">
          
          {/* Wrapper that detects mouse hover and instantly clears the images */}
          <div 
            onMouseEnter={() => {
              setIsHoveringText(true);
              setTrail([]); // Instantly clear any images currently on the screen
            }}
            onMouseLeave={() => setIsHoveringText(false)}
            className="flex flex-col items-center pointer-events-auto py-12 px-8 md:px-16"
          >
            <h1 className="text-6xl md:text-8xl lg:text-[120px] font-medium tracking-tight mb-4 text-[#121212]">
              ERROR <span className="text-[#636363]">404</span>
            </h1>
            
            <p className="text-lg md:text-xl text-[#636363] max-w-md mx-auto mb-10 leading-relaxed">
              Sorry about this. The page you're looking for may have been removed or is not available right now.
            </p>

            <Link href="/">
              <button className="group relative overflow-hidden bg-black text-white rounded-full px-8 py-5 flex items-center justify-center min-w-[280px] shadow-xl">
                
                {/* Original Text (Slides UP and fades out) */}
                <span className="block text-[15px] font-medium tracking-wide transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-8 group-hover:blur-[2px] group-hover:opacity-0">
                  Get back to the homepage
                </span>

                {/* New Text (Starts BELOW, slides UP to exact center) */}
                <span 
                  aria-hidden="true" 
                  className="absolute inset-0 flex items-center justify-center w-full h-full text-center text-[15px] font-medium tracking-wide transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-8 cursor-pointer opacity-0 group-hover:translate-y-0 group-hover:blur-0 group-hover:opacity-100"
                >
                  Get back to the homepage
                </span>

              </button>
            </Link>
          </div>

        </div>
      </main>

      {/* =========================================
          2. THE FOOTER (APPEARS AFTER SCROLLING)
      ========================================= */}
      <div className="relative z-20 w-full bg-[#f6f6f6]">
        <Footer />
      </div>

    </div>
  );
}