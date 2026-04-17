"use client";

// 1. IMPORT `use` FROM REACT
import React, { use } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Mail, Phone, MapPin, Clock, Linkedin, Facebook, MessageCircle, Twitter } from "lucide-react";
import { AGENTS } from "@/data/agents";
import Footer from "@/components/Main/10_Footer"; // Assuming Footer is located here

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } };
const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } };

// 2. CHANGE PARAMS TYPE TO BE A PROMISE
export default function AgentDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  
  // 3. UNWRAP THE PARAMS PROMISE USING React.use()
  const unwrappedParams = use(params);

  // 4. USE THE UNWRAPPED ID TO FIND THE AGENT
  const agent = AGENTS.find((a) => a.id === unwrappedParams.id);

  if (!agent) {
    return <div className="min-h-screen flex items-center justify-center text-3xl">Agent not found.</div>;
  }

  return (
    <main className="min-h-screen bg-[#f6f6f6] pt-32 ">
      <div className="max-w-[1300px] mx-auto px-4 md:px-8 pb-32">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* --- LEFT COLUMN: STICKY SIDEBAR --- */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-32 flex flex-col gap-8">
              
              {/* Dynamic Header */}
              <motion.div variants={itemVariants} className="flex flex-col gap-2">
                <h1 className="text-5xl lg:text-6xl font-medium text-[#21201b] tracking-tight">{agent.name}</h1>
                <p className="text-xl text-[#21201b]/70">{agent.role}</p>
                <div className="inline-flex items-center gap-2 mt-2">
                  <div className="w-1.5 h-1.5 bg-[#21201b]/40 rounded-full" />
                  <span className="text-[13px] font-bold uppercase tracking-widest text-[#21201b]/60">{agent.location}</span>
                </div>
              </motion.div>

              {/* Dynamic Image */}
              <motion.div variants={itemVariants} className="w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-sm">
                <img src={agent.image} alt={agent.name} className="w-full h-full object-cover" />
              </motion.div>

              {/* Contact Info Card */}
              <motion.div variants={itemVariants} className="bg-white border border-black/5 rounded-2xl p-6 md:p-8 flex flex-col gap-6 shadow-sm">
                {/* Dynamic License */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#f6f6f6] flex items-center justify-center flex-shrink-0 text-[#21201b]"><BadgeCheck size={18} strokeWidth={1.5} /></div>
                  <div className="flex flex-col pt-1">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#21201b]/50 mb-1">License No</span>
                    <span className="text-[15px] font-medium text-[#21201b]">{agent.license}</span>
                  </div>
                </div>

                <hr className="border-black/5" />

                {/* Dynamic Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#f6f6f6] flex items-center justify-center flex-shrink-0 text-[#21201b]"><Mail size={18} strokeWidth={1.5} /></div>
                  <div className="flex flex-col pt-1">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#21201b]/50 mb-1">Email</span>
                    <a href={`mailto:${agent.email}`} className="text-[15px] font-medium text-[#21201b] hover:text-black/60 transition-colors">{agent.email}</a>
                  </div>
                </div>

                <hr className="border-black/5" />

                {/* Dynamic Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#f6f6f6] flex items-center justify-center flex-shrink-0 text-[#21201b]"><Phone size={18} strokeWidth={1.5} /></div>
                  <div className="flex flex-col pt-1">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#21201b]/50 mb-1">Phone</span>
                    <a href={`tel:${agent.phone.replace(/[^0-9]/g, '')}`} className="text-[15px] font-medium text-[#21201b] hover:text-black/60 transition-colors">{agent.phone}</a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: DYNAMIC RICH TEXT --- */}
          <div className="lg:col-span-7 pt-4 lg:pt-12">
            <motion.div variants={itemVariants} className="prose prose-lg max-w-none text-[#21201b]/70">
              
              <p className="text-xl leading-relaxed mb-8">{agent.bio}</p>

              <blockquote className="pl-6 border-l-2 border-black/20 text-2xl font-medium italic text-[#21201b] my-10 leading-snug">
                “{agent.quote}”
              </blockquote>

              <h2 className="text-3xl font-medium text-[#21201b] mb-6">Experience & Expertise</h2>
              <p className="text-lg leading-relaxed mb-12">{agent.experience}</p>

              <h3 className="text-2xl font-medium text-[#21201b] mb-6">Areas of Focus</h3>
              <ul className="list-disc pl-6 space-y-3 text-lg mb-12 marker:text-black/30">
                {/* Dynamically map through focus areas */}
                {agent.focusAreas.map((area, index) => (
                  <li key={index}>{area}</li>
                ))}
              </ul>

              <h2 className="text-3xl font-medium text-[#21201b] mb-8 pt-4 border-t border-black/5">Client Testimonials</h2>
              
              {/* Dynamically map through testimonials */}
              {agent.testimonials.map((test, index) => (
                <div key={index} className="mb-10">
                  <p className="text-lg leading-relaxed italic bg-black/5 p-6 rounded-2xl text-[#21201b]/80">
                    “{test.quote}”
                    <br /><span className="block mt-4 font-medium not-italic text-[#21201b]">— {test.author}</span>
                  </p>
                </div>
              ))}

            </motion.div>
          </div>

        </motion.div>
      </div>
      <Footer />
    </main>
  );
}