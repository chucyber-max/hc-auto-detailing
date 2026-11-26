import React from "react";
import Image from "next/image";

export default function DetailingProcess() {
  const steps = [
    {
      step: "01",
      title: "Tiếp Nhận & Kiểm Tra Xe",
      desc: "Đo độ dày lớp sơn bằng máy chuyên dụng, soi đèn kiểm tra các vết xước xoáy, ố nước và lập biên bản hiện trạng xe trước khi thi công.",
      image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80",
      tag: "INSPECTION",
    },
    {
      step: "02",
      title: "Rửa Bọt Tuyết & Tẩy Tạp Chất",
      desc: "Rửa không chạm bằng hóa chất Koch-Chemie. Dùng đất sét clay bar và dung dịch chuyên biệt tẩy sạch bụi sơn, nhựa đường và ố kính.",
      image: "https://images.unsplash.com/photo-1552930294-6b595f4c2974?auto=format&fit=crop&w=800&q=80",
      tag: "DECONTAMINATION",
    },
    {
      step: "03",
      title: "Vệ Sinh Nội Thất & Khoang Máy",
      desc: "Vệ sinh hơi nước nóng khử khuẩn, giặt hút thảm sàn, dưỡng da ghế bằng tinh chất tự nhiên và dọn khoang máy an toàn bằng dung dịch cách điện.",
      image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80",
      tag: "DEEP CLEANING",
    },
    {
      step: "04",
      title: "Đánh Bóng Sơn & Phủ Ceramic",
      desc: "Hiệu chỉnh bề mặt sơn 3 bước xóa triệt để vết xước mạng nhện, sau đó phủ lớp Ceramic E-SHIELD 9H tạo độ bóng sâu và hiệu ứng lá sen kháng nước.",
      image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80",
      tag: "PAINT CORRECTION",
    },
    {
      step: "05",
      title: "Kiểm Tra QC Dưới Đèn & Bàn Giao",
      desc: "Rọi đèn kiểm tra xước Scangrip từng milimet bề mặt, vệ sinh hoàn thiện lần cuối, xuất phiếu bảo hành chính hãng và bàn giao xe cho khách hàng.",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
      tag: "FINAL HANDOVER",
    },
  ];

  return (
    <section id="quy-trinh" className="py-16 sm:py-24 bg-[#0A0A0C] border-b border-[#27272A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Technical Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#27272A] gap-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#0284C7] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0284C7]"></span>
              TIÊU CHUẨN THI CÔNG WORKSHOP
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
              QUY TRÌNH 5 BƯỚC CHUẨN DETAILING
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md font-normal leading-relaxed">
            Mỗi xe được thực hiện theo chu trình khép kín, đảm bảo thời gian thi công chuẩn xác và chất lượng hoàn hảo từng chi tiết nhỏ.
          </p>
        </div>

        {/* 5 Cards Grid with Real Process Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#141519] border border-[#27272A] rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#0284C7] transition-all duration-300 group"
            >
              <div>
                {/* Real Image of step */}
                <div className="relative aspect-[16/11] w-full bg-zinc-900 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 20vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141519] via-[#141519]/30 to-transparent" />
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#0A0A0C]/90 border border-[#27272A] text-[10px] font-mono text-zinc-300 uppercase tracking-wider rounded-sm">
                    {item.tag}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5">
                  <div className="text-2xl font-black font-mono text-[#0284C7] mb-2">
                    {item.step}
                  </div>
                  <h3 className="text-sm font-bold text-white mb-2 leading-snug group-hover:text-[#38BDF8] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              </div>

              <div className="px-4 py-2.5 bg-[#0E0E12] border-t border-[#27272A] text-[11px] font-mono text-zinc-400">
                Giai đoạn {idx + 1}/5
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
