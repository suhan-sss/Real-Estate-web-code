"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Play } from "lucide-react";
import Footer from "@/components/Main/10_Footer"; // Adjust path if needed

// =========================================
// SHARED ANIMATION VARIANTS
// =========================================
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

// =========================================
// HELPER: ROLLING TEXT BUTTON
// =========================================
const RollingTextBtn = ({ text }: { text: string }) => (
  <div className="relative overflow-hidden inline-flex font-bold uppercase tracking-widest text-[15px]">
    <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full text-white">
      {text}
    </span>
    <span aria-hidden="true" className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full text-white">
      {text}
    </span>
  </div>
);

// =========================================
// SECTION 1: HERO
// =========================================
const HeroSection = () => {
  return (
    <section className="relative w-full h-[70vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://framerusercontent.com/images/XACxmaNg4qaRiLx3f8FiRhYS0k.png?width=1456&height=816" 
          alt="Luxury Home" 
          className="w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />
        {/* Grid overlay */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{ backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`, backgroundSize: '100px 100px' }}
        />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl pt-20"
      >
        <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-[72px] font-medium text-white leading-[1.1] tracking-tight mb-6">
          Sell your home smarter, faster, and with less stress.
        </motion.h1>
        <motion.p variants={itemVariants} className="text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed">
          We combine expert guidance, data-driven insights, and modern marketing tools to help you sell your property for the best possible price — without the hassle.
        </motion.p>
      </motion.div>
    </section>
  );
};

// =========================================
// SECTION 2: FORM
// =========================================
const FormSection = () => {
  return (
    <section className="relative w-full bg-[#f6f6f6] py-24 px-4 md:px-8 border-b border-black/10 z-20">
      {/* Background Grid */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: `linear-gradient(black 1px, transparent 1px), linear-gradient(90deg, black 1px, transparent 1px)`, backgroundSize: '60px 60px' }}
      />
      
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[1000px] mx-auto bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-black/5 -mt-40"
      >
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Name</span>
              <input type="text" placeholder="Jane Smith" required className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Phone</span>
              <input type="tel" placeholder="(123) 456-7890" required className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-[15px] font-medium text-[#121212]">Email</span>
            <input type="email" placeholder="jane@framer.com" required className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Property type</span>
              <select required className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all text-[#121212]/70 cursor-pointer appearance-none">
                <option value="" disabled selected>Select...</option>
                <option value="Single-Family Home">Single-Family Home</option>
                <option value="Condo / Apartment">Condo / Apartment</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Multi-Family Home">Multi-Family Home</option>
                <option value="Land / Lot">Land / Lot</option>
                <option value="Commercial Property">Commercial Property</option>
                <option value="Luxury Home">Luxury Home</option>
                <option value="Vacation Home">Vacation Home</option>
                <option value="Others">Others</option>
              </select>
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Location</span>
              <input type="text" placeholder="City, State, ZIP" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Bedrooms</span>
              <input type="number" placeholder="5" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Bathrooms</span>
              <input type="number" placeholder="4" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Property Size (SQFT)</span>
              <input type="text" placeholder="e.g., 1500" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Year Built</span>
              <input type="number" placeholder="2015" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Lot Size</span>
              <input type="text" placeholder="e.g., 6000" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Best Time to Call</span>
              <input type="time" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all text-[#121212]/70 cursor-pointer" />
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-[15px] font-medium text-[#121212]">Message</span>
            <textarea rows={4} placeholder="Write your message here" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all resize-none" />
          </label>

          <button type="submit" className="group bg-[#121212] hover:bg-black/80 rounded-2xl py-5 mt-4 transition-colors">
            <RollingTextBtn text="SHOW ME THE VALUE" />
          </button>
        </form>
      </motion.div>
    </section>
  );
};

// =========================================
// SECTION 3: WHY US
// =========================================
const INCLUSIONS = [
  { title: "Valuation", desc: "Free home valuation backed by real data." },
  { title: "Photography", desc: "Professional photography and listings." },
  { title: "Marketing", desc: "Online and social media marketing." },
  { title: "Updates", desc: "Real-time updates and transparent communication." },
  { title: "Negotiation", desc: "Expert negotiation and closing support." },
];

const WhyUsSection = () => {
  return (
    <section className="bg-[#f6f6f6] py-32 px-4 md:px-8 border-b border-black/10">
      <div className="max-w-[1400px] mx-auto">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column (Sticky) */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-32 flex flex-col items-start">
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 border border-black/10 rounded-md mb-8">
                <div className="w-2 h-2 bg-black rounded-[2px]" />
                <span className="text-[13px] font-bold uppercase tracking-widest text-[#121212]">Why Sell With Us</span>
              </motion.div>
              
              <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-medium text-[#121212] leading-[1.1] tracking-tight mb-12">
                Selling your home is a big move — and we make it simple.
              </motion.h2>

              <motion.div variants={itemVariants} className="flex flex-col gap-2">
                <span className="text-6xl font-medium font-serif text-[#121212]">250+</span>
                <p className="text-lg text-[#121212]/70 max-w-xs">homeowners successfully sold with us in the past year.</p>
              </motion.div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            
            {/* Image Card */}
            <motion.div variants={itemVariants} className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden p-8 flex flex-col justify-end">
              <img 
                src="https://framerusercontent.com/images/gIsdCjIO4MnDcNZqka8pMcMFrPg.png?width=937&height=532" 
                alt="Team working" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
              <div className="relative z-10 flex flex-col md:flex-row gap-6 items-end justify-between">
                <div className="flex flex-col gap-2">
                  <span className="text-5xl font-medium font-serif text-[#fff8ed]">98%</span>
                  <p className="text-[#fff8ed]/80">of our listings sell at or above asking price.</p>
                </div>
                <h3 className="text-xl md:text-2xl font-medium text-[#fff8ed] max-w-md leading-snug">
                  Our local expertise, personalized service, and proven marketing strategies ensure your property gets maximum visibility and top offers.
                </h3>
              </div>
            </motion.div>

            {/* Inclusions List */}
            <motion.div variants={itemVariants} className="flex flex-col">
              <h4 className="text-2xl font-medium text-[#121212] mb-8">When you list with us, you get:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {INCLUSIONS.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <CheckCircle2 className="text-black/30 shrink-0 mt-1" size={24} />
                    <div className="flex flex-col">
                      <h5 className="text-xl font-medium text-[#121212] mb-1">{item.title}</h5>
                      <p className="text-[#121212]/60">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

// =========================================
// SECTION 4: SELLING PROCESS
// =========================================
const PROCESS_STEPS = [
  { title: "Smart Valuation", desc: "We start by evaluating your home’s true market value — using local insights, real data, and professional analysis.", quote: "“Know exactly what your home is worth before you list.”" },
  { title: "Listing & Marketing", desc: "Professional photography, staging advice, and aggressive multi-channel marketing campaigns." },
  { title: "Showings & Communication", desc: "We handle all inquiries and showings, keeping you updated in real-time." },
  { title: "Offers & Negotiations", desc: "Expert negotiation to ensure you get the absolute best price and terms." },
  { title: "Closing Support", desc: "We manage the paperwork and legalities all the way to the final handshake." }
];

const ProcessSection = () => {
  return (
    <section className="bg-[#f6f6f6] py-32 px-4 md:px-8 border-b border-black/10">
      <div className="max-w-[1400px] mx-auto">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="flex flex-col">
          
          {/* Header */}
          <motion.div variants={itemVariants} className="flex flex-col items-start border-t border-black/10 pt-12 mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-black/10 rounded-md mb-6">
              <div className="w-2 h-2 bg-black rounded-[2px]" />
              <span className="text-[13px] font-bold uppercase tracking-widest text-[#121212]">Selling Process</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[64px] font-medium text-[#121212] leading-[1.05] tracking-tight max-w-4xl">
              We make the selling process simple, friendly, and easy to follow — just how it should be.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left Image Collage */}
            <motion.div variants={itemVariants} className="hidden lg:grid grid-cols-2 grid-rows-3 gap-4 h-[700px]">
               <div className="row-span-2 rounded-2xl overflow-hidden bg-black/5">
                 <img src="https://framerusercontent.com/images/HBPa8FnMvZGyUrW87d4IPOpNcI.png?width=800&height=1200" className="w-full h-full object-cover" alt="Process 1" />
               </div>
               <div className="row-span-1 rounded-2xl overflow-hidden bg-black/5">
                 <img src="https://framerusercontent.com/images/t8IqNN8hDg6ykqDUoyCZp5s9eks.jpg?width=733&height=500" className="w-full h-full object-cover" alt="Process 2" />
               </div>
               <div className="row-span-2 rounded-2xl overflow-hidden bg-black/5">
                 <img src="https://framerusercontent.com/images/lDsuhjUiGn5fFU4drSNTNwRA3is.jpg?width=840&height=799" className="w-full h-full object-cover" alt="Process 3" />
               </div>
               <div className="row-span-1 rounded-2xl overflow-hidden bg-black/5">
                 <img src="https://framerusercontent.com/images/s5wOijm7hmeDAxbb9IgGDOhxcg.png?width=800&height=1200" className="w-full h-full object-cover" alt="Process 4" />
               </div>
            </motion.div>

            {/* Right Steps List */}
            <div className="flex flex-col justify-center">
              {PROCESS_STEPS.map((step, index) => (
                <motion.div key={index} variants={itemVariants} className="flex items-start gap-6 pb-8 mb-8 border-b border-black/10 last:border-0 last:pb-0 last:mb-0">
                  <div className="bg-[#121212] text-white w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 shadow-lg">
                    {index + 1}
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-2xl md:text-[32px] font-medium text-[#121212]">{step.title}</h3>
                    <p className="text-lg text-[#121212]/70 leading-relaxed">{step.desc}</p>
                    {step.quote && (
                      <blockquote className="border-l-2 border-black/20 pl-4 mt-2 italic text-[#121212]/60">
                        {step.quote}
                      </blockquote>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

// =========================================
// SECTION 5: REVIEWS
// =========================================
const REVIEWS = [
  { img: "https://framerusercontent.com/images/nk4jz95o3YcibHMnBFJ6xAfaN0.jpeg?width=2192&height=2533", quote: "“They made selling my home feel effortless.”", name: "Mark T", loc: "Chicago" },
  { img: "https://framerusercontent.com/images/7IwlWT0dCC3JZGcXeqPpVB11zI.jpg?width=4444&height=4756", quote: "“They cared more about my comfort than the commission.”", name: "Beckett Ivers", loc: "Denver, CO" },
  { img: "https://framerusercontent.com/images/cNFx9nRsQw4QlDDp6eHllNmwcY.jpeg?width=2305&height=2290", quote: "“...managed the entire process so seamlessly...”", name: "Caspian Lowe", loc: "Miami, FL" },
  { img: "https://framerusercontent.com/images/6uGGlExnLeRVZMum9PKIx8xDk.jpg?width=4480&height=6720", quote: "“They made me feel like my time actually mattered.”", name: "Quentin Hart", loc: "Dallas", video: true },
];

const ReviewsSection = () => {
  const containerRef = useRef(null);
  
  return (
    <section className="bg-[#f6f6f6] py-32 px-4 md:px-8 border-b border-black/10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col">
          
          <motion.div variants={itemVariants} className="flex flex-col items-start border-t border-black/10 pt-12 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-black/10 rounded-md mb-6">
              <div className="w-2 h-2 bg-black rounded-[2px]" />
              <span className="text-[13px] font-bold uppercase tracking-widest text-[#121212]">Reviews</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[64px] font-medium text-[#121212] leading-[1.05] tracking-tight max-w-4xl">
              Stories from people who sold their place with us
            </h2>
          </motion.div>

          {/* Horizontal Slider */}
          <div className="w-full flex gap-6 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-8" ref={containerRef}>
            {REVIEWS.map((rev, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="relative min-w-[320px] md:min-w-[400px] aspect-[4/5] rounded-[24px] overflow-hidden snap-center group shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer flex-shrink-0"
              >
                <img src={rev.img} alt={rev.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                
                <div className="absolute bottom-0 left-0 p-8 text-white w-full">
                  <h3 className="text-2xl font-medium mb-4 leading-tight shadow-black/50 drop-shadow-md">
                    <mark className="bg-black/40 text-white px-1 rounded-sm backdrop-blur-md">{rev.quote}</mark>
                  </h3>
                  <p className="font-medium text-white">{rev.name}</p>
                  <p className="text-sm text-white/60 uppercase tracking-widest">{rev.loc}</p>
                </div>

                {rev.video && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-xl rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                    <Play className="text-white ml-1" fill="white" size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
};

// =========================================
// SECTION 6: SOLD PROPERTIES
// =========================================
const PROPERTIES = [
  { img: "https://framerusercontent.com/images/68UDFtV0cZOMD7ij5CJeJs78kmo.png?width=1200&height=904", loc: "47 E 76th St, New York", price: "$3,250,000", title: "Prime Residential Land for Sale – Upper East Side, New York City", stats: "1.2 acres (52,272 sq ft)" },
  { img: "https://framerusercontent.com/images/bRXnhi4cjXoGMETPnZzjPDAW3A8.jpg?width=800&height=1200", loc: "22309 Pacific Coast Hwy, Malibu", price: "$3,850,000", title: "Modern Luxury 5-Bedroom Villa in Malibu, California", stats: "5 Bed • 5.5 Bath • 6,200 sq ft" },
  { img: "https://framerusercontent.com/images/1xDtNTwum0gZfmbYHcep8nq9XfE.jpg?width=4954&height=3303", loc: "1100 Brickell Bay Dr, Miami", price: "$1,450,000", title: "4-Bedroom Single-Family Home for Sale – Brickell, Florida", stats: "4 Bed • 3.5 Bath • 1,600 sq ft" },
  { img: "https://framerusercontent.com/images/QB7QmCF0zn2MOD4Ds8JFh11P4fo.jpg?width=5472&height=3648", loc: "89-410 Keaulana St, Waianae", price: "$5,600/m", title: "Oceanview 2-Bedroom Apartment for Rent – Honolulu, Hawaii", stats: "4 Bed • 3.5 Bath • 1,600 sq ft" },
];

const SoldPropertiesSection = () => {
  return (
    <section className="bg-[#f6f6f6] py-32 px-4 md:px-8 border-b border-black/10">
      <div className="max-w-[1400px] mx-auto">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="flex flex-col">
          
          <motion.div variants={itemVariants} className="flex flex-col items-start border-t border-black/10 pt-12 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-black/10 rounded-md mb-6">
              <div className="w-2 h-2 bg-black rounded-[2px]" />
              <span className="text-[13px] font-bold uppercase tracking-widest text-[#121212]">Sold Properties</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[64px] font-medium text-[#121212] leading-[1.05] tracking-tight max-w-4xl">
              The properties we’ve sold, the dreams we’ve delivered
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {PROPERTIES.map((prop, idx) => (
              <motion.div key={idx} variants={itemVariants} className="group relative rounded-[2rem] overflow-hidden bg-white shadow-sm border border-black/5 hover:shadow-xl transition-all duration-500 cursor-pointer flex flex-col h-full">
                
                {/* Sold Badge */}
                <div className="absolute top-0 right-0 z-20 bg-[#ff8585] text-[#800000] font-bold uppercase tracking-widest text-[11px] px-6 py-3 rounded-bl-[20px] shadow-sm">
                  Sold
                </div>

                {/* Image */}
                <div className="w-full aspect-[4/3] overflow-hidden rounded-t-[2rem]">
                  <img src={prop.img} alt={prop.title} className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110" />
                </div>

                {/* Content */}
                <div className="flex flex-col p-8 flex-grow">
                  <span className="text-sm font-bold uppercase tracking-widest text-[#121212]/60 mb-2">{prop.loc}</span>
                  
                  <div className="flex flex-col gap-4 border-t border-black/5 pt-6 mt-4">
                    <span className="text-[15px] font-medium text-[#121212]/80 bg-[#f6f6f6] px-4 py-2 rounded-full w-fit">
                      {prop.stats}
                    </span>
                    <span className="text-2xl md:text-[32px] font-medium text-[#121212]">{prop.price}</span>
                  </div>

                  <h3 className="text-2xl font-medium text-[#121212] mt-4 group-hover:text-black/60 transition-colors">
                    {prop.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="flex justify-center w-full">
           <Link href="/properties">
                <button className="group bg-black  text-white cursor-pointer rounded-full px-10 py-5 transition-colors">
                    <RollingTextBtn text="VIEW ALL PROPERTIES" />
                </button>
            </Link>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};


// =========================================
// MAIN EXPORT
// =========================================
export default function SellPropertyPage() {
  return (
    <main className="min-h-screen bg-[#f6f6f6] flex flex-col">
      <HeroSection />
      <FormSection />
      <WhyUsSection />
      <ProcessSection />
      <ReviewsSection />
      <SoldPropertiesSection />
      <Footer />
    </main>
  );
}