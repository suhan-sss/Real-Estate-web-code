"use client";

import React from "react";

// --- MOCK DATA FROM HTML ---
const UNIQUENESS_POINTS = [
  {
    title: "Verified listings you can trust",
    bullets: [
      "Every property checked for accuracy",
      "No fake or outdated information",
      "Transparent details, zero surprises"
    ]
  },
  {
    title: "Local experts, real guidance",
    bullets: [
      "Agents who know the neighborhoods",
      "Tips on schools, commutes & lifestyle",
      "Honest advice tailored to you"
    ]
  },
  {
    title: "Stress-free buying & selling",
    bullets: [
      "We manage paperwork and negotiations",
      "Simple, step-by-step support",
      "Smooth process from start to finish"
    ]
  },
  {
    title: "Fast tours & easy contact",
    bullets: [
      "Schedule viewings in one click",
      "Connect via phone, WhatsApp, or email",
      "Quick response from our team"
    ]
  }
];

export default function UniquenessSection() {
  return (
    <section className="bg-[#f6f6f6] py-20 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        
        {/* --- SECTION HEADER --- */}
        <div className="border-t border-black/10 pt-8 mb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-sm font-bold uppercase tracking-widest text-black/60">
              Our Uniqueness
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-medium text-[#21201b] leading-[1.1] max-w-5xl tracking-tight">
            Why we’re not just another agency — we’re your real estate sidekick
          </h2>
        </div>

        {/* --- UNIQUENESS COLUMNS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {UNIQUENESS_POINTS.map((point, idx) => (
            <div 
              key={idx} 
              // Framer uses a left border for desktop separators. 
              // We add it here, but hide it on mobile so it doesn't look weird when stacked.
              className="lg:border-l lg:border-black lg:pl-8 first:border-l-0 first:pl-0"
            >
              {/* Highlighted Title */}
              <h3 className="text-2xl font-medium text-[#21201b] mb-6">
                <mark className="bg-black/5 text-[#21201b] px-2.5 py-1 rounded-lg" style={{ WebkitTextFillColor: 'currentColor' }}>
                  {point.title}
                </mark>
              </h3>

              {/* Bullet Points */}
              <div className="flex flex-col">
                {point.bullets.map((bullet, bulletIdx) => (
                  <div 
                    key={bulletIdx}
                    // Bottom border on every bullet except the last one to match Framer's lines
                    className={`flex items-start gap-4 py-4 ${
                      bulletIdx !== point.bullets.length - 1 ? "border-b border-black/20" : ""
                    }`}
                  >
                    {/* Tiny Square Bullet Icon */}
                    <div className="w-1.5 h-1.5 bg-black rounded-sm mt-2 flex-shrink-0" />
                    
                    {/* Bullet Text */}
                    <p className="text-[#21201b]/80 text-lg leading-relaxed">
                      {bullet}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}