"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Calendar,
  Briefcase,
  User,
  ShieldAlert,
  Scale,
} from "lucide-react";
import Button from "../ui/Button";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  richCards?: any[];
  timestamp: Date;
}

export default function ChatbotFloating() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Welcome to Vanguard & Associates. I am your encrypted AI Legal Assistant. How may I serve your legal requirements today?",
      timestamp: new Date(),
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  // Lead Capture state machine
  const [isInLeadFlow, setIsInLeadFlow] = useState(false);
  const [leadForm, setLeadForm] = useState({
    name: "",
    email: "",
    phone: "",
    details: "",
  });

  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Speech Recognition (Web Speech API) Setup
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = "en-US";

        rec.onresult = (e: any) => {
          const transcript = e.results[0][0].transcript;
          setInputVal(transcript);
          setIsListening(false);
        };

        rec.onerror = () => {
          setIsListening(false);
        };

        rec.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = rec;
      }
    }
  }, []);

  // Text-To-Speech function
  const speakText = (text: string) => {
    if (!soundEnabled || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel(); // cancel current speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.05;
    utterance.pitch = 1.0;
    // Try to find a high-quality professional sounding voice (e.g. Google US English, premium sounding natural voice)
    const voices = window.speechSynthesis.getVoices();
    const cleanVoice = voices.find(v => v.name.includes("Google") || v.name.includes("Natural"));
    if (cleanVoice) utterance.voice = cleanVoice;
    window.speechSynthesis.speak(utterance);
  };

  const handleSpeechToggle = () => {
    setSoundEnabled(!soundEnabled);
    if (soundEnabled && typeof window !== "undefined") {
      window.speechSynthesis.cancel();
    }
  };

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert("Voice input is not supported in this browser. Please try Chrome or Safari.");
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map((m) => ({ role: m.sender === "user" ? "user" : "assistant", content: m.text })),
        }),
      });

      const data = await res.json();
      
      if (data.success) {
        const botMsg: Message = {
          id: Math.random().toString(),
          sender: "bot",
          text: data.reply,
          richCards: data.richCards,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMsg]);
        speakText(data.reply);

        if (data.triggerLeadCapture) {
          setIsInLeadFlow(true);
        }
      }
    } catch (e) {
      console.error(e);
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "bot",
          text: "I apologize, but my core server is currently experiencing minor service delays. Please contact our partners directly at consultation@vanguard-law.com.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Submit Lead Form
  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.email || !leadForm.phone) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isLeadCapture: true,
          leadData: leadForm,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            sender: "bot",
            text: data.reply,
            timestamp: new Date(),
          },
        ]);
        speakText(data.reply);
        setIsInLeadFlow(false);
        setLeadForm({ name: "", email: "", phone: "", details: "" });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="chat-trigger"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-luxury-gold text-rich-black hover:opacity-90 shadow-lg cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 border border-luxury-gold-muted/40"
            aria-label="Open AI Legal Assistant"
          >
            <Scale className="h-6 w-6" />
          </motion.button>
        )}

        {isOpen && (
          <motion.div
            key="chat-box"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel w-[310px] md:w-[350px] h-[480px] flex flex-col rounded-none relative overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-luxury-gold/15 bg-[#0b132b]/80 flex justify-between items-center">
              <div>
                <h4 className="font-serif text-base tracking-wide text-warm-white flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Vanguard AI Assistant
                </h4>
                <p className="text-[10px] text-soft-gray/60 uppercase tracking-widest mt-0.5">
                  Privileged & Encrypted Channel
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleSpeechToggle}
                  className="text-soft-gray/80 hover:text-luxury-gold cursor-pointer"
                  title={soundEnabled ? "Disable text-to-speech" : "Enable text-to-speech"}
                >
                  {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-soft-gray/80 hover:text-luxury-gold cursor-pointer"
                  aria-label="Close Chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Conversation Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed rounded-none font-sans ${
                      msg.sender === "user"
                        ? "bg-luxury-gold text-rich-black font-medium"
                        : "bg-slate-charcoal/30 border border-soft-gray/10 text-soft-gray"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Render Rich Cards if present */}
                  {msg.richCards && msg.richCards.length > 0 && (
                    <div className="w-full mt-3 space-y-2.5">
                      {msg.richCards.map((card: any, idx: number) => {
                        if (card.type === "cta") {
                          return (
                            <a
                              key={idx}
                              href={card.url}
                              className="block w-full py-2.5 text-center text-xs uppercase tracking-wider font-semibold border border-luxury-gold bg-luxury-gold/5 text-luxury-gold hover:bg-luxury-gold hover:text-rich-black transition-all duration-300"
                            >
                              <Calendar className="inline-block h-3.5 w-3.5 mr-2 -mt-0.5" />
                              {card.label}
                            </a>
                          );
                        }
                        if (card.type === "practice") {
                          return (
                            <a
                              key={idx}
                              href={card.url}
                              className="block p-3 bg-slate-charcoal/20 border border-luxury-gold/10 hover:border-luxury-gold/30 hover:bg-slate-charcoal/40 transition-all duration-300 text-left"
                            >
                              <h5 className="font-serif text-sm text-luxury-gold flex items-center gap-1.5">
                                <Briefcase className="h-3.5 w-3.5" />
                                {card.title}
                              </h5>
                              <p className="text-xs text-soft-gray/70 mt-1 leading-snug">
                                {card.description}
                              </p>
                            </a>
                          );
                        }
                        if (card.type === "attorney") {
                          return (
                            <div
                              key={idx}
                              className="p-3 bg-slate-charcoal/20 border border-luxury-gold/10 text-left"
                            >
                              <h5 className="font-serif text-sm text-luxury-gold flex items-center gap-1.5">
                                <User className="h-3.5 w-3.5" />
                                {card.title}
                              </h5>
                              <p className="text-[10px] text-soft-gray/60 uppercase tracking-wider mt-0.5">
                                {card.subtitle}
                              </p>
                              <p className="text-xs text-soft-gray/80 mt-1 leading-snug">
                                {card.description}
                              </p>
                            </div>
                          );
                        }
                        if (card.type === "quick_query") {
                          return (
                            <button
                              key={idx}
                              onClick={() => handleSendMessage(card.query)}
                              className="block w-full text-left p-2.5 bg-slate-charcoal/20 hover:bg-slate-charcoal/40 border border-soft-gray/10 text-xs text-soft-gray hover:text-luxury-gold cursor-pointer transition-colors"
                            >
                              {card.label}
                            </button>
                          );
                        }
                        return null;
                      })}
                    </div>
                  )}

                  <span className="text-[9px] text-soft-gray/40 mt-1 uppercase tracking-widest">
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              ))}

              {/* Lead capture form injector */}
              {isInLeadFlow && (
                <form
                  onSubmit={handleLeadSubmit}
                  className="p-4 bg-slate-charcoal/30 border border-luxury-gold/20 space-y-3"
                >
                  <h5 className="font-serif text-sm text-luxury-gold flex items-center gap-1.5">
                    <ShieldAlert className="h-4 w-4" />
                    Secure Consultation Intake
                  </h5>
                  <p className="text-xs text-soft-gray/70 leading-relaxed">
                    Provide your contact details. All data is protected by corporate encryption standards.
                  </p>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={leadForm.name}
                    onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                    className="w-full bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-3 py-2 focus:outline-none focus:border-luxury-gold"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={leadForm.email}
                    onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                    className="w-full bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-3 py-2 focus:outline-none focus:border-luxury-gold"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={leadForm.phone}
                    onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                    className="w-full bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-3 py-2 focus:outline-none focus:border-luxury-gold"
                  />
                  <textarea
                    placeholder="Describe your case outline..."
                    value={leadForm.details}
                    onChange={(e) => setLeadForm({ ...leadForm, details: e.target.value })}
                    className="w-full bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-3 py-2 h-16 resize-none focus:outline-none focus:border-luxury-gold"
                  />
                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setIsInLeadFlow(false)}
                      className="px-3 py-1.5 text-xs text-soft-gray/60 hover:text-soft-gray"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-4 py-1.5 text-xs bg-luxury-gold text-rich-black font-semibold cursor-pointer disabled:opacity-50"
                    >
                      Submit
                    </button>
                  </div>
                </form>
              )}

              {isLoading && (
                <div className="flex items-center gap-1.5 text-soft-gray/60 text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-luxury-gold animate-bounce" />
                  <span className="h-1.5 w-1.5 rounded-full bg-luxury-gold animate-bounce [animation-delay:0.2s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-luxury-gold animate-bounce [animation-delay:0.4s]" />
                  <span>Reviewing context...</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-3 border-t border-luxury-gold/15 bg-slate-charcoal/20 flex gap-2 items-center">
              <button
                onClick={handleVoiceInput}
                className={`p-2 bg-slate-charcoal/30 hover:bg-slate-charcoal/50 text-soft-gray border border-soft-gray/10 cursor-pointer transition-colors ${
                  isListening ? "text-red-400 border-red-400 bg-red-400/5 animate-pulse" : ""
                }`}
                title="Input via speech"
              >
                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputVal)}
                disabled={isInLeadFlow}
                placeholder={isInLeadFlow ? "Complete active intake above..." : "Ask a legal question..."}
                className="flex-1 bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-luxury-gold disabled:opacity-50"
              />
              <button
                onClick={() => handleSendMessage(inputVal)}
                disabled={isInLeadFlow || !inputVal.trim()}
                className="p-2.5 bg-luxury-gold text-rich-black hover:opacity-90 disabled:opacity-40 cursor-pointer transition-all"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
