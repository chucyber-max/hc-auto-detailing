import React from "react";
import { Award, Shield, Droplets, CheckCircle } from "lucide-react";

export default function BrandStrip() {
  const brands = [
    {
      name: "KCx - Koch-Chemie",
      origin: "CHLB ĐỨC (Germany)",
      badge: "Hóa Chất Detailing Đẳng Cấp Thế Giới",
      desc: "Thương hiệu chăm sóc xe số 1 tại Đức được Mercedes-Benz, BMW, Porsche phê chuẩn. Mang lại hiệu quả làm sạch sâu, an toàn tuyệt đối cho bề mặt sơn và nội thất da cao cấp.",
      tags: ["Tiêu chuẩn Đức", "Phê chuẩn OEM", "An toàn sơn xe"],
      icon: Award,
      accent: "from-amber-400/20 via-sky-500/20 to-transparent",
      borderAccent: "border-sky-500/30 group-hover:border-sky-400",
    },
    {
      name: "E-SHIELD",
      origin: "CÔNG NGHỆ BẢO VỆ CAO CẤP",
      badge: "Công Nghệ Phủ & Bảo Vệ Sơn Tiên Tiến",
      desc: "Hệ thống dung dịch phủ Ceramic, màng bảo vệ PPF và bảo dưỡng bề mặt chuyên dụng. Kháng tia UV, chống bám nước hiệu ứng lá sen và gia tăng độ bóng sâu vượt trội.",
      tags: ["Kháng tia UV", "Hiệu ứng lá sen", "Bảo vệ bề mặt sơn"],
      icon: Shield,
      accent: "from-blue-500/20 via-indigo-500/20 to-transparent",
      borderAccent: "border-blue-500/30 group-hover:border-blue-400",
    },
    {
      name: "HG CHEMICAL",
      origin: "TIÊU CHUẨN DETAILING CHUYÊN DỤNG",
      badge: "Giải Pháp Tẩy Rửa & Dưỡng Chuyên Sâu",
      desc: "Dòng hóa chất chuyên biệt tẩy ố kính, tẩy lazang, tẩy nhựa đường và khử trùng nội thất. Công thức pH trung tính không ăn mòn kim loại, không làm ố ron cao su.",
      tags: ["pH Trung tính", "Không ăn mòn", "Khử khuẩn khoang xe"],
      icon: Droplets,
      accent: "from-cyan-500/20 via-teal-500/20 to-transparent",
      borderAccent: "border-cyan-500/30 group-hover:border-cyan-400",
    },
  ];

  return (
    <section id="doi-tac" className="relative py-14 sm:py-20 bg-[#0C1220] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Đối Tác Hóa Chất & Vật Tư Chính Hãng</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            CAM KẾT 100% VẬT TƯ & HÓA CHẤT UY TÍN
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Tại HC Auto Detailing, chúng tôi nói không với hóa chất trôi nổi hay xà phòng tẩy rửa thông thường.
            Mọi dịch vụ đều sử dụng hóa chất chuyên biệt đạt chứng nhận quốc tế.
          </p>
        </div>

        {/* 3 Brand Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {brands.map((brand, idx) => {
            const Icon = brand.icon;
            return (
              <div
                key={idx}
                className={`group relative rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-6 sm:p-7 border ${brand.borderAccent} transition-all duration-300 hover:-translate-y-1.5 shadow-xl shadow-black/40 hover:shadow-sky-500/10 flex flex-col justify-between`}
              >
                {/* Glow Accent Top */}
                <div
                  className={`absolute -top-px left-1/4 right-1/4 h-[2px] bg-gradient-to-r ${brand.accent}`}
                />

                <div>
                  {/* Top info */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-800 text-sky-400 border border-slate-700 uppercase tracking-wider">
                      {brand.origin}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-sky-400 group-hover:text-white group-hover:bg-sky-500 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Brand Name */}
                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-sky-300 transition-colors tracking-wide">
                    {brand.name}
                  </h3>
                  <div className="text-xs font-semibold text-slate-400 mt-1 mb-4 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                    <span>{brand.badge}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                    {brand.desc}
                  </p>
                </div>

                {/* Feature Tags */}
                <div className="pt-4 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-2">
                    {brand.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="inline-flex items-center gap-1 text-[11px] text-slate-300 bg-slate-800/60 px-2.5 py-1 rounded-md border border-slate-700/60"
                      >
                        <CheckCircle className="w-3 h-3 text-sky-400 shrink-0" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
