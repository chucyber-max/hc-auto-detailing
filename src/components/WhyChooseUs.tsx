import React from "react";
import { ShieldCheck, UserCheck, Layers, Award, CheckCircle } from "lucide-react";

export default function WhyChooseUs() {
  const commitments = [
    {
      icon: ShieldCheck,
      code: "COM-01",
      title: "100% Hóa Chất Nhập Khẩu Chính Hãng",
      desc: "Cam kết chỉ sử dụng hóa chất tiêu chuẩn từ Koch-Chemie (Đức), E-SHIELD và HG Chemical. Tuyệt đối không pha loãng, không sử dụng hóa chất tẩy rửa công nghiệp làm ố sơn, gỉ sét linh kiện.",
      stat: "100%",
      statLabel: "CHÍNH HÃNG CHÂU ÂU",
    },
    {
      icon: UserCheck,
      code: "COM-02",
      title: "Kỹ Thuật Viên Đào Tạo Chuẩn Detailing",
      desc: "Thợ thi công được đào tạo bài bản về cấu trúc sơn, công nghệ đánh bóng xóa xước và am hiểu các loại da nội thất. Tỉ mỉ từ từng hốc bánh xe, gioăng cao su đến từng đường chỉ ghế.",
      stat: "PRO",
      statLabel: "CHUYÊN NGHIỆP TẬN TÂM",
    },
    {
      icon: Layers,
      code: "COM-03",
      title: "Quy Trình Riêng Biệt Từng Dòng Xe",
      desc: "Tối ưu phương án và hóa chất chuyên biệt phù hợp cho từng phân khúc: Xe nhỏ 4 chỗ, Sedan/CUV 5 chỗ và SUV/MPV 7 chỗ. Thời gian thi công minh bạch, không phát sinh chi phí.",
      stat: "4 • 5 • 7",
      statLabel: "CHỖ NGỒI LINH HOẠT",
    },
    {
      icon: Award,
      code: "COM-04",
      title: "Bảo Hành & Đồng Hành Dài Lâu",
      desc: "Chính sách bảo hành rõ ràng bằng văn bản cho các dịch vụ phủ Ceramic, dán PPF và dán phim cách nhiệt. Hỗ trợ kiểm tra, dưỡng lại định kỳ miễn phí cho khách hàng thân thiết.",
      stat: "WARRANTY",
      statLabel: "CAM KẾT RÕ RÀNG",
    },
  ];

  return (
    <section id="cam-ket" className="py-16 sm:py-24 bg-[#0E0E12] border-b border-[#27272A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#27272A] gap-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#0284C7] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0284C7]"></span>
              UY TÍN & TRÁCH NHIỆM NGHỀ NGHIỆP
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
              TẠI SAO CHỌN HC AUTO DETAILING?
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md font-normal leading-relaxed">
            Chúng tôi coi mỗi chiếc xe như một tác phẩm nghệ thuật cần được phục hồi và giữ gìn trọn vẹn giá trị theo thời gian.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {commitments.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#141519] border border-[#27272A] rounded-lg p-6 sm:p-7 hover:border-[#0284C7] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-sm bg-[#0A0A0C] border border-[#27272A] flex items-center justify-center text-[#0284C7]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <div className="text-base font-black font-mono text-white">
                        {item.stat}
                      </div>
                      <div className="text-[10px] font-mono uppercase text-zinc-500">
                        {item.statLabel}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs font-mono text-[#0284C7] uppercase font-bold mb-1">
                    {item.code}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#27272A] flex items-center gap-2 text-xs text-zinc-400 font-mono">
                  <CheckCircle className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                  <span>Cam kết chất lượng thi công tiêu chuẩn châu Âu</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
