import React from "react";
import {
  ClipboardCheck,
  Droplets,
  Wrench,
  SearchCheck,
  CheckCheck,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";

export default function DetailingProcess() {
  const steps = [
    {
      step: "01",
      title: "Tiếp Nhận & Kiểm Tra Tình Trạng Xe",
      desc: "Kiểm tra toàn diện tình trạng bề mặt sơn, kính, khoang máy và nội thất dưới ánh sáng tự nhiên và thiết bị đo. Ghi nhận tình trạng trầy xước, ố bẩn và tư vấn giải pháp tối ưu cho khách hàng.",
      icon: ClipboardCheck,
      highlight: "Tư vấn minh bạch & chính xác",
    },
    {
      step: "02",
      title: "Rửa Sơ & Tẩy Tạp Chất Bề Mặt",
      desc: "Rửa xe không chạm bằng dung dịch Koch-Chemie, xịt rửa gầm và hốc bánh. Sử dụng thanh đất sét (clay bar) kết hợp dung dịch chuyên dụng tẩy sạch bụi sơn, nhựa đường, mạt sắt và ố kính.",
      icon: Droplets,
      highlight: "Loại bỏ 100% tạp chất bám dính",
    },
    {
      step: "03",
      title: "Thi Công Chi Tiết Từng Hạng Mục",
      desc: "Thực hiện tỉ mỉ theo từng gói dịch vụ: Dọn khoang máy an toàn che chắn IC, giặt hút và dưỡng da nội thất bằng dung dịch pH trung tính, hoặc hiệu chỉnh đánh bóng sơn 3 bước.",
      icon: Wrench,
      highlight: "Kỹ thuật viên lành nghề tỉ mỉ",
    },
    {
      step: "04",
      title: "Kiểm Tra Chất Lượng (QC) Dưới Đèn Chuyên Dụng",
      desc: "Rọi đèn kiểm tra xước (Scangrip) chuyên dụng kiểm tra mọi góc cạnh. Đảm bảo bề mặt sơn đạt độ phẳng gương, không còn vết quầng mạng nhện, khoang xe sạch khuẩn và thơm mát.",
      icon: SearchCheck,
      highlight: "Soi đèn kỹ thuật không bỏ sót lỗi",
    },
    {
      step: "05",
      title: "Bàn Giao Xe & Hướng Dẫn Chăm Sóc",
      desc: "Bàn giao xe trong tình trạng bóng bẩy hoàn mỹ nhất. Hướng dẫn khách hàng chế độ bảo hành (Ceramic/PPF/Film), cung cấp mẹo tự chăm sóc xe tại nhà để giữ độ bền đẹp dài lâu.",
      icon: CheckCheck,
      highlight: "Đồng hành chăm sóc trọn đời",
    },
  ];

  return (
    <section id="quy-trinh" className="relative py-16 sm:py-24 bg-[#0C1220] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <CheckCheck className="w-3.5 h-3.5" />
            <span>Tiêu Chuẩn Thi Công Nghiêm Ngặt</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">
            QUY TRÌNH 5 BƯỚC CHUẨN DETAILING
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Không làm ẩu, không rút ngắn công đoạn. Mỗi chiếc xe đến với HC Auto đều được chăm chút theo chuỗi quy trình 5 bước kỹ thuật khép kín.
          </p>
        </div>

        {/* 5 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950 p-6 border border-slate-800 hover:border-sky-500/50 transition-all duration-300 hover:-translate-y-2 shadow-xl shadow-black/40 flex flex-col justify-between"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl font-black tracking-tighter text-slate-700 group-hover:text-sky-400/80 transition-colors">
                      {item.step}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-all shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors mb-2.5 leading-snug">
                    {item.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>

                {/* Highlight Tag */}
                <div className="pt-3 border-t border-slate-800/80 text-[11px] font-semibold text-sky-400">
                  ✓ {item.highlight}
                </div>
              </div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
            Mọi công đoạn đều được thực hiện trong phòng thi công tiêu chuẩn, kiểm soát bụi mịn, độ ẩm và nhiệt độ nghiêm ngặt để đảm bảo chất lượng phủ và dán đạt đỉnh cao.
          </p>
        </div>
      </div>
    </section>
  );
}
