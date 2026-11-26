import React from "react";
import Image from "next/image";
import { Camera } from "lucide-react";

export default function Gallery() {
  return (
    <section
      id="thu-vien"
      className="w-full max-w-full overflow-hidden py-14 sm:py-24 bg-slate-50 dark:bg-[#090B10] border-b border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-slate-200 dark:border-slate-800 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-sky-600 dark:text-sky-400 mb-2 flex items-center gap-2">
              <Camera className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>THỰC TẾ THI CÔNG TẠI XƯỞNG</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight uppercase">
              HÌNH ẢNH HOÀN THIỆN DETAILING
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md font-normal leading-relaxed">
            Minh chứng trực quan về độ hoàn thiện bề mặt, độ sâu của màu sơn và độ sạch tinh tươm trong từng khoang nội thất sau khi bàn giao.
          </p>
        </div>

        {/* 5-Item Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[240px] sm:auto-rows-[280px]">
          {/* Item 1: Large Featured - Paint Correction */}
          <div className="md:col-span-2 lg:col-span-2 md:row-span-2 relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 group bg-slate-900 shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1200&q=80"
              alt="Đánh bóng hiệu chỉnh sơn xe hơi"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/45 to-transparent" />
            <div className="absolute top-4 left-4 px-2.5 py-1 bg-[#090B10]/90 border border-slate-700 text-xs font-semibold text-white uppercase rounded-md">
              Hiệu chỉnh sơn
            </div>
            <div className="absolute bottom-5 left-5 right-5">
              <span className="text-xs text-sky-400 font-bold block mb-1">
                Quy trình đánh bóng 3 bước
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                Hiệu Chỉnh Bề Mặt Sơn &amp; Xóa Vết Quầng Hologram
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 mt-1 line-clamp-2">
                Loại bỏ 95% vết xước mạng nhện, phục hồi độ trong và phản chiếu ánh sáng như gương cho lớp sơn bóng nguyên bản.
              </p>
            </div>
          </div>

          {/* Item 2: Wheels & Brakes Detailing */}
          <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 group bg-slate-900 shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80"
              alt="Vệ sinh mâm lazang và phanh đĩa"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/45 to-transparent" />
            <div className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#090B10]/90 border border-slate-700 text-[11px] font-semibold text-white uppercase rounded-md">
              Chăm sóc mâm xe
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-sm font-bold text-white leading-snug">
                Tẩy Mạt Sắt &amp; Dưỡng Lazang
              </h3>
              <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">
                Làm sạch sâu bụi phanh cháy khét.
              </p>
            </div>
          </div>

          {/* Item 3: Luxury Interior Leather Care */}
          <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 group bg-slate-900 shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80"
              alt="Dọn nội thất và dưỡng da ghế ô tô"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/45 to-transparent" />
            <div className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#090B10]/90 border border-slate-700 text-[11px] font-semibold text-white uppercase rounded-md">
              Chăm sóc da ghế
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-sm font-bold text-white leading-snug">
                Phục Hồi &amp; Dưỡng Da Ghế
              </h3>
              <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">
                Làm mềm và chống nứt da cao cấp.
              </p>
            </div>
          </div>

          {/* Item 4: Snow Foam Detail Wash */}
          <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 group bg-slate-900 shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1552930294-6b595f4c2974?auto=format&fit=crop&w=800&q=80"
              alt="Rửa xe bọt tuyết công nghệ cao"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/45 to-transparent" />
            <div className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#090B10]/90 border border-slate-700 text-[11px] font-semibold text-white uppercase rounded-md">
              Rửa bọt tuyết
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-sm font-bold text-white leading-snug">
                Rửa Chi Tiết Bọt Tuyết
              </h3>
              <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">
                Hóa chất pH trung tính bảo vệ lớp sơn.
              </p>
            </div>
          </div>

          {/* Item 5: Ceramic Hydrophobic Coating */}
          <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 group bg-slate-900 shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80"
              alt="Phủ Ceramic bảo vệ sơn xe ô tô"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/45 to-transparent" />
            <div className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#090B10]/90 border border-slate-700 text-[11px] font-semibold text-white uppercase rounded-md">
              Phủ Ceramic 9H
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-sm font-bold text-white leading-snug">
                Phủ Ceramic 9H E-SHIELD
              </h3>
              <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">
                Hiệu ứng lá sen và độ sâu bóng gương.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
