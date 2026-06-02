"use client";

import React, { useState } from "react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { GlassCard } from "@/components/GlassCard";
import { Mail, Phone, MapPin, Send, CheckCircle, ShieldAlert } from "lucide-react";

export default function ContactPage() {
  const { isSpeechActive, speak, t } = useAccessibility();

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);

      if (isSpeechActive) {
        speak(
          t({
            en: "Thank you for reaching out. Your civic feedback has been submitted successfully.",
            es: "Gracias por contactarnos. Su mensaje ha sido enviado correctamente.",
            hi: "हमसे संपर्क करने के लिए धन्यवाद। आपका नागरिक फीडबैक सफलतापूर्वक जमा हो गया है।"
          })
        );
      }
    }, 1500);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setIsSent(false);
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mb-3">
          {t({ en: "Civic Feedback & Contact Portal", es: "Portal de Contacto y Opinión", hi: "नागरिक प्रतिक्रिया और संपर्क पोर्टल" })}
        </h1>
        <p className="text-sm text-slate-400">
          {t({
            en: "Have questions about election guidelines or technical feedback? Drop us a note or call our civic hotline support lines.",
            es: "¿Preguntas sobre las reglas electorales o comentarios técnicos? Escríbenos o llama a las líneas cívicas.",
            hi: "चुनावी दिशानिर्देशों या तकनीकी फीडबैक के बारे में प्रश्न हैं? हमें एक नोट लिखें या हमारे नागरिक हेल्पलाइन नंबरों पर कॉल करें।"
          })}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
        {/* Left Column: Info card */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <GlassCard hoverEffect={false} className="flex-1 flex flex-col justify-between">
            <div className="space-y-6">
              <h2 className="text-base font-bold text-white flex items-center gap-1.5">
                <ShieldAlert size={18} className="text-blue-500" />
                <span>{t({ en: "Civic Support Directory", es: "Directorio de Soporte", hi: "नागरिक सहायता निर्देशिका" })}</span>
              </h2>

              <div className="space-y-4">
                {/* Phone */}
                <div className="flex gap-3 text-xs">
                  <Phone className="text-blue-500 shrink-0 mt-0.5" size={16} />
                  <div>
                    <h4 className="font-bold text-slate-200">{t({ en: "National Voter Helpline", es: "Línea de Atención", hi: "राष्ट्रीय मतदाता हेल्पलाइन" })}</h4>
                    <p className="text-slate-400 mt-0.5">1950 / +1 (800) 555-0199</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-3 text-xs">
                  <Mail className="text-blue-500 shrink-0 mt-0.5" size={16} />
                  <div>
                    <h4 className="font-bold text-slate-200">{t({ en: "Support Email", es: "Correo de Soporte", hi: "सहायता ईमेल" })}</h4>
                    <p className="text-slate-400 mt-0.5">support@civiced-portal.gov</p>
                  </div>
                </div>

                {/* Office */}
                <div className="flex gap-3 text-xs">
                  <MapPin className="text-blue-500 shrink-0 mt-0.5" size={16} />
                  <div>
                    <h4 className="font-bold text-slate-200">{t({ en: "Electoral Commission HQ", es: "Sede de Comisión Electoral", hi: "चुनाव आयोग मुख्यालय" })}</h4>
                    <p className="text-slate-400 mt-0.5 leading-normal">
                      456 Democracy Boulevard, Capital City, Suite 100
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-900 rounded-xl p-3.5 mt-6 text-[10px] text-slate-500 leading-normal">
              <strong>{t({ en: "Emergency Notice", es: "Nota de Emergencia", hi: "आपातकालीन सूचना" })}:</strong>{" "}
              {t({
                en: "For registration corrections or polling station changes, always contact regional electoral officers directly.",
                es: "Para correcciones en el padrón o cambios de casillas, comunícate directamente con los funcionarios locales.",
                hi: "पंजीकरण सुधारों या मतदान केंद्र परिवर्तनों के लिए, हमेशा क्षेत्रीय चुनावी अधिकारियों से सीधे संपर्क करें।"
              })}
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Contact form */}
        <div className="md:col-span-7">
          <GlassCard hoverEffect={false}>
            {!isSent ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">
                      {t({ en: "Name", es: "Nombre", hi: "नाम" })}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">
                      {t({ en: "Email", es: "Correo", hi: "ईमेल" })}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. john@example.com"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">
                    {t({ en: "Subject", es: "Asunto", hi: "विषय" })}
                  </label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t({ en: "e.g. Question about Voter Registration", es: "Ej. Duda sobre Registro", hi: "जैसे मतदाता पंजीकरण के बारे में प्रश्न" })}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">
                    {t({ en: "Message", es: "Mensaje", hi: "संदेश" })}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t({ en: "Type your query details here...", es: "Detalla tu consulta aquí...", hi: "अपना प्रश्न यहाँ लिखें..." })}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
                    isSubmitting
                      ? "bg-slate-900 text-slate-500 border border-slate-850 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20"
                  }`}
                >
                  <Send size={13} />
                  <span>
                    {isSubmitting
                      ? t({ en: "Sending message...", es: "Enviando...", hi: "भेजा जा रहा है..." })
                      : t({ en: "Send Inquiry", es: "Enviar Consulta", hi: "पूछताछ भेजें" })}
                  </span>
                </button>
              </form>
            ) : (
              <div className="text-center py-10">
                <CheckCircle size={48} className="text-emerald-500 mx-auto mb-4 animate-bounce" />
                <h3 className="text-lg font-bold text-white mb-2">
                  {t({ en: "Message Transmitted Successfully", es: "Mensaje Enviado con Éxito", hi: "संदेश सफलतापूर्वक भेजा गया" })}
                </h3>
                <p className="text-xs text-slate-400 mb-6 max-w-sm mx-auto">
                  {t({
                    en: "Our administrative team typically reviews and replies to civic inquiries within 24 to 48 business hours.",
                    es: "Nuestro equipo administrativo revisará y responderá su consulta en un plazo de 24 a 48 horas hábiles.",
                    hi: "हमारी प्रशासनिक टीम आमतौर पर 24 से 48 व्यावसायिक घंटों के भीतर नागरिक पूछताछ की समीक्षा करती है और जवाब देती है।"
                  })}
                </p>
                <button
                  onClick={handleReset}
                  className="px-5 py-2 bg-slate-905 border border-slate-800 text-slate-350 hover:text-white rounded-lg text-xs transition-colors"
                >
                  {t({ en: "Send another message", es: "Enviar otro mensaje", hi: "दूसरा संदेश भेजें" })}
                </button>
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
