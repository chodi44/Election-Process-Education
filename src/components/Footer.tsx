"use client";

import React from "react";
import Link from "next/link";
import { useAccessibility } from "@/context/AccessibilityContext";
import { Vote, Shield, Heart } from "lucide-react";

export const Footer: React.FC = () => {
  const { isSpeechActive, speak, t } = useAccessibility();

  const handleHover = (text: string) => {
    if (isSpeechActive) speak(text);
  };

  return (
    <footer className="mt-auto border-t border-slate-900 bg-slate-950/80 py-8 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {/* Logo & Slogan */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-between rounded-lg bg-blue-600/10 border border-blue-500/30 text-blue-500 justify-center">
                <Vote size={16} />
              </div>
              <span className="text-base font-bold text-white tracking-wide">
                {t({ en: "Election Process Assistant", es: "Asistente de Proceso Electoral", hi: "चुनाव प्रक्रिया सहायक" })}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {t({
                en: "An interactive, accessible civic platform helping first-time voters and citizens learn about electoral systems and processes.",
                es: "Plataforma cívica interactiva y accesible que ayuda a nuevos votantes y ciudadanos a aprender sobre sistemas y procesos electorales.",
                hi: "एक इंटरैक्टिव, सुलभ नागरिक मंच जो पहली बार मतदाताओं और नागरिकों को चुनावी प्रणालियों और प्रक्रियाओं के बारे में जानने में मदद करता है।"
              })}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3 tracking-wide">
              {t({ en: "Core Features", es: "Funciones Principales", hi: "मुख्य विशेषताएं" })}
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { href: "/process", label: { en: "Process Flowchart", es: "Diagrama de Proceso", hi: "प्रक्रिया फ़्लोचार्ट" } },
                { href: "/timeline", label: { en: "Timeline Explorer", es: "Explorador de Tiempo", hi: "समयरेखा एक्सप्लोरर" } },
                { href: "/simulator", label: { en: "Voting Simulator", es: "Simulador de Votación", hi: "मतदान सिम्युलेटर" } },
                { href: "/quiz", label: { en: "Quiz Arena & Certification", es: "Evaluación y Certificado", hi: "प्रश्नोत्तरी और प्रमाण पत्र" } }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    onMouseEnter={() => handleHover(t(item.label))}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Civic Resources */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3 tracking-wide">
              {t({ en: "Civic Integrity", es: "Integridad Cívica", hi: "नागरिक ईमानदारी" })}
            </h4>
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl p-3">
              <Shield className="text-blue-500 shrink-0 h-5 w-5" />
              <p className="text-[11px] text-slate-500 leading-normal">
                {t({
                  en: "This platform is strictly educational and non-partisan. We do not endorse candidates, parties, or influence political votes.",
                  es: "Esta plataforma es estrictamente educativa y no partidista. No respaldamos a candidatos, partidos ni influimos en votos.",
                  hi: "यह मंच पूरी तरह से शैक्षिक और गैर-पक्षपातपूर्ण है। हम उम्मीदवारों, दलों का समर्थन नहीं करते हैं, न ही वोटों को प्रभावित करते हैं।"
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-900 pt-6 text-[11px] text-slate-600 gap-4">
          <p>© {new Date().getFullYear()} Election Process Education Assistant. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Made for democratic empowerment with</span>
            <Heart size={10} className="text-red-500 fill-current" />
            <span>everywhere.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
