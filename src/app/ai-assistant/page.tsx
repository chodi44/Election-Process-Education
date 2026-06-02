"use client";

import React, { useState, useRef, useEffect } from "react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { glossaryTerms, GlossaryTerm } from "@/data/electionData";
import { GlassCard } from "@/components/GlassCard";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Cpu, Sparkles, Volume2, HelpCircle, ArrowRight } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  detectedTerms?: string[];
  date: string;
}

export default function AiAssistantPage() {
  const { isSpeechActive, speak, t } = useAccessibility();

  // Chat message state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll helper
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Initial welcome message
  useEffect(() => {
    const welcomeText = t({
      en: "Hello! I am your AI Civic Assistant. You can ask me any questions about voting registration, EVMs, postal ballots, NOTA, or constituency rules. Try typing a term or select a quick question below!",
      es: "¡Hola! Soy tu asistente cívico de IA. Puedes hacerme preguntas sobre registro, casillas, voto por correo, NOTA o distritos. ¡Escribe un término o elige una pregunta rápida abajo!",
      hi: "नमस्ते! मैं आपका एआई नागरिक सहायक हूँ। आप मुझसे मतदाता पंजीकरण, EVM, पोस्टल बैलट, नोटा, या निर्वाचन क्षेत्र के नियमों के बारे में कोई भी प्रश्न पूछ सकते हैं।"
    });

    setMessages([
      {
        id: "welcome",
        sender: "bot",
        text: welcomeText,
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [t]);

  // Quick Questions
  const quickQuestions = [
    {
      label: { en: "Eligibility Rules?", es: "¿Elegibilidad?", hi: "पात्रता नियम?" },
      query: "What are the rules to be eligible for voting?"
    },
    {
      label: { en: "How EVMs remain secure?", es: "¿Seguridad de EVM?", hi: "EVM की सुरक्षा?" },
      query: "How does the EVM machine remain secure from hacking?"
    },
    {
      label: { en: "What is NOTA?", es: "¿Qué es NOTA?", hi: "नोटा (NOTA) क्या है?" },
      query: "What is the meaning of NOTA on a ballot?"
    },
    {
      label: { en: "What is a Constituency?", es: "¿Qué es Distrito?", hi: "निर्वाचन क्षेत्र क्या है?" },
      query: "Explain what a constituency is."
    }
  ];

  // Simple keyword matching for simulated NLP AI response
  const getAiResponse = (query: string): { reply: string; terms: string[] } => {
    const cleanQuery = query.toLowerCase();
    let reply = "";
    let terms: string[] = [];

    // Detect glossary terms
    glossaryTerms.forEach((item) => {
      if (cleanQuery.includes(item.term.toLowerCase())) {
        terms.push(item.term);
      }
    });

    // Custom response matching
    if (cleanQuery.includes("eligible") || cleanQuery.includes("rules") || cleanQuery.includes("age")) {
      reply = t({
        en: "To vote, you must be a registered citizen, at least 18 years old on the qualifying date, and registered on the electoral roll of your local constituency.",
        es: "Para votar, debes ser un ciudadano registrado, tener al menos 18 años cumplidos a la fecha de corte y figurar en el padrón electoral de tu distrito.",
        hi: "मतदान करने के लिए, आपको एक पंजीकृत नागरिक होना चाहिए, पात्रता तिथि को कम से कम 18 वर्ष का होना चाहिए, और आपके स्थानीय निर्वाचन क्षेत्र की मतदाता सूची में पंजीकृत होना चाहिए।"
      });
    } else if (cleanQuery.includes("secure") || cleanQuery.includes("evm") || cleanQuery.includes("hack")) {
      reply = t({
        en: "EVMs are stand-alone machines, meaning they are NOT connected to any network, internet, or wireless frequency. This makes hacking impossible. Furthermore, VVPAT printouts provide a paper trail that is audited against machine counts.",
        es: "Las EVM son máquinas autónomas, es decir, NO están conectadas a ninguna red, internet o frecuencia inalámbrica, lo que imposibilita los hackeos. Además, los comprobantes VVPAT sirven para cotejar votos.",
        hi: "EVM स्टैंड-अलोन मशीनें हैं, यानी वे किसी भी नेटवर्क, इंटरनेट या वायरलेस फ्रीक्वेंसी से जुड़ी नहीं हैं। इससे हैकिंग असंभव हो जाती है। इसके अलावा, VVPAT प्रिंटआउट एक पेपर ट्रेल प्रदान करते हैं जिसका ऑडिट किया जाता है।"
      });
    } else if (cleanQuery.includes("nota")) {
      reply = t({
        en: "NOTA stands for 'None Of The Above'. It is an option on the ballot allowing voters to register their disapproval of all competing candidates in the election officially.",
        es: "NOTA significa 'Ninguno De Los Anteriores'. Es una opción en la boleta que permite a los votantes expresar formalmente su rechazo hacia todos los candidatos en contienda.",
        hi: "नोटा (NOTA) का अर्थ 'इनमें से कोई नहीं' है। यह मतपत्र पर एक विकल्प है जो मतदाताओं को चुनाव में सभी प्रतिस्पर्धी उम्मीदवारों के प्रति अपनी अस्वीकृति दर्ज करने की अनुमति देता है।"
      });
    } else if (cleanQuery.includes("constituency") || cleanQuery.includes("district")) {
      reply = t({
        en: "A constituency is a specific geographic boundary represented by an elected official. Voters can only cast votes for candidates running within their registered constituency.",
        es: "Un distrito electoral es un límite geográfico específico representado por un funcionario electo. Los votantes solo pueden votar por los candidatos de su distrito.",
        hi: "एक निर्वाचन क्षेत्र एक विशिष्ट भौगोलिक सीमा है जिसका प्रतिनिधित्व एक निर्वाचित अधिकारी द्वारा किया जाता है। मतदाता केवल अपने निर्वाचन क्षेत्र के उम्मीदवारों को वोट दे सकते हैं।"
      });
    } else if (cleanQuery.includes("document") || cleanQuery.includes("id") || cleanQuery.includes("epic")) {
      reply = t({
        en: "The primary document is the Voter ID Card (EPIC). If you lose it, you can present alternative photo IDs like a Passport, Driver's License, or Aadhaar, provided your name is in the electoral list.",
        es: "El documento principal es la Credencial para Votar. Si la pierdes, puedes presentar pasaporte o licencia de conducir, siempre que figures en el padrón.",
        hi: "मुख्य दस्तावेज मतदाता पहचान पत्र (EPIC) है। यदि आप इसे खो देते हैं, तो आप पासपोर्ट, ड्राइविंग लाइसेंस, या आधार कार्ड जैसे वैकल्पिक फोटो आईडी प्रस्तुत कर सकते हैं।"
      });
    } else {
      // Fallback response with detected terms, or general guidance
      if (terms.length > 0) {
        reply = t({
          en: `I detected terms like: ${terms.join(", ")}. Let me explain. ${t(glossaryTerms.find(t => t.term === terms[0])!.definition)}`,
          es: `He detectado términos como: ${terms.join(", ")}. Déjame explicar. ${t(glossaryTerms.find(t => t.term === terms[0])!.definition)}`,
          hi: `मैंने शब्द पाए: ${terms.join(", ")}। आइए समझते हैं। ${t(glossaryTerms.find(t => t.term === terms[0])!.definition)}`
        });
      } else {
        reply = t({
          en: "I understand you have questions. Feel free to type keywords like 'EVM', 'Voter ID', 'NOTA', or 'Constituency' to learn about specific processes.",
          es: "Entiendo que tengas dudas. Escribe palabras clave como 'EVM', 'registro', 'NOTA' o 'distrito' para darte información específica.",
          hi: "मैं समझता हूँ कि आपके पास प्रश्न हैं। विशिष्ट प्रक्रियाओं के बारे में जानने के लिए 'EVM', 'वोटर आईडी', 'नोटा', या 'निर्वाचन क्षेत्र' जैसे कीवर्ड लिखने में संकोच न करें।"
        });
      }
    }

    return { reply, terms };
  };

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;

    // Add user message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setUserInput("");
    setIsTyping(true);

    // AI Response synthesis timer
    setTimeout(() => {
      const { reply, terms } = getAiResponse(textToSend);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: reply,
        detectedTerms: terms.length > 0 ? terms : undefined,
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);

      if (isSpeechActive) {
        speak(reply);
      }
    }, 1000);
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex-1 flex flex-col h-[calc(100vh-130px)]">
      {/* Title */}
      <div className="text-center mb-6 max-w-2xl mx-auto shrink-0">
        <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl mb-1.5 flex items-center justify-center gap-2">
          <Sparkles className="text-purple-400 animate-pulse" size={24} />
          <span>{t({ en: "AI Election Assistant", es: "Asistente Electoral de IA", hi: "एआई चुनाव सहायक" })}</span>
        </h1>
        <p className="text-xs text-slate-400">
          {t({
            en: "An interactive educational chat bot answering questions about voter rolls, ballot secrecy, and technology terms.",
            es: "Chatbot educativo interactivo que responde preguntas sobre padrón, voto secreto y tecnología.",
            hi: "मतदाता सूची, मतपत्र गोपनीयता और प्रौद्योगिकी शर्तों के बारे में सवालों के जवाब देने वाला एआई बॉट।"
          })}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0 items-stretch mb-4">
        {/* Left Column: Chat Window */}
        <div className="lg:col-span-8 flex flex-col min-h-0 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          {/* Messages Thread Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => {
              const isBot = msg.sender === "bot";
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-[85%] ${isBot ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                >
                  {/* Avatar icon */}
                  <div className={`h-8 w-8 rounded-full border shrink-0 flex items-center justify-center ${
                    isBot ? "bg-purple-600/10 border-purple-500/30 text-purple-400" : "bg-blue-600/10 border-blue-500/30 text-blue-400"
                  }`}>
                    {isBot ? <Cpu size={14} /> : <User size={14} />}
                  </div>

                  {/* Message Bubble */}
                  <div className="space-y-1">
                    <div className={`rounded-2xl p-3.5 text-xs leading-relaxed ${
                      isBot
                        ? "bg-slate-950 border border-slate-850 text-slate-200"
                        : "bg-blue-600 text-white"
                    }`}>
                      <p>{msg.text}</p>

                      {/* Display tags for detected terms */}
                      {isBot && msg.detectedTerms && (
                        <div className="flex flex-wrap gap-1 mt-2.5 pt-2 border-t border-slate-900">
                          {msg.detectedTerms.map((term, idx) => (
                            <span key={idx} className="bg-purple-900/40 text-purple-300 border border-purple-500/20 px-2 py-0.5 rounded-full text-[9px] font-bold">
                              {term}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className={`text-[9px] text-slate-500 flex items-center gap-1.5 ${isBot ? '' : 'justify-end'}`}>
                      <span>{msg.date}</span>
                      {isBot && isSpeechActive && (
                        <button
                          onClick={() => speak(msg.text)}
                          className="hover:text-slate-300 transition-colors"
                          title="Read out loud"
                        >
                          <Volume2 size={10} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Simulated Bot Typing State */}
            {isTyping && (
              <div className="flex gap-3 mr-auto items-center">
                <div className="h-8 w-8 rounded-full border bg-purple-600/10 border-purple-500/30 text-purple-400 flex items-center justify-center shrink-0">
                  <Cpu size={14} />
                </div>
                <div className="bg-slate-950 border border-slate-850 rounded-2xl px-4 py-2 text-xs flex gap-1 items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Form Input Row */}
          <div className="p-4 border-t border-slate-850 bg-slate-950/80">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(userInput);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                placeholder={t({ en: "Ask your question...", es: "Haz tu pregunta...", hi: "अपना प्रश्न पूछें..." })}
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                disabled={isTyping}
                className="flex-1 bg-slate-900 border border-slate-850 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isTyping || !userInput.trim()}
                className={`p-2.5 rounded-xl transition-all ${
                  isTyping || !userInput.trim()
                    ? "bg-slate-900 text-slate-600 cursor-not-allowed border border-slate-850"
                    : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/10 cursor-pointer"
                }`}
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Quick Inquiries Menu */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <GlassCard hoverEffect={false} className="flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-xs uppercase font-extrabold text-slate-500 mb-4 tracking-wider flex items-center gap-1.5">
                <HelpCircle size={15} />
                <span>{t({ en: "Suggested Civic Inquiries", es: "Consultas Cívicas", hi: "सुझाए गए नागरिक प्रश्न" })}</span>
              </h3>

              <div className="space-y-2.5">
                {quickQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(q.query)}
                    className="w-full text-left bg-slate-950 border border-slate-900 hover:bg-slate-900/50 hover:border-slate-800 p-3 rounded-xl text-xs text-slate-300 flex items-center justify-between gap-3 group transition-all"
                  >
                    <span>{t(q.label)}</span>
                    <ArrowRight size={12} className="text-slate-600 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-900 rounded-xl p-3.5 mt-6 text-[10px] text-slate-500 leading-normal">
              <strong>💡 {t({ en: "Tip", es: "Consejo", hi: "सुझाव" })}:</strong> {t({
                en: "Our AI Assistant will explain key glossary elements if your query includes words like NOTA, EVM, Constituency, or Voter ID.",
                es: "El asistente explicará términos del glosario si tu consulta incluye palabras como NOTA, EVM o credencial.",
                hi: "यदि आपके प्रश्न में नोटा, EVM, निर्वाचन क्षेत्र या वोटर आईडी जैसे शब्द शामिल हैं, तो हमारा एआई सहायक शब्दावली का विवरण देगा।"
              })}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
