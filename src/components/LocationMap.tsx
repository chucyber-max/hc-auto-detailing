import React from "react";
import { MapPin, Clock, Phone, Mail, Navigation, ExternalLink } from "lucide-react";
import { FacebookIcon } from "./BrandIcons";

export default function LocationMap() {
  const directionsUrl = "https://maps.google.com/?q=21.243722,105.705239";

  const mapEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6060.667266371446!2d105.70523869169838!3d21.243722473719345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134fdac9242aca9%3A0x141a356b23343b3d!2sHC%20Auto%20Detailing!5e1!3m2!1svi!2s!4v1795681574012!5m2!1svi!2s";

  return (
    <section
      id="lien-he"
      className="w-full max-w-full overflow-hidden py-14 sm:py-24 bg-slate-50 dark:bg-[#090B10] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-slate-200 dark:border-slate-800 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-sky-600 dark:text-sky-400 mb-2 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>ĐỊA CHỈ XƯỞNG &amp; HƯỚNG DẪN ĐƯỜNG ĐI</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight uppercase">
              VỊ TRÍ &amp; LIÊN HỆ TRỰC TIẾP
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md font-normal leading-relaxed">
            Xưởng nằm ngay đầu đường đôi Chu Văn An, mặt đường thông thoáng rộng rãi, thuận tiện quay đầu và đỗ nhiều xe cùng lúc.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Details Column (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 rounded-xl p-6 sm:p-7 shadow-sm dark:shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-xs text-sky-600 dark:text-sky-400 uppercase font-bold tracking-wide">
                  THÔNG TIN TIẾP NHẬN
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                  HC Auto Detailing
                </h3>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-slate-200 dark:border-slate-700/80">
                <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-500/15 border border-sky-200 dark:border-sky-500/40 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-medium uppercase text-slate-500 dark:text-slate-400">
                    Địa chỉ xưởng
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mt-0.5 leading-snug">
                    Đầu đường đôi, Chu Văn An, Tổ 1, Phường Phúc Yên, tỉnh Phú Thọ
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-slate-200 dark:border-slate-700/80">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-medium uppercase text-slate-500 dark:text-slate-400">
                    Giờ làm việc
                  </div>
                  <p className="text-sm sm:text-base font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                    07:30 - 18:30
                  </p>
                  <span className="text-xs text-slate-600 dark:text-slate-300 block mt-0.5">
                    Tất cả các ngày trong tuần (Thứ Hai – Chủ Nhật)
                  </span>
                </div>
              </div>

              {/* Hotline / Zalo */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-slate-200 dark:border-slate-700/80">
                <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-500/15 border border-sky-200 dark:border-sky-500/40 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-medium uppercase text-slate-500 dark:text-slate-400">
                    Hotline &amp; Zalo
                  </div>
                  <a
                    href="tel:0869105786"
                    className="text-base sm:text-lg font-bold text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 transition-colors mt-0.5 block"
                  >
                    0869 105 786
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-slate-200 dark:border-slate-700/80">
                <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-medium uppercase text-slate-500 dark:text-slate-400">
                    Thư điện tử
                  </div>
                  <a
                    href="mailto:hcauto2025@gmail.com"
                    className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 transition-colors mt-0.5 block"
                  >
                    hcauto2025@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-700/80 flex flex-col sm:flex-row gap-2.5">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase tracking-wide transition-colors whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Mở Google Maps / Chỉ đường</span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61578371908119"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs uppercase tracking-wide transition-colors whitespace-nowrap"
              >
                <FacebookIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Fanpage</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Map (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 rounded-xl p-4 sm:p-5 shadow-sm dark:shadow-xl flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between text-xs font-medium pb-3 border-b border-slate-200 dark:border-slate-700/80">
              <span className="text-slate-700 dark:text-slate-200 flex items-center gap-2 font-semibold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                <span>Bản đồ: HC Auto Detailing • Chu Văn An, Phúc Yên</span>
              </span>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1 font-semibold whitespace-nowrap"
              >
                <span>Mở bản đồ lớn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="w-full max-w-full overflow-hidden">
              <iframe
                title="Bản đồ chỉ đường tới HC Auto Detailing Chu Văn An Phúc Yên"
                src={mapEmbedUrl}
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full max-w-full h-[300px] sm:h-[350px] md:h-[420px] rounded-xl border border-slate-200 dark:border-slate-700 block"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Tọa độ chính xác: 21.243722, 105.705239
              </span>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Chỉ đường ngay</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
