import React from "react";
import { ShieldCheck, UserCheck, Layers, Award, Check } from "lucide-react";

export default function WhyChooseUs() {
  const commitments = [
    {
      icon: ShieldCheck,
      code: "Cam Kết 01",
      title: "100% Hóa Chất Nhập Khẩu Chính Hãng",
      desc: "Cam kết chỉ sử dụng hóa chất tiêu chuẩn từ Koch-Chemie (Đức), E-SHIELD và HG Chemical. Tuyệt đối không pha loãng, không sử dụng hóa chất tẩy rửa công nghiệp làm ố sơn, gỉ sét linh kiện.",
      stat: "100% Chính hãng",
    },
    {
      icon: UserCheck,
      code: "Cam Kết 02",
      title: "Kỹ Thuật Viên Đào Tạo Chuẩn Detailing",
      desc: "Thợ thi công được đào tạo bài bản về cấu trúc sơn, công nghệ đánh bóng xóa xước và am hiểu các loại da nội thất. Tỉ mỉ từ từng hốc bánh xe, gioăng cao su đến từng đường chỉ ghế.",
      stat: "Chuyên sâu",
    },
    {
      icon: Layers,
      code: "Cam Kết 03",
      title: "Quy Trình Riêng Biệt Từng Dòng Xe",
      desc: "Tối ưu phương án và hóa chất chuyên biệt phù hợp cho từng phân khúc: Xe nhỏ 4 chỗ, Sedan/CUV 5 chỗ và SUV/MPV 7 chỗ. Minh bạch hạng mục thực hiện, không phát sinh chi phí.",
      stat: "4 • 5 • 7 Chỗ",
    },
    {
      icon: Award,
      code: "Cam Kết 04",
      title: "Bảo Hành & Đồng Hành Dài Lâu",
      desc: "Chính sách bảo hành rõ ràng bằng văn bản cho các dịch vụ phủ Ceramic, dán PPF và dán phim cách nhiệt. Hỗ trợ kiểm tra, dưỡng lại định kỳ miễn phí cho khách hàng thân thiết.",
      stat: "Bảo hành rõ ràng",
    },
  ];

  return (
    <section
      id="cam-ket"
      className="w-full max-w-full overflow-hidden py-16 sm:py-24 bg-white text-zinc-900 border-b border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-zinc-200 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-sky-600 mb-2">
              UY TÍN &amp; TRÁCH NHIỆM NGHỀ NGHIỆP
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight uppercase">
              TẠI SAO CHỌN HC AUTO DETAILING?
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 max-w-md font-normal leading-relaxed">
            Chúng tôi coi mỗi chiếc xe như một tài sản quý giá cần được phục hồi và giữ gìn trọn vẹn vẻ đẹp nguyên bản dài lâu.
          </p>
        </div>

        {/* 4 Clean Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {commitments.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#F8FAFC] border border-zinc-200 rounded-lg p-6 sm:p-7 hover:border-zinc-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-sky-600 shrink-0" />
                      <span className="text-xs text-sky-600 uppercase font-bold tracking-wide">
                        {item.code}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-zinc-700">
                      {item.stat}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-zinc-900 mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-200 flex items-center gap-2 text-xs text-zinc-700 font-medium">
                  <Check className="w-3.5 h-3.5 text-sky-600 shrink-0" />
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
