"use client";

import React, { useState, useRef } from "react";
import { useAppContext } from "@/context/AppContext";
import { useAccessibility } from "@/context/AccessibilityContext";
import { GlassCard } from "@/components/GlassCard";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  FileSignature,
  Vote,
  Calculator,
  Award,
  Upload,
  UserCheck,
  CheckCircle,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles
} from "lucide-react";

interface Candidate {
  id: string;
  name: string;
  party: string;
  symbol: string;
  votes: number;
}

const initialCandidates: Candidate[] = [
  { id: "cand1", name: "Sarah Connor", party: "Civic Alliance", symbol: "🕊️", votes: 0 },
  { id: "cand2", name: "John Miller", party: "Progressive Party", symbol: "🚀", votes: 0 },
  { id: "cand3", name: "David Kim", party: "Democratic Union", symbol: "⚖️", votes: 0 },
  { id: "cand4", name: "NOTA", party: "None Of The Above", symbol: "❌", votes: 0 }
];

export default function SimulatorPage() {
  const { isSpeechActive, speak, t } = useAccessibility();
  const { userProfile, updateUserProfile, unlockBadge, hasBadge } = useAppContext();

  // Navigation state: "register" | "vote" | "count" | "results"
  const [stage, setStage] = useState<"register" | "vote" | "count" | "results">("register");

  // Stage 1: Registration Form States
  const [fullName, setFullName] = useState("");
  const [constituency, setConstituency] = useState("");
  const [ageChecked, setAgeChecked] = useState(false);
  const [citizenChecked, setCitizenChecked] = useState(false);
  const [uploadedDoc, setUploadedDoc] = useState<string | null>(null);
  const [isSubmittingReg, setIsSubmittingReg] = useState(false);

  // Stage 2: EVM Voting States
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidates);
  const [vvpatSlip, setVvpatSlip] = useState<Candidate | null>(null);
  const [vvpatStatus, setVvpatStatus] = useState<"empty" | "printing" | "dropped">("empty");
  const [voteCast, setVoteCast] = useState(false);

  // Stage 3: Counting States
  const [countingProgress, setCountingProgress] = useState(0);
  const [isCounting, setIsCounting] = useState(false);

  // Web Audio Context synthesizer for EVM Beep Sound
  const playEvmBeep = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(1000, ctx.currentTime); // 1KHz beep
      osc.connect(gain);
      gain.connect(ctx.destination);

      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.8); // Beep duration 800ms
    } catch (e) {
      console.warn("AudioContext failed or blocked by browser policies", e);
    }
  };

  // Stage 1: Handle Register
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !constituency || !ageChecked || !citizenChecked) return;

    setIsSubmittingReg(true);

    setTimeout(() => {
      const voterCardId = `EPIC-${Math.floor(10000000 + Math.random() * 90000000)}`;
      updateUserProfile({
        name: fullName,
        constituency,
        isRegistered: true,
        voterCardId,
        registrationDate: new Date().toISOString().split("T")[0]
      });

      unlockBadge("registered");
      setIsSubmittingReg(false);
      setStage("vote");

      if (isSpeechActive) {
        speak(
          t({
            en: "Registration complete. Voter ID card generated. Welcome to the EVM Voting simulator.",
            es: "Registro completo. Credencial generada. Bienvenido al simulador de urna electrónica.",
            hi: "पंजीकरण पूरा हो गया। मतदाता पहचान पत्र बन गया है। EVM वोटिंग सिम्युलेटर में आपका स्वागत है।"
          })
        );
      }
    }, 1500);
  };

  const triggerMockDocUpload = () => {
    setUploadedDoc("identification_card.pdf");
    if (isSpeechActive) {
      speak(t({ en: "Document uploaded successfully", es: "Documento cargado correctamente", hi: "दस्तावेज़ सफलतापूर्वक अपलोड हो गया" }));
    }
  };

  // Stage 2: Handle Cast Vote
  const handleCastVote = (candidate: Candidate) => {
    if (voteCast) return;
    setVoteCast(true);
    setVvpatSlip(candidate);
    setVvpatStatus("printing");

    // EVM Beep Sound synthesis
    playEvmBeep();

    // VVPAT screen timing (slip displays for 5 seconds, then drops)
    setTimeout(() => {
      setVvpatStatus("dropped");
      // Add vote count
      setCandidates((prev) =>
        prev.map((c) => (c.id === candidate.id ? { ...c, votes: c.votes + 1 } : c))
      );
      unlockBadge("first_vote");

      // Complete voting step, prompt user to go to counting stage
      setTimeout(() => {
        setStage("count");
        if (isSpeechActive) {
          speak(t({ en: "Vote cast successfully. Advancing to counting strongroom.", es: "Voto emitido. Avanzando a la sala de cómputo.", hi: "वोट सफलतापूर्वक डाला गया। मतगणना कक्ष में आगे बढ़ रहे हैं।" }));
        }
      }, 1000);
    }, 5000);
  };

  // Stage 3: Start Counting
  const startCounting = () => {
    if (isCounting) return;
    setIsCounting(true);
    setCountingProgress(0);

    // Add extra votes to candidate list to show dynamic counting statistics
    const totalSimVotes = 250;
    const interval = setInterval(() => {
      setCountingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsCounting(false);
          // Allocate rest of simulation votes proportionally
          setCandidates((prevCands) => {
            const sum = prevCands.reduce((acc, c) => acc + c.votes, 0);
            return prevCands.map((c, idx) => {
              let added = 0;
              if (idx === 0) added = 104; // Civic Alliance
              else if (idx === 1) added = 76; // Progressive
              else if (idx === 2) added = 55; // Democratic
              else added = 15; // NOTA
              return { ...c, votes: c.votes + added };
            });
          });
          setTimeout(() => {
            setStage("results");
            confetti({
              particleCount: 150,
              spread: 80,
              origin: { y: 0.6 }
            });
          }, 1500);
          return 100;
        }
        return prev + 10;
      });
    }, 400);
  };

  // Reset simulator
  const handleReset = () => {
    setStage("register");
    setFullName("");
    setConstituency("");
    setAgeChecked(false);
    setCitizenChecked(false);
    setUploadedDoc(null);
    setCandidates(initialCandidates);
    setVvpatSlip(null);
    setVvpatStatus("empty");
    setVoteCast(false);
    setCountingProgress(0);
    setIsCounting(false);
  };

  // Find winner candidate
  const getWinner = (): Candidate => {
    return [...candidates].sort((a, b) => b.votes - a.votes)[0];
  };

  const winner = getWinner();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="text-center mb-8 max-w-2xl mx-auto">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mb-3">
          {t({ en: "Electoral Process Simulator", es: "Simulador de Proceso Electoral", hi: "चुनावी प्रक्रिया सिम्युलेटर" })}
        </h1>
        <p className="text-sm text-slate-400">
          {t({
            en: "Walk through the four major pillars of an election. Gain hands-on practice registering, casting a secret vote on an EVM, counting, and declaring results.",
            es: "Camina por los cuatro pilares de una elección. Experimenta registrarte, votar en una casilla, computar votos y declarar ganadores.",
            hi: "एक चुनाव के चार प्रमुख स्तंभों के माध्यम से चलें। पंजीकरण, गुप्त मतदान, मतगणना और परिणाम घोषित करने का अनुभव लें।"
          })}
        </p>
      </div>

      {/* Simulator Progress Roadmap */}
      <div className="grid grid-cols-4 gap-2 mb-10 max-w-4xl mx-auto">
        {[
          { id: "register", label: { en: "1. Register", es: "1. Registro", hi: "1. पंजीकरण" }, icon: FileSignature },
          { id: "vote", label: { en: "2. Cast Vote", es: "2. Votar", hi: "2. मतदान" }, icon: Vote },
          { id: "count", label: { en: "3. Counting", es: "3. Conteo", hi: "3. मतगणना" }, icon: Calculator },
          { id: "results", label: { en: "4. Results", es: "4. Resultados", hi: "4. परिणाम" }, icon: Award }
        ].map((step) => {
          const Icon = step.icon;
          const isActive = stage === step.id;
          return (
            <div
              key={step.id}
              className={`flex flex-col sm:flex-row items-center justify-center gap-2 p-2 border rounded-xl text-center text-xs font-semibold ${
                isActive
                  ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-600/20"
                  : "bg-slate-950 border-slate-900 text-slate-500"
              }`}
            >
              <Icon size={14} />
              <span className="hidden sm:inline">{t(step.label)}</span>
            </div>
          );
        })}
      </div>

      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {/* STAGE 1: VOTER REGISTRATION PORTAL */}
          {stage === "register" && (
            <motion.div
              key="stage-register"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
                <div className="md:col-span-7">
                  <GlassCard hoverEffect={false}>
                    <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                      <FileSignature size={18} className="text-blue-500" />
                      <span>{t({ en: "Official Voter Registration Form", es: "Formulario Oficial de Registro", hi: "आधिकारिक मतदाता पंजीकरण फॉर्म" })}</span>
                    </h3>

                    <form onSubmit={handleRegister} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">
                          {t({ en: "Full Name", es: "Nombre Completo", hi: "पूरा नाम" })}
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. John Doe"
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">
                          {t({ en: "Electoral Constituency", es: "Distrito Electoral", hi: "निर्वाचन क्षेत्र" })}
                        </label>
                        <input
                          type="text"
                          required
                          value={constituency}
                          onChange={(e) => setConstituency(e.target.value)}
                          placeholder="e.g. Metro District A"
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="space-y-2 py-2 border-y border-slate-900">
                        <label className="flex items-center gap-2 text-xs text-slate-300 select-none cursor-pointer">
                          <input
                            type="checkbox"
                            checked={ageChecked}
                            onChange={(e) => setAgeChecked(e.target.checked)}
                            className="h-4 w-4 rounded bg-slate-950 border-slate-850 text-blue-600 focus:ring-blue-500"
                          />
                          <span>{t({ en: "I certify that I am 18 years of age or older.", es: "Certifico tener 18 años o más.", hi: "मैं प्रमाणित करता हूँ कि मेरी आयु 18 वर्ष या उससे अधिक है।" })}</span>
                        </label>

                        <label className="flex items-center gap-2 text-xs text-slate-300 select-none cursor-pointer">
                          <input
                            type="checkbox"
                            checked={citizenChecked}
                            onChange={(e) => setCitizenChecked(e.target.checked)}
                            className="h-4 w-4 rounded bg-slate-950 border-slate-850 text-blue-600 focus:ring-blue-500"
                          />
                          <span>{t({ en: "I certify that I am a citizen of this country.", es: "Certifico ser ciudadano de este país.", hi: "मैं प्रमाणित करता हूँ कि मैं इस देश का नागरिक हूँ।" })}</span>
                        </label>
                      </div>

                      {/* Mock Drag-and-drop file upload */}
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-2 uppercase">
                          {t({ en: "Required Documents (Proof of Identity)", es: "Documentos de Identidad", hi: "आवश्यक दस्तावेज (पहचान का प्रमाण)" })}
                        </label>
                        <div
                          onClick={triggerMockDocUpload}
                          className="border-2 border-dashed border-slate-850 hover:border-blue-500/50 rounded-2xl p-6 text-center cursor-pointer transition-colors bg-slate-950/40"
                        >
                          <Upload size={24} className="mx-auto mb-2 text-slate-500" />
                          <p className="text-xs text-slate-400">
                            {uploadedDoc ? (
                              <span className="text-emerald-400 font-bold flex items-center justify-center gap-1.5">
                                <CheckCircle size={14} />
                                <span>{uploadedDoc}</span>
                              </span>
                            ) : (
                              <span>{t({ en: "Click to upload dummy ID document", es: "Click para subir identificación", hi: "मॉक आईडी दस्तावेज़ अपलोड करने के लिए क्लिक करें" })}</span>
                            )}
                          </p>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmittingReg || !fullName || !constituency || !ageChecked || !citizenChecked}
                        className={`w-full py-3 text-xs font-bold rounded-xl transition-all ${
                          isSubmittingReg || !fullName || !constituency || !ageChecked || !citizenChecked
                            ? "bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20"
                        }`}
                      >
                        {isSubmittingReg
                          ? t({ en: "Processing Application...", es: "Procesando Solicitud...", hi: "प्रक्रिया जारी है..." })
                          : t({ en: "Submit Voter Registration", es: "Enviar Registro", hi: "मतदाता पंजीकरण जमा करें" })}
                      </button>
                    </form>
                  </GlassCard>
                </div>

                <div className="md:col-span-5 flex flex-col gap-4">
                  {/* Informational Guidance Panel */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-1.5">
                        <UserCheck size={16} className="text-blue-400" />
                        <span>{t({ en: "Educational Guidance", es: "Guía de Registro", hi: "शैक्षिक मार्गदर्शन" })}</span>
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed mb-4">
                        {t({
                          en: "Voter registration is the legal enrollment step. It prevents double voting and guarantees that elections correspond accurately to geographic constituencies.",
                          es: "El registro es el padrón legal. Evita el voto doble y garantiza que los comicios correspondan a los distritos correctos.",
                          hi: "मतदाता पंजीकरण कानूनी नामांकन चरण है। यह दोहरे मतदान को रोकता है और यह गारंटी देता है कि चुनाव भौगोलिक निर्वाचन क्षेत्रों के अनुरूप हों।"
                        })}
                      </p>
                      <ul className="space-y-2 text-[11px] text-slate-500">
                        <li>• {t({ en: "Requires government photo ID proof.", es: "Requiere credencial oficial con foto.", hi: "सरकारी फोटो पहचान प्रमाण की आवश्यकता होती है।" })}</li>
                        <li>• {t({ en: "Updates electoral roll address listings.", es: "Actualiza el domicilio electoral.", hi: "मतदाता सूची में पते की सूची को अपडेट करता है।" })}</li>
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-slate-800/80 pt-4 text-[10px] text-slate-500 leading-normal">
                      <strong>Note:</strong> {t({ en: "This is a non-partisan educational simulation. No actual registry data is collected.", es: "Esta es una simulación educativa. No se guardan datos personales reales.", hi: "यह एक गैर-पक्षपातपूर्ण शैक्षिक सिमुलेशन है। कोई वास्तविक डेटा एकत्र नहीं किया जाता है।" })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STAGE 2: EVM & VVPAT VOTING BOOTH */}
          {stage === "vote" && (
            <motion.div
              key="stage-vote"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
                {/* EVM Ballot Box panel */}
                <div className="md:col-span-7">
                  <GlassCard hoverEffect={false} className="border-slate-800">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <Vote size={18} className="text-amber-500" />
                        <span>{t({ en: "Electronic Voting Machine (EVM)", es: "Máquina de Votación (EVM)", hi: "इलेक्ट्रॉनिक वोटिंग मशीन (EVM)" })}</span>
                      </h3>
                      <div className="flex items-center gap-1.5">
                        <div className={`h-2.5 w-2.5 rounded-full ${voteCast ? 'bg-red-500' : 'bg-green-500 animate-pulse'}`} />
                        <span className="text-[10px] uppercase font-bold text-slate-500">
                          {voteCast ? "EVM LOCK" : "READY"}
                        </span>
                      </div>
                    </div>

                    {/* EVM Candidates layout */}
                    <div className="bg-slate-950 border border-slate-900 rounded-2xl p-4 space-y-3">
                      {candidates.map((cand, idx) => (
                        <div
                          key={cand.id}
                          className="flex items-center justify-between gap-4 bg-slate-900/50 border border-slate-850 p-2.5 rounded-xl"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{cand.symbol}</span>
                            <div>
                              <h4 className="text-xs font-bold text-white">{cand.name}</h4>
                              <p className="text-[10px] text-slate-500 font-semibold">{cand.party}</p>
                            </div>
                          </div>

                          {/* EVM Blue Vote Button */}
                          <button
                            onClick={() => handleCastVote(cand)}
                            disabled={voteCast}
                            className={`flex items-center justify-center h-8 px-4 text-[10px] font-black rounded-lg transition-all ${
                              voteCast
                                ? "bg-slate-800 text-slate-600 border border-slate-850 cursor-not-allowed"
                                : "bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/10 cursor-pointer"
                            }`}
                          >
                            {voteCast ? "CAST" : "VOTE"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </div>

                {/* VVPAT display and checklist */}
                <div className="md:col-span-5 flex flex-col gap-6">
                  {/* VVPAT Display panel */}
                  <GlassCard hoverEffect={false} className="border-slate-800">
                    <h4 className="text-xs uppercase font-extrabold tracking-widest text-slate-500 mb-3 block">
                      {t({ en: "VVPAT Audit Screen", es: "Visor Auditor VVPAT", hi: "VVPAT ऑडिट स्क्रीन" })}
                    </h4>

                    <div className="bg-black border-4 border-slate-800 rounded-2xl h-[130px] flex items-center justify-center overflow-hidden relative">
                      <div className="absolute top-0 inset-x-0 h-1 bg-slate-900" />

                      {vvpatStatus === "empty" && (
                        <span className="text-[10px] text-slate-600 font-semibold italic text-center px-4">
                          {t({ en: "Awaiting vote registration...", es: "Esperando confirmación de voto...", hi: "वोट पंजीकरण की प्रतीक्षा में..." })}
                        </span>
                      )}

                      {vvpatStatus === "printing" && vvpatSlip && (
                        <motion.div
                          initial={{ y: -80 }}
                          animate={{ y: 0 }}
                          className="bg-white border border-gray-300 p-3 rounded shadow-lg text-slate-900 font-mono text-[9px] w-[150px] leading-tight"
                        >
                          <div className="border-b border-dashed border-gray-400 pb-1 mb-1 text-center font-bold text-[8px] tracking-wider text-slate-500">
                            VVPAT AUDIT SLIP
                          </div>
                          <div><strong>Name:</strong> {vvpatSlip.name}</div>
                          <div><strong>Symbol:</strong> {vvpatSlip.symbol}</div>
                          <div><strong>Party:</strong> {vvpatSlip.party}</div>
                          <div className="border-t border-dashed border-gray-400 pt-1 mt-1 text-center text-[7px] text-slate-400">
                            SLIP RECOGNIZED IN GLASS
                          </div>
                        </motion.div>
                      )}

                      {vvpatStatus === "dropped" && (
                        <motion.div
                          initial={{ y: 0 }}
                          animate={{ y: 150 }}
                          className="text-[9px] text-slate-500 italic flex items-center gap-1.5"
                        >
                          <CheckCircle size={14} className="text-emerald-500" />
                          <span>{t({ en: "Slip dropped into ballot bin", es: "Comprobante depositado", hi: "पर्ची बैलेट बिन में गिर गई" })}</span>
                        </motion.div>
                      )}
                    </div>
                  </GlassCard>

                  {/* Informational Box */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs text-slate-400 leading-normal flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-white mb-1.5">
                        💡 {t({ en: "EVM & VVPAT Transparency", es: "Transparencia del Voto", hi: "EVM और VVPAT पारदर्शिता" })}
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        {t({
                          en: "When you cast a vote on the EVM, the VVPAT prints a paper receipt behind a glass window. You can verify it matches your input for 7 seconds before it drops automatically. This prevents electronic manipulation.",
                          es: "Al votar en la EVM, la impresora VVPAT muestra un ticket de papel tras el visor. Puedes comprobar tu elección por 7 segundos antes de que caiga. Esto blinda el cómputo.",
                          hi: "जब आप EVM पर वोट डालते हैं, तो VVPAT कांच की खिड़की के पीछे एक पेपर रसीद प्रिंट करता है। स्वतः गिरने से पहले आप 7 सेकंड के लिए इसका सत्यापन कर सकते हैं।"
                        })}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-slate-850 pt-3 flex justify-between items-center text-[10px] text-slate-500">
                      <span>{t({ en: "Beep sound synthesized", es: "Pitido sintetizado", hi: "ध्वनि बीप संकेत" })}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STAGE 3: VOTE COUNTING PROGRESS */}
          {stage === "count" && (
            <motion.div
              key="stage-count"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <GlassCard hoverEffect={false} className="max-w-2xl mx-auto border-slate-800 text-center py-8">
                <Calculator size={48} className="mx-auto mb-4 text-blue-500" />
                <h3 className="text-base font-bold text-white mb-2">
                  {t({ en: "EVM Strongroom & Vote Counting Center", es: "Centro de Cómputo de Votos", hi: "EVM स्ट्रांगरूम और मतगणना केंद्र" })}
                </h3>
                <p className="text-xs text-slate-400 mb-8 max-w-md mx-auto">
                  {t({
                    en: "In public secure halls, under CCTV watch and candidate agent witness, security seals are audited and counts compiled round-by-round.",
                    es: "En salas seguras, bajo vigilancia por cámaras y representantes de partidos, se abren las actas y se computan ronda a ronda.",
                    hi: "सार्वजनिक सुरक्षित हॉलों में, सीसीटीवी की निगरानी और उम्मीदवार एजेंटों की उपस्थिति में, सुरक्षा सील का ऑडिट किया जाता है।"
                  })}
                </p>

                {countingProgress === 0 ? (
                  <button
                    onClick={startCounting}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-full shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 mx-auto transition-transform transform hover:-translate-y-0.5"
                  >
                    <Play size={14} fill="currentColor" />
                    <span>{t({ en: "Start Counting Rounds", es: "Iniciar Cómputo de Votos", hi: "मतगणना दौर शुरू करें" })}</span>
                  </button>
                ) : (
                  <div className="max-w-md mx-auto space-y-4">
                    <div className="flex justify-between items-center text-xs text-slate-400 font-semibold mb-1">
                      <span>{t({ en: "Counting Progress", es: "Avance del Cómputo", hi: "मतगणना प्रगति" })}</span>
                      <span>{countingProgress}%</span>
                    </div>

                    <div className="w-full bg-slate-950 border border-slate-900 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="bg-blue-500 h-2.5 rounded-full transition-all duration-300"
                        style={{ width: `${countingProgress}%` }}
                      />
                    </div>

                    <p className="text-[10px] text-slate-500 italic">
                      {countingProgress < 100
                        ? t({ en: "Reading registers...", es: "Cómputo en proceso...", hi: "रजिस्टर पढ़े जा रहे हैं..." })
                        : t({ en: "All districts compiled!", es: "¡Todos los distritos procesados!", hi: "सभी जिलों का संकलन पूर्ण!" })}
                    </p>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          )}

          {/* STAGE 4: RESULTS DECLARATION */}
          {stage === "results" && (
            <motion.div
              key="stage-results"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
                {/* Result charts panel */}
                <div className="md:col-span-7">
                  <GlassCard hoverEffect={false} className="border-slate-800">
                    <h3 className="text-base font-bold text-white mb-6 flex items-center gap-2">
                      <Award size={18} className="text-emerald-500" />
                      <span>{t({ en: "Final Constituency Outcome", es: "Resultados Oficiales de Casilla", hi: "अंतिम निर्वाचन क्षेत्र परिणाम" })}</span>
                    </h3>

                    {/* Candidate results display bars */}
                    <div className="space-y-4">
                      {candidates.map((cand) => {
                        const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);
                        const pct = totalVotes > 0 ? ((cand.votes / totalVotes) * 100).toFixed(1) : "0";

                        return (
                          <div key={cand.id} className="space-y-1.5">
                            <div className="flex justify-between items-center text-xs">
                              <div className="flex items-center gap-1.5 text-slate-200">
                                <span>{cand.symbol}</span>
                                <span className="font-bold">{cand.name}</span>
                              </div>
                              <div className="flex gap-2 text-slate-400 font-semibold">
                                <span>{cand.votes} votes</span>
                                <span>•</span>
                                <span className="text-emerald-400">{pct}%</span>
                              </div>
                            </div>
                            <div className="w-full bg-slate-950 border border-slate-900 rounded-full h-2.5 overflow-hidden">
                              <div
                                className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </GlassCard>
                </div>

                {/* Victory Declaration & Reset */}
                <div className="md:col-span-5 flex flex-col gap-6">
                  <GlassCard hoverEffect={false} className="text-center py-6 border-slate-800 flex-1 flex flex-col justify-between">
                    <div>
                      <Sparkles size={36} className="text-amber-400 mx-auto mb-3 animate-spin" />
                      <h4 className="text-[10px] uppercase font-black text-slate-500 tracking-wider mb-1">
                        {t({ en: "Winner Declared", es: "Ganador Electo", hi: "विजेता घोषित" })}
                      </h4>
                      <h2 className="text-xl font-bold text-white mb-2">
                        {winner.name}
                      </h2>
                      <p className="text-[11px] text-slate-400 leading-normal px-4">
                        {t({
                          en: `Elected as the legislative official for your constituency under democratic majority. Returning Officer issued the Certificate of Election.`,
                          es: `Elegido representante oficial de su distrito bajo mayoría de votos. Cómputos validados.`,
                          hi: `लोकतांत्रिक बहुमत के तहत आपके निर्वाचन क्षेत्र के निर्वाचित अधिकारी घोषित। रिटर्निंग ऑफिसर द्वारा निर्वाचन प्रमाण पत्र जारी।`
                        })}
                      </p>
                    </div>

                    <button
                      onClick={handleReset}
                      className="px-5 py-2.5 bg-slate-905 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors mt-6 w-full"
                    >
                      <RotateCcw size={14} />
                      <span>{t({ en: "Restart Simulator", es: "Reiniciar Simulador", hi: "सिम्युलेटर रीस्टार्ट करें" })}</span>
                    </button>
                  </GlassCard>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
