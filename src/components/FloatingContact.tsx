"use client";

import React, { useState } from "react";
import { Phone } from "lucide-react";
import { FacebookIcon } from "./BrandIcons";

export default function FloatingContact() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <aside
      aria-label="Kênh liên hệ nhanh"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2 sm:gap-2.5 pointer-events-none"
    >
      {/* 1. Facebook Button */}
      <div className="relative pointer-events-auto flex items-center gap-2">
        {hovered === "facebook" && (
          <div className="hidden sm:block px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 shadow-xl whitespace-nowrap">
            Fanpage Facebook
          </div>
        )}
        <a
          href="https://www.facebook.com/profile.php?id=61578371908119"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHovered("facebook")}
          onMouseLeave={() => setHovered(null)}
          aria-label="Nhắn tin qua Facebook Fanpage"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform"
        >
          <FacebookIcon className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
        </a>
      </div>

      {/* 2. Zalo Button */}
      <div className="relative pointer-events-auto flex items-center gap-2">
        {hovered === "zalo" && (
          <div className="hidden sm:block px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-sky-600 dark:text-sky-400 shadow-xl whitespace-nowrap">
            Zalo: 0869 105 786
          </div>
        )}
        <a
          href="https://zalo.me/0869105786"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHovered("zalo")}
          onMouseLeave={() => setHovered(null)}
          aria-label="Chat Zalo: 0869 105 786"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0068FF] text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform font-bold text-[10px] sm:text-xs"
        >
          ZALO
        </a>
      </div>

      {/* 3. Phone Call Button */}
      <div className="relative pointer-events-auto flex items-center gap-2">
        {hovered === "phone" && (
          <div className="hidden sm:block px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-emerald-500/40 text-xs font-bold text-emerald-600 dark:text-emerald-400 shadow-xl whitespace-nowrap">
            Hotline: 0869 105 786
          </div>
        )}
        <a
          href="tel:0869105786"
          onMouseEnter={() => setHovered("phone")}
          onMouseLeave={() => setHovered(null)}
          aria-label="Gọi điện thoại hotline: 0869 105 786"
          className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-transform"
        >
          <span className="absolute -inset-1 rounded-full bg-emerald-500/30 animate-ping pointer-events-none" />
          <Phone className="w-4 h-4 sm:w-5 sm:h-5 relative z-10" />
        </a>
      </div>
    </aside>
  );
}
