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
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#09090B] text-zinc-100 flex flex-col selection:bg-sky-600 selection:text-white">
      {/* Sticky Top Header Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-full">
        {/* 1. Hero Section (Matte Dark #09090B) */}
        <Hero />

        {/* 2. Brand Partners Banner (White Card on Matte Dark) */}
        <BrandStrip />

        {/* 3. Services Catalog (Clean White Editorial #F8FAFC) */}
        <ServicesGrid />

        {/* 4. 5-Step Detailing Process (Matte Dark #09090B) */}
        <DetailingProcess />

        {/* 5. Gallery Bento Grid (Matte Charcoal #121215) */}
        <Gallery />

        {/* 6. Why Choose HC Auto (Clean White #FFFFFF) */}
        <WhyChooseUs />

        {/* 7. Address, Working Hours & Google Maps (Clean Ivory #F8FAFC) */}
        <LocationMap />
      </main>

      {/* 8. Footer (Matte Dark #09090B) */}
      <Footer />

      {/* 9. Fixed Bottom-Right Action Buttons */}
      <FloatingContact />
    </div>
  );
}
