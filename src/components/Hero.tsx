import React from "react";
import Image from "next/image";
import { Phone, MessageSquare, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full max-w-full min-h-[85vh] sm:min-h-[90vh] flex items-center pt-22 pb-12 sm:pt-24 sm:pb-16 bg-[#090B10] overflow-hidden border-b border-slate-200 dark:border-slate-800">
      {/* Real Fullscreen Car Detailing Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=2000&q=85"
          alt="Trung Tâm Chăm Sóc Xe Chuyên Nghiệp HC Auto Detailing"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#090B10]/80 bg-gradient-to-t from-[#090B10] via-[#090B10]/75 to-[#090B10]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#090B10_92%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 w-full py-8 sm:py-12">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-900/90 border border-slate-700/80 rounded-lg mb-5 sm:mb-6 text-slate-200 text-[11px] sm:text-xs font-semibold uppercase tracking-wide max-w-full">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse shrink-0"></span>
            <span className="truncate">HC AUTO DETAILING • PHÚC YÊN</span>
          </div>

          {/* Strong Headline (Fits cleanly on 360px without awkward wrapping) */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white uppercase leading-[1.2] sm:leading-[1.15] mb-4 sm:mb-5">
            CHĂM XE TOÀN DIỆN <br />
            <span className="text-sky-400">CHUẨN DETAILING</span>
          </h1>

          {/* Subtitle / Description */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed mb-5 sm:mb-6 font-normal max-w-2xl">
            Trung tâm chăm sóc xe chuyên sâu tại Phúc Yên. Ứng dụng quy trình thi công tỉ mỉ và 100% hóa chất chính hãng từ <strong className="text-white font-semibold">Koch-Chemie (Đức)</strong>, <strong className="text-white font-semibold">E-SHIELD</strong> và <strong className="text-white font-semibold">HG Chemical</strong>. Khôi phục và duy trì vẻ đẹp nguyên bản của xế yêu.
          </p>

          {/* Address Line in Hero */}
          <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-slate-200 font-medium mb-6 sm:mb-8 px-3.5 py-2.5 sm:px-4 sm:py-3 bg-slate-900/85 border border-slate-700/80 rounded-lg w-full max-w-xl">
            <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5 sm:mt-0" />
            <span>Đầu đường đôi, Chu Văn An, Tổ 1, Phường Phúc Yên, tỉnh Phú Thọ</span>
          </div>

          {/* 2 Action Buttons (Stacked full-width on mobile, inline on sm+) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10 sm:mb-12">
            <a
              href="tel:0869105786"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-lg font-bold text-sm uppercase tracking-wide text-white bg-[#0284C7] hover:bg-[#0369A1] border border-[#0284C7] transition-colors shadow-lg shadow-sky-500/20 whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Gọi Hotline: 0869 105 786</span>
            </a>

            <a
              href="https://zalo.me/0869105786"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-lg font-bold text-sm uppercase tracking-wide text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-600 hover:border-slate-500 transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Tư Vấn Zalo</span>
            </a>
          </div>

          {/* Quick Info Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-5 sm:pt-6 border-t border-slate-700/70 text-xs">
            <div className="p-3 sm:p-3.5 bg-slate-900/80 border border-slate-700/80 rounded-lg">
              <div className="text-slate-400 text-[10px] sm:text-[11px] font-medium uppercase">Hóa Chất</div>
              <div className="text-white font-bold text-xs sm:text-sm mt-1">100% Chính Hãng</div>
            </div>
            <div className="p-3 sm:p-3.5 bg-slate-900/80 border border-slate-700/80 rounded-lg">
              <div className="text-slate-400 text-[10px] sm:text-[11px] font-medium uppercase">Quy Trình</div>
              <div className="text-white font-bold text-xs sm:text-sm mt-1">5 Bước Chuẩn</div>
            </div>
            <div className="p-3 sm:p-3.5 bg-slate-900/80 border border-slate-700/80 rounded-lg">
              <div className="text-slate-400 text-[10px] sm:text-[11px] font-medium uppercase">Phân Khúc Xe</div>
              <div className="text-white font-bold text-xs sm:text-sm mt-1">4 • 5 • 7 Chỗ</div>
            </div>
            <div className="p-3 sm:p-3.5 bg-slate-900/80 border border-slate-700/80 rounded-lg">
              <div className="text-slate-400 text-[10px] sm:text-[11px] font-medium uppercase">Giờ Mở Cửa</div>
              <div className="text-white font-bold text-xs sm:text-sm mt-1">07:30 - 18:30</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
