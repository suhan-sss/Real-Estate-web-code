"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- FAQ DATA ---
const FAQS = [
  {
    question: "How do I know the listings are real and up to date?",
    answer: "We verify every property before it goes live on our site and update them regularly to avoid wasting your time. That means no fake homes, no expired rentals, and no confusing duplicates. When you see a property here, you can trust that it’s real and available."
  },
  {
    question: "Do I have to pay to browse properties on your site?",
    answer: "Not at all. Browsing is 100% free, and you can search as much as you like. You’ll only pay if you actually buy, rent, or request extra services like professional home valuation or property management. We want you to explore comfortably before making any commitments."
  },
  {
    question: "Can you help me sell my current home?",
    answer: "Yes! We don’t just list homes — we help you get the best price. Our services include professional valuation, staging tips, photography, marketing campaigns, and handling offers. We’ll guide you from the very first consultation until the day you hand over the keys."
  },
  {
    question: "What’s the process for booking a home tour?",
    answer: "It’s super simple. Just click the “Book a tour” button on the property you like, pick a time that works for you, and our team will confirm. You can choose an in-person tour or a virtual walk-through if you’re not nearby. Either way, we make sure you see the details up close."
  },
  {
    question: "Do you also handle rentals or just sales?",
    answer: "We do both. Whether you’re looking to buy your forever home, rent for a few years, or lease out your property, we’ve got you covered. Our rental team helps with tenant screening, lease agreements, and viewings — so landlords and tenants both get peace of mind."
  },
  {
    question: "How much commission do you charge?",
    answer: "Our commission rates vary depending on the property type and service you need, but we’re always transparent. No hidden fees, no surprise charges — we’ll explain everything upfront so you know exactly what you’re paying for and why."
  },
  {
    question: "Can you help me get a mortgage or loan?",
    answer: "Yes! We work with a network of trusted lenders and mortgage brokers. While we don’t give out loans ourselves, we connect you with the right people, explain your financing options, and help you understand the paperwork. Think of us as your bridge between lenders and your dream home."
  },
  {
    question: "What if I’m moving from another city or state?",
    answer: "We’ve got you. Relocation can feel overwhelming, but we make it easier with virtual tours, neighborhood guides, and local insights. We’ll help you understand schools, transport, lifestyle, and even connect you with movers if you need. Basically, you won’t feel like an outsider for long."
  },
  {
    question: "Do you work with first-time homebuyers?",
    answer: "Absolutely — and we love it! We take the time to explain every step, answer even the smallest questions, and keep the process less intimidating. From pre-approval to closing day, we’ll be your guide so you can feel confident about your first big purchase."
  },
  {
    question: "How do I get in touch with an agent?",
    answer: "Super easy. You can call, WhatsApp, or email us directly from the site. Each property page also has a quick “Contact agent” button so you can connect instantly. We pride ourselves on being responsive, so you won’t be left waiting around for answers."
  }
];

// --- HELPER COMPONENT: ROLLING TEXT ---
const RollingText = ({ text }: { text: string }) => {
  return (
    <div className="relative overflow-hidden inline-flex font-['Inter_Display',sans-serif] text-[16px] font-bold uppercase tracking-wide leading-none h-[16px]">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full text-[#fff8ed]">
        {text}
      </span>
      <span 
        aria-hidden="true" 
        className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full text-[#fff8ed]"
      >
        {text}
      </span>
    </div>
  );
};

export default function FAQSection() {
  // Store which accordion is currently open
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Staggered text animation for the title
  const titleText = "Everything you wanted to ask (but didn't know who to)".split(" ");

  return (
    <section className="bg-[#f6f6f6] py-24 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto border-t border-black/20 pt-16">
        
        {/* --- HEADER --- */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-sm font-bold uppercase tracking-widest text-black/80">
              FAQs
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#21201b] leading-[1.1] max-w-4xl tracking-tight flex flex-wrap gap-x-3 gap-y-2">
            {titleText.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
                whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h2>
        </div>

        {/* --- CONTENT GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-24 items-start">
          
          {/* LEFT: Contact Form */}
          <div className="bg-[#fdfdfd] p-8 md:p-10 rounded-2xl shadow-sm sticky top-32">
            <h3 className="text-2xl font-bold text-[#21201b] mb-8 leading-tight">
              We’re just a form away—send us your question, and we’ll be happy to help!
            </h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="block">
                  <span className="block text-sm font-bold text-[#21201b] mb-2 uppercase tracking-wide">Name</span>
                  <input 
                    type="text" 
                    placeholder="Jane Smith" 
                    className="w-full px-4 py-4 bg-[#f7f7f7] border border-transparent focus:border-black/20 rounded-lg outline-none transition-colors text-[#0a0a0a] placeholder-[#999999]"
                  />
                </label>
                <label className="block">
                  <span className="block text-sm font-bold text-[#21201b] mb-2 uppercase tracking-wide">Phone</span>
                  <input 
                    type="tel" 
                    placeholder="(123) 456-7890" 
                    className="w-full px-4 py-4 bg-[#f7f7f7] border border-transparent focus:border-black/20 rounded-lg outline-none transition-colors text-[#0a0a0a] placeholder-[#999999]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-sm font-bold text-[#21201b] mb-2 uppercase tracking-wide">Email</span>
                <input 
                  type="email" 
                  placeholder="jane@framer.com" 
                  className="w-full px-4 py-4 bg-[#f7f7f7] border border-transparent focus:border-black/20 rounded-lg outline-none transition-colors text-[#0a0a0a] placeholder-[#999999]"
                />
              </label>

              <label className="block">
                <span className="block text-sm font-bold text-[#21201b] mb-2 uppercase tracking-wide">Message</span>
                <textarea 
                  rows={4}
                  placeholder="Write your message here" 
                  className="w-full px-4 py-4 bg-[#f7f7f7] border border-transparent focus:border-black/20 rounded-lg outline-none transition-colors text-[#0a0a0a] placeholder-[#999999] resize-none"
                />
              </label>

              <button className="group w-full h-16 bg-black text-white rounded-xl flex items-center justify-center gap-3  transition-transform duration-300">
                <RollingText text="Send Message" />
                
                {/* Dual Sliding Arrows */}
                <div className="relative w-5 h-5 overflow-hidden flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" className="absolute w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[150%]">
                    <path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" className="absolute w-full h-full -translate-x-[150%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0">
                    <path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" />
                  </svg>
                </div>
              </button>
            </form>
          </div>

          {/* RIGHT: FAQ Accordion */}
          <div className="flex flex-col">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div 
                  key={index} 
                  className="border-b border-black/10 last:border-none"
                >
                  <button 
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-6 flex items-start justify-between gap-6 text-left group"
                  >
                    {/* Icon Wrapper */}
                    <motion.div 
                      animate={{ rotate: isOpen ? 0 : -45 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="w-10 h-10 flex-shrink-0 rounded-full border border-black/20 flex items-center justify-center mt-1 group-hover:bg-black/5 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="w-5 h-5 text-[#0a0a0a]" fill="currentColor">
                        <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
                      </svg>
                    </motion.div>

                    {/* Question */}
                    <div className="flex-1">
                      <h3 className="text-2xl font-medium text-[#21201b] transition-colors group-hover:text-black">
                        {faq.question}
                      </h3>
                      
                      {/* Animated Answer */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pt-4 text-[#21201b]/70 text-lg leading-relaxed pr-8">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}