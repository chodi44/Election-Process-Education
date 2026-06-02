"use client";

import React from "react";
import { useAppContext, Badge } from "@/context/AppContext";
import { useAccessibility } from "@/context/AccessibilityContext";
import { GlassCard } from "@/components/GlassCard";
import { electionSteps } from "@/data/electionData";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Trophy,
  Trash2,
  Lock,
  Unlock,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  FileText
} from "lucide-react";
import Link from "next/link";

interface BadgeDetail {
  id: string;
  title: { en: string; es: string; hi: string };
  desc: { en: string; es: string; hi: string };
  icon: string;
}

const ALL_BADGES: BadgeDetail[] = [
  {
    id: "voter_ready",
    title: { en: "Eligible Voter", es: "Votante Elegible", hi: "योग्य मतदाता" },
    desc: { en: "Checked eligibility and verified requirements.", es: "Verificó su elegibilidad y requisitos.", hi: "अपनी पात्रता जांची और आवश्यकताओं को सत्यापित किया।" },
    icon: "ShieldAlert"
  },
  {
    id: "registered",
    title: { en: "Registered Citizen", es: "Ciudadano Registrado", hi: "पंजीकृत नागरिक" },
    desc: { en: "Simulated registration and generated a Voter ID card.", es: "Simuló el registro y generó su credencial electoral.", hi: "पंजीकरण का अनुकरण किया और मतदाता पहचान पत्र बनाया।" },
    icon: "FileSignature"
  },
  {
    id: "first_vote",
    title: { en: "First Vote Cast", es: "Primer Voto Emitido", hi: "पहला वोट डाला" },
    desc: { en: "Successfully simulated casting a vote using the EVM & VVPAT.", es: "Simuló con éxito la emisión del voto en el EVM y VVPAT.", hi: "EVM और VVPAT का उपयोग करके सफलतापूर्वक वोट डाला।" },
    icon: "Vote"
  },
  {
    id: "quiz_novice",
    title: { en: "Civic Learner", es: "Estudiante Cívico", hi: "नागरिक शिक्षार्थी" },
    desc: { en: "Completed a quiz and scored points.", es: "Completó un cuestionario y sumó puntos.", hi: "एक प्रश्नोत्तरी पूरी की और अंक प्राप्त किए।" },
    icon: "BookOpen"
  },
  {
    id: "quiz_master",
    title: { en: "Democracy Champion", es: "Campeón de la Democracia", hi: "लोकतंत्र चैंपियन" },
    desc: { en: "Scored 100% on any quiz level.", es: "Obtuvo el 100% en cualquier nivel del cuestionario.", hi: "किसी भी प्रश्नोत्तरी स्तर पर 100% अंक प्राप्त किए।" },
    icon: "Trophy"
  },
  {
    id: "civic_scholar",
    title: { en: "Election Scholar", es: "Erudito Electoral", hi: "चुनाव विद्वान" },
    desc: { en: "Completed all 6 election process modules.", es: "Completó los 6 módulos del proceso electoral.", hi: "सभी 6 चुनाव प्रक्रिया मॉड्यूल पूरे किए।" },
    icon: "Award"
  }
];

export default function DashboardPage() {
  const { isSpeechActive, speak, t } = useAccessibility();
  const {
    userProfile,
    completedLessons,
    bookmarkedLessons,
    quizRecords,
    badges,
    resetAllProgress,
    hasBadge
  } = useAppContext();

  // Handle TTS
  const handleHover = (text: string) => {
    if (isSpeechActive) speak(text);
  };

  // Calculate learning progress metrics
  const completedProcessStepsCount = electionSteps.filter((step) =>
    completedLessons.includes(step.id)
  ).length;

  const totalLessonsGoal = 6;
  const learningPercentage = Math.round((completedProcessStepsCount / totalLessonsGoal) * 100);

  // Recommendations Logic
  const getRecommendations = () => {
    const list = [];
    if (!userProfile?.isRegistered) {
      list.push({
        text: t({ en: "Try Voter Registration simulator", es: "Prueba el simulador de registro electoral", hi: "मतदाता पंजीकरण सिम्युलेटर का प्रयास करें" }),
        href: "/simulator"
      });
    } else if (quizRecords.length === 0) {
      list.push({
        text: t({ en: "Attempt the Civic Quiz to earn your certificate", es: "Realiza el examen cívico para obtener tu certificado", hi: "अपना प्रमाणपत्र प्राप्त करने के लिए नागरिक प्रश्नोत्तरी का प्रयास करें" }),
        href: "/quiz"
      });
    }

    if (completedProcessStepsCount < 6) {
      list.push({
        text: t({ en: "Complete all stages of the Election Process Guide", es: "Completa todas las etapas de la guía electoral", hi: "चुनाव प्रक्रिया गाइड के सभी चरणों को पूरा करें" }),
        href: "/process"
      });
    }

    if (list.length === 0) {
      list.push({
        text: t({ en: "Explore global democratic models in the About section", es: "Explora los modelos democráticos globales en Acerca de", hi: "परिचय अनुभाग में वैश्विक लोकतांत्रिक मॉडलों का अन्वेषण करें" }),
        href: "/about"
      });
    }
    return list;
  };

  const recommendations = getRecommendations();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-6 border-b border-slate-900">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">
            {t({ en: "Your Civic Progress Dashboard", es: "Tu Panel de Progreso Cívico", hi: "आपका नागरिक प्रगति डैशबोर्ड" })}
          </h1>
          <p className="text-sm text-slate-400">
            {t({
              en: "Track your completed lessons, test score histories, and unlock specialized badges.",
              es: "Monitorea tus lecciones leídas, historial de exámenes e insignias obtenidas.",
              hi: "अपने पूरे किए गए पाठों, परीक्षण स्कोर इतिहास को ट्रैक करें, और विशेष बैज अनलॉक करें।"
            })}
          </p>
        </div>

        <button
          onClick={resetAllProgress}
          className="px-4 py-2 border border-red-500/30 hover:border-red-500 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
        >
          <Trash2 size={13} />
          <span>{t({ en: "Reset All Progress", es: "Reiniciar Todo", hi: "प्रगति रीसेट करें" })}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Progress & Recommendations */}
        <div className="lg:col-span-8 space-y-8">
          {/* Progress Metrics Panel */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Learning completed */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <BookOpen className="text-blue-500 mb-3 h-6 w-6" />
              <h3 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider mb-1">
                {t({ en: "Modules Completed", es: "Módulos Completados", hi: "पूर्ण मॉड्यूल" })}
              </h3>
              <p className="text-2xl font-black text-white">{completedProcessStepsCount} / 6</p>
              <div className="w-full bg-slate-950 rounded-full h-1 mt-3 overflow-hidden">
                <div className="bg-blue-500 h-1" style={{ width: `${learningPercentage}%` }} />
              </div>
            </div>

            {/* Quizzes attempted */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <Trophy className="text-amber-500 mb-3 h-6 w-6" />
              <h3 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider mb-1">
                {t({ en: "Quizzes Answered", es: "Evaluaciones Hechas", hi: "उत्तरित प्रश्नोत्तरी" })}
              </h3>
              <p className="text-2xl font-black text-white">{quizRecords.length}</p>
              <span className="text-[10px] text-slate-500 mt-2 block">
                {t({ en: "Verify certificate in Quiz Arena", es: "Genera tu título en exámenes", hi: "प्रश्नोत्तरी में प्रमाणपत्र जांचें" })}
              </span>
            </div>

            {/* Badges Count */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <Award className="text-emerald-500 mb-3 h-6 w-6" />
              <h3 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider mb-1">
                {t({ en: "Badges Earned", es: "Insignias Ganadas", hi: "अर्जित बैज" })}
              </h3>
              <p className="text-2xl font-black text-white">{badges.length} / 6</p>
              <span className="text-[10px] text-slate-500 mt-2 block">
                {t({ en: "Unlock badges by simulating steps", es: "Desbloquea simulando procesos", hi: "प्रक्रियाओं का अनुकरण कर बैज खोलें" })}
              </span>
            </div>
          </div>

          {/* Recommendations and next tasks */}
          <GlassCard hoverEffect={false}>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <AlertCircle size={16} className="text-blue-500" />
              <span>{t({ en: "Recommended Next Actions", es: "Siguientes Acciones Recomendadas", hi: "अनुशंसित अगली कार्रवाइयां" })}</span>
            </h3>

            <div className="space-y-3">
              {recommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 bg-slate-950 border border-slate-900 rounded-xl p-3.5"
                >
                  <span className="text-xs text-slate-350">{rec.text}</span>
                  <Link
                    href={rec.href}
                    className="flex items-center gap-1 text-[11px] font-bold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span>{t({ en: "Go to section", es: "Ir a sección", hi: "अनुभाग पर जाएँ" })}</span>
                    <ExternalLink size={12} />
                  </Link>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Quiz records list */}
          <GlassCard hoverEffect={false}>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <FileText size={16} className="text-amber-500" />
              <span>{t({ en: "Quiz Score History", es: "Historial de Calificaciones", hi: "प्रश्नोत्तरी स्कोर इतिहास" })}</span>
            </h3>

            {quizRecords.length > 0 ? (
              <div className="space-y-3">
                {quizRecords.map((record, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center bg-slate-950 border border-slate-900 p-3 rounded-xl text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-blue-500" />
                      <span className="font-bold text-slate-200">{record.difficulty.toUpperCase()}</span>
                      <span className="text-slate-500">({record.date})</span>
                    </div>
                    <span className="font-black text-emerald-400">{record.score} / {record.totalQuestions}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic text-center py-6">
                {t({ en: "No quiz scores recorded yet.", es: "No hay calificaciones registradas.", hi: "अभी तक कोई स्कोर दर्ज नहीं है।" })}
              </p>
            )}
          </GlassCard>
        </div>

        {/* Right Column: Badge Album */}
        <div className="lg:col-span-4">
          <GlassCard hoverEffect={false} className="h-full flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Award size={16} className="text-emerald-500" />
                <span>{t({ en: "Civic Badge Collection", es: "Colección de Insignias", hi: "नागरिक बैज संग्रह" })}</span>
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {ALL_BADGES.map((badge) => {
                  const unlocked = hasBadge(badge.id);
                  return (
                    <div
                      key={badge.id}
                      className={`border rounded-2xl p-3 flex flex-col items-center text-center transition-all ${
                        unlocked
                          ? "bg-slate-950 border-blue-500/50 text-white shadow-md shadow-blue-500/5"
                          : "bg-slate-950/40 border-slate-900/60 text-slate-650 opacity-40"
                      }`}
                      onMouseEnter={() => handleHover(t(badge.title) + ", " + t(badge.desc))}
                    >
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center mb-2 border ${
                        unlocked
                          ? "bg-blue-600/10 border-blue-500 text-blue-400"
                          : "bg-slate-900 border-slate-800 text-slate-500"
                      }`}>
                        {unlocked ? <Unlock size={18} /> : <Lock size={18} />}
                      </div>
                      <h4 className="text-[11px] font-black tracking-wide mb-0.5">{t(badge.title)}</h4>
                      <p className="text-[9px] text-slate-500 leading-tight leading-normal line-clamp-2">
                        {t(badge.desc)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-900 rounded-xl p-3 mt-6 text-[10px] text-slate-500 text-center">
              {t({
                en: "Complete simulations and ace exams to unlock badges.",
                es: "Completa simulaciones y exámenes para ganar insignias.",
                hi: "बैज अनलॉक करने के लिए सिमुलेशन और परीक्षा पूरी करें।"
              })}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
