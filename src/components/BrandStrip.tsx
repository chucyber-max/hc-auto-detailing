import React from "react";
import Image from "next/image";

export default function BrandStrip() {
  return (
    <section
      id="doi-tac"
      className="w-full max-w-full overflow-hidden py-14 sm:py-18 bg-[#121215] border-b border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-zinc-400">
            SỬ DỤNG HÓA CHẤT &amp; VẬT TƯ CHÍNH HÃNG TỪ
          </p>
        </div>

        {/* Centered White Banner Frame */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg border border-zinc-200 shadow-sm p-4 sm:p-6 md:p-8 overflow-hidden">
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
