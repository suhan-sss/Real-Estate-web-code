import React from "react";
import NeighborhoodSection from "@/components/Neighborhood/NeighborhoodSection";
import Footer from "@/components/Main/10_Footer"; 

export default function NeighborhoodsPage() {
  return (
    <main className="min-h-screen bg-[#f6f6f6]">
      <NeighborhoodSection />
      <Footer />
    </main>
  );
}