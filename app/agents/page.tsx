import React from "react";
import AgentsSection from "@/components/agents/AgentsSection";
import Footer from "@/components/Main/10_Footer"; // Assuming Footer is located here

export default function AgentsPage() {
  return (
    <main className="min-h-screen bg-[#f6f6f6]">
      
      {/* 1. The full Agents Grid and Search */}
      <AgentsSection />

      {/* 2. The Final Footer */}
      <Footer />
      
    </main>
  );
}