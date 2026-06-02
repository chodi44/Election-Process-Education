"use client";

import React, { useState } from "react";
import { useAccessibility, TextSize, Language } from "@/context/AccessibilityContext";
import { Volume2, VolumeX, Eye, Type, Languages, ChevronDown, Check, Sparkles } from "lucide-react";

export const AccessibilityToolbar: React.FC = () => {
  const {
    textSize,
    setTextSize,
    contrastMode,
    setContrastMode,
    language,
    setLanguage,
    isSpeechActive,
    setIsSpeechActive,
    stopSpeaking,
  } = useAccessibility();

  const [isOpen, setIsOpen] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  const toggleHighContrast = () => {
    setContrastMode(contrastMode === "normal" ? "high-contrast" : "normal");
  };

  const cycleTextSize = () => {
    const sizes: TextSize[] = ["normal", "large", "extra-large"];
    const currentIndex = sizes.indexOf(textSize);
    const nextIndex = (currentIndex + 1) % sizes.length;
    setTextSize(sizes[nextIndex]);
  };

  const getLanguageLabel = (lang: Language) => {
    switch (lang) {
      case "es":
        return "Español";
      case "hi":
        return "हिंदी";
      default:
        return "English";
    }
  };

  return (
    <div className="relative z-50 flex items-center gap-2">
      {/* Mini quick access buttons */}
      <div className="flex items-center gap-1.5 bg-slate-800/80 backdrop-blur-md border border-slate-700/60 rounded-full p-1.5 shadow-lg">
        {/* Text Size Button */}
        <button
          onClick={cycleTextSize}
          className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700/60 rounded-full transition-colors relative group"
          title="Change Text Size"
          aria-label="Change Text Size"
        >
          <Type size={16} />
          <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-950 text-slate-200 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-slate-800">
            Text: {textSize.toUpperCase()}
          </span>
        </button>

        {/* High Contrast Button */}
        <button
          onClick={toggleHighContrast}
          className={`p-1.5 rounded-full transition-all group relative ${
            contrastMode === "high-contrast"
              ? "bg-amber-500 text-slate-950"
              : "text-slate-300 hover:text-white hover:bg-slate-700/60"
          }`}
          title="Toggle High Contrast"
          aria-label="Toggle High Contrast"
        >
          <Eye size={16} />
          <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-950 text-slate-200 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-slate-800">
            Contrast: {contrastMode}
          </span>
        </button>

        {/* Speech Narration Button */}
        <button
          onClick={() => setIsSpeechActive(!isSpeechActive)}
          className={`p-1.5 rounded-full transition-all group relative ${
            isSpeechActive
              ? "bg-emerald-500 text-slate-950 pulse-button"
              : "text-slate-300 hover:text-white hover:bg-slate-700/60"
          }`}
          title="Toggle Voice Narration"
          aria-label="Toggle Voice Narration"
        >
          {isSpeechActive ? <Volume2 size={16} /> : <VolumeX size={16} />}
          <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-950 text-slate-200 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-slate-800">
            {isSpeechActive ? "Mute Narration" : "Unmute Narration"}
          </span>
        </button>

        {/* Language selector */}
        <div className="relative">
          <button
            onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
            className="flex items-center gap-1 px-2.5 py-1 text-slate-300 hover:text-white hover:bg-slate-700/60 rounded-full text-xs font-medium transition-colors"
          >
            <Languages size={13} />
            <span>{getLanguageLabel(language)}</span>
            <ChevronDown size={12} className={`transition-transform duration-200 ${showLanguageDropdown ? 'rotate-180' : ''}`} />
          </button>

          {showLanguageDropdown && (
            <div className="absolute right-0 mt-2 w-32 bg-slate-900 border border-slate-800 rounded-xl shadow-xl py-1 z-50">
              {(["en", "es", "hi"] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setLanguage(lang);
                    setShowLanguageDropdown(false);
                  }}
                  className="flex items-center justify-between w-full text-left px-3 py-1.5 text-xs text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <span>{getLanguageLabel(lang)}</span>
                  {language === lang && <Check size={12} className="text-emerald-500" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default AccessibilityToolbar;
