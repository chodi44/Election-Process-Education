"use client";

import React, { useState } from "react";
import { timelineEvents, TimelineEvent } from "@/data/electionData";
import { useAccessibility } from "@/context/AccessibilityContext";
import { GlassCard } from "@/components/GlassCard";
import { motion } from "framer-motion";
import { Calendar, Clock, AlertCircle, ArrowRight, ShieldCheck, Check } from "lucide-react";

export default function TimelinePage() {
  const { isSpeechActive, speak, t } = useAccessibility();
  const [selectedEventId, setSelectedEventId] = useState<string>("1");

  const selectedEvent = timelineEvents.find((e) => e.id === selectedEventId) || timelineEvents[0];

  const handleEventClick = (event: TimelineEvent) => {
    setSelectedEventId(event.id);
    if (isSpeechActive) {
      speak(`${t(event.title)}. ${t(event.desc)}. Date is ${event.date}`);
    }
  };

  const getStatusLabel = (status: TimelineEvent["status"]) => {
    switch (status) {
      case "completed":
        return t({ en: "Completed", es: "Completado", hi: "पूर्ण" });
      case "ongoing":
        return t({ en: "Ongoing", es: "En Curso", hi: "जारी है" });
      default:
        return t({ en: "Upcoming", es: "Próximo", hi: "आगामी" });
    }
  };

  const getStatusColor = (status: TimelineEvent["status"]) => {
    switch (status) {
      case "completed":
        return "bg-slate-800 text-slate-400 border-slate-700";
      case "ongoing":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 animate-pulse";
      default:
        return "bg-blue-500/10 text-blue-400 border-blue-500/30";
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Title */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mb-3">
          {t({ en: "Election Schedule & Milestone Tracker", es: "Cronograma de Hitos Electorales", hi: "चुनाव कार्यक्रम और मील का पत्थर ट्रैकर" })}
        </h1>
        <p className="text-sm text-slate-400">
          {t({
            en: "An election timeline coordinates thousands of processes under strict constitutional schedules. Click milestones to explore details.",
            es: "El cronograma coordina miles de procesos bajo plazos estrictos. Haz clic en los hitos para ver detalles.",
            hi: "एक चुनाव समयरेखा सख्त संवैधानिक कार्यक्रमों के तहत हजारों प्रक्रियाओं का समन्वय करती है। विवरण देखने के लिए मील के पत्थरों पर क्लिक करें।"
          })}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Vertical Timeline Nodes */}
        <div className="lg:col-span-7">
          <GlassCard hoverEffect={false} className="relative">
            {/* Timeline Vertical bar */}
            <div className="absolute left-8 top-12 bottom-12 w-0.5 bg-slate-800 hidden sm:block" />

            <div className="space-y-6">
              {timelineEvents.map((event) => {
                const isSelected = event.id === selectedEventId;
                const isCompleted = event.status === "completed";
                const isOngoing = event.status === "ongoing";

                return (
                  <div
                    key={event.id}
                    onClick={() => handleEventClick(event)}
                    className="flex flex-col sm:flex-row gap-4 items-start sm:items-center cursor-pointer group"
                  >
                    {/* Circle Node */}
                    <div className="flex sm:w-16 shrink-0 justify-center z-10">
                      <div className={`h-8 w-8 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected
                          ? "bg-blue-600 border-blue-400 text-white scale-110 shadow-lg"
                          : isOngoing
                          ? "bg-emerald-500 border-emerald-400 text-slate-950 animate-pulse"
                          : "bg-slate-900 border-slate-700 text-slate-400 group-hover:border-slate-500"
                      }`}>
                        {isCompleted ? <Check size={14} /> : <Calendar size={13} />}
                      </div>
                    </div>

                    {/* Timeline Event Card */}
                    <div className={`flex-1 border rounded-2xl p-4 transition-all w-full ${
                      isSelected
                        ? "bg-slate-900 border-blue-500/60 shadow-lg"
                        : "bg-slate-950 border-slate-900 hover:border-slate-800"
                    }`}>
                      <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                        <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${getStatusColor(event.status)}`}>
                          {getStatusLabel(event.status)}
                        </span>
                        <div className="flex items-center gap-1 text-slate-500 text-xs font-semibold">
                          <Clock size={12} />
                          <span>{event.date}</span>
                        </div>
                      </div>

                      <h3 className={`text-sm font-bold transition-colors ${isSelected ? 'text-blue-400' : 'text-slate-200 group-hover:text-white'}`}>
                        {t(event.title)}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 truncate max-w-full">
                        {t(event.desc)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Detailed Inspector */}
        <div className="lg:col-span-5">
          <div className="sticky top-20">
            <GlassCard hoverEffect={false}>
              <div className="flex items-center gap-2 mb-4 text-xs font-bold text-blue-500">
                <AlertCircle size={15} />
                <span>{t({ en: "Selected Milestone Details", es: "Detalles del Hito Seleccionado", hi: "चयनित मील के पत्थर का विवरण" })}</span>
              </div>

              <h2 className="text-xl font-bold text-white mb-1">
                {t(selectedEvent.title)}
              </h2>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-4">
                <Calendar size={13} className="text-blue-500" />
                <span>{selectedEvent.date}</span>
                <span>•</span>
                <span className="text-slate-500 uppercase">{selectedEvent.status}</span>
              </div>

              <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 mb-6">
                <p className="text-xs text-slate-300 leading-relaxed">
                  {t(selectedEvent.desc)}
                </p>
              </div>

              <div className="space-y-3.5 mb-6">
                <h3 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider">
                  {t({ en: "Voter Action Checklist", es: "Lista de Acciones para el Votante", hi: "मतदाता कार्रवाई चेकलिस्ट" })}
                </h3>

                {selectedEvent.id === "1" && (
                  <ul className="space-y-2 text-xs text-slate-400">
                    <li className="flex items-center gap-2">
                      <ShieldCheck size={14} className="text-blue-500" />
                      <span>{t({ en: "Verify name matches national registry database.", es: "Verificar nombre en el padrón.", hi: "सत्यापित करें कि नाम राष्ट्रीय रजिस्ट्री डेटाबेस से मेल खाता है।" })}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck size={14} className="text-blue-500" />
                      <span>{t({ en: "Submit Form 6 if registering as a first-time voter.", es: "Presentar Formulario 6 si es nuevo elector.", hi: "पहली बार मतदाता के रूप में पंजीकरण करने पर फॉर्म 6 जमा करें।" })}</span>
                    </li>
                  </ul>
                )}

                {selectedEvent.id !== "1" && (
                  <ul className="space-y-2 text-xs text-slate-400">
                    <li className="flex items-center gap-2">
                      <ShieldCheck size={14} className="text-blue-500" />
                      <span>{t({ en: "Monitor constituency notices on Election Commission portals.", es: "Monitorear avisos en el portal del instituto.", hi: "चुनाव आयोग के पोर्टलों पर निर्वाचन क्षेत्र के नोटिस की निगरानी करें।" })}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck size={14} className="text-blue-500" />
                      <span>{t({ en: "Check local polling station directions and operating hours.", es: "Verificar ubicación y horarios de la casilla.", hi: "स्थानीय मतदान केंद्र के निर्देशों और संचालन के घंटों की जांच करें।" })}</span>
                    </li>
                  </ul>
                )}
              </div>

              <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-3.5 text-[10px] text-blue-400 leading-normal">
                <strong>{t({ en: "Constitutional Notice", es: "Aviso Constitucional", hi: "संवैधानिक सूचना" })}:</strong>{" "}
                {t({
                  en: "Dates listed here are subject to official decree. Changes are announced via government gazettes and public broadcast media.",
                  es: "Las fechas están sujetas a decreto oficial. Cualquier cambio se publicará en los boletines oficiales del Estado.",
                  hi: "यहाँ सूचीबद्ध तारीखें आधिकारिक डिक्री के अधीन हैं। बदलावों की घोषणा सरकारी राजपत्रों और सार्वजनिक प्रसारण मीडिया के माध्यम से की जाती है।"
                })}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
