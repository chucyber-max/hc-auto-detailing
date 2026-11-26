"use client";

import React, { useState } from "react";
import { MessageSquare } from "lucide-react";

export default function ServicesGrid() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const categories = [
    {
      id: "ngoai-that",
      number: "01.",
      name: "Chăm Sóc & Tẩy Rửa Ngoại Thất",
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
      number: "02.",
      name: "Nội Thất & Khoang Máy Chuyên Sâu",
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
      number: "03.",
      name: "Hiệu Chỉnh Sơn, Bảo Vệ & Nâng Cấp",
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
      className="w-full max-w-full overflow-hidden py-16 sm:py-24 bg-[#F8FAFC] text-zinc-900 border-y border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Editorial Catalog Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-sky-600 mb-2">
              CATALOG DỊCH VỤ KỸ THUẬT
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight uppercase">
              DỊCH VỤ CHĂM SÓC XE CHUYÊN SÂU
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 max-w-md font-normal leading-relaxed">
            Quy chuẩn thực hiện áp dụng đồng bộ cho các dòng xe 4 chỗ, 5 chỗ và 7 chỗ tại xưởng HC Auto Detailing.
          </p>
        </div>

        {/* Seamless Underline Tabs Bar */}
        <div className="border-b border-zinc-200 mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
            {categories.map((cat, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`text-left py-3.5 px-1 bg-transparent border-b-2 -mb-px transition-colors cursor-pointer flex items-baseline gap-2 text-sm sm:text-base ${
                    isActive
                      ? "border-sky-600 text-zinc-950 font-bold"
                      : "border-transparent text-zinc-500 hover:text-zinc-900 font-medium"
                  }`}
                >
                  <span className={isActive ? "text-sky-600 font-bold" : "text-zinc-400"}>
                    {cat.number}
                  </span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean White Catalog Card */}
        <div className="bg-white rounded-lg border border-zinc-200 shadow-sm overflow-hidden">
          {/* Category Summary Header */}
          <div className="p-5 sm:p-7 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-sky-600 mb-1">
                Nhóm {categories[activeTab].number.replace(".", "")}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-900">
                {categories[activeTab].name}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 mt-1 max-w-2xl leading-relaxed">
                {categories[activeTab].desc}
              </p>
            </div>

            <a
              href={`https://zalo.me/0869105786?text=Tôi%20muốn%20nhận%20báo%20giá%20dịch%20vụ%20${encodeURIComponent(
                categories[activeTab].name
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-sky-600 hover:bg-sky-700 text-white font-semibold px-5 py-2.5 text-sm transition-colors shrink-0 whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Nhận báo giá qua Zalo</span>
            </a>
          </div>

          {/* Service Rows */}
          <div className="divide-y divide-zinc-200">
            {categories[activeTab].services.map((item, sIdx) => (
              <div
                key={sIdx}
                className="p-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-6 hover:bg-zinc-50 transition-colors"
              >
                <div className="flex items-start gap-3 flex-1 min-w-0 max-w-2xl">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm sm:text-base font-bold text-zinc-900">
                      {item.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-600 mt-1 leading-relaxed">
                      {item.scope}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 pl-4.5 sm:pl-0 sm:text-right">
                  <span className="text-xs font-semibold text-zinc-700 tracking-wide whitespace-nowrap">
                    ÁP DỤNG: 4 Chỗ | 5 Chỗ | 7 Chỗ
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Catalog Footer Note */}
          <div className="p-4 sm:px-7 bg-zinc-50 border-t border-zinc-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm">
            <p className="text-zinc-600">
              Áp dụng đầy đủ cho xe nhỏ (4 chỗ), xe vừa (5 chỗ) và xe lớn (7 chỗ). Liên hệ trực tiếp để nhận tư vấn và báo giá theo hiện trạng xe.
            </p>
            <a
              href="https://zalo.me/0869105786"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 hover:text-sky-700 hover:underline font-semibold shrink-0 whitespace-nowrap"
            >
              Zalo tư vấn: 0869 105 786 →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
