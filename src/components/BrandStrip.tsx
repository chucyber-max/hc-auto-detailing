import React from "react";
import { KochChemieBadge, EShieldBadge, HGChemicalBadge } from "./ChemicalBadges";

export default function BrandStrip() {
  return (
    <section id="doi-tac" className="py-16 sm:py-20 bg-[#0E0E12] border-y border-[#27272A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#27272A] gap-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#0284C7] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0284C7]"></span>
              TIÊU CHUẨN HÓA CHẤT & VẬT TƯ QUỐC TẾ
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
              ĐỐI TÁC HÓA CHẤT CHÍNH HÃNG
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md font-normal leading-relaxed">
            Nói không với xà phòng rửa xe công nghiệp trôi nổi. Toàn bộ chu trình detailing tại HC Auto sử dụng 100% dung dịch chuyên dụng tiêu chuẩn châu Âu.
          </p>
        </div>

        {/* 3 Technical Chemical Emblems */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <KochChemieBadge />
          <EShieldBadge />
          <HGChemicalBadge />
        </div>
      </div>
    </section>
  );
}
