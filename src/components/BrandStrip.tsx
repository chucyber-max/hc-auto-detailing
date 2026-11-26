import React from "react";
import Image from "next/image";

export default function BrandStrip() {
  return (
    <section
      id="doi-tac"
      className="w-full max-w-full overflow-hidden py-14 sm:py-18 bg-slate-100 dark:bg-[#0D1017] border-y border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            SỬ DỤNG HÓA CHẤT &amp; VẬT TƯ CHÍNH HÃNG TỪ
          </p>
        </div>

        {/* Centered White Banner Frame - Always bg-white in both Light & Dark Mode */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl border border-slate-200 dark:border-zinc-700/50 shadow-xl dark:shadow-2xl dark:shadow-black/50 p-4 sm:p-6 md:p-8 overflow-hidden">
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
