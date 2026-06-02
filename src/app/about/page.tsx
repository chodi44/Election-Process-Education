"use client";

import React, { useState } from "react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { glossaryTerms } from "@/data/electionData";
import { GlassCard } from "@/components/GlassCard";
import { Info, HelpCircle, Layers, Landmark, ShieldCheck, Scale } from "lucide-react";

export default function AboutPage() {
  const { isSpeechActive, speak, t } = useAccessibility();
  const [searchTerm, setSearchTerm] = useState("");

  const handleHover = (text: string) => {
    if (isSpeechActive) speak(text);
  };

  const filteredGlossary = glossaryTerms.filter((item) =>
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t(item.definition).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mb-3">
          {t({ en: "About Democratic Elections", es: "Sobre las Elecciones Democráticas", hi: "लोकतांत्रिक चुनावों के बारे में" })}
        </h1>
        <p className="text-sm text-slate-400">
          {t({
            en: "Understand global electoral models and look up key terminologies in our glossary index.",
            es: "Comprende los modelos electorales globales y busca conceptos clave en nuestro índice de glosario.",
            hi: "वैश्विक चुनावी मॉडलों को समझें और हमारे शब्दावली सूचकांक में प्रमुख शब्दावलियों को देखें।"
          })}
        </p>
      </div>

      {/* Grid: Global Models comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <GlassCard hoverEffect={false}>
          <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <Scale size={18} className="text-blue-500" />
            <span>{t({ en: "Electoral Systems Comparison", es: "Comparación de Sistemas", hi: "चुनावी प्रणालियों की तुलना" })}</span>
          </h2>
          <div className="space-y-4 text-xs text-slate-400 leading-relaxed">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-900">
              <h3 className="font-bold text-slate-200 mb-1">
                {t({ en: "First-Past-The-Post (FPTP)", es: "Mayoría Relativa (FPTP)", hi: "फर्स्ट-पास्ट-द-पोस्ट (FPTP)" })}
              </h3>
              <p>
                {t({
                  en: "Voters cast a single vote for a candidate in their constituency. The candidate with the highest votes wins the seat, even if they don't get an absolute majority.",
                  es: "El votante elige un candidato de su distrito. El que tenga más sufragios gana el escaño, sin requerir mayoría absoluta.",
                  hi: "मतदाता अपने निर्वाचन क्षेत्र में किसी एक उम्मीदवार को वोट देते हैं। सबसे अधिक वोट पाने वाला उम्मीदवार सीट जीतता है।"
                })}
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-900">
              <h3 className="font-bold text-slate-200 mb-1">
                {t({ en: "Proportional Representation (PR)", es: "Representación Proporcional (PR)", hi: "आनुपातिक प्रतिनिधित्व (PR)" })}
              </h3>
              <p>
                {t({
                  en: "Voters choose parties rather than individuals. Seats in parliament are distributed in direct proportion to the share of aggregate national votes each party wins.",
                  es: "Los votantes eligen partidos. Los escaños parlamentarios se distribuyen de forma proporcional al porcentaje de votos nacionales.",
                  hi: "मतदाता व्यक्तियों के बजाय दलों का चुनाव करते हैं। संसद में सीटें प्रत्येक दल द्वारा जीते गए वोटों के अनुपात में वितरित की जाती हैं।"
                })}
              </p>
            </div>
          </div>
        </GlassCard>

        <GlassCard hoverEffect={false}>
          <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <Landmark size={18} className="text-emerald-500" />
            <span>{t({ en: "Types of Democracy", es: "Tipos de Democracia", hi: "लोकतंत्र के प्रकार" })}</span>
          </h2>
          <div className="space-y-4 text-xs text-slate-400 leading-relaxed">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-900">
              <h3 className="font-bold text-slate-200 mb-1">
                {t({ en: "Representative Democracy", es: "Democracia Representativa", hi: "प्रतिनिधि लोकतंत्र" })}
              </h3>
              <p>
                {t({
                  en: "Citizens elect representatives who vote on legislation, policies, and regulations. It is the most common model due to modern population scale.",
                  es: "Los ciudadanos eligen representantes para legislar sobre normas y políticas. Es el modelo más común debido a la escala demográfica.",
                  hi: "नागरिक उन प्रतिनिधियों का चुनाव करते हैं जो कानून और नीतियों पर मतदान करते हैं। यह आधुनिक जनसंख्या के पैमाने के कारण सबसे आम मॉडल है।"
                })}
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-900">
              <h3 className="font-bold text-slate-200 mb-1">
                {t({ en: "Direct Democracy", es: "Democracia Directa", hi: "प्रत्यक्ष लोकतंत्र" })}
              </h3>
              <p>
                {t({
                  en: "Citizens vote on policy initiatives directly without intermediaries. Modern implementation occurs via referendums, initiatives, and town-hall assemblies.",
                  es: "Los ciudadanos votan leyes e iniciativas sin intermediarios. Se implementa con referéndums, consultas populares y asambleas cívicas.",
                  hi: "नागरिक बिना किसी मध्यस्थ के सीधे नीतिगत पहलों पर मतदान करते हैं। आधुनिक कार्यान्वयन जनमत संग्रह और पहलों के माध्यम से होता है।"
                })}
              </p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Glossary Search Section */}
      <GlassCard hoverEffect={false}>
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <HelpCircle size={18} className="text-blue-500" />
              <span>{t({ en: "Election Glossary Index", es: "Índice del Glosario Electoral", hi: "चुनावी शब्दावली सूचकांक" })}</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {t({ en: "Browse definitions of key constitutional and security election protocols.", es: "Explora definiciones de protocolos clave y seguridad electoral.", hi: "प्रमुख संवैधानिक और सुरक्षा चुनाव प्रोटोकॉल की परिभाषाएं ब्राउज़ करें।" })}
            </p>
          </div>

          <input
            type="text"
            placeholder={t({ en: "Filter glossary...", es: "Filtrar glosario...", hi: "शब्दावली फ़िल्टर करें..." })}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-950 border border-slate-900 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-500 min-w-[200px]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGlossary.length > 0 ? (
            filteredGlossary.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-950 border border-slate-900 rounded-xl p-4 transition-all hover:border-slate-800"
                onMouseEnter={() => handleHover(item.term + ", " + t(item.definition))}
              >
                <div className="flex justify-between items-center gap-2 mb-2">
                  <h3 className="text-xs font-bold text-blue-400">{item.term}</h3>
                  <span className="text-[9px] uppercase font-bold text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-850">
                    {item.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-normal">{t(item.definition)}</p>
              </div>
            ))
          ) : (
            <p className="col-span-full text-xs text-slate-500 text-center py-6">
              {t({ en: "No terms match your filter.", es: "Ningún término coincide con el filtro.", hi: "आपके फ़िल्टर से कोई शब्द मेल नहीं खाता।" })}
            </p>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
