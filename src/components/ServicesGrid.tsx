"use client";

import React, { useState } from "react";
import { Check, MessageSquare, Info, Car, Shield, Sparkles } from "lucide-react";

export default function ServicesGrid() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const categories = [
    {
      id: "ngoai-that",
      name: "Chăm Sóc & Tẩy Rửa Ngoại Thất",
      label: "Nhóm Dịch Vụ 01",
      icon: Sparkles,
      desc: "Làm sạch sâu từng khe kẽ, loại bỏ hoàn toàn các tạp chất bám dính mà rửa xe thông thường không thể xử lý.",
      services: [
        {
          name: "Rửa xe chi tiết",
          scope: "Rửa chi tiết hốc bánh, khe kẽ, nẹp kính, logo và gầm xe bằng cọ lông mềm chuyên dụng.",
        },
        {
          name: "Rửa xe chuyên sâu",
          scope: "Quy trình rửa đa bước kết hợp dưỡng bóng lốp, làm sạch ron cao su và dưỡng bề mặt sơn.",
        },
        {
          name: "Tẩy ố đèn pha",
          scope: "Xử lý triệt để lớp nhựa chóa đèn pha bị ố vàng, mờ đục do oxy hóa và nắng mưa.",
        },
        {
          name: "Tẩy bụi sơn (Full xe)",
          scope: "Dùng thanh đất sét Clay-bar cao cấp cùng dung dịch bôi trơn nhặt sạch bụi sơn, tàn sơn.",
        },
        {
          name: "Tẩy ố kính",
          scope: "Đánh bay vảy cá, cặn canxi nước mưa, ố mốc trên toàn bộ hệ thống kính lái và kính sườn.",
        },
        {
          name: "Tẩy lazang",
          scope: "Hòa tan mạt sắt, bụi má phanh cháy khét bám chặt trên mâm đúc hợp kim mà không ăn mòn sơn.",
        },
        {
          name: "Tẩy nhựa đường, côn trùng",
          scope: "Hóa chất chuyên dụng làm tan nhựa đường và xác côn trùng cứng đầu bám trên thân vỏ.",
        },
      ],
    },
    {
      id: "noi-that",
      name: "Nội Thất & Khoang Máy Chuyên Sâu",
      label: "Nhóm Dịch Vụ 02",
      icon: Car,
      desc: "Làm sạch vi khuẩn, nấm mốc, bảo dưỡng phục hồi vật liệu da cao cấp và bảo vệ khoang máy an toàn điện.",
      services: [
        {
          name: "Dọn khoang máy chi tiết",
          scope: "Vệ sinh khô bằng dung dịch cách điện chuyên dụng, thổi khô và phủ dưỡng bảo vệ ống cao su, giắc điện.",
        },
        {
          name: "Chống chuột khoang máy",
          scope: "Phun dung dịch chống chuột chuyên sâu, bọc bảo vệ các vị trí dây điện trọng yếu trong khoang máy.",
        },
        {
          name: "Dọn nội thất nhanh",
          scope: "Hút bụi sâu toàn bộ cabin, lau sạch bề mặt taplo, tapi cửa và lau bóng kính chắn gió.",
        },
        {
          name: "Dọn nội thất chuyên sâu",
          scope: "Giặt sấy thảm nỉ, giặt trần, vệ sinh sâu từng chi tiết khe gió điều hòa và dưỡng toàn bộ nhựa nội thất.",
        },
        {
          name: "Vệ sinh, dưỡng da ghế",
          scope: "Sử dụng tinh chất dưỡng da Koch-Chemie giúp phục hồi độ ẩm, làm mềm da và ngăn nứt nẻ mặt da.",
        },
        {
          name: "Xông ion khử khuẩn",
          scope: "Xông máy khử khuẩn công nghệ ion âm, tiêu diệt 99.9% nấm mốc và mùi hôi máy lạnh bên trong cabin.",
        },
      ],
    },
    {
      id: "hieu-chinh",
      name: "Hiệu Chỉnh Sơn, Bảo Vệ & Nâng Cấp",
      label: "Nhóm Dịch Vụ 03",
      icon: Shield,
      desc: "Phục hồi độ bóng gương hoàn hảo, bảo vệ bề mặt sơn chống lại các tác nhân ngoại cảnh và nâng cấp trang bị xe.",
      services: [
        {
          name: "Đánh bóng 3 bước & Hiệu chỉnh bề mặt sơn",
          scope: "Cắt xước sâu, đánh bóng trung gian và hoàn thiện gương loại bỏ vết xước xoáy quầng hologram.",
        },
        {
          name: "Phủ Ceramic bảo vệ sơn",
          scope: "Phủ tinh thể gốm E-SHIELD 9H tạo độ cứng, chống tia UV, hạn chế ố axit và tăng độ bóng sâu.",
        },
        {
          name: "Dán PPF bảo vệ sơn & nội thất",
          scope: "Màng phim TPU tự phục hồi vết xước nhẹ, chống đá văng trầy xước nước sơn zin và màn hình taplo.",
        },
        {
          name: "Dán Film cách nhiệt chính hãng",
          scope: "Cách nhiệt ngăn cản 99% tia cực tím, chống chói mắt và giữ nhiệt độ cabin mát mẻ.",
        },
        {
          name: "Nâng cấp đồ chơi xe & Phụ tùng ô tô",
          scope: "Lắp đặt màn hình Android, camera 360, camera hành trình và phụ tùng cao cấp đồng bộ theo xe.",
        },
      ],
    },
  ];

  return (
    <section
      id="dich-vu"
      className="w-full max-w-full overflow-hidden py-14 sm:py-24 bg-slate-50 dark:bg-[#090B10] border-b border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-slate-200 dark:border-slate-800 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-sky-600 dark:text-sky-400 mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-600 dark:bg-sky-400"></span>
              <span>DANH MỤC DỊCH VỤ CHI TIẾT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight uppercase">
              DỊCH VỤ CHĂM SÓC XE CHUYÊN SÂU
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md font-normal leading-relaxed">
            Quy chuẩn chất lượng áp dụng thống nhất cho tất cả các phân khúc: Xe nhỏ (4 chỗ), Xe vừa (5 chỗ) và Xe lớn (7 chỗ).
          </p>
        </div>

        {/* 3 High-Contrast Category Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(idx)}
                className={`p-4 sm:p-5 rounded-xl text-left border transition-all duration-200 flex items-center justify-between cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-sky-600 to-blue-600 border-sky-400/60 text-white shadow-lg shadow-sky-500/25"
                    : "bg-white dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-600/70 hover:border-slate-300 dark:hover:border-slate-500 text-slate-900 dark:text-slate-100 shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-white/20 text-white border border-white/25"
                        : "bg-sky-50 dark:bg-slate-700/80 text-sky-600 dark:text-sky-400 border border-sky-100 dark:border-slate-600/60"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div
                      className={`text-xs font-semibold uppercase tracking-wide ${
                        isActive ? "text-sky-100" : "text-slate-500 dark:text-slate-300"
                      }`}
                    >
                      {cat.label}
                    </div>
                    <div
                      className={`text-sm sm:text-base font-bold mt-0.5 leading-snug ${
                        isActive ? "text-white" : "text-slate-900 dark:text-white"
                      }`}
                    >
                      {cat.name}
                    </div>
                  </div>
                </div>
                <div
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ml-2 ${
                    isActive
                      ? "bg-white shadow-sm shadow-white/60"
                      : "bg-slate-300 dark:bg-slate-600"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Category High-Contrast Container */}
        <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 rounded-xl overflow-hidden shadow-xl dark:shadow-2xl">
          {/* Table Header Info */}
          <div className="p-5 sm:p-7 bg-slate-100/90 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-sky-600 dark:text-sky-400 uppercase font-bold tracking-wide">
                {categories[activeTab].label}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-1">
                {categories[activeTab].name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-2xl font-normal leading-relaxed">
                {categories[activeTab].desc}
              </p>
            </div>

            <a
              href={`https://zalo.me/0869105786?text=Tôi%20muốn%20nhận%20báo%20giá%20dịch%20vụ%20${encodeURIComponent(
                categories[activeTab].name
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-bold text-xs sm:text-sm uppercase tracking-wide text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-md shadow-sky-500/20 transition-all shrink-0 whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Nhận báo giá qua Zalo</span>
            </a>
          </div>

          {/* Service Rows */}
          <div className="divide-y divide-slate-200 dark:divide-slate-700/70">
            {categories[activeTab].services.map((item, sIdx) => (
              <div
                key={sIdx}
                className="p-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 bg-white odd:bg-slate-50/70 hover:bg-sky-50/60 dark:bg-slate-800/40 dark:odd:bg-slate-800/60 dark:hover:bg-slate-800 border-l-4 border-l-transparent hover:border-l-sky-500 transition-all duration-200"
              >
                <div className="flex items-start gap-3 sm:gap-4 flex-1 min-w-0 max-w-2xl">
                  <div className="w-7 h-7 rounded-md bg-sky-50 dark:bg-sky-500/20 border border-sky-200 dark:border-sky-500/50 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0 mt-0.5">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                      {item.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {item.scope}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-start sm:justify-end shrink-0 pt-1 sm:pt-0 pl-10 sm:pl-0">
                  <div className="flex items-center gap-2 sm:flex-col sm:items-end sm:gap-1.5 flex-wrap">
                    <span className="text-[11px] font-medium uppercase text-slate-500 dark:text-slate-400">
                      Áp dụng:
                    </span>
                    <span className="bg-sky-50 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-500/40 text-sky-700 dark:text-sky-300 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                      4 • 5 • 7 Chỗ
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Table Bottom Notice */}
          <div className="p-4 sm:px-7 bg-slate-100/90 dark:bg-slate-900/95 border-t border-slate-200 dark:border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
              <Info className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
              <span>
                Áp dụng đầy đủ cho xe 4 chỗ, 5 chỗ, 7 chỗ. Báo giá chi tiết dựa trên kích thước và hiện trạng thực tế của xe.
              </span>
            </div>

            <a
              href="https://zalo.me/0869105786"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300 hover:underline font-bold text-xs sm:text-sm uppercase tracking-wide shrink-0 whitespace-nowrap"
            >
              Liên hệ Zalo: 0869 105 786 →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
