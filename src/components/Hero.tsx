import React from "react";
import {
  Phone,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28 overflow-hidden bg-[#090D16]">
      {/* Background Lighting Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[800px] h-[350px] sm:h-[450px] bg-gradient-to-tr from-sky-600/20 via-blue-700/15 to-transparent blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/10 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-sky-500/10 blur-[100px] pointer-events-none rounded-full" />

      {/* Cyber Grid Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-sky-500/30 text-sky-400 text-xs sm:text-sm font-semibold shadow-lg shadow-sky-500/10 backdrop-blur-md mb-6 animate-float">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>TRUNG TÂM CHĂM SÓC XE CHUYÊN NGHIỆP PHÚC YÊN</span>
            <span className="hidden sm:inline text-slate-500">•</span>
            <span className="hidden sm:inline text-slate-300 font-normal">
              Chuẩn Quy Trình Detailing
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-[1.15] mb-6">
            CHĂM XE TOÀN DIỆN <br className="hidden sm:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-300">
              CHUẨN DETAILING
            </span>
          </h1>

          {/* Subtitle / Description */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8 font-normal">
            HC Auto Detailing tự hào là địa chỉ chăm sóc ô tô uy tín hàng đầu tại
            Phúc Yên. Ứng dụng quy trình thi công tỉ mỉ và{" "}
            <span className="text-white font-semibold underline decoration-sky-500 decoration-2 underline-offset-4">
              100% hóa chất chính hãng
            </span>{" "}
            nhập khẩu từ{" "}
            <strong className="text-sky-400 font-semibold">
              Koch-Chemie (Đức)
            </strong>
            ,{" "}
            <strong className="text-sky-400 font-semibold">E-SHIELD</strong> và{" "}
            <strong className="text-sky-400 font-semibold">HG Chemical</strong>.
            Tôn vinh vẻ đẹp nguyên bản và bảo vệ xế yêu toàn diện.
          </p>

          {/* Main Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-12">
            <a
              href="tel:0869105786"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-base text-white bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-blue-500 shadow-xl shadow-sky-500/30 hover:shadow-sky-500/50 transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
            >
              <Phone className="w-5 h-5 animate-pulse" />
              <span>Gọi Hotline: 0869 105 786</span>
            </a>

            <div className="w-full sm:w-auto flex items-center gap-3">
              <a
                href="https://zalo.me/0869105786"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-base text-sky-300 bg-slate-900/90 hover:bg-slate-800 border border-sky-500/40 hover:border-sky-400 transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-black/40"
              >
                <MessageSquare className="w-5 h-5 text-sky-400" />
                <span>Nhắn Tin Zalo</span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61578371908119"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-base text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-black/40"
              >
                <span>Fanpage</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Key Trust Badges Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-6 border-t border-slate-800/80">
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 text-left">
              <div className="flex items-center gap-2 text-sky-400 font-bold text-lg mb-1">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <span>100% Chính Hãng</span>
              </div>
              <p className="text-xs text-slate-400">
                Koch-Chemie (Đức), E-Shield, HG Chemical
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 text-left">
              <div className="flex items-center gap-2 text-sky-400 font-bold text-lg mb-1">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>5 Bước Chuẩn</span>
              </div>
              <p className="text-xs text-slate-400">
                Quy trình soi đèn kiểm tra khắt khe
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 text-left">
              <div className="flex items-center gap-2 text-sky-400 font-bold text-lg mb-1">
                <Sparkles className="w-5 h-5 shrink-0" />
                <span>Đủ Dòng Xe</span>
              </div>
              <p className="text-xs text-slate-400">
                Xe nhỏ 4 chỗ • Xe vừa 5 chỗ • Xe lớn 7 chỗ
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 text-left">
              <div className="flex items-center gap-2 text-sky-400 font-bold text-lg mb-1">
                <Clock className="w-5 h-5 shrink-0" />
                <span>07:30 - 18:30</span>
              </div>
              <p className="text-xs text-slate-400">
                Mở cửa phục vụ tất cả các ngày
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
