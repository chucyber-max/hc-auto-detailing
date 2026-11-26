import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandStrip from "@/components/BrandStrip";
import ServicesGrid from "@/components/ServicesGrid";
import DetailingProcess from "@/components/DetailingProcess";
import WhyChooseUs from "@/components/WhyChooseUs";
import LocationMap from "@/components/LocationMap";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col selection:bg-sky-500 selection:text-white">
      {/* Sticky Top Header Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Brand Chemical Partners Strip */}
        <BrandStrip />

        {/* 3. Detailed 3-Column Services Grid */}
        <ServicesGrid />

        {/* 4. 5-Step Detailing Process */}
        <DetailingProcess />

        {/* 5. 4 Core Commitments (Why Choose Us) */}
        <WhyChooseUs />

        {/* 6. Address, Working Hours & Google Maps Embed */}
        <LocationMap />
      </main>

      {/* 7. Comprehensive Footer */}
      <Footer />

      {/* 8. Fixed Bottom-Right Floating Action Buttons */}
      <FloatingContact />
    </div>
  );
}
