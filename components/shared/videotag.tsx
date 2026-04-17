"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function VideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress over the 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const videoScale = useTransform(smoothProgress, [0, 1], [0.16, 1.1]);
  
  // Top text moves UP and LEFT
  const topTextX = useTransform(smoothProgress, [0, 1], ["0vw", "-30vw"]);
  const topTextY = useTransform(smoothProgress, [0, 1], ["0vh", "-40vh"]);
  
  // Bottom text moves DOWN and RIGHT
  const bottomTextX = useTransform(smoothProgress, [0, 1], ["0vw", "30vw"]);
  const bottomTextY = useTransform(smoothProgress, [0, 1], ["0vh", "40vh"]);

  return (
    // The invisible 3-page track
    <section ref={containerRef} className="relative w-full h-[300vh] bg-white">
      
      {/* THE PINNED VIEW: This locks to the screen because of "sticky top-0" */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center bg-white">
        
        {/* --- BACKGROUND TEXT LAYER (z-0) --- */}
        <div className="absolute inset-0 z-[0] flex items-center justify-center pointer-events-none">
          
          <motion.h2 
            style={{ x: topTextX, y: topTextY }}
            className="absolute text-4xl md:text-[5vw] font-medium text-black leading-none tracking-tight whitespace-nowrap mb-[25vh] mr-[30vw]"
          >
            Explore the impact
          </motion.h2>
          
          <motion.h2 
            style={{ x: bottomTextX, y: bottomTextY }}
            className="absolute text-4xl md:text-[5vw] font-medium text-black leading-none tracking-tight whitespace-nowrap mt-[25vh] ml-[30vw]"
          >
            of Eastalio®
          </motion.h2>

        </div>

        {/* --- FOREGROUND SCALING VIDEO (z-10) --- */}
        <motion.div 
          style={{ scale: videoScale }} 
          className="relative z-[10] w-[100vw] h-[100vh] flex items-center justify-center origin-center will-change-transform shadow-2xl"
        >
          <video 
            src="https://framerusercontent.com/assets/jZjFKpImOgn8awMlE1LVo6EUsmU.mp4" 
            loop 
            muted 
            autoPlay 
            playsInline 
            preload="auto"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

      </div>
    </section>
  );
}