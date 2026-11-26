import React from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { FacebookIcon } from "./BrandIcons";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0C] border-t border-[#27272A] text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-[#27272A]">
          {/* Logo & Intro (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-[#27272A] bg-zinc-900 shrink-0">
                <Image
                  src="/logo.jpg"
                  alt="HC Auto Detailing Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-base font-black tracking-wider text-white uppercase font-sans">
                  HC AUTO DETAILING
                </span>
                <span className="block text-[11px] font-mono text-[#0284C7]">
                  Chăm Xe Toàn Diện - Chuẩn Detailing
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm font-normal">
              Trung tâm chăm sóc và phục hồi xe ô tô chuyên sâu tại Phúc Yên, Phú Thọ. Cam kết 100% hóa chất chính hãng Koch-Chemie (Đức), E-SHIELD và HG Chemical.
            </p>

            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              <span className="px-2 py-0.5 bg-[#141519] border border-[#27272A] text-zinc-300">
                Koch-Chemie (DE)
              </span>
              <span className="px-2 py-0.5 bg-[#141519] border border-[#27272A] text-zinc-300">
                E-SHIELD (USA)
              </span>
              <span className="px-2 py-0.5 bg-[#141519] border border-[#27272A] text-zinc-300">
                HG Chemical
              </span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3 font-mono">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Danh Mục Điều Hướng
            </h4>
            <ul className="space-y-1.5 text-xs text-zinc-400">
              <li>
                <a href="#dich-vu" className="hover:text-white transition-colors">
                  → Bảng Dịch Vụ Kỹ Thuật
                </a>
              </li>
              <li>
                <a href="#doi-tac" className="hover:text-white transition-colors">
                  → Đối Tác Hóa Chất Chính Hãng
                </a>
              </li>
              <li>
                <a href="#quy-trinh" className="hover:text-white transition-colors">
                  → Quy Trình 5 Bước Thi Công
                </a>
              </li>
              <li>
                <a href="#thu-vien" className="hover:text-white transition-colors">
                  → Thư Viện Hình Ảnh Thực Tế
                </a>
              </li>
              <li>
                <a href="#cam-ket" className="hover:text-white transition-colors">
                  → 4 Cam Kết Vàng Về Chất Lượng
                </a>
              </li>
              <li>
                <a href="#lien-he" className="hover:text-white transition-colors">
                  → Bản Đồ Chỉ Đường & Liên Hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Thông Tin Liên Hệ
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span className="text-zinc-300">
                  Đầu đường đôi, Chu Văn An, Tổ 1, Phường Phúc Yên, tỉnh Phú Thọ
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0284C7] shrink-0" />
                <a
                  href="tel:0869105786"
                  className="font-bold text-white hover:text-[#0284C7] transition-colors font-mono"
                >
                  0869 105 786 (Zalo / Hotline)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0284C7] shrink-0" />
                <a
                  href="mailto:hcauto2025@gmail.com"
                  className="text-zinc-300 hover:text-white transition-colors font-mono"
                >
                  hcauto2025@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-zinc-300">
                  07:30 - 18:30 (Tất cả các ngày trong tuần)
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Rights */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500 font-mono">
          <div>
            © 2025 - 2026 HC Auto Detailing Studio. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/profile.php?id=61578371908119"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300 transition-colors flex items-center gap-1"
            >
              <span>Facebook Fanpage</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <a
              href="https://zalo.me/0869105786"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300 transition-colors"
            >
              Zalo: 0869 105 786
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
