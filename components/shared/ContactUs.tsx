"use client";

import React from "react";

// --- HELPER COMPONENT: ROLLING TEXT (For the Button) ---
const RollingText = ({ text }: { text: string }) => {
  return (
    <div className="relative overflow-hidden inline-flex font-['Inter_Display',sans-serif] text-[16px] font-bold uppercase tracking-widest text-[#fff8ed] h-[19px]">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {text}
      </span>
      <span aria-hidden="true" className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {text}
      </span>
    </div>
  );
};

export default function ContactForm() {
  return (
    <div className="bg-[#fdfdfd] border border-black/5 rounded-2xl p-8 shadow-sm w-full max-w-xl mx-auto">
      
      <h4 className="text-2xl font-medium text-[#21201b] mb-8">
        We’re just a form away—send us your question, and we’ll be happy to help!
      </h4>
      
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Name Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold uppercase tracking-widest text-black/60">Name</label>
            <input 
              type="text" 
              placeholder="Jane Smith"
              className="w-full bg-[#f7f7f7] rounded-lg px-4 py-3 text-black placeholder:text-black/30 outline-none focus:ring-1 focus:ring-black/20 transition-all"
            />
          </div>

          {/* Phone Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold uppercase tracking-widest text-black/60">Phone</label>
            <input 
              type="tel" 
              placeholder="(123) 456-7890"
              className="w-full bg-[#f7f7f7] rounded-lg px-4 py-3 text-black placeholder:text-black/30 outline-none focus:ring-1 focus:ring-black/20 transition-all"
            />
          </div>

        </div>

        {/* Email Input */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold uppercase tracking-widest text-black/60">Email</label>
          <input 
            type="email" 
            placeholder="jane@framer.com"
            className="w-full bg-[#f7f7f7] rounded-lg px-4 py-3 text-black placeholder:text-black/30 outline-none focus:ring-1 focus:ring-black/20 transition-all"
          />
        </div>

        {/* Message Input */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold uppercase tracking-widest text-black/60">Message</label>
          <textarea 
            rows={4}
            placeholder="Write your message here"
            className="w-full bg-[#f7f7f7] rounded-lg px-4 py-3 text-black placeholder:text-black/30 outline-none focus:ring-1 focus:ring-black/20 transition-all resize-none"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button 
          type="submit"
          className="w-full bg-black text-[#fff8ed] rounded-xl py-4 mt-4 flex items-center justify-center group hover:bg-black/90 transition-colors"
        >
          <RollingText text="Send Message" />
          
          {/* Sliding Arrows */}
          <div className="relative w-4 h-4 overflow-hidden flex items-center justify-center ml-2">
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
  );
}