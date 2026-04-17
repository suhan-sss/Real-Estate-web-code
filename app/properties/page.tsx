import React from "react";
import PropertiesSection from "@/components/properties/HeroSection";
import Footer from "@/components/Main/10_Footer"; // Assuming your footer is located here

export default function PropertiesPage() {
  return (
    <main className="min-h-screen bg-[#f6f6f6]">
      
      {/* 1. The full Properties Grid and Filters */}
      <PropertiesSection />

      {/* 2. The Footer automatically placed at the bottom */}
      <Footer />
      
    </main>
  );
}