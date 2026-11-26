"use client";

import React from "react";
import {
  Sparkles,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  Car,
  Wrench,
  Shield,
  Layers,
  Info,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

export default function ServicesGrid() {
  const serviceCategories = [
    {
      id: "ngoai-that",
      title: "Chăm Sóc & Tẩy Rửa Ngoại Thất",
      tagline: "Sạch Sâu - Sáng Bóng - Không Trầy Xước",
      icon: Sparkles,
      iconColor: "text-sky-400",
      accentBorder: "group-hover:border-sky-500/50",
      accentBg: "from-sky-500/10 via-slate-900 to-slate-950",
      badgeText: "Gói Ngoại Thất",
      vehicleTarget: "Xe nhỏ 4 chỗ • Xe vừa 5 chỗ • Xe lớn 7 chỗ",
      summary:
        "Tẩy sạch triệt để mọi tạp chất cứng đầu trên bề mặt ngoại thất mà rửa thông thường không xử lý được, trả lại nước sơn láng mịn và kính trong suốt.",
      services: [
        {
          name: "Rửa xe chi tiết",
          desc: "Rửa tỉ mỉ từng hốc bánh, khe cửa, viền chữ bằng cọ chuyên dụng.",
        },
        {
          name: "Rửa xe chuyên sâu",
          desc: "Quy trình nhiều bước kết hợp tẩy ố nhẹ và xịt phủ bóng bảo vệ.",
        },
        {
          name: "Tẩy ố đèn pha",
          desc: "Phục hồi độ trong chóa đèn pha bị ố vàng, tăng khả năng chiếu sáng.",
        },
        {
          name: "Tẩy bụi sơn (Full xe)",
          desc: "Dùng đất sét chuyên dụng (Clay bar) loại bỏ bụi sơn, tàn sơn bám dính.",
        },
        {
          name: "Tẩy ố kính",
          desc: "Tẩy sạch mốc kính, ố vảy cá, cặn canxi giúp kính lái trong suốt.",
        },
        {
          name: "Tẩy lazang",
          desc: "Đánh bay bụi phanh, mạt sắt và vết cháy ố trên mâm đúc xe.",
        },
        {
          name: "Tẩy nhựa đường, côn trùng",
          desc: "Hóa chất hòa tan nhựa đường bám thân xe an toàn tuyệt đối cho sơn.",
        },
      ],
      ctaText: "Tư Vấn & Báo Giá Ngoại Thất",
      ctaLink: "https://zalo.me/0869105786?text=Tôi%20muốn%20tư%20vấn%20gói%20Chăm%20sóc%20Ngoại%20thất",
    },
    {
      id: "noi-that",
      title: "Nội Thất & Khoang Máy Chuyên Sâu",
      tagline: "Khử Khuẩn - Dưỡng Da - Khoang Máy Như Mới",
      icon: Car,
      iconColor: "text-blue-400",
      accentBorder: "group-hover:border-blue-500/50",
      accentBg: "from-blue-500/10 via-slate-900 to-slate-950",
      badgeText: "Gói Nội Thất & Động Cơ",
      vehicleTarget: "Xe nhỏ 4 chỗ • Xe vừa 5 chỗ • Xe lớn 7 chỗ",
      summary:
        "Vệ sinh sạch sâu từng ngóc ngách, loại bỏ vi khuẩn nấm mốc, dưỡng ẩm ghế da và dọn khoang máy an toàn chống chuột cắn phá.",
      services: [
        {
          name: "Dọn khoang máy chi tiết",
          desc: "Vệ sinh an toàn bằng dung dịch chuyên dụng cách điện, dưỡng bóng nhựa & ống cao su.",
        },
        {
          name: "Chống chuột khoang máy",
          desc: "Phủ tinh dầu / dung dịch đuổi chuột chuyên sâu, bảo vệ hệ thống dây điện xe.",
        },
        {
          name: "Dọn nội thất nhanh",
          desc: "Hút bụi sâu, lau chùi taplo, tappi cửa và lau kính nội thất tiêu chuẩn.",
        },
        {
          name: "Dọn nội thất chuyên sâu",
          desc: "Tháo ghế (nếu cần), giặt thảm sàn, vệ sinh trần nỉ, dưỡng toàn bộ chi tiết da và nhựa.",
        },
        {
          name: "Vệ sinh, dưỡng da ghế",
          desc: "Dùng kem dưỡng Koch-Chemie phục hồi độ mềm mại đàn hồi và chống nứt nẻ ghế da.",
        },
        {
          name: "Xông ion khử khuẩn",
          desc: "Khử mùi hôi máy lạnh, mùi khói thuốc và diệt 99.9% vi khuẩn ẩm mốc trong cabin.",
        },
      ],
      ctaText: "Tư Vấn & Báo Giá Nội Thất",
      ctaLink: "https://zalo.me/0869105786?text=Tôi%20muốn%20tư%20vấn%20gói%20Nội%20thất%20và%20Khoang%20máy",
    },
    {
      id: "bao-ve",
      title: "Hiệu Chỉnh Sơn, Bảo Vệ & Nâng Cấp",
      tagline: "Đẳng Cấp - Bóng Sâu - Bền Đẹp Dài Lâu",
      icon: Shield,
      iconColor: "text-indigo-400",
      accentBorder: "group-hover:border-indigo-500/50",
      accentBg: "from-indigo-500/10 via-slate-900 to-slate-950",
      badgeText: "Gói Bảo Vệ Cao Cấp",
      vehicleTarget: "Xe nhỏ 4 chỗ • Xe vừa 5 chỗ • Xe lớn 7 chỗ",
      summary:
        "Tái tạo bề mặt sơn sáng bóng không tì vết, phủ lớp khiên bảo vệ Ceramic & dán màng PPF tự phục hồi, chống nóng tối đa bằng phim cách nhiệt.",
      services: [
        {
          name: "Đánh bóng 3 bước & Hiệu chỉnh bề mặt sơn",
          desc: "Xóa vết xước xoáy, vết quầng, hiệu chỉnh bề mặt đạt độ sâu bóng như gương.",
        },
        {
          name: "Phủ Ceramic bảo vệ sơn",
          desc: "Lớp phủ thủy tinh bảo vệ chống ố axit, chống tia cực tím và tạo hiệu ứng lá sen vượt trội.",
        },
        {
          name: "Dán PPF bảo vệ sơn & nội thất",
          desc: "Màng phim bảo vệ tự phục hồi vết xước nhẹ, chống đá văng trầy xước sơn zin.",
        },
        {
          name: "Dán Film cách nhiệt chính hãng",
          desc: "Ngăn chặn 99% tia UV, cách nhiệt chống nóng cabin, bảo vệ nội thất và sự riêng tư.",
        },
        {
          name: "Nâng cấp đồ chơi xe & Phụ tùng ô tô",
          desc: "Lắp đặt màn hình Android, camera hành trình, đèn tăng sáng và phụ kiện chuẩn theo xe.",
        },
      ],
      ctaText: "Tư Vấn & Báo Giá Nâng Cấp",
      ctaLink: "https://zalo.me/0869105786?text=Tôi%20muốn%20tư%20vấn%20gói%20Hiệu%20chỉnh%20sơn%20và%20Bảo%20vệ",
    },
  ];

  return (
    <section id="dich-vu" className="relative py-16 sm:py-24 bg-[#090D16]">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-sky-600/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Hệ Thống Dịch Vụ Chuẩn Hóa</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">
            DANH MỤC DỊCH VỤ CHI TIẾT
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Mỗi hạng mục tại HC Auto Detailing đều tuân thủ quy trình kiểm soát chất lượng nghiêm ngặt.
            Tất cả hóa chất đều được kiểm định an toàn và phù hợp cho từng kết cấu vật liệu.
          </p>
        </div>

        {/* 3 Dedicated Columns / Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {serviceCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className={`group relative rounded-2xl bg-gradient-to-b ${cat.accentBg} p-6 sm:p-8 border border-slate-800 ${cat.accentBorder} transition-all duration-300 hover:-translate-y-1.5 shadow-2xl shadow-black/60 flex flex-col justify-between`}
              >
                {/* Top Header of Card */}
                <div>
                  {/* Category Badge & Icon */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-800/90 text-sky-300 border border-slate-700 uppercase tracking-wider">
                      {cat.badgeText}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center text-sky-400 group-hover:scale-110 group-hover:text-white group-hover:bg-sky-500 transition-all duration-300 shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-sky-300 transition-colors leading-snug">
                    {cat.title}
                  </h3>
                  <div className="text-xs font-semibold text-sky-400 mt-1 mb-3">
                    {cat.tagline}
                  </div>

                  {/* Target Vehicle Segment */}
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60 mb-5">
                    <Car className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="text-xs font-medium text-slate-300">
                      Phục vụ:{" "}
                      <strong className="text-white font-semibold">
                        {cat.vehicleTarget}
                      </strong>
                    </span>
                  </div>

                  {/* Short Summary */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {cat.summary}
                  </p>

                  {/* Service Items List */}
                  <div className="space-y-3 pt-3 border-t border-slate-800/90">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Các Hạng Mục Thi Công:
                    </div>
                    {cat.services.map((item, itemIdx) => (
                      <div
                        key={itemIdx}
                        className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-800/40 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-bold text-slate-100">
                            {item.name}
                          </h4>
                          <p className="text-xs text-slate-400 leading-normal mt-0.5">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Button */}
                <div className="pt-6 mt-6 border-t border-slate-800/90">
                  <a
                    href={cat.ctaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-sky-500/20 via-blue-600/20 to-sky-500/20 hover:from-sky-500 hover:to-blue-600 border border-sky-500/40 hover:border-transparent text-sky-300 hover:text-white font-bold text-sm shadow-lg shadow-black/30 hover:shadow-sky-500/25 transition-all duration-300 active:scale-[0.98]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{cat.ctaText}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-75" />
                  </a>
                  <div className="mt-2 text-center">
                    <span className="text-[11px] text-slate-400">
                      Báo giá minh bạch theo đúng dòng xe của bạn
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Elegant Note Bar Below 3 Columns */}
        <div className="mt-10 sm:mt-12 rounded-xl bg-gradient-to-r from-slate-900 via-slate-800/90 to-slate-900 border border-slate-700/80 p-4 sm:p-5 shadow-xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
                <Info className="w-5 h-5" />
              </div>
              <p className="text-xs sm:text-sm text-slate-200">
                <strong className="text-white font-bold">
                  Áp dụng đầy đủ cho các dòng xe:
                </strong>{" "}
                Xe nhỏ (4 chỗ) • Xe vừa (5 chỗ) • Xe lớn (7 chỗ) — Liên hệ trực
                tiếp để nhận tư vấn gói phù hợp nhất cho dòng xe của bạn.
              </p>
            </div>
            <a
              href="tel:0869105786"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500 text-white font-bold text-xs uppercase tracking-wider hover:bg-sky-400 shrink-0 transition-colors shadow-md"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Gọi 0869 105 786</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
