"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, Menu, X, MapPin } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Dịch vụ", href: "#dich-vu" },
    { name: "Đối tác", href: "#doi-tac" },
    { name: "Quy trình", href: "#quy-trinh" },
    { name: "Hình ảnh", href: "#thu-vien" },
    { name: "Cam kết", href: "#cam-ket" },
    { name: "Liên hệ", href: "#lien-he" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-white/95 dark:bg-[#090B10]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 py-3 shadow-lg dark:shadow-2xl"
          : "bg-white/90 dark:bg-[#090B10]/85 backdrop-blur-sm border-b border-slate-200/80 dark:border-slate-800/60 py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo Brand (Circular, Single Line) */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 shrink-0 shadow-sm">
              <Image
                src="/logo.jpg"
                alt="HC Auto Detailing Logo"
                fill
                sizes="44px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-extrabold tracking-tight text-slate-900 dark:text-white uppercase whitespace-nowrap leading-tight">
                HC AUTO DETAILING
              </span>
              <span className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 font-medium whitespace-nowrap leading-tight">
                Chăm Sóc Xe Chuyên Nghiệp
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Single Row, Generous Spacing) */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Actions: Theme Toggle + Hotline Button */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <ThemeToggle />
            <a
              href="tel:0869105786"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-bold text-sm text-white bg-[#0284C7] hover:bg-[#0369A1] transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">Hotline: 0869 105 786</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <ThemeToggle />
            <a
              href="tel:0869105786"
              className="w-10 h-10 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white flex items-center justify-center shrink-0"
              aria-label="Gọi Hotline"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 rounded-lg text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0"
              aria-label="Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-[#090B10] border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 shadow-2xl">
          <div className="flex flex-col space-y-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-3 py-2.5 rounded-lg text-slate-800 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 font-semibold text-sm transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-slate-400 text-xs">→</span>
              </a>
            ))}

            <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <a
                href="tel:0869105786"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0284C7] text-white font-bold text-sm whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>Gọi Hotline: 0869 105 786</span>
              </a>

              <a
                href="https://zalo.me/0869105786"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm whitespace-nowrap"
              >
                <span>Nhắn Tin Tư Vấn Zalo</span>
              </a>
            </div>

            <div className="mt-3 pt-2 text-center text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
              <span>Đầu đường đôi Chu Văn An, Phúc Yên, Phú Thọ</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
