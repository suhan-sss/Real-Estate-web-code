import React from "react";

// Main Page Sections
import HeroSection from "@/components/Main/01_HeroSection";
import FeaturedProperties from "@/components/Main/02_FeaturedProperties";
import NeighborhoodSection from "@/components/Main/03_NeighborhoodSection";
import ServicesSection from "@/components/Main/04_ServicesSection";
import UniquenessSection from "@/components/Main/05_UniquenessSection";
import DifferencesSection from "@/components/Main/06_DifferencesSection";
import ProcessSection from "@/components/Main/07_ProcessSection";
import TestimonialsSection from "@/components/Main/08_TestimonialsSection";
import BlogsSection from "@/components/Main/09_BlogsSection";
import Footer from "@/components/Main/10_Footer";
import ServicesTwo from "@/components/Main/004_ServicesTwo";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full ">
      
      
      {/* 2. Hero Section (Image + Main CTA) */}
      <HeroSection />

      {/* 3. Featured Properties (Cards Grid) */}
      <FeaturedProperties />

      {/* 4. Neighborhood Explorer (Staggered Grid) */}
      <NeighborhoodSection />

      <ServicesTwo />

      {/* 6. Our Uniqueness (4-Column Bullet Points) */}
      <UniquenessSection />

      {/* 7. The Comparison Section (Split Cards over Image) */}
      <DifferencesSection />

      {/* 8. The Process Timeline (Zigzag Step-by-Step) */}
      <ProcessSection />

      {/* 9. Reviews & Testimonials (Slider/Carousel) */}
      <TestimonialsSection />

      {/* 10. Latest Blogs (Feature Cards) */}
      <BlogsSection />


      <ServicesSection />

      {/* 11. Final Footer */}
      <Footer />

    </main>
  );
}