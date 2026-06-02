"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type TextSize = "normal" | "large" | "extra-large";
export type ContrastMode = "normal" | "high-contrast";
export type Language = "en" | "es" | "hi";

interface AccessibilityContextType {
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  contrastMode: ContrastMode;
  setContrastMode: (mode: ContrastMode) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  isSpeechActive: boolean;
  setIsSpeechActive: (active: boolean) => void;
  speak: (text: string) => void;
  stopSpeaking: () => void;
  t: (translations: { en: string; es: string; hi: string } | string) => string;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [textSize, setTextSizeState] = useState<TextSize>("normal");
  const [contrastMode, setContrastModeState] = useState<ContrastMode>("normal");
  const [language, setLanguageState] = useState<Language>("en");
  const [isSpeechActive, setIsSpeechActiveState] = useState<boolean>(false);

  // Load settings from localStorage on client-side mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTextSize = localStorage.getItem("acc-text-size") as TextSize;
      const savedContrast = localStorage.getItem("acc-contrast") as ContrastMode;
      const savedLang = localStorage.getItem("acc-lang") as Language;
      const savedSpeech = localStorage.getItem("acc-speech") === "true";

      if (savedTextSize) setTextSizeState(savedTextSize);
      if (savedContrast) setContrastModeState(savedContrast);
      if (savedLang) setLanguageState(savedLang);
      if (savedSpeech !== null) setIsSpeechActiveState(savedSpeech);
    }
  }, []);

  // Update root element classes when accessibility settings change
  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;

    // Handle Text Size
    root.classList.remove("text-normal", "text-large", "text-extralarge");
    if (textSize === "large") {
      root.classList.add("text-large");
    } else if (textSize === "extra-large") {
      root.classList.add("text-extralarge");
    } else {
      root.classList.add("text-normal");
    }

    // Handle Contrast
    if (contrastMode === "high-contrast") {
      root.classList.add("high-contrast");
    } else {
      root.classList.remove("high-contrast");
    }
  }, [textSize, contrastMode]);

  const setTextSize = (size: TextSize) => {
    setTextSizeState(size);
    localStorage.setItem("acc-text-size", size);
  };

  const setContrastMode = (mode: ContrastMode) => {
    setContrastModeState(mode);
    localStorage.setItem("acc-contrast", mode);
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("acc-lang", lang);
    // Speak a feedback in the new language if speech is active
    if (isSpeechActive) {
      setTimeout(() => {
        if (lang === "en") speak("Language changed to English");
        else if (lang === "es") speak("Idioma cambiado a español");
        else if (lang === "hi") speak("भाषा बदलकर हिंदी कर दी गई है");
      }, 300);
    }
  };

  const setIsSpeechActive = (active: boolean) => {
    setIsSpeechActiveState(active);
    localStorage.setItem("acc-speech", String(active));
    if (!active) {
      stopSpeaking();
    } else {
      speak(
        language === "en"
          ? "Voice narration activated. Hover over text elements to hear them read aloud."
          : language === "es"
          ? "Narración de voz activada. Pasa el cursor sobre los textos para escucharlos."
          : "ध्वनि वर्णन सक्रिय है। पाठ तत्वों को सुनने के लिए उन पर माउस घुमाएं।"
      );
    }
  };

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    // Stop current speech
    window.speechSynthesis.cancel();

    if (!isSpeechActive || !text) return;

    const utterance = new SpeechSynthesisUtterance(text);

    // Map language to speech locales
    if (language === "es") {
      utterance.lang = "es-ES";
    } else if (language === "hi") {
      utterance.lang = "hi-IN";
    } else {
      utterance.lang = "en-US";
    }

    // Adjust rate for clear comprehension
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  // Helper for dynamic translations
  const t = (translations: { en: string; es: string; hi: string } | string): string => {
    if (typeof translations === "string") return translations;
    return translations[language] || translations["en"];
  };

  return (
    <AccessibilityContext.Provider
      value={{
        textSize,
        setTextSize,
        contrastMode,
        setContrastMode,
        language,
        setLanguage,
        isSpeechActive,
        setIsSpeechActive,
        speak,
        stopSpeaking,
        t,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider");
  }
  return context;
};
