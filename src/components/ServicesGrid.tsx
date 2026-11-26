"use client";

import React, { useState } from "react";
import { Check, MessageSquare, Info, Car, Shield, Sparkles, Wrench } from "lucide-react";

export default function ServicesGrid() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const categories = [
    {
      id: "ngoai-that",
      name: "Chăm Sóc & Tẩy Rửa Ngoại Thất",
      code: "EXT-CARE",
      icon: Sparkles,
      desc: "Làm sạch sâu từng khe kẽ, loại bỏ hoàn toàn các tạp chất bám dính mà rửa xe thông thường không thể xử lý.",
      services: [
        {
          name: "Rửa xe chi tiết",
          scope: "Rửa chi tiết hốc bánh, khe kẽ, nẹp kính, logo và gầm xe bằng cọ lông mềm chuyên dụng.",
          time: "45 - 60 phút",
        },
        {
          name: "Rửa xe chuyên sâu",
          scope: "Quy trình rửa đa bước kết hợp dưỡng bóng lốp, làm sạch ron cao su và dưỡng bề mặt sơn.",
          time: "60 - 90 phút",
        },
        {
          name: "Tẩy ố đèn pha",
          scope: "Xử lý triệt để lớp nhựa chóa đèn pha bị ố vàng, mờ đục do oxy hóa và nắng mưa.",
          time: "45 - 60 phút",
        },
        {
          name: "Tẩy bụi sơn (Full xe)",
          scope: "Dùng thanh đất sét Clay-bar cao cấp cùng dung dịch bôi trơn nhặt sạch bụi sơn, tàn sơn.",
          time: "60 - 90 phút",
        },
        {
          name: "Tẩy ố kính",
          scope: "Đánh bay vảy cá, cặn canxi nước mưa, ố mốc trên toàn bộ hệ thống kính lái và kính sườn.",
          time: "60 - 90 phút",
        },
        {
          name: "Tẩy lazang",
          scope: "Hòa tan mạt sắt, bụi má phanh cháy khét bám chặt trên mâm đúc hợp kim mà không ăn mòn sơn.",
          time: "30 - 45 phút",
        },
        {
          name: "Tẩy nhựa đường, côn trùng",
          scope: "Hóa chất chuyên dụng làm tan nhựa đường và xác côn trùng cứng đầu bám trên thân vỏ.",
          time: "30 - 45 phút",
        },
      ],
    },
    {
      id: "noi-that",
      name: "Nội Thất & Khoang Máy Chuyên Sâu",
      code: "INT-BAY",
      icon: Car,
      desc: "Làm sạch vi khuẩn, nấm mốc, bảo dưỡng phục hồi vật liệu da cao cấp và bảo vệ khoang máy an toàn điện.",
      services: [
        {
          name: "Dọn khoang máy chi tiết",
          scope: "Vệ sinh khô bằng dung dịch cách điện chuyên dụng, thổi khô và phủ dưỡng bảo vệ ống cao su, giắc điện.",
          time: "90 - 120 phút",
        },
        {
          name: "Chống chuột khoang máy",
          scope: "Phun dung dịch chống chuột chuyên sâu, bọc bảo vệ các vị trí dây điện trọng yếu trong khoang máy.",
          time: "45 - 60 phút",
        },
        {
          name: "Dọn nội thất nhanh",
          scope: "Hút bụi sâu toàn bộ cabin, lau sạch bề mặt taplo, tapi cửa và lau bóng kính chắn gió.",
          time: "45 - 60 phút",
        },
        {
          name: "Dọn nội thất chuyên sâu",
          scope: "Giặt sấy thảm nỉ, giặt trần, vệ sinh sâu từng chi tiết khe gió điều hòa và dưỡng toàn bộ nhựa nội thất.",
          time: "3 - 5 giờ",
        },
        {
          name: "Vệ sinh, dưỡng da ghế",
          scope: "Sử dụng tinh chất dưỡng da Koch-Chemie giúp phục hồi độ ẩm, làm mềm da và ngăn nứt nẻ mặt da.",
          time: "60 - 90 phút",
        },
        {
          name: "Xông ion khử khuẩn",
          scope: "Xông máy khử khuẩn công nghệ ion âm, tiêu diệt 99.9% nấm mốc và mùi hôi máy lạnh bên trong cabin.",
          time: "30 phút",
        },
      ],
    },
    {
      id: "hieu-chinh",
      name: "Hiệu Chỉnh Sơn, Bảo Vệ & Nâng Cấp",
      code: "PROT-ADV",
      icon: Shield,
      desc: "Phục hồi độ bóng gương hoàn hảo, bảo vệ bề mặt sơn chống lại các tác nhân ngoại cảnh và nâng cấp trang bị xe.",
      services: [
        {
          name: "Đánh bóng 3 bước & Hiệu chỉnh bề mặt sơn",
          scope: "Cắt xước sâu, đánh bóng trung gian và hoàn thiện gương loại bỏ vết xước xoáy quầng hologram.",
          time: "6 - 10 giờ",
        },
        {
          name: "Phủ Ceramic bảo vệ sơn",
          scope: "Phủ tinh thể gốm E-SHIELD 9H tạo độ cứng, chống tia UV, hạn chế ố axit và tăng độ bóng sâu.",
          time: "1 - 2 ngày",
        },
        {
          name: "Dán PPF bảo vệ sơn & nội thất",
          scope: "Màng phim TPU tự phục hồi vết xước nhẹ, chống đá văng trầy xước nước sơn zin và màn hình taplo.",
          time: "1 - 3 ngày",
        },
        {
          name: "Dán Film cách nhiệt chính hãng",
          scope: "Cách nhiệt ngăn cản 99% tia cực tím, chống chói mắt và giữ nhiệt độ cabin mát mẻ.",
          time: "2 - 3 giờ",
        },
        {
          name: "Nâng cấp đồ chơi xe & Phụ tùng ô tô",
          scope: "Lắp đặt màn hình Android, camera 360, camera hành trình và phụ tùng cao cấp đồng bộ theo xe.",
          time: "Tùy hạng mục",
        },
      ],
    },
  ];

  return (
    <section id="dich-vu" className="py-16 sm:py-24 bg-[#0E0E12] border-b border-[#27272A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#27272A] gap-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#0284C7] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0284C7]"></span>
              BẢNG DANH MỤC THI CÔNG KỸ THUẬT
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
              DỊCH VỤ CHĂM SÓC XE CHUYÊN SÂU
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md font-normal leading-relaxed">
            Quy chuẩn kỹ thuật áp dụng thống nhất cho tất cả các phân khúc: Xe nhỏ (4 chỗ), Xe vừa (5 chỗ) và Xe lớn (7 chỗ).
          </p>
        </div>

        {/* Category Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(idx)}
                className={`p-4 rounded-lg text-left border transition-all duration-200 flex items-center justify-between ${
                  isActive
                    ? "bg-[#18191E] border-[#0284C7] text-white"
                    : "bg-[#141519] border-[#27272A] text-zinc-400 hover:text-white hover:border-zinc-700"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-sm flex items-center justify-center ${
                      isActive ? "bg-[#0284C7] text-white" : "bg-[#0A0A0C] text-zinc-400"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-zinc-500 uppercase">{cat.code}</div>
                    <div className="text-sm font-bold text-white mt-0.5">{cat.name}</div>
                  </div>
                </div>
                <div
                  className={`w-2 h-2 rounded-full ${
                    isActive ? "bg-[#0284C7]" : "bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Category Technical Table */}
        <div className="bg-[#141519] border border-[#27272A] rounded-lg overflow-hidden shadow-xl">
          {/* Table Header Info */}
          <div className="p-5 bg-[#18191E] border-b border-[#27272A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-[#0284C7] uppercase font-bold tracking-wider">
                NHÓM: {categories[activeTab].code}
              </span>
              <h3 className="text-lg font-bold text-white mt-0.5">
                {categories[activeTab].name}
              </h3>
              <p className="text-xs text-zinc-400 mt-1 max-w-2xl font-normal">
                {categories[activeTab].desc}
              </p>
            </div>

            <a
              href={`https://zalo.me/0869105786?text=Tôi%20muốn%20nhận%20báo%20giá%20dịch%20vụ%20${encodeURIComponent(
                categories[activeTab].name
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm font-bold text-xs uppercase tracking-wider text-white bg-[#0284C7] hover:bg-[#0369A1] transition-colors shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Nhận báo giá qua Zalo</span>
            </a>
          </div>

          {/* Technical Rows */}
          <div className="divide-y divide-[#27272A]">
            {categories[activeTab].services.map((item, sIdx) => (
              <div
                key={sIdx}
                className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#18191E]/60 transition-colors"
              >
                <div className="flex items-start gap-3.5 max-w-2xl">
                  <div className="w-6 h-6 rounded-sm bg-[#0A0A0C] border border-[#27272A] flex items-center justify-center text-[#0284C7] shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.name}</h4>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      {item.scope}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#27272A]/60">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">
                      Thời gian dự kiến
                    </span>
                    <span className="text-xs font-mono text-zinc-300 font-semibold">
                      {item.time}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">
                      Áp dụng dòng xe
                    </span>
                    <span className="text-xs font-mono text-[#0284C7] font-bold">
                      4 • 5 • 7 Chỗ
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Table Bottom Notice */}
          <div className="p-4 bg-[#0A0A0C] border-t border-[#27272A] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-zinc-400 font-mono">
              <Info className="w-4 h-4 text-[#0284C7] shrink-0" />
              <span>
                Áp dụng đầy đủ cho xe 4 chỗ, 5 chỗ, 7 chỗ. Báo giá chi tiết dựa trên kích thước và hiện trạng thực tế của xe.
              </span>
            </div>

            <a
              href="https://zalo.me/0869105786"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0284C7] hover:underline font-bold text-xs uppercase tracking-wider shrink-0"
            >
              Liên hệ trực tiếp Zalo: 0869 105 786 →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
