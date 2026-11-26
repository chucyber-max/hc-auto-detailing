import React from "react";
import Image from "next/image";
import { Phone, MessageSquare, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 bg-[#0A0A0C] overflow-hidden border-b border-[#27272A]">
      {/* Real Fullscreen Car Detailing Workshop Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=2000&q=85"
          alt="Studio Detailing Xe Hơi Chuyên Nghiệp"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#0A0A0C]/85 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/80 to-[#0A0A0C]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0A0A0C_90%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="max-w-3xl">
          {/* Studio Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#141519] border border-[#27272A] rounded-sm mb-6 text-zinc-200 text-xs font-semibold uppercase tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#0284C7] animate-pulse"></span>
            <span>HC AUTO DETAILING STUDIO • PHÚC YÊN</span>
          </div>

          {/* Strong Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white uppercase leading-[1.15] mb-5">
            CHĂM XE TOÀN DIỆN <br />
            <span className="text-[#0284C7]">CHUẨN DETAILING</span>
          </h1>

          {/* Subtitle / Description */}
          <p className="text-sm sm:text-base lg:text-lg text-zinc-300 leading-relaxed mb-6 font-normal max-w-2xl">
            Trung tâm chăm sóc xe chuyên sâu tại Phúc Yên. Ứng dụng quy trình thi công tỉ mỉ và 100% hóa chất chính hãng từ <strong className="text-white font-semibold">Koch-Chemie (Đức)</strong>, <strong className="text-white font-semibold">E-SHIELD</strong> và <strong className="text-white font-semibold">HG Chemical</strong>. Khôi phục và duy trì vẻ đẹp nguyên bản của xế yêu.
          </p>

          {/* Address Line in Hero */}
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300 font-medium mb-8 px-3.5 py-2.5 bg-[#141519]/90 border border-[#27272A] rounded-sm max-w-xl">
            <MapPin className="w-4 h-4 text-[#0284C7] shrink-0" />
            <span>Đầu đường đôi, Chu Văn An, Tổ 1, Phường Phúc Yên, tỉnh Phú Thọ</span>
          </div>

          {/* 2 Square Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-12">
            <a
              href="tel:0869105786"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-sm font-bold text-xs sm:text-sm uppercase tracking-wide text-white bg-[#0284C7] hover:bg-[#0369A1] border border-[#0284C7] transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Gọi Hotline: 0869 105 786</span>
            </a>

            <a
              href="https://zalo.me/0869105786"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-sm font-bold text-xs sm:text-sm uppercase tracking-wide text-zinc-200 hover:text-white bg-[#141519] hover:bg-[#1E2026] border border-[#27272A] hover:border-zinc-500 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#0284C7]" />
              <span>Tư Vấn Zalo</span>
            </a>
          </div>

          {/* Quick Info Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-[#27272A]/80 text-xs">
            <div className="p-3.5 bg-[#141519]/80 border border-[#27272A] rounded-sm">
              <div className="text-zinc-400 text-[11px] font-medium uppercase">Hóa Chất</div>
              <div className="text-white font-bold text-sm mt-1">100% Chính Hãng</div>
            </div>
            <div className="p-3.5 bg-[#141519]/80 border border-[#27272A] rounded-sm">
              <div className="text-zinc-400 text-[11px] font-medium uppercase">Quy Trình</div>
              <div className="text-white font-bold text-sm mt-1">5 Bước Chuẩn</div>
            </div>
            <div className="p-3.5 bg-[#141519]/80 border border-[#27272A] rounded-sm">
              <div className="text-zinc-400 text-[11px] font-medium uppercase">Phân Khúc Xe</div>
              <div className="text-white font-bold text-sm mt-1">4 • 5 • 7 Chỗ</div>
            </div>
            <div className="p-3.5 bg-[#141519]/80 border border-[#27272A] rounded-sm">
              <div className="text-zinc-400 text-[11px] font-medium uppercase">Giờ Mở Cửa</div>
              <div className="text-white font-bold text-sm mt-1">07:30 - 18:30</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
