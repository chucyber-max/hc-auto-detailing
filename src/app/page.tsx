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
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-slate-50 text-slate-900 dark:bg-[#090B10] dark:text-slate-100 flex flex-col selection:bg-[#0284C7] selection:text-white transition-colors duration-200">
      {/* Sticky Top Header Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-full">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Brand Partners Banner */}
        <BrandStrip />

        {/* 3. Services Table */}
        <ServicesGrid />

        {/* 4. 5-Step Detailing Process */}
        <DetailingProcess />

        {/* 5. Gallery Bento Grid */}
        <Gallery />

        {/* 6. Why Choose HC Auto */}
        <WhyChooseUs />

        {/* 7. Address, Working Hours & Google Maps */}
        <LocationMap />
      </main>

      {/* 8. Footer */}
      <Footer />

      {/* 9. Fixed Bottom-Right Action Buttons */}
      <FloatingContact />
    </div>
  );
}
