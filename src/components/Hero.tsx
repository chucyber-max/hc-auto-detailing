import React from "react";
import Image from "next/image";
import { Phone, MessageSquare, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full max-w-full min-h-[85vh] sm:min-h-[90vh] flex items-center pt-22 pb-12 sm:pt-24 sm:pb-16 bg-[#09090B] overflow-hidden border-b border-zinc-800">
      {/* Real Fullscreen Car Detailing Background Image (opacity-40 for depth) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=2000&q=85"
          alt="Trung Tâm Chăm Sóc Xe Chuyên Nghiệp HC Auto Detailing"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/75 to-[#09090B]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 w-full py-8 sm:py-12">
        <div className="max-w-3xl">
          {/* Editorial Eyebrow Line (No Box, No Border) */}
          <div className="flex items-center gap-3 mb-5 sm:mb-6">
            <span className="w-6 h-[2px] bg-sky-500 shrink-0" aria-hidden="true" />
            <span className="text-sky-400 font-semibold text-xs tracking-wider uppercase">
              HC AUTO DETAILING • PHÚC YÊN
            </span>
          </div>

          {/* Strong Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white uppercase leading-[1.2] sm:leading-[1.15] mb-5">
            CHĂM XE TOÀN DIỆN <br />
            <span className="text-sky-400">CHUẨN DETAILING</span>
          </h1>

          {/* Subtitle / Description */}
          <p className="text-sm sm:text-base lg:text-lg text-zinc-300 leading-relaxed mb-5 font-normal max-w-2xl">
            Trung tâm chăm sóc xe chuyên sâu tại Phúc Yên. Ứng dụng quy trình thi công tỉ mỉ và 100% hóa chất chính hãng từ <strong className="text-white font-semibold">Koch-Chemie (Đức)</strong>, <strong className="text-white font-semibold">E-SHIELD</strong> và <strong className="text-white font-semibold">HG Chemical</strong>. Khôi phục và duy trì vẻ đẹp nguyên bản của xế yêu.
          </p>

          {/* Clean Address Text (No Box, No Input-like Border) */}
          <div className="flex items-start sm:items-center gap-2 text-zinc-300 text-sm md:text-base mb-8">
            <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1 sm:mt-0" />
            <span>Đầu đường đôi, Chu Văn An, Tổ 1, Phường Phúc Yên, tỉnh Phú Thọ</span>
          </div>

          {/* 2 Masculine Square-Cornered Buttons (No Neon Glow) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-12">
            <a
              href="tel:0869105786"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-md font-semibold text-sm uppercase tracking-wide text-white bg-sky-600 hover:bg-sky-700 transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Gọi Hotline: 0869 105 786</span>
            </a>

            <a
              href="https://zalo.me/0869105786"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-md font-semibold text-sm uppercase tracking-wide text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Tư Vấn Zalo</span>
            </a>
          </div>

          {/* Borderless Architectural 4-Spec Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-zinc-800">
            <div>
              <div className="text-zinc-400 text-xs font-medium uppercase">Hóa chất</div>
              <div className="text-white font-bold text-sm sm:text-base mt-1">100% Chính Hãng</div>
            </div>
            <div>
              <div className="text-zinc-400 text-xs font-medium uppercase">Quy trình</div>
              <div className="text-white font-bold text-sm sm:text-base mt-1">5 Bước Chuẩn</div>
            </div>
            <div>
              <div className="text-zinc-400 text-xs font-medium uppercase">Phân khúc xe</div>
              <div className="text-white font-bold text-sm sm:text-base mt-1">4 • 5 • 7 Chỗ</div>
            </div>
            <div>
              <div className="text-zinc-400 text-xs font-medium uppercase">Giờ mở cửa</div>
              <div className="text-white font-bold text-sm sm:text-base mt-1">07:30 - 18:30</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
