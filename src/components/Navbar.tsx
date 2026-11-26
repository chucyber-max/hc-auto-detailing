"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, Menu, X, MapPin } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Dịch Vụ", href: "#dich-vu" },
    { name: "Đối Tác Hóa Chất", href: "#doi-tac" },
    { name: "Quy Trình 5 Bước", href: "#quy-trinh" },
    { name: "Hình Ảnh Thi Công", href: "#thu-vien" },
    { name: "Cam Kết", href: "#cam-ket" },
    { name: "Bản Đồ & Liên Hệ", href: "#lien-he" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-[#0A0A0C]/95 backdrop-blur-md border-b border-[#27272A] py-3 shadow-2xl"
          : "bg-[#0A0A0C]/85 backdrop-blur-sm border-b border-[#27272A]/60 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand with /logo.jpg */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-lg overflow-hidden border border-[#27272A] bg-zinc-900 shrink-0">
              <Image
                src="/logo.jpg"
                alt="HC Auto Detailing Logo"
                fill
                sizes="48px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-black tracking-wider text-white uppercase font-sans">
                  HC AUTO
                </span>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-sm bg-[#18191E] text-[#0284C7] border border-[#27272A] uppercase tracking-widest">
                  Studio
                </span>
              </div>
              <span className="text-[11px] text-zinc-400 font-mono tracking-tight">
                Chăm Sóc Xe Chuyên Nghiệp
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white rounded-md hover:bg-[#18191E] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Button - Square, Solid, Professional */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:0869105786"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md font-bold text-xs uppercase tracking-wider text-white bg-[#0284C7] hover:bg-[#0369A1] border border-[#0284C7] transition-colors shadow-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Hotline: 0869 105 786</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="tel:0869105786"
              className="p-2 rounded-md bg-[#0284C7] text-white"
              aria-label="Gọi điện"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-zinc-300 hover:text-white bg-[#18191E] border border-[#27272A]"
              aria-label="Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#0A0A0C] border-b border-[#27272A] px-4 pt-3 pb-6 shadow-2xl">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-3 py-2.5 rounded-md text-zinc-200 hover:text-[#0284C7] hover:bg-[#141519] font-medium text-sm transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-zinc-500 font-mono text-xs">→</span>
              </a>
            ))}

            <div className="pt-3 border-t border-[#27272A] flex flex-col gap-2">
              <a
                href="tel:0869105786"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#0284C7] text-white font-bold text-xs uppercase tracking-wider"
              >
                <Phone className="w-4 h-4" />
                <span>Gọi Hotline: 0869 105 786</span>
              </a>

              <a
                href="https://zalo.me/0869105786"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#141519] border border-[#27272A] text-zinc-200 font-semibold text-xs uppercase tracking-wider"
              >
                <span>Nhắn Tin Tư Vấn Zalo</span>
              </a>
            </div>

            <div className="mt-3 pt-2 text-center text-xs text-zinc-400 font-mono flex items-center justify-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
              <span>Đầu đường đôi Chu Văn An, Phúc Yên, Phú Thọ</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
