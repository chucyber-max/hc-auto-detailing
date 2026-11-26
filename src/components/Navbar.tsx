"use client";

import React, { useState, useEffect } from "react";
import { Phone, Menu, X, Shield, Sparkles, MapPin } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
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
    { name: "Cam Kết", href: "#cam-ket" },
    { name: "Bản Đồ & Liên Hệ", href: "#lien-he" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#090D16]/95 backdrop-blur-md border-b border-slate-800 shadow-xl shadow-black/40 py-3"
          : "bg-gradient-to-b from-[#090D16]/90 via-[#090D16]/60 to-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="group flex items-center gap-3 transition-transform duration-200 hover:scale-[1.01]"
          >
            <div className="relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 p-0.5 shadow-lg shadow-sky-500/25">
              <div className="w-full h-full bg-[#090D16] rounded-[10px] flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-sky-400 group-hover:text-white transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-sky-400">
                  HC AUTO
                </span>
                <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/30 tracking-widest uppercase">
                  Detailing
                </span>
              </div>
              <span className="text-[11px] sm:text-xs text-slate-400 font-medium tracking-tight">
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
                className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-sky-400 rounded-lg hover:bg-slate-800/50 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:0869105786"
              className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>Gọi Ngay: 0869 105 786</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:hidden">
            <a
              href="tel:0869105786"
              className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 active:scale-95 transition-transform"
              aria-label="Gọi hotline"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 focus:outline-none"
              aria-label="Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#090D16]/98 border-b border-slate-800 px-4 pt-3 pb-6 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 rounded-lg text-slate-200 hover:text-sky-400 hover:bg-slate-800/80 font-medium text-base transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-slate-500 text-xs">→</span>
              </a>
            ))}

            <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2.5">
              <a
                href="tel:0869105786"
                className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-sm shadow-lg shadow-sky-500/20 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4" />
                <span>Gọi Hotline: 0869 105 786</span>
              </a>

              <a
                href="https://zalo.me/0869105786"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-sky-400 font-semibold text-sm active:scale-[0.98]"
              >
                <span>Nhắn Tin Zalo Tư Vấn</span>
              </a>
            </div>

            <div className="mt-3 pt-2 text-center text-xs text-slate-400 flex items-center justify-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Chu Văn An, Tổ 1, Phúc Yên, Phú Thọ</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
