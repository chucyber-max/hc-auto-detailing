import React from "react";
import { MapPin, Clock, Phone, Mail, Navigation, ExternalLink } from "lucide-react";
import { FacebookIcon } from "./BrandIcons";

export default function LocationMap() {
  const directionsUrl =
    "https://www.google.com/maps/search/?api=1&query=%C4%90%E1%BA%A7u+%C4%91%C6%B0%E1%BB%9Dng+%C4%91%C3%B4i%2C+Chu+V%C4%83n+An%2C+T%E1%BB%95+1%2C+Ph%C6%B0%E1%BB%9Dng+Ph%C3%BAc+Y%C3%AAn";

  const mapEmbedUrl =
    "https://maps.google.com/maps?q=%C4%90%E1%BA%A7u+%C4%91%C6%B0%E1%BB%9Dng+%C4%91%C3%B4i+Chu+V%C4%83n+An+Ph%C3%BAc+Y%C3%AAn&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <section id="lien-he" className="py-16 sm:py-24 bg-[#0A0A0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#27272A] gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-[#0284C7] mb-2 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>ĐỊA CHỈ STUDIO &amp; HƯỚNG DẪN ĐƯỜNG ĐI</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase">
              VỊ TRÍ &amp; LIÊN HỆ TRỰC TIẾP
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md font-normal leading-relaxed">
            Studio nằm ngay đầu đường đôi Chu Văn An, mặt đường thông thoáng rộng rãi, thuận tiện quay đầu và đỗ nhiều xe cùng lúc.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Details Column (5 cols) */}
          <div className="lg:col-span-5 bg-[#141519] border border-[#27272A] rounded-lg p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-xs text-[#0284C7] uppercase font-bold tracking-wide">
                  THÔNG TIN TIẾP NHẬN
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  HC Auto Detailing Studio
                </h3>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#27272A]">
                <div className="w-9 h-9 rounded-sm bg-[#0A0A0C] border border-[#27272A] flex items-center justify-center text-[#0284C7] shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-medium uppercase text-zinc-500">
                    Địa chỉ workshop
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-white mt-0.5 leading-snug">
                    Đầu đường đôi, Chu Văn An, Tổ 1, Phường Phúc Yên, tỉnh Phú Thọ
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#27272A]">
                <div className="w-9 h-9 rounded-sm bg-[#0A0A0C] border border-[#27272A] flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-medium uppercase text-zinc-500">
                    Giờ làm việc
                  </div>
                  <p className="text-sm sm:text-base font-bold text-emerald-400 mt-0.5">
                    07:30 - 18:30
                  </p>
                  <span className="text-xs text-zinc-400 block mt-0.5">
                    Tất cả các ngày trong tuần (Thứ Hai – Chủ Nhật)
                  </span>
                </div>
              </div>

              {/* Hotline / Zalo */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#27272A]">
                <div className="w-9 h-9 rounded-sm bg-[#0A0A0C] border border-[#27272A] flex items-center justify-center text-[#0284C7] shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-medium uppercase text-zinc-500">
                    Hotline &amp; Zalo
                  </div>
                  <a
                    href="tel:0869105786"
                    className="text-base sm:text-lg font-bold text-white hover:text-[#0284C7] transition-colors mt-0.5 block"
                  >
                    0869 105 786
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#27272A]">
                <div className="w-9 h-9 rounded-sm bg-[#0A0A0C] border border-[#27272A] flex items-center justify-center text-zinc-400 shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-medium uppercase text-zinc-500">
                    Thư điện tử
                  </div>
                  <a
                    href="mailto:hcauto2025@gmail.com"
                    className="text-xs sm:text-sm font-medium text-zinc-300 hover:text-white transition-colors mt-0.5 block"
                  >
                    hcauto2025@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="pt-6 mt-6 border-t border-[#27272A] flex flex-col sm:flex-row gap-2.5">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase tracking-wide transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Chỉ Đường Maps</span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61578371908119"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-[#0A0A0C] hover:bg-[#18191E] text-zinc-200 border border-[#27272A] font-bold text-xs uppercase tracking-wide transition-colors"
              >
                <FacebookIcon className="w-3.5 h-3.5 text-blue-400" />
                <span>Fanpage</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Map (7 cols) */}
          <div className="lg:col-span-7 bg-[#141519] border border-[#27272A] rounded-lg overflow-hidden flex flex-col">
            <div className="p-3.5 bg-[#18191E] border-b border-[#27272A] flex items-center justify-between text-xs font-medium">
              <span className="text-zinc-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Vị trí: Đầu đường đôi Chu Văn An, Phúc Yên</span>
              </span>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0284C7] hover:underline flex items-center gap-1 font-semibold"
              >
                <span>Mở bản đồ lớn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="relative w-full h-[360px] sm:h-[420px] lg:h-full min-h-[360px] bg-[#0A0A0C]">
              <iframe
                title="Bản đồ chỉ đường tới HC Auto Detailing Chu Văn An Phúc Yên"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[40%] contrast-125"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
