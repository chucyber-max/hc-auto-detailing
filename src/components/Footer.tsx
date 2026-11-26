import React from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full max-w-full overflow-hidden bg-slate-100 dark:bg-[#090B10] border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-12 pb-24 sm:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-slate-200 dark:border-slate-800">
          {/* Logo & Intro (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shrink-0">
                <Image
                  src="/logo.jpg"
                  alt="HC Auto Detailing Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white uppercase">
                  HC AUTO DETAILING
                </span>
                <span className="block text-xs font-medium text-sky-600 dark:text-sky-400">
                  Chăm Xe Toàn Diện - Chuẩn Detailing
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm font-normal">
              Trung tâm chăm sóc và phục hồi xe ô tô chuyên sâu tại Phúc Yên, Phú Thọ. Cam kết 100% hóa chất chính hãng Koch-Chemie (Đức), E-SHIELD và HG Chemical.
            </p>

            <div className="flex flex-wrap gap-2 text-xs font-medium">
              <span className="px-2.5 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-md">
                Koch-Chemie (Đức)
              </span>
              <span className="px-2.5 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-md">
                E-SHIELD
              </span>
              <span className="px-2.5 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-md">
                HG Chemical
              </span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">
              Danh Mục Điều Hướng
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <li>
                <a href="#dich-vu" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                  • Bảng Dịch Vụ Chi Tiết
                </a>
              </li>
              <li>
                <a href="#doi-tac" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                  • Đối Tác Hóa Chất Chính Hãng
                </a>
              </li>
              <li>
                <a href="#quy-trinh" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                  • Quy Trình 5 Bước Thi Công
                </a>
              </li>
              <li>
                <a href="#thu-vien" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                  • Thư Viện Hình Ảnh Thực Tế
                </a>
              </li>
              <li>
                <a href="#cam-ket" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                  • 4 Cam Kết Vàng Về Chất Lượng
                </a>
              </li>
              <li>
                <a href="#lien-he" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                  • Bản Đồ Chỉ Đường &amp; Liên Hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">
              Thông Tin Liên Hệ
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                <span className="text-slate-700 dark:text-slate-300">
                  Đầu đường đôi, Chu Văn An, Tổ 1, Phường Phúc Yên, tỉnh Phú Thọ
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                <a
                  href="tel:0869105786"
                  className="font-bold text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  0869 105 786 (Zalo / Hotline)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                <a
                  href="mailto:hcauto2025@gmail.com"
                  className="text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  hcauto2025@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="text-slate-700 dark:text-slate-300">
                  07:30 - 18:30 (Tất cả các ngày trong tuần)
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Rights */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div>
            © 2025 - 2026 HC Auto Detailing. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/profile.php?id=61578371908119"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-600 dark:hover:text-slate-200 transition-colors flex items-center gap-1"
            >
              <span>Facebook Fanpage</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <a
              href="https://zalo.me/0869105786"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-600 dark:hover:text-slate-200 transition-colors"
            >
              Zalo: 0869 105 786
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
