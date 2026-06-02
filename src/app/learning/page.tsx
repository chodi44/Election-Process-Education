"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import { useAccessibility } from "@/context/AccessibilityContext";
import { GlassCard } from "@/components/GlassCard";
import { jsPDF } from "jspdf";
import { Search, Bookmark, BookmarkCheck, Download, Clock, BookOpen, CheckCircle, Award } from "lucide-react";

interface Lesson {
  id: string;
  category: "basics" | "voting" | "governance";
  title: { en: string; es: string; hi: string };
  readTime: string;
  summary: { en: string; es: string; hi: string };
  paragraphs: { en: string[]; es: string[]; hi: string[] };
}

const lessonsData: Lesson[] = [
  {
    id: "l1",
    category: "basics",
    title: {
      en: "Democratic Models & Election Types",
      es: "Modelos Democráticos y Tipos de Elecciones",
      hi: "लोकतांत्रिक मॉडल और चुनाव के प्रकार"
    },
    readTime: "4 min read",
    summary: {
      en: "An introduction to direct vs representative democracy, general elections, and local state polls.",
      es: "Introducción a la democracia directa vs representativa, comicios generales y locales.",
      hi: "प्रत्यक्ष बनाम प्रतिनिधि लोकतंत्र, आम चुनाव और स्थानीय राज्य चुनावों का परिचय।"
    },
    paragraphs: {
      en: [
        "Democracy is a system of government where power is vested in the people. In representative democracies, citizens elect leaders to make laws and govern on their behalf.",
        "General Elections are held nationwide to choose the national parliament or head of state. State Assembly Elections select local state legislators.",
        "Local Body Elections select mayors, counselors, or panchayat members to manage civic services like sanitation, schooling, and local roads directly."
      ],
      es: [
        "La democracia es un sistema de gobierno donde el poder reside en el pueblo. En las democracias representativas, los ciudadanos eligen líderes para legislar en su nombre.",
        "Las Elecciones Generales se realizan a nivel nacional para elegir al parlamento nacional o jefe de estado. Las estatales eligen a los diputados locales.",
        "Las elecciones locales eligen alcaldes o concejales para gestionar directamente servicios públicos como recolección, alumbrado y vialidad."
      ],
      hi: [
        "लोकतंत्र सरकार की एक प्रणाली है जहां शक्ति लोगों में निहित होती है। प्रतिनिधि लोकतंत्र में, नागरिक उनकी ओर से कानून बनाने और शासन करने के लिए नेताओं का चुनाव करते हैं।",
        "राष्ट्रीय संसद या राज्य के प्रमुख को चुनने के लिए देश भर में आम चुनाव आयोजित किए जाते हैं। राज्य विधानसभा चुनाव स्थानीय राज्य विधायकों का चुनाव करते हैं।",
        "स्थानीय निकाय चुनाव स्वच्छता, स्कूली शिक्षा और स्थानीय सड़कों जैसे नागरिक सेवाओं के प्रबंधन के लिए सीधे महापौरों, पार्षदों या पंचायत सदस्यों का चुनाव करते हैं।"
      ]
    }
  },
  {
    id: "l2",
    category: "voting",
    title: {
      en: "Voter Duties, Rights & Safe Conduct",
      es: "Deberes, Derechos y Conducta Segura del Votante",
      hi: "मतदाता कर्तव्य, अधिकार और सुरक्षित आचरण"
    },
    readTime: "3 min read",
    summary: {
      en: "Learn about secrecy of ballot, right to refuse coercion, and your civic responsibility.",
      es: "Aprende sobre el voto secreto, el derecho a rechazar la coacción y tu responsabilidad cívica.",
      hi: "मतपत्र की गोपनीयता, जबरदस्ती से इनकार करने के अधिकार और अपनी नागरिक जिम्मेदारी के बारे में जानें।"
    },
    paragraphs: {
      en: [
        "Your vote is entirely secret. The law forbids anyone from looking inside the voting booth or coercing you to disclose your choice.",
        "It is illegal to accept bribes, cash, or gifts from any candidate. Voting should be based purely on your evaluation of who best represents your ideals.",
        "Participating on voting day is a vital civic responsibility that ensures the government remains accountable to the public will."
      ],
      es: [
        "Tu voto es completamente secreto. La ley prohíbe que cualquier persona observe tu sufragio en la cabina o te coaccione a revelar tu elección.",
        "Es ilegal aceptar sobornos, dinero o regalos de candidatos. Votar debe basarse puramente en la evaluación de quién representa mejor tus ideales.",
        "Participar el día de la elección es una responsabilidad cívica vital que garantiza que el gobierno rinda cuentas a la voluntad pública."
      ],
      hi: [
        "आपका वोट पूरी तरह से गुप्त है। कानून किसी को भी मतदान कक्ष के भीतर देखने या आपको अपनी पसंद का खुलासा करने के लिए मजबूर करने से रोकता है।",
        "किसी भी उम्मीदवार से रिश्वत, नकद या उपहार स्वीकार करना अवैध है। मतदान विशुद्ध रूप से आपके इस मूल्यांकन पर आधारित होना चाहिए कि कौन आपके आदर्शों का सबसे अच्छा प्रतिनिधित्व करता है।",
        "मतदान के दिन भाग लेना एक महत्वपूर्ण नागरिक जिम्मेदारी है जो यह सुनिश्चित करती है कि सरकार जनता की इच्छा के प्रति जवाबदेह रहे।"
      ]
    }
  },
  {
    id: "l3",
    category: "governance",
    title: {
      en: "Role & Independence of the Election Commission",
      es: "Papel e Independencia de la Comisión Electoral",
      hi: "चुनाव आयोग की भूमिका और स्वतंत्रता"
    },
    readTime: "5 min read",
    summary: {
      en: "Understand how independent bodies organize elections without government interference.",
      es: "Comprende cómo los órganos independientes organizan elecciones sin interferencia del gobierno.",
      hi: "समझें कि कैसे स्वतंत्र निकाय सरकारी हस्तक्षेप के बिना चुनाव आयोजित करते हैं।"
    },
    paragraphs: {
      en: [
        "To ensure fairness, elections are managed by an independent body, often called the Election Commission or Electoral Board.",
        "This institution has constitutional autonomy, meaning it is insulated from executive and legislative interference. It sets election schedules, registers political parties, and regulates campaign financing.",
        "During elections, the commission deploys neutral civil servants and police officers to polling booths, preventing local bias or voter intimidation."
      ],
      es: [
        "Para garantizar la equidad, las elecciones son gestionadas por un organismo independiente, comúnmente llamado Comisión Electoral.",
        "Esta institución tiene autonomía constitucional, lo que significa que está protegida de interferencias legislativas o ejecutivas. Fija el calendario, registra partidos y audita gastos.",
        "Durante los comicios, la comisión despliega funcionarios y fuerzas de seguridad neutrales en las casillas, evitando favoritismos o intimidación."
      ],
      hi: [
        "निष्पक्षता सुनिश्चित करने के लिए, चुनावों का प्रबंधन एक स्वतंत्र निकाय द्वारा किया जाता है, जिसे अक्सर चुनाव आयोग कहा जाता है।",
        "इस संस्थान के पास संवैधानिक स्वायत्तता है, जिसका अर्थ है कि यह कार्यकारी और विधायी हस्तक्षेप से अछूता है। यह चुनाव कार्यक्रम तय करता है, राजनीतिक दलों को पंजीकृत करता है और अभियान वित्तपोषण को नियंत्रित करता है।",
        "चुनावों के दौरान, आयोग मतदान केंद्रों पर तटस्थ सिविल सेवकों और पुलिस अधिकारियों को तैनात करता है, जिससे स्थानीय पूर्वाग्रह या मतदाताओं को डराने-धमकाने से रोका जा सके।"
      ]
    }
  }
];

export default function LearningCenterPage() {
  const { isSpeechActive, speak, t, language } = useAccessibility();
  const { completedLessons, bookmarkedLessons, toggleBookmark, completeLesson, unlockBadge } = useAppContext();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const handleLessonHover = (lesson: Lesson) => {
    if (isSpeechActive) {
      speak(`${t(lesson.title)}. Summary: ${t(lesson.summary)}`);
    }
  };

  const downloadPDF = (lesson: Lesson) => {
    const doc = new jsPDF();
    const titleText = t(lesson.title);
    const categoryText = lesson.category.toUpperCase();
    const readTimeText = lesson.readTime;
    const bodyParagraphs = lesson.paragraphs[language] || lesson.paragraphs["en"];

    // Styling PDF
    doc.setFillColor(11, 15, 25); // Dark blue header background
    doc.rect(0, 0, 210, 40, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("CivicEd AI - Educational Study Guide", 15, 18);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(156, 163, 175);
    doc.text(`Category: ${categoryText}  |  ${readTimeText}`, 15, 28);

    // Body content
    doc.setTextColor(31, 41, 55); // Dark gray text
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(titleText, 15, 55);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    let yPosition = 70;
    const splitSummary = doc.splitTextToSize(t(lesson.summary), 180);
    doc.setTextColor(75, 85, 99); // lighter gray for summary
    doc.text(splitSummary, 15, yPosition);
    yPosition += splitSummary.length * 6 + 10;

    doc.setTextColor(17, 24, 39); // deep black for paragraphs
    bodyParagraphs.forEach((para: string) => {
      const splitText = doc.splitTextToSize(para, 180);
      doc.text(splitText, 15, yPosition);
      yPosition += splitText.length * 6 + 8;
    });

    // Footer
    doc.setDrawColor(229, 231, 235);
    doc.line(15, 270, 195, 270);
    doc.setFontSize(9);
    doc.setTextColor(156, 163, 175);
    doc.text("Educate, Participate, Decide. Non-partisan civic program.", 15, 277);

    doc.save(`CivicEd_Guide_${lesson.id}.pdf`);
    completeLesson(lesson.id);
  };

  const getFilteredLessons = () => {
    return lessonsData.filter((lesson) => {
      const matchesSearch =
        t(lesson.title).toLowerCase().includes(searchQuery.toLowerCase()) ||
        t(lesson.summary).toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === "all" || lesson.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  };

  const filteredLessons = getFilteredLessons();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mb-3">
          {t({ en: "Voter Education Center", es: "Centro de Educación Electoral", hi: "मतदाता शिक्षा केंद्र" })}
        </h1>
        <p className="text-sm text-slate-400">
          {t({
            en: "Deepen your knowledge of democracy, voting rights, and structural governance. Save guides or export study sheets for offline learning.",
            es: "Profundiza en la democracia, derechos de voto y gobernanza. Guarda guías o expórtalas en PDF para estudiar sin conexión.",
            hi: "लोकतंत्र, मतदान के अधिकार और संरचित शासन के बारे में अपने ज्ञान को गहरा करें। ऑफ़लाइन सीखने के लिए गाइड सहेजें या पीडीएफ में निर्यात करें।"
          })}
        </p>
      </div>

      {/* Toolbar: Search and Filter Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8 bg-slate-900 border border-slate-800/80 rounded-2xl p-4">
        {/* Search Input */}
        <div className="md:col-span-6 relative">
          <input
            type="text"
            placeholder={t({ en: "Search lessons...", es: "Buscar lecciones...", hi: "पाठ खोजें..." })}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <Search className="absolute left-3.5 top-3.5 text-slate-500" size={14} />
        </div>

        {/* Category Tabs */}
        <div className="md:col-span-6 flex gap-2 overflow-x-auto">
          {[
            { id: "all", label: { en: "All Topics", es: "Todos", hi: "सभी विषय" } },
            { id: "basics", label: { en: "Civic Basics", es: "Básicos", hi: "नागरिक मूल" } },
            { id: "voting", label: { en: "Voting Guides", es: "Guías de Voto", hi: "मतदान मार्गदर्शिका" } },
            { id: "governance", label: { en: "Governance", es: "Gobernanza", hi: "शासन व्यवस्था" } }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCategoryFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                categoryFilter === tab.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "bg-slate-950 text-slate-400 border border-slate-850 hover:text-white"
              }`}
            >
              {t(tab.label)}
            </button>
          ))}
        </div>
      </div>

      {/* Lesson List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.length > 0 ? (
          filteredLessons.map((lesson) => {
            const isCompleted = completedLessons.includes(lesson.id);
            const isBookmarked = bookmarkedLessons.includes(lesson.id);

            return (
              <GlassCard
                key={lesson.id}
                hoverEffect
                className="flex flex-col justify-between"
                onClick={() => completeLesson(lesson.id)}
              >
                <div onMouseEnter={() => handleLessonHover(lesson)}>
                  {/* Header Row */}
                  <div className="flex justify-between items-center gap-2 mb-3">
                    <span className="text-[10px] uppercase font-black text-slate-500 tracking-wider">
                      {lesson.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-500 text-[10px]">
                      <Clock size={11} />
                      <span>{lesson.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-bold text-white mb-2 line-clamp-2">
                    {t(lesson.title)}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-3">
                    {t(lesson.summary)}
                  </p>
                </div>

                {/* Footer Controls */}
                <div className="border-t border-slate-800/80 pt-4 flex justify-between items-center mt-4">
                  {/* Read State Indicator */}
                  <div className="flex items-center gap-1">
                    {isCompleted ? (
                      <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                        <CheckCircle size={10} />
                        <span>{t({ en: "Completed", es: "Leído", hi: "पूर्ण" })}</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] text-slate-500 font-bold bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-full">
                        <BookOpen size={10} />
                        <span>{t({ en: "Unread", es: "Pendiente", hi: "अपठित" })}</span>
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    {/* Bookmark Toggle */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(lesson.id);
                      }}
                      className={`p-2 rounded-xl border transition-all ${
                        isBookmarked
                          ? "bg-blue-600/10 border-blue-500 text-blue-400"
                          : "bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200"
                      }`}
                      title={t({ en: "Bookmark Lesson", es: "Guardar Lección", hi: "पाठ सहेजें" })}
                    >
                      {isBookmarked ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
                    </button>

                    {/* PDF Download */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadPDF(lesson);
                      }}
                      className="p-2 bg-slate-950 border border-slate-850 hover:bg-slate-900 text-slate-400 hover:text-white rounded-xl transition-all"
                      title={t({ en: "Download PDF study guide", es: "Descargar PDF", hi: "पीडीएफ डाउनलोड करें" })}
                    >
                      <Download size={13} />
                    </button>
                  </div>
                </div>
              </GlassCard>
            );
          })
        ) : (
          <div className="col-span-full bg-slate-950 border border-slate-900 rounded-3xl p-12 text-center text-slate-500 text-xs">
            <BookOpen size={48} className="mx-auto mb-3 opacity-20 text-blue-500" />
            <span>{t({ en: "No lessons found matching your filters.", es: "No se encontraron lecciones.", hi: "आपके फिल्टर से मेल खाने वाला कोई पाठ नहीं मिला।" })}</span>
          </div>
        )}
      </div>
    </div>
  );
}
