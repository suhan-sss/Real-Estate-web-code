"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Quote } from "lucide-react";
import Footer from "@/components/Main/10_Footer";

// --- COMBINED DATA FOR TRUE MASONRY ---
const TESTIMONIALS = [
  {
    type: "text",
    quote: "“Found my dream home without losing my sanity!”",
    review: `"I thought the buying process would be stressful and overwhelming, but working with this team changed everything. From the very first call, they made me feel like I was in safe hands. They answered all my late-night texts, explained every step, and even reminded me to celebrate small wins along the way."`,
    name: "Donovan Price",
    location: "Home Owner, NY",
    avatar: "https://framerusercontent.com/images/irHoC26XDYw93iqKLczEqYYk.jpg?width=136&height=129"
  },
  {
    type: "video",
    quote: "“They made me feel like my time actually mattered.”",
    image: "https://framerusercontent.com/images/UMyEMQqj2TmGOtKrfy2wt1CupE.jpg?width=4000&height=6000",
    videoUrl: "https://www.youtube.com/embed/8AHPXm9Y6mI?autoplay=1",
    name: "Quentin Hart",
    location: "Dallas"
  },
  {
    type: "image",
    quote: "“They cared more about my comfort than the commission.”",
    image: "https://framerusercontent.com/images/iaHIrdPG1x7FGqPRnSEweMnODg.jpg?width=6000&height=4000",
    name: "Beckett Ivers",
    location: "Denver, CO"
  },
  {
    type: "image",
    quote: "“I recommend them to everyone — even my picky cousin.”",
    image: "https://framerusercontent.com/images/OvJ14SOvSfoc6VdjXwl64YIg.jpeg?width=3663&height=5494",
    name: "Mark T",
    location: "Home Owner, Chicago"
  },
  {
    type: "text",
    quote: "“...the best one came in above asking price...”",
    review: `"If I had known selling a house could be this simple, I’d have done it sooner. The team helped me set the perfect price, handled all the marketing, and kept me updated like clockwork. We got three offers within the first week, and the best one came in above asking price. They’re professional, but they’re also genuinely fun people to work with — and that makes all the difference."`,
    name: "Donovan Price",
    location: "Home Owner, NY",
    avatar: "https://framerusercontent.com/images/HVG1xXTlNE2PoZhqHpxr9qAVwX0.jpeg?width=1719&height=1810"
  },
  {
    type: "text",
    quote: "“...managed the entire process so seamlessly...”",
    review: `"I’ve sold properties before, but never like this. Their system for marketing and communication is so smooth it feels like using a premium app. They sold my home for way above asking price and managed the entire process so seamlessly, I barely realized how fast it all happened. I’d recommend them to anyone who values both results and good people."`,
    name: "Caspian Lowe",
    location: "Miami, FL",
    avatar: "https://framerusercontent.com/images/GLRr9uvTdE0X3XmXVEeXLdXHgS8.jpg?width=4928&height=3264"
  },
  {
    type: "text",
    quote: "“This was totally different.”",
    review: `"I had dealt with agents before who only pushed properties they wanted to sell, not what I needed. This was totally different. They asked the right questions, showed me homes that matched my lifestyle, and never rushed me to decide. By the end, I felt like they knew my taste better than I did."`,
    name: "Malcolm Reeves",
    location: "Miami",
    avatar: "https://framerusercontent.com/images/e9rGNctTG8iBaQucMB7PcnWw84.jpeg?width=2325&height=2375"
  },
  {
    type: "image",
    quote: "“They made selling my home feel effortless.”",
    image: "https://framerusercontent.com/images/zOEWl1qe4kLS4Gg1C2o6WcJHYA.jpg?width=2730&height=4096",
    name: "Dorian Blackwell",
    location: "Malibu, California"
  },
  {
    type: "text",
    quote: "“I felt supported from day one.”",
    review: `"I felt supported from day one. Realist understood what I was looking for even better than I did. They walked me through different neighborhoods, explained market trends clearly, and helped me make decisions without rushing me. When it came to negotiations, they fought for every dollar and made sure I got the best possible price. I couldn’t have asked for a more professional, friendly team."`,
    name: "Rowan Mercer",
    location: "Miami Beach, Florida",
    avatar: "https://framerusercontent.com/images/EyMpMKuxOOSToLdy73XUeuOaA.jpg?width=6000&height=4000"
  },
  {
    type: "video",
    quote: "“They made me feel like my time actually mattered.”",
    image: "https://framerusercontent.com/images/6uGGlExnLeRVZMum9PKIx8xDk.jpg?width=4480&height=6720",
    videoUrl: "https://www.youtube.com/embed/8AHPXm9Y6mI?autoplay=1",
    name: "Quentin Hart",
    location: "Dallas"
  },
  {
    type: "image",
    quote: "“They sold my home faster than I expected.”",
    image: "https://framerusercontent.com/images/l3iu0jda6KtlK14atrxhUM78m0.jpg?width=4000&height=5000",
    name: "Caspian Hale",
    location: "Beverly Hills, California"
  },
  {
    type: "text",
    quote: "“...I didn’t think was possible...”",
    review: `"I was nervous about selling my home, but this team made the whole experience feel effortless. From the first valuation to the final handshake, they handled every detail with patience and care. The photos, marketing, and communication were all top-notch — I barely had to lift a finger. They made selling my home feel effortless and even a little exciting, which I didn’t think was possible."`,
    name: "Lucian Frost",
    location: "New York City",
    avatar: "https://framerusercontent.com/images/MmGrf8ysKLgt7WYL0OdoM7ZbOQ.jpg?width=6000&height=4000"
  },
  {
    type: "text",
    quote: "“I trusted them completely with my investment decision.”",
    review: `"I trusted them completely with my investment decision because their knowledge of the local market was on another level. They helped me compare long-term value, rental potential, and appreciation rates without overcomplicating anything. I appreciated how honest they were — no fluff, no sales pitch, just straightforward advice. I’ve already recommended them to two friends."`,
    name: "Evander Cruz",
    location: "Highland Park, Dallas",
    avatar: "https://framerusercontent.com/images/ZeJv988iy9dwypsLDC309qLi4.jpg?width=263&height=256"
  },
  {
    type: "image",
    quote: "“They kept every promise they made.”",
    image: "https://framerusercontent.com/images/MNZBwcYVDhnIXKGuC3J1IdyiY.jpg?width=4480&height=6720",
    name: "Silas Monroe",
    location: "Brickell, Miami"
  }
];

// --- HIGH-END ANIMATION VARIANTS ---
const headerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: { type: "spring", stiffness: 100, damping: 20, mass: 10 } 
  }
};

export default function TestimonialsPage() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  // Dynamic Renderer for the Masonry Cards
  const RenderCard = ({ item }: { item: any }) => {
    if (item.type === "text") {
      return (
        <motion.div 
          variants={cardVariants}
          whileHover={{ y: -8, scale: 1.01 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="bg-[#f7f8f3] rounded-[24px] p-8 flex flex-col justify-between border border-black/5 hover:shadow-2xl hover:shadow-black/5 transition-all duration-500 cursor-default"
        >
          <div>
            <Quote className="text-black/10 mb-4" size={32} />
            <h3 className="text-2xl font-medium text-[#121212] mb-6 leading-tight">
              <mark className="bg-black/5 text-[#121212] px-1 rounded-sm">{item.quote}</mark>
            </h3>
            <p className="text-[#121212]/70 leading-relaxed mb-8">{item.review}</p>
          </div>
          <div className="flex items-center justify-between border-t border-black/5 pt-6 mt-auto">
            <div>
              <p className="text-[#121212] font-medium">{item.name}</p>
              <p className="text-sm text-[#121212]/50 tracking-wide uppercase">{item.location}</p>
            </div>
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 shadow-inner">
              <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>
      );
    }

    if (item.type === "image" || item.type === "video") {
      return (
        <motion.div 
          variants={cardVariants}
          className="relative rounded-[24px] overflow-hidden group cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500" 
          onClick={() => item.type === "video" && setActiveVideo(item.videoUrl)}
        >
          {/* Use dynamic padding to let images dictate their height but keep a minimum ratio */}
          <div className="relative w-full pt-[130%]"> 
            <img 
              src={item.image} 
              alt={item.name} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110" 
            />
            
            {/* Smooth Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
            
            {/* Content Layer */}
            <div className="absolute bottom-0 left-0 right-0 flex flex-col justify-end p-8 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[-8px]">
              <h3 className="text-2xl font-medium text-[#fff8ed] mb-4 leading-tight">
                {item.quote}
              </h3>
              <div className="border-t border-white/20 pt-4">
                <p className="text-white font-medium">{item.name}</p>
                <p className="text-sm text-white/70 tracking-wide uppercase">{item.location}</p>
              </div>
            </div>

            {/* Play Button Overlay (With infinite pulsing ring) */}
            {item.type === "video" && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                {/* Pulse ring */}
                <motion.div 
                  animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                  className="absolute w-16 h-16 bg-white/40 rounded-full"
                />
                <div className="relative w-16 h-16 bg-white/20 backdrop-blur-xl border border-white/40 rounded-full flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                  <Play fill="white" className="text-white ml-1" size={24} />
                </div>
              </div>
            )}
          </div>
        </motion.div>
      );
    }
    return null;
  };

  return (
    <main className="min-h-screen bg-[#f6f6f6] flex flex-col relative overflow-hidden">
      
      {/* =========================================
          1. HEADER SECTION (Parallax Background)
      ========================================= */}
      <section className="relative pt-40 pb-24 px-4 md:px-8 text-center flex flex-col items-center">
        
        {/* Animated subtle grid pattern */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none h-[120%]"
          style={{
            backgroundImage: `linear-gradient(black 1px, transparent 1px), linear-gradient(90deg, black 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10 flex flex-col items-center"
        >
          {/* Pill Badge */}
          <motion.div variants={headerVariants} className="inline-flex items-center gap-2 px-4 py-2 bg-black/5 backdrop-blur-sm border border-black/10 rounded-full mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#21201b]">Testimonials</span>
          </motion.div>
          
          {/* Heading */}
          <motion.h1 variants={headerVariants} className="text-4xl md:text-6xl lg:text-7xl font-medium text-[#21201b] leading-[1.1] tracking-tight max-w-4xl">
            Stories from the buyers, sellers, and dream-chasers we’ve helped
          </motion.h1>
        </motion.div>
      </section>

      {/* =========================================
          2. TRUE MASONRY GRID (Gap-Free)
      ========================================= */}
      <section className="relative z-10 max-w-[1400px] mx-auto px-4 md:px-8 pb-32 w-full">
        {/* The 'columns' classes create the seamless waterfall effect */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {TESTIMONIALS.map((item, idx) => (
            // break-inside-avoid prevents cards from splitting across columns
            <div key={idx} className="break-inside-avoid relative w-full inline-block">
              <RenderCard item={item} />
            </div>
          ))}
        </motion.div>
      </section>

      {/* =========================================
          3. VIDEO MODAL OVERLAY
      ========================================= */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-10"
          >
            <button 
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
            >
              <X size={40} />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/10"
            >
              <iframe 
                title="Testimonial Video" 
                allow="autoplay; fullscreen; picture-in-picture" 
                src={activeVideo} 
                className="w-full h-full border-0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <Footer />

    </main>
  );
}