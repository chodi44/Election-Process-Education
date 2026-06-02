"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAccessibility } from "@/context/AccessibilityContext";
import { glossaryTerms } from "@/data/electionData";
import { GlassCard } from "@/components/GlassCard";
import { motion } from "framer-motion";
import {
  Search,
  Vote,
  Award,
  Cpu,
  Landmark,
  ArrowRight,
  BookOpen,
  Calendar,
  Layers,
  MapPin,
  CheckCircle,
  HelpCircle
} from "lucide-react";

interface RegionInfo {
  name: string;
  turnout: string;
  registered: string;
  booths: string;
  color: string;
}

const mockRegions: Record<string, RegionInfo> = {
  north: { name: "Northern District", turnout: "71.4%", registered: "4.8 Million", booths: "5,200", color: "bg-blue-500" },
  east: { name: "Eastern District", turnout: "64.8%", registered: "3.2 Million", booths: "3,800", color: "bg-emerald-500" },
  west: { name: "Western District", turnout: "69.1%", registered: "5.1 Million", booths: "5,600", color: "bg-amber-500" },
  south: { name: "Southern District", turnout: "73.5%", registered: "6.3 Million", booths: "6,900", color: "bg-indigo-500" },
  central: { name: "Central Capital Territory", turnout: "78.2%", registered: "2.1 Million", booths: "2,400", color: "bg-purple-500" }
};

export default function Home() {
  const { isSpeechActive, speak, t } = useAccessibility();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeRegion, setActiveRegion] = useState<string>("central");

  const handleHover = (text: string) => {
    if (isSpeechActive) speak(text);
  };

  const getFilteredTerms = () => {
    if (!searchQuery) return [];
    return glossaryTerms.filter((term) =>
      term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t(term.definition).toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const filteredTerms = getFilteredTerms();

  const heroTitle = {
    en: "Empowering Voters Through Civic Education",
    es: "Empoderando a los Votantes Mediante la Educación Cívica",
    hi: "नागरिक शिक्षा के माध्यम से मतदाताओं का सशक्तिकरण"
  };

  const heroSubtitle = {
    en: "Democracy thrives when citizens participate. Learn the complete journey of registration, verification, campaigning, casting, and counting votes.",
    es: "La democracia prospera cuando los ciudadanos participan. Conoce el camino completo del registro, verificación, campaña, votación y escrutinio.",
    hi: "लोकतंत्र तब फलता-फूलता है जब नागरिक भाग लेते हैं। पंजीकरण, सत्यापन, प्रचार, मतदान और मतगणना की पूरी यात्रा को जानें।"
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 px-6 py-12 text-center md:px-12 md:py-20 shadow-2xl mb-12">
        {/* Ambient background glows */}
        <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-emerald-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-400"
          >
            <Vote size={24} />
          </motion.div>

          <h1
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl mb-6 bg-gradient-to-r from-blue-400 via-indigo-200 to-emerald-400 bg-clip-text text-transparent"
            onMouseEnter={() => handleHover(t(heroTitle))}
          >
            {t(heroTitle)}
          </h1>

          <p
            className="text-base text-slate-400 md:text-lg mb-8 leading-relaxed"
            onMouseEnter={() => handleHover(t(heroSubtitle))}
          >
            {t(heroSubtitle)}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/process"
              onMouseEnter={() => handleHover("Start Learning Journey")}
              className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-500 hover:shadow-blue-500/40 transition-all transform hover:-translate-y-0.5"
            >
              <span>{t({ en: "Learn the Process", es: "Aprender el Proceso", hi: "प्रक्रिया सीखें" })}</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/simulator"
              onMouseEnter={() => handleHover("Try voting simulator")}
              className="flex items-center gap-2 rounded-full bg-slate-800 border border-slate-700 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-700 transition-all transform hover:-translate-y-0.5"
            >
              <span>{t({ en: "Try Voting Simulator", es: "Probar Simulador de Voto", hi: "वोटिंग सिम्युलेटर आज़माएं" })}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Grid: Glossary Search & Interactive Turnout Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Left Column: Interactive Voter Guide Portal & Glossary Search */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          {/* Glossary Search Box */}
          <GlassCard hoverEffect={false} className="flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Search size={18} className="text-blue-500" />
                <span>{t({ en: "Election Glossary Lookup", es: "Buscador de Glosario", hi: "चुनाव शब्दावली खोज" })}</span>
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                {t({
                  en: "Search key election terms like EVM, Voter ID, NOTA, or Constituency.",
                  es: "Busca términos clave como EVM, credenciales, NOTA o distrito.",
                  hi: "प्रमुख चुनावी शब्दों जैसे EVM, वोटर आईडी, नोटा, या निर्वाचन क्षेत्र को खोजें।"
                })}
              </p>

              <div className="relative mb-4">
                <input
                  type="text"
                  placeholder={t({ en: "Type a word...", es: "Escribe una palabra...", hi: "शब्द लिखें..." })}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <Search className="absolute left-3.5 top-3.5 text-slate-500" size={14} />
              </div>

              {/* Search Results */}
              <div className="space-y-3 max-h-[180px] overflow-y-auto pr-1">
                {searchQuery ? (
                  filteredTerms.length > 0 ? (
                    filteredTerms.map((term, idx) => (
                      <div key={idx} className="bg-slate-900/50 border border-slate-800/80 rounded-lg p-2.5">
                        <h4 className="text-xs font-bold text-blue-400 mb-1">{term.term}</h4>
                        <p className="text-[11px] text-slate-300 leading-normal">{t(term.definition)}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500 text-center py-4">
                      {t({ en: "No matching terms found.", es: "No se encontraron términos.", hi: "कोई मिलान शब्द नहीं मिला।" })}
                    </p>
                  )
                ) : (
                  <div className="text-center py-6 text-slate-500 text-xs">
                    <HelpCircle size={28} className="mx-auto mb-2 opacity-30 text-blue-500" />
                    <span>{t({ en: "Search queries will show definitions here.", es: "Las consultas se verán aquí.", hi: "सर्च करने पर परिभाषा यहां दिखेगी।" })}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-slate-800/80 pt-4 mt-4 flex justify-between items-center text-xs">
              <span className="text-slate-500">{t({ en: "10 terms loaded", es: "10 términos cargados", hi: "10 शब्द लोड हैं" })}</span>
              <Link href="/about" className="text-blue-500 hover:underline flex items-center gap-1 font-semibold">
                <span>{t({ en: "View Glossary", es: "Ver Glosario", hi: "शब्दावली देखें" })}</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </GlassCard>

          {/* Quick Statistics Banner */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-center">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 mb-1">
                {t({ en: "Voter Turnout", es: "Participación", hi: "मतदान प्रतिशत" })}
              </span>
              <span className="text-2xl font-black text-emerald-400">67.4%</span>
              <span className="text-[10px] text-slate-500 mt-1">
                {t({ en: "Last National Election", es: "Última Elección Nacional", hi: "पिछला राष्ट्रीय चुनाव" })}
              </span>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-center">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 mb-1">
                {t({ en: "Total Electors", es: "Electores Totales", hi: "कुल मतदाता" })}
              </span>
              <span className="text-2xl font-black text-blue-400">968 Million</span>
              <span className="text-[10px] text-slate-500 mt-1">
                {t({ en: "Registered Voters", es: "Votantes Registrados", hi: "पंजीकृत मतदाता" })}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Geographic Turnout Dashboard */}
        <div className="lg:col-span-7">
          <GlassCard hoverEffect={false} className="h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <MapPin size={18} className="text-emerald-500" />
                    <span>{t({ en: "District Turnout Map", es: "Mapa de Participación", hi: "ज़िलावार मतदान प्रतिशत मानचित्र" })}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {t({
                      en: "Select a region on the interactive map to review historical voter participation data.",
                      es: "Selecciona una región en el mapa interactivo para revisar la participación histórica.",
                      hi: "ऐतिहासिक मतदाता भागीदारी डेटा की समीक्षा करने के लिए मानचित्र पर किसी क्षेत्र का चयन करें।"
                    })}
                  </p>
                </div>
              </div>

              {/* Map Simulator Graphic */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-2">
                {/* Visual SVG Map grid */}
                <div className="md:col-span-7 flex items-center justify-center bg-slate-950 border border-slate-900 rounded-2xl p-6 h-[220px]">
                  <div className="relative w-full h-full max-w-[200px] flex items-center justify-center">
                    {/* Circle Regions simulating states */}
                    <button
                      onClick={() => setActiveRegion("north")}
                      className={`absolute top-0 w-16 h-16 rounded-full border border-white/20 flex items-center justify-center font-bold text-xs transition-all ${
                        activeRegion === "north" ? "bg-blue-600 text-white scale-110 shadow-lg z-10" : "bg-blue-900/40 text-blue-300 hover:bg-blue-900/60"
                      }`}
                    >
                      North
                    </button>
                    <button
                      onClick={() => setActiveRegion("central")}
                      className={`absolute top-[60px] w-14 h-14 rounded-full border border-white/20 flex items-center justify-center font-bold text-[10px] transition-all ${
                        activeRegion === "central" ? "bg-purple-600 text-white scale-110 shadow-lg z-10" : "bg-purple-900/40 text-purple-300 hover:bg-purple-900/60"
                      }`}
                    >
                      Capital
                    </button>
                    <button
                      onClick={() => setActiveRegion("west")}
                      className={`absolute left-0 top-[80px] w-14 h-14 rounded-full border border-white/20 flex items-center justify-center font-bold text-xs transition-all ${
                        activeRegion === "west" ? "bg-amber-600 text-white scale-110 shadow-lg z-10" : "bg-amber-900/40 text-amber-300 hover:bg-amber-900/60"
                      }`}
                    >
                      West
                    </button>
                    <button
                      onClick={() => setActiveRegion("east")}
                      className={`absolute right-0 top-[80px] w-14 h-14 rounded-full border border-white/20 flex items-center justify-center font-bold text-xs transition-all ${
                        activeRegion === "east" ? "bg-emerald-600 text-white scale-110 shadow-lg z-10" : "bg-emerald-900/40 text-emerald-300 hover:bg-emerald-900/60"
                      }`}
                    >
                      East
                    </button>
                    <button
                      onClick={() => setActiveRegion("south")}
                      className={`absolute bottom-0 w-16 h-16 rounded-full border border-white/20 flex items-center justify-center font-bold text-xs transition-all ${
                        activeRegion === "south" ? "bg-indigo-600 text-white scale-110 shadow-lg z-10" : "bg-indigo-900/40 text-indigo-300 hover:bg-indigo-900/60"
                      }`}
                    >
                      South
                    </button>
                  </div>
                </div>

                {/* Region details card */}
                <div className="md:col-span-5 bg-slate-900/70 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest font-black text-slate-500 block mb-1">
                      {t({ en: "Selected Region", es: "Región Seleccionada", hi: "चयनित क्षेत्र" })}
                    </span>
                    <h4 className="text-sm font-bold text-white mb-3">
                      {mockRegions[activeRegion].name}
                    </h4>

                    <div className="space-y-2">
                      <div className="flex justify-between border-b border-slate-800/80 pb-1 text-xs">
                        <span className="text-slate-400">{t({ en: "Turnout Ratio", es: "Tasa de Voto", hi: "मतदान अनुपात" })}:</span>
                        <span className="font-bold text-emerald-400">{mockRegions[activeRegion].turnout}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-800/80 pb-1 text-xs">
                        <span className="text-slate-400">{t({ en: "Voters", es: "Padrón", hi: "मतदाता" })}:</span>
                        <span className="font-semibold text-slate-200">{mockRegions[activeRegion].registered}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400">{t({ en: "Polling Booths", es: "Casillas", hi: "मतदान केंद्र" })}:</span>
                        <span className="font-semibold text-slate-200">{mockRegions[activeRegion].booths}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 text-[10px] text-slate-500 leading-normal flex items-start gap-1.5 bg-slate-950 p-2 rounded-lg border border-slate-900">
                    <CheckCircle size={12} className="text-blue-500 shrink-0 mt-0.5" />
                    <span>
                      {t({
                        en: "Higher turnout in central zones correlates with urban awareness campaigns.",
                        es: "La mayor participación urbana se debe a campañas masivas de concientización.",
                        hi: "केंद्रीय क्षेत्रों में अधिक मतदान शहरी जागरूकता अभियानों के कारण है।"
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800/80 pt-3 mt-3 text-[10px] text-slate-500">
              * {t({ en: "Figures modeled on typical democratic constituency metrics.", es: "Cifras simuladas con base en promedios reales.", hi: "आंकड़े वास्तविक चुनावी आंकड़ों पर आधारित हैं।" })}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Feature Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Card 1: Interactive Guide */}
        <GlassCard hoverEffect className="flex flex-col justify-between">
          <div>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-500">
              <Landmark size={20} />
            </div>
            <h3 className="text-base font-bold text-white mb-2">
              {t({ en: "Interactive Guide", es: "Guía Interactiva", hi: "इंटरैक्टिव गाइड" })}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              {t({
                en: "Explore the step-by-step flowchart of the election cycle, from registering to government formation.",
                es: "Explora el flujo del ciclo electoral paso a paso, desde registrarse hasta la formación del gobierno.",
                hi: "पंजीकरण से लेकर सरकार गठन तक, चुनाव चक्र के चरण-दर-चरण फ्लोचार्ट का पता लगाएं।"
              })}
            </p>
          </div>
          <Link
            href="/process"
            className="flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>{t({ en: "Start Learning", es: "Comenzar", hi: "शुरू करें" })}</span>
            <ArrowRight size={14} />
          </Link>
        </GlassCard>

        {/* Card 2: Simulator */}
        <GlassCard hoverEffect className="flex flex-col justify-between">
          <div>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-600/10 border border-amber-500/20 text-amber-500">
              <Vote size={20} />
            </div>
            <h3 className="text-base font-bold text-white mb-2">
              {t({ en: "Election Simulator", es: "Simulador Electoral", hi: "चुनाव सिम्युलेटर" })}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              {t({
                en: "Try registering, casting a vote in a mock EVM booth, counting votes, and declaring results.",
                es: "Simula el registro, vota en una urna electrónica de prueba, cuenta los votos y ve al ganador.",
                hi: "पंजीकरण, मॉक EVM बूथ में वोट डालने, वोटों की गिनती करने और परिणाम घोषित करने का अनुभव लें।"
              })}
            </p>
          </div>
          <Link
            href="/simulator"
            className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <span>{t({ en: "Run Simulation", es: "Iniciar Simulación", hi: "सिमुलेशन चलाएं" })}</span>
            <ArrowRight size={14} />
          </Link>
        </GlassCard>

        {/* Card 3: Quiz Arena */}
        <GlassCard hoverEffect className="flex flex-col justify-between">
          <div>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600/10 border border-emerald-500/20 text-emerald-500">
              <Award size={20} />
            </div>
            <h3 className="text-base font-bold text-white mb-2">
              {t({ en: "Quiz Arena", es: "Zona de Exámenes", hi: "प्रश्नोत्तरी क्षेत्र" })}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              {t({
                en: "Test your understanding across multiple difficulty levels, earn badges, and download a custom certificate.",
                es: "Prueba tu conocimiento en diferentes niveles, gana insignias y obtén tu certificado cívico.",
                hi: "कई कठिनाई स्तरों में अपनी समझ का परीक्षण करें, बैज अर्जित करें और एक कस्टम प्रमाणपत्र डाउनलोड करें।"
              })}
            </p>
          </div>
          <Link
            href="/quiz"
            className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <span>{t({ en: "Enter Arena", es: "Entrar al Examen", hi: "अखाड़े में प्रवेश करें" })}</span>
            <ArrowRight size={14} />
          </Link>
        </GlassCard>

        {/* Card 4: AI Chatbot */}
        <GlassCard hoverEffect className="flex flex-col justify-between">
          <div>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600/10 border border-purple-500/20 text-purple-500">
              <Cpu size={20} />
            </div>
            <h3 className="text-base font-bold text-white mb-2">
              {t({ en: "AI Assistant", es: "Asistente AI", hi: "एआई सहायक" })}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              {t({
                en: "Have questions about constituencies, postal ballots, or election laws? Chat with our AI bot.",
                es: "¿Tienes preguntas sobre casillas, voto postal o leyes electorales? Habla con el chatbot.",
                hi: "निर्वाचन क्षेत्रों, डाक मतपत्रों, या चुनाव कानूनों के बारे में प्रश्न हैं? हमारे एआई बॉट से चैट करें।"
              })}
            </p>
          </div>
          <Link
            href="/ai-assistant"
            className="flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors"
          >
            <span>{t({ en: "Chat Now", es: "Chatear Ahora", hi: "अभी चैट करें" })}</span>
            <ArrowRight size={14} />
          </Link>
        </GlassCard>
      </div>
    </div>
  );
}
