"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Mail, PhoneCall, MessageSquare, Phone, MapPin, ChevronDown, ArrowUpRight } from "lucide-react";
import Footer from "@/components/Main/10_Footer"; // Adjust path if needed

// --- FAQ DATA ---
const FAQS = [
  {
    question: "How do I schedule a property viewing?",
    answer: "You can easily schedule a viewing through our website’s listing page by clicking “Schedule a Tour,” or by visiting our Book An Appointment page."
  },
  {
    question: "What fees should I expect when buying a home?",
    answer: "Standard closing costs usually range between 2% to 5% of the purchase price, including appraisal, title search, and loan origination fees. We provide a full breakdown before you sign anything."
  },
  {
    question: "Can I sell my home through Realator?",
    answer: "Yes! We offer comprehensive seller services, including market analysis, staging advice, professional photography, and aggressive marketing campaigns to get you the best price."
  },
  {
    question: "How often are your listings updated?",
    answer: "Our digital listings are synced in real-time with the MLS and our internal database, ensuring you see new properties the minute they hit the market."
  }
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

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <main className="min-h-screen bg-white flex flex-col">
      
      {/* =========================================
          1. HERO SECTION
      ========================================= */}
      <section className="pt-32 pb-16 px-4 md:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          

          <h1 className="text-5xl md:text-6xl lg:text-[72px] font-medium text-[#121212] leading-[1.1] tracking-tight text-center md:text-right ml-auto md:w-3/4">
            Let’s Connect —<br />We’re Here to Help
          </h1>
        </motion.div>
      </section>

      {/* =========================================
          2. CONTACT CARDS SECTION
      ========================================= */}
      <section className="max-w-[1300px] mx-auto px-4 md:px-8 pb-24 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Card 1: Email */}
          <motion.div variants={itemVariants} className="bg-[#f6f4f1] p-10 rounded-2xl flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-[#121212] rounded-full flex items-center justify-center mb-6">
              <Mail size={32} className="text-[#ffb300]" />
            </div>
            <h3 className="text-2xl font-medium text-[#121212] mb-3">Send us an email</h3>
            <p className="text-[#504d49] mb-8">Contact us for inquiries about properties or services.</p>
            <div className="mt-auto w-full border-t border-black/10 pt-6">
              <a href="mailto:contact@realator.com" className="font-medium text-[#121212] hover:text-black/60 transition-colors">
                contact@realator.com
              </a>
            </div>
          </motion.div>

          {/* Card 2: Phone */}
          <motion.div variants={itemVariants} className="bg-[#f6f4f1] p-10 rounded-2xl flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-[#121212] rounded-full flex items-center justify-center mb-6">
              <PhoneCall size={32} className="text-[#4caf50]" />
            </div>
            <h3 className="text-2xl font-medium text-[#121212] mb-3">Give us a call</h3>
            <p className="text-[#504d49] mb-8">Call us for personalized guidance on buying, selling, or renting.</p>
            <div className="mt-auto w-full border-t border-black/10 pt-6">
              <a href="tel:+12345678901" className="font-medium text-[#121212] hover:text-black/60 transition-colors">
                +1 (234) 567-8901
              </a>
            </div>
          </motion.div>

          {/* Card 3: Chat */}
          <motion.div variants={itemVariants} className="bg-[#f6f4f1] p-10 rounded-2xl flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-[#121212] rounded-full flex items-center justify-center mb-6">
              <MessageSquare size={32} className="text-[#2196f3]" />
            </div>
            <h3 className="text-2xl font-medium text-[#121212] mb-3">Chat with us</h3>
            <p className="text-[#504d49] mb-8">Start a chat for quick answers to your property questions.</p>
            <div className="mt-auto w-full border-t border-black/10 pt-6">
                <a 
                    href="https://wa.me/12345678901" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-medium text-[#121212] hover:text-black/60 transition-colors"
                    >
                    Open live chat
                </a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* =========================================
          3. CONTACT FORM SECTION
      ========================================= */}
      <section className="max-w-[1300px] mx-auto px-4 md:px-8 pb-32 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24"
        >
          {/* Left Column: Info */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <h2 className="text-4xl md:text-5xl font-medium text-[#121212] leading-[1.2] mb-6">
              Prefer to leave us<br />a message?
            </h2>
            <p className="text-lg text-[#504d49] leading-relaxed mb-12 max-w-md">
              At Realator, we’re committed to making your property experience smooth, informed, and stress-free. Whether you're buying, selling, or just exploring your options, our team is ready to answer your questions.
            </p>
            
            <div className="w-full border-t border-black/10 mb-8"></div>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 text-[#121212] text-xl font-medium">
                <Phone size={24} strokeWidth={1.5} />
                <a href="tel:+12345678901" className="hover:text-black/60 transition-colors">+1 (234) 567-8901</a>
              </div>
              <div className="flex items-center gap-4 text-[#121212] text-xl font-medium">
                <MapPin size={24} strokeWidth={1.5} />
                <span>123 Realator Avenue, New York</span>
              </div>
              <div className="flex items-center gap-4 text-[#121212] text-xl font-medium">
                <Mail size={24} strokeWidth={1.5} />
                <a href="mailto:hello@realator.com" className="hover:text-black/60 transition-colors">hello@realator.com</a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div variants={itemVariants} className="bg-[#f6f4f1] p-8 md:p-12 rounded-[2rem]">
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[15px] text-[#121212] font-medium ml-1">First name</label>
                  <input type="text" placeholder="First name" required className="w-full bg-white border border-black/5 rounded-2xl px-5 py-4 text-[#121212] placeholder:text-black/30 outline-none focus:ring-2 focus:ring-black/5 transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[15px] text-[#121212] font-medium ml-1">Last name</label>
                  <input type="text" placeholder="Last name" required className="w-full bg-white border border-black/5 rounded-2xl px-5 py-4 text-[#121212] placeholder:text-black/30 outline-none focus:ring-2 focus:ring-black/5 transition-all" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[15px] text-[#121212] font-medium ml-1">Email Address</label>
                <input type="email" placeholder="Enter your email" required className="w-full bg-white border border-black/5 rounded-2xl px-5 py-4 text-[#121212] placeholder:text-black/30 outline-none focus:ring-2 focus:ring-black/5 transition-all" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[15px] text-[#121212] font-medium ml-1">Phone Number</label>
                <input type="tel" placeholder="Phone Number" required className="w-full bg-white border border-black/5 rounded-2xl px-5 py-4 text-[#121212] placeholder:text-black/30 outline-none focus:ring-2 focus:ring-black/5 transition-all" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[15px] text-[#121212] font-medium ml-1">Additional Notes</label>
                <textarea rows={5} placeholder="Type your message here" className="w-full bg-white border border-black/5 rounded-2xl px-5 py-4 text-[#121212] placeholder:text-black/30 outline-none focus:ring-2 focus:ring-black/5 transition-all resize-none" />
              </div>

              <button type="submit" className="self-start bg-[#121212] text-white cursor-pointer font-medium tracking-wide px-8 py-4 rounded-full mt-2 hover:bg-black/80 transition-colors">
                SUBSCRIBE
              </button>

            </form>
          </motion.div>
        </motion.div>
      </section>

      {/* =========================================
          4. FAQ SECTION
      ========================================= */}
      <section className="max-w-[1300px] mx-auto px-4 md:px-8 pb-32 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24"
        >
          {/* Left Column: FAQ Titles */}
          <motion.div variants={itemVariants} className="lg:col-span-4">
            <div className="sticky top-32">
              <h2 className="text-4xl md:text-5xl font-medium text-[#121212] leading-[1.2] mb-6">
                Frequently Asked<br />Questions
              </h2>
              <p className="text-lg text-[#504d49] leading-relaxed">
                Everything you need to know before buying, selling, or renting with Realator.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Accordion */}
          <motion.div variants={itemVariants} className="lg:col-span-8 flex flex-col gap-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index} 
                  className={`border-b border-black/10 overflow-hidden transition-colors duration-300 ${isOpen ? 'bg-[#f6f4f1] rounded-2xl border-transparent' : ''}`}
                >
                  <button
                    onClick={() => handleToggle(index)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <h4 className="text-xl font-medium text-[#121212] pr-4">{faq.question}</h4>
                    <motion.div 
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="flex-shrink-0 text-[#121212]"
                    >
                      <ChevronDown size={24} strokeWidth={1.5} />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-6 pb-8 text-lg text-[#504d49] leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* =========================================
          5. NEWSLETTER / SUBSCRIPTION BANNER (ADDED!)
      ========================================= */}
      <section className="bg-[#f6f4f1] py-24 px-4 md:px-8 text-center">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.span variants={itemVariants} className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#121212] mb-6">
            Need something different?
          </motion.span>
          
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#121212] max-w-3xl mx-auto leading-[1.2] mb-12 tracking-tight">
            Get Notified When We Have<br />New House On Our List
          </motion.h2>

          <motion.form variants={itemVariants} onSubmit={(e) => e.preventDefault()} className="w-full max-w-3xl flex flex-col md:flex-row items-center justify-center gap-4">
            <input 
              type="text" 
              placeholder="Your Name" 
              required
              className="w-full md:w-auto flex-1 bg-white border border-black/5 rounded-full px-6 py-4 text-[#121212] placeholder:text-black/40 outline-none focus:ring-2 focus:ring-black/5 transition-all"
            />
            <input 
              type="email" 
              placeholder="Email Address" 
              required
              className="w-full md:w-auto flex-1 bg-white border border-black/5 rounded-full px-6 py-4 text-[#121212] placeholder:text-black/40 outline-none focus:ring-2 focus:ring-black/5 transition-all"
            />
            <button 
            type="submit" 
            className="group w-full md:w-auto flex-shrink-0 bg-[#121212] cursor-pointer text-white font-medium tracking-wide rounded-full px-8 py-4 flex items-center justify-center gap-2 hover:bg-black/80 transition-colors"
            >
            {/* --- ROLLING TEXT --- */}
            <div className="relative overflow-hidden inline-flex leading-tight">
                <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                SUBMIT
                </span>
                <span aria-hidden="true" className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                SUBMIT
                </span>
            </div>

            {/* --- DIAGONAL FLYING ARROW --- */}
            <div className="relative w-5 h-5 overflow-hidden flex items-center justify-center">
                <ArrowUpRight 
                size={18} 
                strokeWidth={2.5} 
                className="absolute transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[150%] group-hover:-translate-y-[150%]" 
                />
                <ArrowUpRight 
                size={18} 
                strokeWidth={2.5} 
                className="absolute -translate-x-[150%] translate-y-[150%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0" 
                />
            </div>
            </button>
          </motion.form>

          <motion.p variants={itemVariants} className="text-[13px] text-black/50 mt-6 font-medium">
            No spam. Only house updates.
          </motion.p>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}