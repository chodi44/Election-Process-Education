"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccessibility } from "@/context/AccessibilityContext";
import { AccessibilityToolbar } from "./AccessibilityToolbar";
import { Vote, Menu, X, Landmark, Compass, Award, Cpu, BookOpen, User, Info, Mail } from "lucide-react";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { isSpeechActive, speak, t } = useAccessibility();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: { en: "Home", es: "Inicio", hi: "मुख्य" }, icon: Compass },
    { href: "/process", label: { en: "Process", es: "Proceso", hi: "प्रक्रिया" }, icon: Landmark },
    { href: "/timeline", label: { en: "Timeline", es: "Línea de Tiempo", hi: "समयरेखा" }, icon: Landmark },
    { href: "/learning", label: { en: "Lessons", es: "Lecciones", hi: "पाठ्य" }, icon: BookOpen },
    { href: "/quiz", label: { en: "Quiz Arena", es: "Examen", hi: "प्रश्नोत्तरी" }, icon: Award },
    { href: "/simulator", label: { en: "Simulator", es: "Simulador", hi: "सिम्युलेटर" }, icon: Vote },
    { href: "/ai-assistant", label: { en: "AI Chat", es: "AI Chat", hi: "एआई चैट" }, icon: Cpu },
    { href: "/dashboard", label: { en: "Dashboard", es: "Tablero", hi: "डैशबोर्ड" }, icon: User },
    { href: "/about", label: { en: "About", es: "Acerca de", hi: "परिचय" }, icon: Info },
    { href: "/contact", label: { en: "Contact", es: "Contacto", hi: "संपर्क" }, icon: Mail },
  ];

  const handleLinkHover = (text: string) => {
    if (isSpeechActive) {
      speak(text);
    }
  };

  const logoText = {
    en: "CivicEd AI",
    es: "Cívica AI",
    hi: "नागरिक एड एआई"
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            onMouseEnter={() => handleLinkHover(t(logoText) + ", " + t({ en: "Home", es: "Inicio", hi: "मुख्य" }))}
          >
            <div className="flex h-10 w-10 items-center justify-between rounded-xl bg-blue-600/10 border border-blue-500/30 text-blue-500 justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
              <Vote className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors">
              {t(logoText)}
            </span>
          </Link>

          {/* Desktop Navigation Links (Grid or row depending on size) */}
          <nav className="hidden lg:flex items-center gap-1.5 overflow-x-auto py-1 max-w-[65%]">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              const label = t(link.label);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => handleLinkHover(label)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                  }`}
                >
                  <Icon size={13} />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Accessibility Settings & Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <AccessibilityToolbar />

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-full p-2 text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-900 bg-slate-950 px-4 py-3 shadow-2xl">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              const label = t(link.label);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={() => handleLinkHover(label)}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:text-white hover:bg-slate-900"
                  }`}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
export default Navbar;
