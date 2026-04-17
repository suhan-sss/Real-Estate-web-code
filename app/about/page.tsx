"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Play, Pause, Target, Rocket, Eye, Shield, ArrowRight } from "lucide-react";
import Footer from "@/components/Main/10_Footer"; // Adjust path if needed
import CallToAction from "@/components/about/CallToAction";

// --- DATA EXTRACTION ---
const STATS = [
  { value: "350+", label: "Properties sold" },
  { value: "99%", label: "Client satisfaction" },
  { value: "40+", label: "Cities covered" },
  { value: "500+", label: "Happy clients" },
];

const JOURNEY = [
  {
    year: "2018",
    title: "Foundation laid",
    description: "We began our journey with a passionate team and clear vision, focusing on delivering trusted real estate guidance for buyers and investors successfully.",
  },
  {
    year: "2021",
    title: "Growth accelerated",
    description: "Expanding our services, team, and locations, we empowered more clients to achieve smooth, efficient, and successful property transactions across multiple markets.",
  },
  {
    year: "2025",
    title: "Future focused",
    description: "Leveraging technology and innovation, we continue shaping modern real estate experiences, helping buyers, sellers, and investors make confident decisions effectively.",
  },
];

const AGENTS = [
  {
    id: "james-anderson",
    name: "James Anderson",
    role: "Founder & CEO",
    review: "Leading the company with vision and expertise, James ensures every client receives trusted guidance and exceptional real estate solutions.",
    image: "https://framerusercontent.com/images/Ra3JizWzC7WqL7jlvTnVQDoR2Uo.png?width=1024&height=1024",
  },
  {
    id: "michael-lee",
    name: "Michael Lee",
    role: "Senior Property Advisor",
    review: "Michael specializes in helping clients find ideal homes and investments with strategic insights and personalized property guidance.",
    image: "https://framerusercontent.com/images/CkGRPJyA9RFBiN4Gt8BPnqfw96Y.png?width=1024&height=1024",
  },
  {
    id: "joseph-berry",
    name: "Joseph Berry",
    role: "Investment Specialist",
    review: "Joseph guides investors in selecting high-value properties, offering market analysis and strategic investment planning for success.",
    image: "https://framerusercontent.com/images/ZxGHFhlMUdXLxk3o6VAfVXV8dI.png?width=1024&height=1024",
  },
  {
    id: "william-foster",
    name: "William Foster",
    role: "Customer Relations Manager",
    review: "William ensures excellent client experiences, handling inquiries, support, and communications with professionalism and dedication.",
    image: "https://framerusercontent.com/images/HLHXbsjHA4pbdw902Q8yyAmARg.jpeg?width=1280&height=1280",
  },
];

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

export default function AboutPage() {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <main className="min-h-screen bg-[#f6f6f6] flex flex-col pt-32">
      
      {/* =========================================
          1. HERO SECTION & VIDEO
      ========================================= */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 w-full mb-32">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center text-center mb-16"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 bg-black rounded-full mb-8">
            <span className="text-sm font-medium text-white">About us</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-[80px] font-medium text-[#121212] leading-[1.05] tracking-tight max-w-5xl mb-8">
            Building trust through real estate expertise
          </motion.h1>

          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-[#121212]/60 max-w-3xl mb-10 leading-relaxed">
            We help buyers, sellers, and investors make confident property decisions through experience & transparency.
          </motion.p>

          <motion.div variants={itemVariants} className="flex items-center gap-6">
            <Link href="/contact" className="bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-black/80 transition-colors">
              Contact us
            </Link>
            <Link href="/#services" className="text-[#121212] font-medium underline underline-offset-4 hover:text-black/60 transition-colors">
              What we do
            </Link>
          </motion.div>
        </motion.div>

        {/* Video Player */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[2rem] overflow-hidden group"
        >
          <video 
            ref={videoRef}
            src="https://framerusercontent.com/assets/2LRtlaCmE4laKJqlU0ieKfCNdHg.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover"
          />
          
          {/* Pause/Play Button Overlay */}
          <button 
            onClick={toggleVideo}
            className="absolute bottom-6 left-6 bg-white/20 backdrop-blur-xl border border-white/10 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/30 transition-colors opacity-0 group-hover:opacity-100"
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            <span className="text-sm font-medium">{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
        </motion.div>
      </section>

      {/* =========================================
          2. WHO WE ARE (GRID + STATS)
      ========================================= */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 w-full mb-32">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="flex flex-col items-start gap-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-black rounded-full">
                <span className="text-sm font-medium text-white">Who we are</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-medium text-[#121212] leading-tight">
                Experts shaping modern real estate experiences
              </h2>
            </div>
            <p className="text-lg text-[#121212]/60 max-w-md pb-2">
              We are a trusted team delivering smart property solutions with transparency, expertise, and long-term value.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
            
            {/* Left Column (Cards) */}
            <div className="flex flex-col gap-6 md:col-span-1">
              <div className="bg-[#f9f6ef] p-8 rounded-[2rem] h-full flex flex-col justify-center">
                <div className="w-12 h-12 bg-[#f2ede7] rounded-full flex items-center justify-center mb-6">
                  <Target size={20} className="text-[#121212]" />
                </div>
                <h5 className="text-xl font-medium text-[#121212] mb-3">Our mission</h5>
                <p className="text-[#121212]/60 leading-relaxed">Deliver trusted real estate solutions that help clients achieve lasting value and confident decisions.</p>
              </div>
              <div className="bg-[#f9f6ef] p-8 rounded-[2rem] h-full flex flex-col justify-center">
                <div className="w-12 h-12 bg-[#f2ede7] rounded-full flex items-center justify-center mb-6">
                  <Rocket size={20} className="text-[#121212]" />
                </div>
                <h5 className="text-xl font-medium text-[#121212] mb-3">Future goals</h5>
                <p className="text-[#121212]/60 leading-relaxed">Expand our services, locations, and technology to better serve modern property buyers and investors.</p>
              </div>
            </div>

            {/* Center Column (Image) */}
            <div className="md:col-span-2 rounded-[2rem] overflow-hidden aspect-[4/3] md:aspect-auto h-[400px] md:h-[600px]">
              <img 
                src="https://framerusercontent.com/images/idF5IzWhQzKM7Z7JkPY2t43V4.png?width=1200&height=834" 
                alt="Professional writing" 
                className="w-full h-full object-cover object-left"
              />
            </div>

            {/* Right Column (Cards) */}
            <div className="flex flex-col gap-6 md:col-span-1">
              <div className="bg-[#f9f6ef] p-8 rounded-[2rem] h-full flex flex-col justify-center">
                <div className="w-12 h-12 bg-[#f2ede7] rounded-full flex items-center justify-center mb-6">
                  <Eye size={20} className="text-[#121212]" />
                </div>
                <h5 className="text-xl font-medium text-[#121212] mb-3">Our vision</h5>
                <p className="text-[#121212]/60 leading-relaxed">Become a leading real estate brand known for transparency, innovation, and long-term client relationships.</p>
              </div>
              <div className="bg-[#f9f6ef] p-8 rounded-[2rem] h-full flex flex-col justify-center">
                <div className="w-12 h-12 bg-[#f2ede7] rounded-full flex items-center justify-center mb-6">
                  <Shield size={20} className="text-[#121212]" />
                </div>
                <h5 className="text-xl font-medium text-[#121212] mb-3">Core values</h5>
                <p className="text-[#121212]/60 leading-relaxed">We operate with integrity, professionalism, accountability, and commitment in every real estate interaction.</p>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-b border-black/10">
            {STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center text-center border-r border-black/10 last:border-0">
                <span className="text-4xl md:text-5xl font-medium font-serif text-[#121212] mb-2">{stat.value}</span>
                <span className="text-sm font-medium text-[#121212]/60 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>

        </motion.div>
      </section>

      {/* =========================================
          3. OUR JOURNEY (TIMELINE)
      ========================================= */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 w-full mb-32">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="flex flex-col items-start gap-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-black rounded-full">
                <span className="text-sm font-medium text-white">Our Journey</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-medium text-[#121212] leading-tight">
                Our path in premium real estate excellence
              </h2>
            </div>
            <p className="text-lg text-[#121212]/60 max-w-md pb-2">
              From our beginnings to today, we grow through experience, trust, innovation, and client success.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <motion.div variants={itemVariants} className="w-full aspect-[4/3] rounded-[2rem] overflow-hidden">
              <img 
                src="https://framerusercontent.com/images/9gAuFIaXh3ic7mDX5eMN15YGs.png?width=1200&height=840" 
                alt="Team working" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Timeline Items */}
            <div className="flex flex-col gap-10">
              {JOURNEY.map((item, idx) => (
                <motion.div key={idx} variants={itemVariants} className="flex flex-col sm:flex-row items-start gap-6 sm:gap-10 pb-10 border-b border-black/10 last:border-0 last:pb-0">
                  <div className="bg-[#f9f6ef] text-[#121212] font-medium px-6 py-3 rounded-full text-lg shadow-sm border border-black/5 shrink-0">
                    {item.year}
                  </div>
                  <div className="flex flex-col gap-3 pt-1">
                    <h4 className="text-2xl font-medium text-[#121212]">{item.title}</h4>
                    <p className="text-[#121212]/60 leading-relaxed text-lg">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </motion.div>
      </section>

      {/* =========================================
          4. AGENTS
      ========================================= */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 w-full pb-32">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="flex flex-col items-start gap-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-black rounded-full">
                <span className="text-sm font-medium text-white">Agents</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-medium text-[#121212] leading-tight">
                Meet our expert real estate agents
              </h2>
            </div>
            <p className="text-lg text-[#121212]/60 max-w-md pb-2">
              Our skilled agents provide trusted guidance, helping clients buy, sell, and invest confidently in properties.
            </p>
          </div>

          {/* Agents Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {AGENTS.map((agent) => (
              <motion.div key={agent.id} variants={itemVariants}>
                <Link href={`/agents/${agent.id}`} className="group flex flex-col sm:flex-row h-full rounded-[2rem] overflow-hidden bg-[#f9f6ef] border border-black/5 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                  
                  {/* Agent Image (Left Side) */}
                  <div className="w-full sm:w-2/5 aspect-square sm:aspect-auto relative bg-[#e7e7e7] overflow-hidden">
                    <img 
                      src={agent.image} 
                      alt={agent.name} 
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    {/* Gradient Overlay for Text */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                    
                    {/* Mobile Only: Name overlay over image */}
                    <div className="absolute bottom-6 left-6 right-6 sm:hidden">
                      <h4 className="text-2xl font-medium text-white mb-1">{agent.name}</h4>
                      <p className="text-white/80 text-sm font-medium">{agent.role}</p>
                    </div>
                  </div>

                  {/* Agent Bio (Right Side) */}
                  <div className="flex flex-col p-8 sm:p-10 flex-1 justify-between">
                    
                    {/* Top Arrow Icon */}
                    <div className="self-end w-12 h-12 bg-black rounded-full flex items-center justify-center overflow-hidden mb-8">
                      <div className="relative w-5 h-5 flex items-center justify-center">
                        <ArrowRight size={20} strokeWidth={2.5} className="absolute text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[150%] group-hover:-translate-y-[150%]" />
                        <ArrowRight size={20} strokeWidth={2.5} className="absolute text-white -translate-x-[150%] translate-y-[150%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
                      </div>
                    </div>

                    <p className="text-lg text-[#121212]/80 leading-relaxed mb-10 italic">
                      "{agent.review}"
                    </p>

                    {/* Desktop Only: Name and small avatar */}
                    <div className="hidden sm:flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden border border-black/10 shrink-0">
                        <img src={agent.image} alt={agent.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col">
                        <h5 className="text-lg font-medium text-[#121212] leading-tight">{agent.name}</h5>
                        <span className="text-[13px] font-medium uppercase tracking-widest text-[#121212]/50">{agent.role}</span>
                      </div>
                    </div>
                  </div>

                </Link>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </section>

<CallToAction />
      {/* Footer */}
      <Footer />

    </main>
  );
}