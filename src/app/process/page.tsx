"use client";

import React, { useState } from "react";
import { electionSteps, ProcessStep } from "@/data/electionData";
import { useAccessibility } from "@/context/AccessibilityContext";
import { useAppContext } from "@/context/AppContext";
import { GlassCard } from "@/components/GlassCard";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserPlus,
  CheckSquare,
  Megaphone,
  Vote,
  Calculator,
  Award,
  ArrowRight,
  CheckCircle,
  HelpCircle,
  PlayCircle
} from "lucide-react";

// Helper to resolve icon by string name
const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case "UserPlus":
      return UserPlus;
    case "CheckSquare":
      return CheckSquare;
    case "Megaphone":
      return Megaphone;
    case "Vote":
      return Vote;
    case "Calculator":
      return Calculator;
    case "Award":
      return Award;
    default:
      return HelpCircle;
  }
};

export default function ProcessPage() {
  const { isSpeechActive, speak, t, language } = useAccessibility();
  const { completedLessons, completeLesson, unlockBadge } = useAppContext();
  const [activeStepId, setActiveStepId] = useState<string>("registration");

  const activeStep = electionSteps.find((s) => s.id === activeStepId) || electionSteps[0];

  const handleStepClick = (step: ProcessStep) => {
    setActiveStepId(step.id);
    if (isSpeechActive) {
      speak(`${t(step.title)}. ${t(step.shortDesc)}`);
    }
  };

  const handleMarkAsCompleted = () => {
    completeLesson(activeStep.id);
    
    // Check if all 6 steps are completed to award "civic_scholar" badge
    const newlyCompletedCount = completedLessons.includes(activeStep.id) 
      ? completedLessons.length 
      : completedLessons.length + 1;
      
    if (newlyCompletedCount >= 6) {
      unlockBadge("civic_scholar");
    }
  };

  const isCurrentCompleted = completedLessons.includes(activeStep.id);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mb-3">
          {t({ en: "The Democratic Election Journey", es: "El Viaje de la Elección Democrática", hi: "लोकतांत्रिक चुनाव यात्रा" })}
        </h1>
        <p className="text-sm text-slate-400">
          {t({
            en: "An election is not just a single day; it is a structured, secure, multi-phase public process. Explore each stage below.",
            es: "Una elección no es solo un día; es un proceso público estructurado, seguro y de múltiples etapas. Explora cada fase.",
            hi: "चुनाव केवल एक दिन का काम नहीं है; यह एक संरचित, सुरक्षित और बहु-चरणीय सार्वजनिक प्रक्रिया है। नीचे प्रत्येक चरण का अन्वेषण करें।"
          })}
        </p>
      </div>

      {/* Interactive Flowchart Menu */}
      <div className="mb-12 overflow-x-auto pb-4">
        <div className="flex items-center justify-between min-w-[850px] gap-2 px-4">
          {electionSteps.map((step, idx) => {
            const Icon = getIconComponent(step.icon);
            const isActive = step.id === activeStepId;
            const isCompleted = completedLessons.includes(step.id);

            return (
              <React.Fragment key={step.id}>
                {/* Step Node */}
                <button
                  onClick={() => handleStepClick(step)}
                  className={`flex flex-col items-center text-center p-3 rounded-2xl border transition-all cursor-pointer w-28 group relative ${
                    isActive
                      ? "bg-blue-600 border-blue-500 text-white scale-105 shadow-lg shadow-blue-600/20"
                      : "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                  }`}
                >
                  {/* Completed Badge Indicator */}
                  {isCompleted && (
                    <div className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-slate-950 rounded-full p-0.5 border border-slate-950">
                      <CheckCircle size={10} className="fill-current" />
                    </div>
                  )}

                  <div className={`mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                    isActive 
                      ? "bg-white/10 text-white" 
                      : "bg-slate-800 text-slate-400 group-hover:text-slate-200 group-hover:bg-slate-700"
                  }`}>
                    <Icon size={18} />
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 group-hover:text-slate-400 block mb-0.5">
                    {t({ en: "Step", es: "Paso", hi: "चरण" })} {step.number}
                  </span>
                  <span className="text-xs font-bold truncate max-w-full">
                    {t(step.title)}
                  </span>
                </button>

                {/* Connector arrow (except last) */}
                {idx < electionSteps.length - 1 && (
                  <div className="text-slate-700 flex-1 flex justify-center items-center">
                    <ArrowRight size={16} className="animate-pulse" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Main content display for selected step */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Detailed Description Panel */}
            <div className="lg:col-span-7 h-full">
              <GlassCard hoverEffect={false} className="h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-500">
                      {React.createElement(getIconComponent(activeStep.icon), { size: 24 })}
                    </div>
                    <div>
                      <span className="text-xs uppercase font-extrabold tracking-widest text-slate-500 block">
                        {t({ en: "Election Phase", es: "Fase Electoral", hi: "चुनावी चरण" })} {activeStep.number} / 6
                      </span>
                      <h2 className="text-xl font-bold text-white">
                        {t(activeStep.title)}
                      </h2>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6 font-semibold bg-slate-950/40 p-3 rounded-xl border border-slate-900">
                    {t(activeStep.shortDesc)}
                  </p>

                  <h3 className="text-xs uppercase font-bold text-slate-500 mb-2.5 tracking-wider">
                    {t({ en: "Detailed Explanation", es: "Explicación Detallada", hi: "विस्तृत विवरण" })}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-6">
                    {t(activeStep.detailedDesc)}
                  </p>
                </div>

                <div className="border-t border-slate-800/80 pt-4 flex flex-wrap gap-4 items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isSpeechActive && (
                      <button
                        onClick={() => speak(t(activeStep.detailedDesc))}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-lg text-xs"
                      >
                        <PlayCircle size={14} className="text-emerald-400" />
                        <span>{t({ en: "Read Detailed Guide", es: "Leer Guía Completa", hi: "विस्तृत विवरण पढ़ें" })}</span>
                      </button>
                    )}
                  </div>

                  <button
                    onClick={handleMarkAsCompleted}
                    disabled={isCurrentCompleted}
                    className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${
                      isCurrentCompleted
                        ? "bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20"
                    }`}
                  >
                    {isCurrentCompleted ? (
                      <>
                        <CheckCircle size={14} className="text-emerald-500" />
                        <span>{t({ en: "Completed", es: "Completado", hi: "पूर्ण" })}</span>
                      </>
                    ) : (
                      <span>{t({ en: "Mark as Read", es: "Marcar como Leído", hi: "पढ़ा हुआ चिह्नित करें" })}</span>
                    )}
                  </button>
                </div>
              </GlassCard>
            </div>

            {/* Infographic Checklists Panel */}
            <div className="lg:col-span-5 h-full">
              <GlassCard hoverEffect={false} className="h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-1.5">
                    <CheckSquare size={16} className="text-emerald-500" />
                    <span>{t({ en: "Key Sub-Processes & Milestones", es: "Subprocesos y Metas Clave", hi: "प्रमुख उप-प्रक्रियाएं और मील के पत्थर" })}</span>
                  </h3>

                  <div className="space-y-3.5">
                    {(activeStep.milestones[language] || activeStep.milestones["en"]).map((milestone, idx) => (
                      <div key={idx} className="flex gap-3 bg-slate-950 border border-slate-900/60 rounded-xl p-3 items-start">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-bold mt-0.5">
                          {idx + 1}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-200 mb-1">{milestone}</h4>
                          <p className="text-[10px] text-slate-500 leading-normal">
                            {t({
                              en: "Essential requirement during this phase of the electoral cycle.",
                              es: "Requisito esencial durante esta etapa del ciclo electoral.",
                              hi: "चुनावी चक्र के इस चरण के दौरान आवश्यक आवश्यकता।"
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 mt-6 text-[10px] text-slate-500 leading-relaxed">
                  <strong>💡 {t({ en: "Educational Tip", es: "Consejo Educativo", hi: "शैक्षिक टिप" })}:</strong>{" "}
                  {activeStep.id === "registration" && t({
                    en: "Always register early. Registration closes in each constituency a few weeks before the voting day.",
                    es: "Regístrate con tiempo. El registro cierra unas semanas antes del día de la votación.",
                    hi: "हमेशा जल्दी पंजीकरण करें। मतदान के दिन से कुछ सप्ताह पहले पंजीकरण बंद हो जाता है।"
                  })}
                  {activeStep.id === "verification" && t({
                    en: "Check details online using the National Voter Portal. Small typos in address or spelling can be fixed online.",
                    es: "Verifica en línea. Errores ortográficos o de dirección pueden corregirse fácilmente en el portal.",
                    hi: "राष्ट्रीय मतदाता पोर्टल पर विवरण जांचें। छोटे टाइपो में सुधार ऑनलाइन किया जा सकता है।"
                  })}
                  {activeStep.id === "campaigning" && t({
                    en: "Use the quiet period before voting day to calmly reflect on candidate manifestos and make your choice.",
                    es: "Usa el periodo de silencio antes del voto para reflexionar sobre las propuestas y tomar tu decisión.",
                    hi: "वोट डालने से पहले की मौन अवधि का उपयोग उम्मीदवारों के घोषणापत्रों पर विचार करने के लिए करें।"
                  })}
                  {activeStep.id === "voting" && t({
                    en: "Ensure you locate your correct booth. Voting is entirely secret; nobody has access to see your input.",
                    es: "Asegúrate de localizar tu casilla. El voto es libre y secreto; nadie puede ver tu selección.",
                    hi: "सही मतदान केंद्र का पता लगाएं। मतदान पूरी तरह से गुप्त है; कोई भी आपके वोट को नहीं देख सकता।"
                  })}
                  {activeStep.id === "counting" && t({
                    en: "Representatives of all major candidates inspect locks and seals before the EVM data registers are read.",
                    es: "Representantes de todos los candidatos verifican sellos y firmas antes de leer las urnas electrónicas.",
                    hi: "सभी प्रमुख उम्मीदवारों के प्रतिनिधि मतगणना शुरू होने से पहले ताले और सील का निरीक्षण करते हैं।"
                  })}
                  {activeStep.id === "results" && t({
                    en: "Constitutional governance is established upon official publication of results by the Election Commission.",
                    es: "El gobierno constitucional se formaliza con la publicación oficial de actas por parte del instituto.",
                    hi: "चुनाव आयोग द्वारा परिणामों के आधिकारिक प्रकाशन के साथ संवैधानिक शासन स्थापित होता है।"
                  })}
                </div>
              </GlassCard>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
