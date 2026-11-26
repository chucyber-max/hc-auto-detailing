import React from "react";
import {
  ShieldCheck,
  UserCheck,
  Layers,
  Award,
  CheckCircle,
  PhoneCall,
  Sparkles,
} from "lucide-react";

export default function WhyChooseUs() {
  const commitments = [
    {
      icon: ShieldCheck,
      title: "Hóa Chất Nhập Khẩu An Toàn Tuyệt Đối",
      desc: "Cam kết 100% dung dịch từ các thương hiệu hàng đầu: Koch-Chemie (Đức), E-SHIELD và HG Chemical. Đảm bảo độ pH trung tính, an toàn tuyệt đối cho nước sơn zin, vật liệu nội thất da cao cấp và sức khỏe người ngồi trong xe.",
      stat: "100%",
      statLabel: "Chính Hãng Nhập Khẩu",
      borderGlow: "group-hover:border-sky-500/50",
      iconBg: "bg-sky-500/10 text-sky-400 group-hover:bg-sky-500 group-hover:text-white",
    },
    {
      icon: UserCheck,
      title: "Kỹ Thuật Viên Tỉ Mỉ Chuẩn Detailing",
      desc: "Đội ngũ kỹ thuật viên được đào tạo bài bản, am hiểu sâu về cấu trúc sơn và vật liệu xe hơi. Tỉ mỉ từ từng hốc bánh xe, kẽ gió điều hòa, đường chỉ may ghế da cho đến từng bước đánh bóng xóa xước.",
      stat: "Chuyên Sâu",
      statLabel: "Kỹ Thuật Viên Lành Nghề",
      borderGlow: "group-hover:border-blue-500/50",
      iconBg: "bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white",
    },
    {
      icon: Layers,
      title: "Đầy Đủ Gói Cho Xe 4 Chỗ, 5 Chỗ, 7 Chỗ",
      desc: "Thiết kế linh hoạt và tối ưu theo từng phân khúc xe: Xe nhỏ đô thị (4 chỗ), Sedan/CUV (5 chỗ) và SUV/MPV cỡ lớn (7 chỗ). Đảm bảo thời gian thi công hợp lý, không phát sinh chi phí vô lý.",
      stat: "Toàn Diện",
      statLabel: "Mọi Phân Khúc Xe",
      borderGlow: "group-hover:border-indigo-500/50",
      iconBg: "bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white",
    },
    {
      icon: Award,
      title: "Bảo Hành Dịch Vụ Rõ Ràng & Chu Đáo",
      desc: "Cung cấp cam kết chất lượng dịch vụ bằng văn bản hoặc phiếu bảo hành điện tử rõ ràng đối với các dịch vụ Ceramic, dán PPF và dán phim cách nhiệt. Khách hàng luôn được hỗ trợ tái kiểm tra định kỳ chu đáo.",
      stat: "Rõ Ràng",
      statLabel: "Cam Kết Chất Lượng",
      borderGlow: "group-hover:border-teal-500/50",
      iconBg: "bg-teal-500/10 text-teal-400 group-hover:bg-teal-500 group-hover:text-white",
    },
  ];

  return (
    <section id="cam-ket" className="relative py-16 sm:py-24 bg-[#090D16]">
      {/* Background Accent */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-blue-600/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Niềm Tin & Trách Nhiệm</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">
            TẠI SAO CHỌN HC AUTO DETAILING?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Chúng tôi quan niệm mỗi chiếc xe là một tài sản quý giá và là niềm tự hào của chủ nhân.
            HC Auto Detailing cam kết đặt chất lượng và sự hài lòng của quý khách lên hàng đầu.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {commitments.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`group relative rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-950/90 p-7 sm:p-8 border border-slate-800 ${item.borderGlow} transition-all duration-300 hover:-translate-y-1.5 shadow-xl shadow-black/40 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-14 h-14 rounded-2xl ${item.iconBg} border border-slate-700/60 flex items-center justify-center transition-all duration-300 shadow-md`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="text-right">
                      <span className="text-xl sm:text-2xl font-black text-sky-400 block tracking-tight">
                        {item.stat}
                      </span>
                      <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                        {item.statLabel}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs text-sky-400 font-medium">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Cam kết đúng chuẩn kỹ thuật & thời gian giao nhận</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Call to Action */}
        <div className="mt-12 text-center">
          <a
            href="tel:0869105786"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-sky-500/50 text-white font-bold text-sm transition-all duration-200 shadow-lg"
          >
            <PhoneCall className="w-4 h-4 text-sky-400" />
            <span>Trải nghiệm dịch vụ khác biệt ngay hôm nay: 0869 105 786</span>
          </a>
        </div>
      </div>
    </section>
  );
}
