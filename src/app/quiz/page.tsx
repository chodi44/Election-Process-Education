"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import { useAccessibility } from "@/context/AccessibilityContext";
import { quizQuestions, QuizQuestion } from "@/data/electionData";
import { GlassCard } from "@/components/GlassCard";
import { jsPDF } from "jspdf";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Award, CheckCircle2, XCircle, ChevronRight, HelpCircle, Trophy, Download, Play, RefreshCw } from "lucide-react";

export default function QuizArenaPage() {
  const { isSpeechActive, speak, t, language } = useAccessibility();
  const { userProfile, addQuizRecord, unlockBadge, hasBadge } = useAppContext();

  // Quiz States
  const [quizStarted, setQuizStarted] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState<"beginner" | "intermediate" | "advanced">("beginner");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  // Filter questions by difficulty
  const getQuestions = (): QuizQuestion[] => {
    if (selectedDifficulty === "beginner") {
      return quizQuestions.slice(0, 3); // Q1, Q2, Q3
    } else if (selectedDifficulty === "intermediate") {
      return quizQuestions.slice(3, 6); // Q4, Q5, Q6
    } else {
      return quizQuestions.slice(6, 8); // Q7, Q8
    }
  };

  const currentQuestions = getQuestions();
  const currentQuestion = currentQuestions[currentQuestionIndex];

  const handleDifficultySelect = (difficulty: "beginner" | "intermediate" | "advanced") => {
    setSelectedDifficulty(difficulty);
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);

    const firstQ = getQuestions()[0];
    if (isSpeechActive) {
      speak(`${t({ en: "Question 1", es: "Pregunta 1", hi: "प्रश्न 1" })}. ${t(firstQ.question)}`);
    }
  };

  const handleOptionSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOptionIndex(idx);
  };

  const submitAnswer = () => {
    if (selectedOptionIndex === null || isAnswered) return;
    setIsAnswered(true);

    const isCorrect = selectedOptionIndex === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    if (isSpeechActive) {
      const outcome = isCorrect
        ? t({ en: "Correct! ", es: "¡Correcto! ", hi: "सही! " })
        : t({ en: "Incorrect. ", es: "Incorrecto. ", hi: "गलत। " });
      speak(`${outcome}. ${t(currentQuestion.explanation)}`);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      const nextIdx = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIdx);
      setSelectedOptionIndex(null);
      setIsAnswered(false);

      if (isSpeechActive) {
        speak(`${t({ en: "Next Question", es: "Siguiente Pregunta", hi: "अगला प्रश्न" })}. ${t(currentQuestions[nextIdx].question)}`);
      }
    } else {
      // Quiz Finished
      setShowResults(true);
      addQuizRecord({
        id: `qrec-${Date.now()}`,
        difficulty: selectedDifficulty,
        score: score + (selectedOptionIndex === currentQuestion.correctIndex ? 1 : 0),
        totalQuestions: currentQuestions.length
      });

      const finalScore = score + (selectedOptionIndex === currentQuestion.correctIndex ? 1 : 0);
      const isPass = finalScore / currentQuestions.length >= 0.7;

      if (isPass) {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
        unlockBadge("quiz_novice");
        if (finalScore === currentQuestions.length) {
          unlockBadge("quiz_master");
        }
      }

      if (isSpeechActive) {
        speak(
          t({
            en: `Quiz completed! You scored ${finalScore} out of ${currentQuestions.length}.`,
            es: `¡Examen completado! Acertaste ${finalScore} de ${currentQuestions.length}.`,
            hi: `प्रश्नोत्तरी पूरी हो गई! आपने ${currentQuestions.length} में से ${finalScore} अंक प्राप्त किए।`
          })
        );
      }
    }
  };

  const downloadCertificate = () => {
    const doc = new jsPDF("l", "mm", "a4"); // Landscape
    const userName = userProfile?.name || "Citizen Learner";
    const difficultyName = selectedDifficulty.toUpperCase();

    // Border Frame
    doc.setDrawColor(37, 99, 235); // Blue border
    doc.setLineWidth(4);
    doc.rect(8, 8, 281, 194);

    doc.setDrawColor(245, 158, 11); // Gold inner border
    doc.setLineWidth(1);
    doc.rect(12, 12, 273, 186);

    // Title
    doc.setTextColor(31, 41, 55);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);
    doc.text("CERTIFICATE OF CIVIC ACHIEVEMENT", 148, 45, { align: "center" });

    // Ribbon Graphic
    doc.setFillColor(245, 158, 11);
    doc.rect(108, 52, 80, 2, "F");

    // Presented to text
    doc.setFont("helvetica", "italic");
    doc.setFontSize(14);
    doc.setTextColor(75, 85, 99);
    doc.text("This is proudly presented to", 148, 70, { align: "center" });

    // User Name
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(29, 78, 216); // Deep blue
    doc.text(userName, 148, 88, { align: "center" });

    // Description text
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(55, 65, 81);
    const descText = `For successfully completing the ${difficultyName} Civic Literacy Examination on the Election Process Education Assistant, demonstrating a solid understanding of voter registration, EVM voting systems, and democratic rights.`;
    const splitDesc = doc.splitTextToSize(descText, 200);
    doc.text(splitDesc, 148, 108, { align: "center" });

    // Awarded date & score
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(`Level: ${difficultyName}`, 60, 150);
    doc.text(`Score: ${score}/${currentQuestions.length} (PASS)`, 60, 158);

    doc.text("CivicEd Board Administrator", 238, 150, { align: "center" });
    doc.setDrawColor(156, 163, 175);
    doc.line(198, 152, 278, 152);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.text("Authorized Non-partisan Signature", 238, 157, { align: "center" });

    // Date
    doc.setFont("helvetica", "normal");
    doc.text(`Date: ${new Date().toISOString().split("T")[0]}`, 148, 175, { align: "center" });

    doc.save(`CivicEd_Certificate_${userName.replace(/\s+/g, "_")}.pdf`);
  };

  const quizPassScore = score / currentQuestions.length >= 0.7;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mb-3">
          {t({ en: "Civic Knowledge Quiz Arena", es: "Pruebas de Conocimiento Cívico", hi: "नागरिक ज्ञान प्रश्नोत्तरी क्षेत्र" })}
        </h1>
        <p className="text-sm text-slate-400">
          {t({
            en: "Test your understanding of the election guidelines and secure mechanisms. Achieve a passing score of 70% or more to earn your digital civic certificate.",
            es: "Prueba tu conocimiento sobre las reglas electorales. Logra un puntaje de 70% o más para obtener tu certificado digital.",
            hi: "चुनावी दिशानिर्देशों और सुरक्षित तंत्रों के बारे में अपनी समझ का परीक्षण करें। डिजिटल नागरिक प्रमाण पत्र प्राप्त करने के लिए 70% या अधिक अंक प्राप्त करें।"
          })}
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        {!quizStarted ? (
          /* PRE-QUIZ SETUP */
          <GlassCard hoverEffect={false} className="text-center py-10">
            <Trophy size={48} className="mx-auto mb-4 text-amber-500 animate-bounce" />
            <h2 className="text-xl font-bold text-white mb-2">
              {t({ en: "Choose Your Examination Level", es: "Elige tu Nivel de Examen", hi: "अपने परीक्षा स्तर का चयन करें" })}
            </h2>
            <p className="text-xs text-slate-400 mb-6 max-w-md mx-auto">
              {t({
                en: "Choose a difficulty setting matching your experience. Each level triggers a distinct set of civic questions.",
                es: "Selecciona el nivel que mejor se adapte a tu nivel. Cada uno tiene preguntas específicas.",
                hi: "अपने अनुभव के अनुसार कठिनाई स्तर चुनें। प्रत्येक स्तर पर अलग-अलग प्रश्न पूछे जाएंगे।"
              })}
            </p>

            <div className="flex justify-center gap-3 mb-8">
              {(["beginner", "intermediate", "advanced"] as const).map((diff) => (
                <button
                  key={diff}
                  onClick={() => handleDifficultySelect(diff)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                    selectedDifficulty === diff
                      ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-600/20"
                      : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {t({
                    en: diff.charAt(0).toUpperCase() + diff.slice(1),
                    es: diff === "beginner" ? "Principiante" : diff === "intermediate" ? "Intermedio" : "Avanzado",
                    hi: diff === "beginner" ? "प्रारंभिक" : diff === "intermediate" ? "मध्यम" : "उच्च"
                  })}
                </button>
              ))}
            </div>

            <button
              onClick={startQuiz}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-full shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 mx-auto transition-transform transform hover:-translate-y-0.5"
            >
              <Play size={14} fill="currentColor" />
              <span>{t({ en: "Start Examination", es: "Comenzar Examen", hi: "परीक्षा शुरू करें" })}</span>
            </button>
          </GlassCard>
        ) : showResults ? (
          /* QUIZ RESULTS DISPLAY */
          <GlassCard hoverEffect={false} className="text-center py-10">
            <Trophy size={54} className={`mx-auto mb-4 ${quizPassScore ? 'text-amber-400' : 'text-slate-500'}`} />
            <h2 className="text-2xl font-bold text-white mb-2">
              {quizPassScore
                ? t({ en: "Congratulations! You Passed!", es: "¡Felicidades! ¡Aprobaste!", hi: "बधाई हो! आप उत्तीर्ण हुए!" })
                : t({ en: "Keep Practicing!", es: "¡Sigue Practicando!", hi: "अभ्यास करते रहें!" })}
            </h2>
            <p className="text-sm text-slate-400 mb-6">
              {t({
                en: `You correctly answered ${score} out of ${currentQuestions.length} questions.`,
                es: `Contestaste correctamente ${score} de ${currentQuestions.length} preguntas.`,
                hi: `आपने ${currentQuestions.length} में से ${score} प्रश्नों के सही उत्तर दिए हैं।`
              })}
            </p>

            <div className="flex justify-center gap-4 flex-wrap">
              {quizPassScore && (
                <button
                  onClick={downloadCertificate}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-transform transform hover:-translate-y-0.5"
                >
                  <Download size={14} />
                  <span>{t({ en: "Download Civic Certificate", es: "Descargar Certificado", hi: "नागरिक प्रमाण पत्र डाउनलोड करें" })}</span>
                </button>
              )}

              <button
                onClick={startQuiz}
                className="px-5 py-2.5 bg-slate-905 border border-slate-800 text-slate-300 hover:text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-colors"
              >
                <RefreshCw size={14} />
                <span>{t({ en: "Retake Quiz", es: "Volver a Intentar", hi: "पुनः प्रयास करें" })}</span>
              </button>
            </div>
          </GlassCard>
        ) : (
          /* ACTIVE QUESTIONS SCREEN */
          <GlassCard hoverEffect={false}>
            {/* Progress indicators */}
            <div className="flex justify-between items-center gap-4 mb-4">
              <span className="text-[10px] uppercase font-black text-slate-500">
                {selectedDifficulty.toUpperCase()} LEVEL
              </span>
              <span className="text-xs text-slate-400 font-semibold">
                {t({ en: "Question", es: "Pregunta", hi: "प्रश्न" })} {currentQuestionIndex + 1} / {currentQuestions.length}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-950 border border-slate-900 rounded-full h-1.5 mb-6 overflow-hidden">
              <div
                className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex) / currentQuestions.length) * 100}%` }}
              />
            </div>

            {/* Question Text */}
            <h3 className="text-base font-bold text-white mb-6">
              {t(currentQuestion.question)}
            </h3>

            {/* Options List */}
            <div className="space-y-3 mb-6">
              {(currentQuestion.options[language] || currentQuestion.options["en"]).map((option, idx) => {
                const isSelected = selectedOptionIndex === idx;
                const isCorrectOption = idx === currentQuestion.correctIndex;

                let cardStyle = "bg-slate-950 border-slate-900 text-slate-300 hover:bg-slate-900/50 hover:border-slate-800";
                let Icon = null;

                if (isAnswered) {
                  if (isCorrectOption) {
                    cardStyle = "bg-emerald-500/10 border-emerald-500/50 text-emerald-400 font-semibold";
                    Icon = <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />;
                  } else if (isSelected) {
                    cardStyle = "bg-red-500/10 border-red-500/50 text-red-400 font-semibold";
                    Icon = <XCircle size={16} className="text-red-400 shrink-0" />;
                  } else {
                    cardStyle = "bg-slate-950 border-slate-900/60 text-slate-500 opacity-60";
                  }
                } else if (isSelected) {
                  cardStyle = "bg-blue-600/10 border-blue-500 text-blue-400 font-semibold";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(idx)}
                    disabled={isAnswered}
                    className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between gap-4 text-xs transition-all ${cardStyle}`}
                  >
                    <span>{option}</span>
                    {Icon}
                  </button>
                );
              })}
            </div>

            {/* Explanation box on submit */}
            {isAnswered && (
              <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 mb-6 text-xs text-slate-400 leading-relaxed">
                <strong className="text-slate-300 block mb-1">
                  💡 {t({ en: "Explanation", es: "Explicación", hi: "स्पष्टीकरण" })}:
                </strong>
                {t(currentQuestion.explanation)}
              </div>
            )}

            {/* Next / Submit buttons */}
            <div className="flex justify-end">
              {!isAnswered ? (
                <button
                  onClick={submitAnswer}
                  disabled={selectedOptionIndex === null}
                  className={`px-5 py-2.5 text-xs font-bold rounded-lg transition-all ${
                    selectedOptionIndex === null
                      ? "bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20"
                  }`}
                >
                  {t({ en: "Submit Answer", es: "Enviar Respuesta", hi: "उत्तर जमा करें" })}
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg shadow-lg shadow-blue-600/20 flex items-center gap-1.5 transition-transform transform hover:-translate-y-0.5"
                >
                  <span>
                    {currentQuestionIndex === currentQuestions.length - 1
                      ? t({ en: "Finish Quiz", es: "Terminar Examen", hi: "समाप्त करें" })
                      : t({ en: "Next Question", es: "Siguiente Pregunta", hi: "अगला प्रश्न" })}
                  </span>
                  <ChevronRight size={14} />
                </button>
              )}
            </div>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
