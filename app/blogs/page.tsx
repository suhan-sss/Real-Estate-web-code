import React from "react";
import BlogsSection from "@/components/blogs/BlogsSection";
import Footer from "@/components/Main/10_Footer"; 

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-[#f6f6f6]">
      <BlogsSection />
      <Footer />
    </main>
  );
}