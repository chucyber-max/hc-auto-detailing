"use client";

import React, { useState } from "react";
import { Phone } from "lucide-react";
import { FacebookIcon } from "./BrandIcons";

export default function FloatingContact() {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      {/* 1. Facebook Fanpage Button */}
      <div className="relative pointer-events-auto flex items-center gap-2 group">
        {hoveredButton === "facebook" && (
          <div className="hidden sm:block px-3 py-1.5 rounded-lg bg-slate-900/95 border border-slate-700 text-xs font-semibold text-slate-100 shadow-xl whitespace-nowrap animate-in fade-in slide-in-from-right-2">
            Nhắn Tin Fanpage Facebook
          </div>
        )}
        <a
          href="https://www.facebook.com/profile.php?id=61578371908119"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHoveredButton("facebook")}
          onMouseLeave={() => setHoveredButton(null)}
          aria-label="Nhắn tin qua Facebook Fanpage"
          className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-blue-700 to-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 hover:shadow-blue-600/60 transition-all duration-300 hover:scale-110 active:scale-95"
        >
          {/* Subtle Ping Ring */}
          <span className="absolute -inset-1 rounded-full bg-blue-500/30 animate-ping opacity-60 pointer-events-none" />
          <FacebookIcon className="w-5 h-5 sm:w-6 sm:h-6 fill-white" />
        </a>
      </div>

      {/* 2. Zalo Chat Button */}
      <div className="relative pointer-events-auto flex items-center gap-2 group">
        {hoveredButton === "zalo" && (
          <div className="hidden sm:block px-3 py-1.5 rounded-lg bg-slate-900/95 border border-slate-700 text-xs font-semibold text-sky-300 shadow-xl whitespace-nowrap animate-in fade-in slide-in-from-right-2">
            Chat Zalo: 0869 105 786
          </div>
        )}
        <a
          href="https://zalo.me/0869105786"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHoveredButton("zalo")}
          onMouseLeave={() => setHoveredButton(null)}
          aria-label="Chat qua Zalo: 0869 105 786"
          className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-sky-600 to-blue-500 text-white flex items-center justify-center shadow-lg shadow-sky-500/40 hover:shadow-sky-500/70 transition-all duration-300 hover:scale-110 active:scale-95"
        >
          <span className="absolute -inset-1 rounded-full bg-sky-400/30 animate-pulse pointer-events-none" />
          <div className="flex flex-col items-center justify-center leading-none">
            <span className="text-[11px] sm:text-xs font-black tracking-tighter uppercase">
              Zalo
            </span>
          </div>
        </a>
      </div>

      {/* 3. Phone Call Button */}
      <div className="relative pointer-events-auto flex items-center gap-2 group">
        {hoveredButton === "phone" && (
          <div className="hidden sm:block px-3 py-1.5 rounded-lg bg-slate-900/95 border border-emerald-500/40 text-xs font-bold text-emerald-300 shadow-xl whitespace-nowrap animate-in fade-in slide-in-from-right-2">
            Gọi Ngay: 0869 105 786
          </div>
        )}
        <a
          href="tel:0869105786"
          onMouseEnter={() => setHoveredButton("phone")}
          onMouseLeave={() => setHoveredButton(null)}
          aria-label="Gọi điện thoại trực tiếp: 0869 105 786"
          className="relative w-13 h-13 sm:w-15 sm:h-15 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-green-500 text-white flex items-center justify-center shadow-xl shadow-emerald-500/40 hover:shadow-emerald-500/70 transition-all duration-300 hover:scale-110 active:scale-95 animate-bounce-gentle"
        >
          {/* Continuous Radar Pulse */}
          <span className="absolute -inset-1.5 rounded-full bg-emerald-500/40 animate-ping opacity-75 pointer-events-none" />
          <Phone className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
        </a>
      </div>
    </div>
  );
}
