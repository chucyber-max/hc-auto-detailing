import React from "react";
import Image from "next/image";

export default function BrandStrip() {
  return (
    <section id="doi-tac" className="py-14 sm:py-18 bg-[#0E0E12] border-y border-[#27272A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-wide text-zinc-400">
            SỬ DỤNG HÓA CHẤT &amp; VẬT TƯ CHÍNH HÃNG TỪ
          </p>
        </div>

        {/* Centered White Banner Frame */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl border border-zinc-700/50 shadow-2xl shadow-black/50 p-4 sm:p-6 md:p-8 overflow-hidden">
            <Image
              src="/brands-banner.jpg"
              alt="Đối tác hóa chất chính hãng: E-SHIELD, Koch-Chemie KCx, HG CHEMICAL"
              width={1200}
              height={400}
              className="w-full h-auto object-contain mx-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
