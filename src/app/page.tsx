import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandStrip from "@/components/BrandStrip";
import ServicesGrid from "@/components/ServicesGrid";
import DetailingProcess from "@/components/DetailingProcess";
import Gallery from "@/components/Gallery";
import WhyChooseUs from "@/components/WhyChooseUs";
import LocationMap from "@/components/LocationMap";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0C] text-zinc-100 flex flex-col selection:bg-[#0284C7] selection:text-white">
      {/* Sticky Top Header Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Hero Section with Real Workshop Background */}
        <Hero />

        {/* 2. Authentic Chemical Partners Badges (KCx, E-SHIELD, HG Chemical) */}
        <BrandStrip />

        {/* 3. Technical Services Table (Exterior, Interior & Bay, Paint Correction & Protection) */}
        <ServicesGrid />

        {/* 4. 5-Step Process with Real Unsplash Photography */}
        <DetailingProcess />

        {/* 5. Bento Grid Real-Life Photography Gallery */}
        <Gallery />

        {/* 6. Why Choose HC Auto (4 Core Commitments) */}
        <WhyChooseUs />

        {/* 7. Address, Working Hours & Embedded Google Maps */}
        <LocationMap />
      </main>

      {/* 8. Professional Studio Footer */}
      <Footer />

      {/* 9. Fixed Bottom-Right Action Buttons */}
      <FloatingContact />
    </div>
  );
}
