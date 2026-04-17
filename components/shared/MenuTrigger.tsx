"use client";

import React from "react";
import { motion } from "framer-motion";

interface MenuTriggerProps {
  isOpen: boolean;
  toggleOpen: () => void;
}

export default function MenuTrigger({ isOpen, toggleOpen }: MenuTriggerProps) {
  const lineVariants = {
    closed: { opacity: 1, scaleX: 1, transition: { duration: 0.2 } },
    opened: (i: number) => ({
      opacity: 0,
      scaleX: 0,
      transition: { delay: i * 0.1, duration: 0.2 }
    }),
  };

  const xVariants = {
    closed: { opacity: 0, scale: 0 },
    opened: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: 0.3 + (i * 0.1), duration: 0.3, ease: "easeOut" }
    })
  };

  return (
    <div className="relative inline-block z-[60]">
      <div
        role="button"
        tabIndex={0}
        onClick={toggleOpen}
        className="w-[48px] h-[48px] flex items-center justify-center cursor-pointer transition-transform"
      >
        <div className="relative w-[20px] h-[20px] flex items-center justify-center">
          
          {/* --- HAMBURGER LINES (Dynamic Color) --- */}
          <div className="absolute w-[20px] h-[14px] flex flex-col justify-between">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                custom={i}
                variants={lineVariants}
                animate={isOpen ? "opened" : "closed"}
                // changed to dynamic background color
                className={`w-full h-[2px] rounded-full origin-left transition-colors duration-300 ${isOpen ? "bg-white" : "bg-black"}`}
              />
            ))}
          </div>

          {/* --- CROSS LINES (Dynamic Color) --- */}
          <div className="absolute w-[20px] h-[20px] flex items-center justify-center">
            <motion.div
              custom={0}
              variants={xVariants}
              animate={isOpen ? "opened" : "closed"}
              style={{ rotate: 45 }}
              // changed to dynamic background color
              className={`absolute w-full h-[2px] rounded-full transition-colors duration-300 ${isOpen ? "bg-white" : "bg-black"}`}
            />
            <motion.div
              custom={1}
              variants={xVariants}
              animate={isOpen ? "opened" : "closed"}
              style={{ rotate: -45 }}
              // changed to dynamic background color
              className={`absolute w-full h-[2px] rounded-full transition-colors duration-300 ${isOpen ? "bg-white" : "bg-black"}`}
            />
          </div>
          
        </div>
      </div>
    </div>
  );
}