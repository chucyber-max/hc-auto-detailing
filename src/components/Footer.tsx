import React from "react";
import {
  Shield,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUp,
  Award,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#070A12] border-t border-slate-800 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Intro (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/20">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-black text-white tracking-wider">
                  HC AUTO DETAILING
                </span>
                <span className="block text-xs font-semibold text-sky-400">
                  Chăm Xe Toàn Diện - Chuẩn Detailing
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Trung tâm chăm sóc và làm đẹp xe ô tô chuyên nghiệp tại Phúc Yên, Phú Thọ. Cam kết sử dụng 100% dung dịch và vật tư chính hãng từ các thương hiệu hàng đầu thế giới: Koch-Chemie (Đức), E-SHIELD, HG Chemical.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-slate-800/80 text-sky-400 border border-slate-700/80">
                Koch-Chemie (Đức)
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800/80 text-sky-400 border border-slate-700/80">
                E-SHIELD
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800/80 text-sky-400 border border-slate-700/80">
                HG Chemical
              </span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Liên Kết Nhanh
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a
                  href="#dich-vu"
                  className="hover:text-sky-400 transition-colors inline-block py-0.5"
                >
                  • Danh Mục Dịch Vụ
                </a>
              </li>
              <li>
                <a
                  href="#doi-tac"
                  className="hover:text-sky-400 transition-colors inline-block py-0.5"
                >
                  • Đối Tác Hóa Chất Chính Hãng
                </a>
              </li>
              <li>
                <a
                  href="#quy-trinh"
                  className="hover:text-sky-400 transition-colors inline-block py-0.5"
                >
                  • Quy Trình 5 Bước Chuẩn
                </a>
              </li>
              <li>
                <a
                  href="#cam-ket"
                  className="hover:text-sky-400 transition-colors inline-block py-0.5"
                >
                  • 4 Cam Kết Vàng Về Chất Lượng
                </a>
              </li>
              <li>
                <a
                  href="#lien-he"
                  className="hover:text-sky-400 transition-colors inline-block py-0.5"
                >
                  • Địa Chỉ & Bản Đồ Chỉ Đường
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Thông Tin Liên Hệ
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">
                  Đầu đường đôi, Chu Văn An, Tổ 1, Phường Phúc Yên, tỉnh Phú Thọ
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href="tel:0869105786"
                  className="font-bold text-white hover:text-sky-400 transition-colors"
                >
                  0869 105 786 (Zalo / Hotline)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href="mailto:hcauto2025@gmail.com"
                  className="text-slate-300 hover:text-sky-400 transition-colors"
                >
                  hcauto2025@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-slate-300">
                  07:30 - 18:30 (Tất cả các ngày trong tuần)
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-left">
          <div>
            © 2025 - 2026 <strong className="text-slate-200">HC Auto Detailing</strong>. All rights reserved. Chăm Xe Toàn Diện - Chuẩn Detailing.
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/profile.php?id=61578371908119"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors flex items-center gap-1"
            >
              <span>Fanpage Facebook</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-slate-700">•</span>
            <a
              href="https://zalo.me/0869105786"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors"
            >
              Zalo OA: 0869 105 786
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
