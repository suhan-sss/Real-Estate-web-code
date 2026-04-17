"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Mail, Phone, ArrowRight } from "lucide-react";

// --- AGENT DATA ---
const AGENTS = [
  {
    id: "julian-cross",
    name: "Julian Cross",
    location: "Hawaii",
    email: "julian.cross@realisting.com",
    phone: "(808) 555-9471",
    image: "https://framerusercontent.com/images/a5YFPmZz1zQMzykly6MUaRMM.jpg?width=2573&height=3180",
  },
  {
    id: "naomi-hart",
    name: "Naomi Hart",
    location: "New York",
    email: "naomi.hart@realisting.com",
    phone: "(212) 555-6843",
    image: "https://framerusercontent.com/images/CGdhXW6BPiCeRLY0nkc1W1LQk.png?width=510&height=666",
  },
  {
    id: "marcus-avery",
    name: "Marcus Avery",
    location: "Texas",
    email: "marcus.avery@realisting.com",
    phone: "(972) 555-2849",
    image: "https://framerusercontent.com/images/KsO5dcnm43tBtcvKPTRW7WJ0c2Y.png?width=519&height=651",
  },
  {
    id: "adrian-cole",
    name: "Adrian Cole",
    location: "California",
    email: "adrian.cole@realisting.com",
    phone: "(310) 555-6172",
    image: "https://framerusercontent.com/images/Ogs7lYHMtIyIJqtdk1ZewqjPvV4.png?width=708&height=771",
  },
  {
    id: "elena-rostova",
    name: "Elena Rostova",
    location: "Florida",
    email: "elena.rostova@realisting.com",
    phone: "(305) 555-8912",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop", 
  },
  {
    id: "david-chen",
    name: "David Chen",
    location: "Washington",
    email: "david.chen@realisting.com",
    phone: "(206) 555-3441",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop", 
  }
];

// --- ANIMATION VARIANTS ---
// This controls the container that staggers the children
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

// This creates the "reveal from bottom" effect (y: 40 -> y: 0)
const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

export default function AgentsSection() {
  const [searchQuery, setSearchQuery] = useState("");

  // --- FILTER LOGIC ---
  const filteredAgents = useMemo(() => {
    if (!searchQuery.trim()) return AGENTS;
    const query = searchQuery.toLowerCase();
    return AGENTS.filter(
      (agent) =>
        agent.name.toLowerCase().includes(query) ||
        agent.location.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="w-full bg-[#f6f6f6] min-h-screen relative">

      <div className="relative z-10 max-w-[1300px] mx-auto px-4 md:px-8 pt-24 pb-32">
        
        {/* --- HEADER (Now Animated to reveal from the bottom) --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center mb-24"
        >
          {/* Pill Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/5 rounded-md mb-8">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#21201b]">Agents</span>
            <div className="w-2 h-2 bg-black rounded-[2px]" />
          </motion.div>
          
          {/* Main Heading */}
          <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#21201b] max-w-3xl leading-[1.1] tracking-tight mb-12">
            Get to know the experts who make your real estate journey simple, personal, and rewarding.
          </motion.h1>

          {/* Search Bar */}
          <motion.div variants={itemVariants} className="w-full max-w-2xl bg-white border border-black/5 rounded-xl px-6 py-5 flex items-center gap-4 focus-within:border-black/20 focus-within:shadow-sm transition-all shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
            <Search size={20} className="text-[#21201b]/60" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="(Search agents by name, location, city etc)" 
              className="w-full bg-transparent text-[15px] font-medium outline-none placeholder:text-[#21201b]/40 text-[#21201b]"
            />
          </motion.div>
        </motion.div>

        {/* --- AGENTS GRID --- */}
        {filteredAgents.length === 0 ? (
          <div className="w-full py-24 flex flex-col items-center justify-center text-center">
            <Search size={48} className="text-black/10 mb-4" />
            <h3 className="text-2xl font-medium text-[#21201b] mb-2">No agents found</h3>
            <p className="text-black/50">Try a different name or location.</p>
          </div>
        ) : (
          <motion.div 
            key={filteredAgents.length} 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
          >
            {filteredAgents.map((agent) => (
              <motion.div key={agent.id} variants={itemVariants}>
                <div className="flex flex-col h-full bg-transparent group">
                  
                  {/* 1. Image Wrapper */}
                  <Link href={`/agents/${agent.id}`} className="block w-full aspect-[4/5] rounded-2xl overflow-hidden mb-6 relative">
                    <img 
                      src={agent.image} 
                      alt={agent.name} 
                      className="w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] grayscale group-hover:grayscale-0 group-hover:scale-105" 
                    />
                  </Link>

                  {/* 2. Agent Details */}
                  <div className="flex flex-col flex-1 px-1">
                    <div className="flex justify-between items-end mb-6">
                      <h3 className="text-2xl font-medium text-[#21201b] tracking-tight">{agent.name}</h3>
                      <span className="text-[14px] font-medium text-[#21201b]/60">{agent.location}</span>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col gap-4 border-t border-b border-black/10 py-5 mb-6">
                      <div className="flex items-center gap-3">
                        <Mail size={16} className="text-[#21201b]/60" />
                        <a href={`mailto:${agent.email}`} className="text-[14px] font-medium text-[#21201b]/70 hover:text-[#21201b] transition-colors">
                          {agent.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone size={16} className="text-[#21201b]/60" />
                        <a href={`tel:${agent.phone.replace(/[^0-9]/g, '')}`} className="text-[14px] font-medium text-[#21201b]/70 hover:text-[#21201b] transition-colors">
                          {agent.phone}
                        </a>
                      </div>
                    </div>

                    {/* View Agent Details Link */}
                    <Link href={`/agents/${agent.id}`} className="mt-auto inline-flex items-center gap-2 group/btn cursor-pointer">
                      <div className="relative overflow-hidden inline-flex font-['Inter_Display',sans-serif] text-[14px] font-bold uppercase tracking-widest text-[#21201b] h-[17px]">
                        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-full">
                          View agent details
                        </span>
                        <span aria-hidden="true" className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-full">
                          View agent details
                        </span>
                      </div>
                      <div className="relative w-4 h-4 overflow-hidden flex items-center justify-center">
                        <ArrowRight size={16} className="absolute transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-[150%] text-[#21201b]" />
                        <ArrowRight size={16} className="absolute -translate-x-[150%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0 text-[#21201b]" />
                      </div>
                    </Link>

                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}