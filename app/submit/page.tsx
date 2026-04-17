"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Plus, CheckCircle2, Play, Home, Info, List, Image as ImageIcon, UserCircle } from "lucide-react";
import Footer from "@/components/Main/10_Footer"; // Adjust path if needed

// =========================================
// SHARED ANIMATION VARIANTS
// =========================================
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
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
// 1. HERO SECTION
// =========================================
const HeroSection = () => {
  return (
    <section className="relative w-full pt-40 pb-24 flex items-center justify-center overflow-hidden bg-[#f6f6f6]">
      {/* Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{ backgroundImage: `linear-gradient(black 1px, transparent 1px), linear-gradient(90deg, black 1px, transparent 1px)`, backgroundSize: '60px 60px' }}
      />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/10 rounded-md mb-6">
          <div className="w-2 h-2 bg-black rounded-[2px]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#21201b]">Submit Property</span>
          <div className="w-2 h-2 bg-black rounded-[2px]" />
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-[72px] font-medium text-[#21201b] leading-[1.05] tracking-tight">
          List your property once — reach thousands of buyers and renters.
        </motion.h1>
      </motion.div>
    </section>
  );
};

// =========================================
// 2. FORM SECTION
// =========================================
const FormSection = () => {
  return (
    <section className="relative w-full bg-[#f6f6f6] pb-32 px-4 md:px-8 border-b border-black/10">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1000px] mx-auto bg-white rounded-[2rem] p-6 md:p-12 shadow-sm border border-black/5"
      >
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-12">
          
          {/* GROUP 1: Basic Details */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4 border-b border-black/10 pb-4 mb-2">
              <Home size={24} className="text-[#21201b]" />
              <h3 className="text-2xl font-medium text-[#21201b]">Basic Details</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Property Title</span>
                <input type="text" name="Property Title" placeholder="Enter Property Title" required className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Property type</span>
                <select name="Property type" required className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all text-[#121212]/70 cursor-pointer appearance-none">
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
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[15px] font-medium text-[#121212]">Listing type</span>
              <div className="flex gap-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" name="ListingType" value="For Sale" defaultChecked className="w-5 h-5 accent-black" />
                  <span className="text-[15px] text-[#121212]">For Sale</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" name="ListingType" value="For Rent" className="w-5 h-5 accent-black" />
                  <span className="text-[15px] text-[#121212]">For Rent</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Price or Rate</span>
                <input type="text" name="Price or Rate" placeholder="$2000/m" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Location</span>
                <input type="text" name="Location" placeholder="Street, city, ZIP" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
              </label>
            </div>
          </div>

          {/* GROUP 2: Property Info */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4 border-b border-black/10 pb-4 mb-2">
              <Info size={24} className="text-[#21201b]" />
              <h3 className="text-2xl font-medium text-[#21201b]">Property info</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Bedrooms</span>
                <input type="text" name="Bedrooms" placeholder="5" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Bathrooms</span>
                <input type="text" name="Bathrooms" placeholder="4" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Interior Area</span>
                <input type="text" name="Interior Area" placeholder="e.g., 1500 sq ft" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Year Built</span>
                <input type="number" name="Year Built" placeholder="2015" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Lot Size</span>
                <input type="text" name="Lot Size" placeholder="e.g., 6000 sq ft" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Parking</span>
                <input type="text" name="Parking" placeholder="2" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Floors / Level</span>
                <input type="text" name="Floor" placeholder="2" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
              </label>
            </div>
          </div>

          {/* GROUP 3: Features & Amenities */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4 border-b border-black/10 pb-4 mb-2">
              <List size={24} className="text-[#21201b]" />
              <h3 className="text-2xl font-medium text-[#21201b]">Features & amenities</h3>
            </div>
            
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Interior</span>
              <textarea name="Interior" rows={3} placeholder="Modern kitchen, laundry, AC, smart home, etc." className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all resize-none" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Exterior</span>
              <textarea name="Exterior" rows={3} placeholder="Balcony, pool, garden, rooftop, sea view, etc." className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all resize-none" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Building</span>
              <textarea name="Building" rows={3} placeholder="Gym, concierge, elevator, parking" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all resize-none" />
            </label>
          </div>

          {/* GROUP 4: Media */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4 border-b border-black/10 pb-4 mb-2">
              <ImageIcon size={24} className="text-[#21201b]" />
              <h3 className="text-2xl font-medium text-[#21201b]">Media</h3>
            </div>
            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Photo, Video & Floor Plan</span>
              <input type="url" name="Drive link" placeholder="Paste your Google Drive or other cloud storage link" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
            </label>
          </div>

          {/* GROUP 5: Owner Info */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4 border-b border-black/10 pb-4 mb-2">
              <UserCircle size={24} className="text-[#21201b]" />
              <h3 className="text-2xl font-medium text-[#21201b]">Owner Info</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Name</span>
                <input type="text" name="Name" required placeholder="Jane Smith" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Phone</span>
                <input type="tel" name="Phone" required placeholder="(123) 456-7890" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Email</span>
              <input type="email" name="Email" required placeholder="jane@framer.com" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all" />
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Owner / Agent Info</span>
                <select name="Owner / Agent Info" required className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all text-[#121212]/70 cursor-pointer appearance-none">
                  <option value="" disabled selected>Select...</option>
                  <option value="Owner">Owner</option>
                  <option value="Agent">Agent</option>
                  <option value="Manager">Manager</option>
                </select>
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[15px] font-medium text-[#121212]">Best Time to Call</span>
                <input type="time" name="Best Time to Call" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all text-[#121212]/70 cursor-pointer" />
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#121212]">Message</span>
              <textarea name="Message" rows={4} placeholder="Write your message here" className="bg-[#f6f6f6] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black/10 transition-all resize-none" />
            </label>
          </div>

          <button type="submit" className="group w-full bg-[#121212] cursor-pointer rounded-2xl py-6 mt-4 transition-colors">
            <RollingTextBtn text="SUBMIT FOR REVIEW" />
          </button>

        </form>
      </motion.div>
    </section>
  );
};

// =========================================
// 3. WHY SELL WITH US SECTION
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
            <motion.div variants={itemVariants} className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[24px] overflow-hidden p-8 flex flex-col justify-end shadow-sm">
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
// 4. SELLING PROCESS SECTION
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
// 6. FAQ SECTION
// =========================================
const FAQS = [
  { q: "How do I know what my home is worth?", a: "We start with a free, data-backed property valuation using current market trends, neighborhood sales, and your home’s unique details. You’ll get a realistic price range — not guesswork — so you can list with confidence and attract serious buyers from day one." },
  { q: "How long does it take to sell a home?", a: "It depends on your location, price, and the market — but most homes we list get strong offers within two to three weeks. Our mix of professional marketing and real-time communication helps your property stand out and sell faster than average listings." },
  { q: "Do I need to make repairs or renovations before selling?", a: "Not necessarily! We’ll walk through your home together and share honest advice. Sometimes small touches like paint, lighting, or staging can boost appeal — other times, it’s perfect as is. We focus on improvements that add real value, not unnecessary costs." },
  { q: "How will you market my property?", a: "We create a professional listing that highlights your home’s best features through high-quality visuals, engaging descriptions, and wide exposure on real estate platforms and social media. You’ll also receive updates on views, inquiries, and performance — so you always know how your listing is doing." },
  { q: "What happens after I get an offer?", a: "Once an offer arrives, we’ll review it together, explaining every detail clearly — from price to conditions. Then we handle all negotiations to secure the best outcome. You’ll stay informed, supported, and confident right through to closing." },
  { q: "How much commission do you charge?", a: "Our commission is competitive and transparent, with no hidden fees. You’ll know exactly what’s included — from professional marketing to closing support — so you can make decisions with full clarity." },
  { q: "Can you help me get a mortgage or loan?", a: "Yes! We work with a network of trusted lenders and mortgage brokers. While we don’t give out loans ourselves, we connect you with the right people, explain your financing options, and help you understand the paperwork. Think of us as your bridge between lenders and your dream home." },
  { q: "Can I sell my home while living in it?", a: "Yes, absolutely! Many of our clients do. We’ll schedule showings that fit your routine and help you prepare your home without disrupting daily life. You’ll have full control over how and when buyers visit." },
  { q: "What makes your agency different?", a: "We combine real human care with smart technology. Our team focuses on honest communication, personal guidance, and results-driven marketing. We make the selling experience feel simple, transparent, and even enjoyable — not stressful." },
  { q: "How do I submit my property?", a: "Just fill out our quick form with your property details, photos, and contact info. Our team reviews it, assigns an agent, and gets your listing ready to go live fast." },
  { q: "Can I list both rentals and properties for sale?", a: "Absolutely! You can choose “For Rent” or “For Sale” in the form — we handle both. Each listing is optimized differently to reach the right audience." },
  { q: "Is there any fee to submit a property?", a: "No upfront fees! Listing is completely free. We only earn a commission when your property is successfully rented or sold through our agency." },
  { q: "How long will it take for my listing to appear?", a: "Once you submit your details, our team verifies everything within 24–48 hours. After approval, your property goes live across our platform instantly." },
  { q: "Can I upload my own photos and videos?", a: "Yes! You can upload up to 20 high-quality images and include video or 3D tour links. Great visuals help your listing attract more buyers or tenants." },
  { q: "What if I need to update or edit my listing later?", a: "No problem — just contact your assigned agent, and they’ll help you update your property info, photos, or price anytime." },
  { q: "Who will handle buyer or tenant inquiries?", a: "Your dedicated local agent will manage all calls, emails, and showings. You’ll receive regular updates without dealing with random inquiries." },
  { q: "Can I remove my listing whenever I want?", a: "Yes, you’re always in control. Simply notify us or your agent, and we’ll remove your listing immediately — no hidden commitments." }
];

const FAQSection = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="bg-[#f6f6f6] py-32 px-4 md:px-8 border-b border-black/10">
      <div className="max-w-[1000px] mx-auto flex flex-col">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="flex flex-col items-center text-center mb-16">
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 border border-black/10 rounded-md mb-6">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-[13px] font-bold uppercase tracking-widest text-[#121212]">FAQs</span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-[64px] font-medium text-[#121212] leading-[1.05] tracking-tight">
            Everything you wanted to ask (but didn't know who to)
          </motion.h2>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col gap-4">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <motion.div key={index} variants={itemVariants} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-black/5">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none group"
                >
                  <h3 className="text-xl md:text-2xl font-medium text-[#121212] group-hover:text-black/70 transition-colors pr-4">
                    {faq.q}
                  </h3>
                  <div className="flex-shrink-0 w-10 h-10 rounded-full border border-black/10 flex items-center justify-center transition-colors group-hover:bg-black/5">
                    <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }} className="text-[#121212]">
                      <Plus size={20} strokeWidth={1.5} />
                    </motion.div>
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 md:px-8 pb-8 text-lg text-[#121212]/70 leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

// =========================================
// MAIN EXPORT
// =========================================
export default function SubmitPropertyPage() {
  return (
    <main className="min-h-screen bg-[#f6f6f6] flex flex-col">
      <HeroSection />
      <FormSection />
      <WhyUsSection />
      <ProcessSection />
      
      <FAQSection />
      <Footer />
    </main>
  );
}