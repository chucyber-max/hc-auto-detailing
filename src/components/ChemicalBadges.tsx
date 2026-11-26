import React from "react";

// 1. Koch-Chemie (KCx) German Technical Emblem
export function KochChemieBadge() {
  return (
    <div className="w-full h-full flex flex-col justify-between p-6 bg-[#16171B] border border-[#27272A] rounded-xl hover:border-red-600/60 transition-colors">
      <div className="flex items-center justify-between pb-4 border-b border-[#27272A]">
        {/* Koch Chemie Emblem */}
        <div className="flex items-center gap-3">
          <div className="bg-[#E11D48] text-white font-black text-xl px-3 py-1 tracking-tight rounded-sm shadow-sm">
            KC<span className="text-white/80 text-sm">x</span>
          </div>
          <div>
            <div className="text-sm font-black text-white tracking-widest uppercase">
              Koch-Chemie®
            </div>
            <div className="text-[10px] text-zinc-400 font-mono tracking-wider">
              Excellence For Experts • Germany
            </div>
          </div>
        </div>
        <div className="text-[10px] font-mono uppercase px-2 py-0.5 bg-red-950/60 text-red-400 border border-red-800/40 rounded">
          DE-UNNA 1968
        </div>
      </div>

      <div className="py-4">
        <p className="text-xs text-zinc-300 leading-relaxed font-normal">
          Thương hiệu hóa chất Detailing cao cấp hàng đầu từ CHLB Đức. Đạt tiêu chuẩn phê chuẩn khắt khe từ các hãng xe danh tiếng như Mercedes-Benz, BMW, Porsche và Volkswagen.
        </p>
      </div>

      <div className="pt-3 border-t border-[#27272A] flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5 text-zinc-300">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
          OEM Approved
        </span>
        <span className="text-zinc-500">DIN EN ISO 9001</span>
      </div>
    </div>
  );
}

// 2. E-SHIELD Advanced Surface Protection Emblem
export function EShieldBadge() {
  return (
    <div className="w-full h-full flex flex-col justify-between p-6 bg-[#16171B] border border-[#27272A] rounded-xl hover:border-sky-500/60 transition-colors">
      <div className="flex items-center justify-between pb-4 border-b border-[#27272A]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sky-950/80 border border-sky-500/50 flex items-center justify-center rounded-sm">
            <svg
              className="w-6 h-6 text-sky-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div>
            <div className="text-sm font-black text-white tracking-widest uppercase">
              E-SHIELD™
            </div>
            <div className="text-[10px] text-zinc-400 font-mono tracking-wider">
              Surface Protection Systems
            </div>
          </div>
        </div>
        <div className="text-[10px] font-mono uppercase px-2 py-0.5 bg-sky-950/60 text-sky-400 border border-sky-800/40 rounded">
          9H CERAMIC
        </div>
      </div>

      <div className="py-4">
        <p className="text-xs text-zinc-300 leading-relaxed font-normal">
          Công nghệ bảo vệ bề mặt tiên tiến chuyên dụng cho phủ Ceramic và màng PPF tự phục hồi. Tạo màng bảo vệ kỵ nước siêu việt (Super Hydrophobic) và kháng tia cực tím cực đại.
        </p>
      </div>

      <div className="pt-3 border-t border-[#27272A] flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5 text-zinc-300">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
          Nano SiO2 Matrix
        </span>
        <span className="text-zinc-500">Self-Healing Tech</span>
      </div>
    </div>
  );
}

// 3. HG Chemical Industrial Chemical Badge
export function HGChemicalBadge() {
  return (
    <div className="w-full h-full flex flex-col justify-between p-6 bg-[#16171B] border border-[#27272A] rounded-xl hover:border-emerald-500/60 transition-colors">
      <div className="flex items-center justify-between pb-4 border-b border-[#27272A]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center rounded-sm font-black text-emerald-400 text-sm font-mono">
            HG
          </div>
          <div>
            <div className="text-sm font-black text-white tracking-widest uppercase">
              HG CHEMICAL
            </div>
            <div className="text-[10px] text-zinc-400 font-mono tracking-wider">
              Specialized Care Chemicals
            </div>
          </div>
        </div>
        <div className="text-[10px] font-mono uppercase px-2 py-0.5 bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 rounded">
          pH 7.0 NEUTRAL
        </div>
      </div>

      <div className="py-4">
        <p className="text-xs text-zinc-300 leading-relaxed font-normal">
          Giải pháp hóa chất chuyên dụng tẩy ố kính, tẩy mạt sắt la-zăng và nhựa đường cứng đầu. Công thức pH trung tính, hoàn toàn không ăn mòn crom, nhôm đúc hay cao su viền kính.
        </p>
      </div>

      <div className="pt-3 border-t border-[#27272A] flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5 text-zinc-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          Non-Corrosive
        </span>
        <span className="text-zinc-500">Eco Lab Tested</span>
      </div>
    </div>
  );
}
