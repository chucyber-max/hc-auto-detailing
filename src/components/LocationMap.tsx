import React from "react";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Navigation,
  ExternalLink,
} from "lucide-react";
import { FacebookIcon } from "./BrandIcons";

export default function LocationMap() {
  const directionsUrl =
    "https://www.google.com/maps/search/?api=1&query=%C4%90%E1%BA%A7u+%C4%91%C6%B0%E1%BB%9Dng+%C4%91%C3%B4i%2C+Chu+V%C4%83n+An%2C+T%E1%BB%95+1%2C+Ph%C6%B0%E1%BB%9Dng+Ph%C3%BAc+Y%C3%AAn";

  const mapEmbedUrl =
    "https://maps.google.com/maps?q=%C4%90%E1%BA%A7u+%C4%91%C6%B0%E1%BB%9Dng+%C4%91%C3%B4i+Chu+V%C4%83n+An+Ph%C3%BAc+Y%C3%AAn&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <section id="lien-he" className="relative py-16 sm:py-24 bg-[#0C1220] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Vị Trí Xưởng & Liên Hệ Trực Tiếp</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">
            ĐỊA CHỈ & HƯỚNG DẪN ĐƯỜNG ĐI
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            HC Auto Detailing tọa lạc tại vị trí đắc địa ngay đầu đường đôi Chu Văn An, mặt đường rộng rãi, thuận tiện quay đầu và đỗ xe ô tô thoải mái.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
                <span>Thông Tin Trung Tâm</span>
              </h3>

              <div className="space-y-5">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Địa Chỉ Xưởng
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-white mt-0.5 leading-snug">
                      Đầu đường đôi, Chu Văn An, Tổ 1, Phường Phúc Yên, tỉnh Phú Thọ
                    </p>
                    <span className="text-xs text-sky-400 block mt-1">
                      (Vị trí rộng rãi, xe ô tô ra vào thuận tiện)
                    </span>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Giờ Mở Cửa Phục Vụ
                    </span>
                    <p className="text-sm sm:text-base font-bold text-emerald-300 mt-0.5">
                      07:30 - 18:30
                    </p>
                    <span className="text-xs text-slate-400 block mt-0.5">
                      Tất cả các ngày trong tuần (Thứ 2 - Chủ Nhật)
                    </span>
                  </div>
                </div>

                {/* Hotline / Zalo */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Hotline & Zalo
                    </span>
                    <a
                      href="tel:0869105786"
                      className="text-base sm:text-lg font-black text-white hover:text-sky-400 transition-colors mt-0.5 block"
                    >
                      0869 105 786
                    </a>
                    <span className="text-xs text-slate-400 block mt-0.5">
                      Hỗ trợ tư vấn và tiếp nhận giải đáp 24/7
                    </span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Hộp Thư Điện Tử
                    </span>
                    <a
                      href="mailto:hcauto2025@gmail.com"
                      className="text-sm font-semibold text-slate-200 hover:text-sky-400 transition-colors mt-0.5 block"
                    >
                      hcauto2025@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Links */}
            <div className="pt-6 mt-6 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-sky-500/20 transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>Chỉ Đường Google Maps</span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61578371908119"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 font-bold text-xs uppercase tracking-wider transition-all"
              >
                <FacebookIcon className="w-4 h-4 text-blue-400" />
                <span>Fanpage Facebook</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Maps Card (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden flex flex-col">
            <div className="p-4 bg-slate-950/80 border-b border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 animate-ping"></span>
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Bản Đồ Vị Trí: HC Auto Detailing Phúc Yên
                </span>
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-sky-400 hover:underline flex items-center gap-1 font-medium"
              >
                <span>Xem bản đồ lớn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="relative w-full h-[360px] sm:h-[420px] lg:h-full min-h-[360px] bg-slate-950">
              <iframe
                title="Bản đồ HC Auto Detailing Chu Văn An Phúc Yên"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[25%] contrast-125"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
