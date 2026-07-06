"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Calendar, ArrowRight, Download, Send, LogOut, CheckCircle2, RefreshCw } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";

interface AppointmentItem {
  _id: string;
  clientName: string;
  practiceArea: string;
  date: string;
  timeSlot: string;
  status: string;
  amount: number;
}

export default function ClientPortalDashboard() {
  const router = useRouter();
  const [clientData, setClientData] = useState<any>(null);
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Messaging state
  const [chatLog, setChatLog] = useState<{ sender: string; msg: string }[]>([
    { sender: "System", msg: "Channel established. Communications are encrypted." },
    { sender: "Partner", msg: "Hello. I have received your initial case brief and I am running the standard conflict assessment. Please download your retainer statement." }
  ]);
  const [msgInput, setMsgInput] = useState("");

  useEffect(() => {
    // 1. Fetch logged-in user profile from cookies or simulate fallback (in case session mock is read)
    // For safety, we fetch appointments for this client
    const loadPortalData = async () => {
      try {
        // Attempt to fetch from cookies or endpoints. We pull appointments from API.
        const res = await fetch("/api/appointments");
        const data = await res.json();
        
        if (data.success && data.data) {
          setAppointments(data.data);
          if (data.data.length > 0) {
            setClientData({
              name: data.data[0].clientName,
              email: data.data[0].clientEmail,
            });
          } else {
            setClientData({
              name: "Representative Client",
              email: "client@vanguard-law.com",
            });
          }
        }
      } catch {
        // Fallback
        setClientData({
          name: "Representative Client",
          email: "client@vanguard-law.com",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadPortalData();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/login", { method: "DELETE" });
      router.push("/login");
    } catch {
      router.push("/login");
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput.trim()) return;

    setChatLog((prev) => [...prev, { sender: "You", msg: msgInput }]);
    setMsgInput("");

    // Simulate counsel response after delay
    setTimeout(() => {
      setChatLog((prev) => [
        ...prev,
        { sender: "Partner", msg: "I have recorded your brief update. Let us schedule our video review session once the conflict check is approved." }
      ]);
    }, 1500);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-rich-black text-warm-white flex items-center justify-center font-sans">
        <RefreshCw className="h-8 w-8 animate-spin text-luxury-gold" />
      </div>
    );
  }

  const clientName = clientData?.name || "Representative Client";
  const clientEmail = clientData?.email || "client@vanguard-law.com";

  return (
    <div className="min-h-screen bg-rich-black text-warm-white font-sans p-6 md:p-12">
      {/* Top Navigation */}
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-12 border-b border-luxury-gold/15 pb-6">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-6 w-6 text-luxury-gold" />
          <div className="flex flex-col">
            <span className="font-serif text-base tracking-wider text-warm-white">
              VANGUARD PORTAL
            </span>
            <span className="text-[9px] uppercase tracking-widest text-soft-gray/50 -mt-1">
              Privileged Intake Core
            </span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-xs text-soft-gray/60 hover:text-luxury-gold cursor-pointer transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Column 1 & 2: Case progress & Appointments */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Welcome Card */}
          <GlassCard className="p-8 relative overflow-hidden">
            <h2 className="font-serif text-2xl md:text-3xl text-warm-white">
              Welcome Back, {clientName}
            </h2>
            <p className="text-xs text-soft-gray/60 mt-1 uppercase tracking-widest">
              Authorized client pipeline: {clientEmail}
            </p>
          </GlassCard>

          {/* Case Progress Timeline Tracker */}
          <GlassCard className="p-8">
            <h3 className="font-serif text-lg text-luxury-gold mb-6">Case Milestones</h3>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
              
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-luxury-gold text-rich-black flex items-center justify-center font-bold text-xs">✓</div>
                <div>
                  <h4 className="text-xs font-semibold">Intake Registered</h4>
                  <p className="text-[10px] text-soft-gray/60">Complete</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-luxury-gold text-rich-black flex items-center justify-center font-bold text-xs">✓</div>
                <div>
                  <h4 className="text-xs font-semibold">Conflict Check</h4>
                  <p className="text-[10px] text-soft-gray/60">Passed</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full border border-luxury-gold/30 text-luxury-gold flex items-center justify-center font-bold text-xs">03</div>
                <div>
                  <h4 className="text-xs font-semibold">Retainer Invoice</h4>
                  <p className="text-[10px] text-soft-gray/60">Awaiting Funding</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full border border-soft-gray/20 text-soft-gray/40 flex items-center justify-center font-bold text-xs">04</div>
                <div>
                  <h4 className="text-xs font-semibold">Discovery Review</h4>
                  <p className="text-[10px] text-soft-gray/60">Pending Retainer</p>
                </div>
              </div>

            </div>
          </GlassCard>

          {/* Intake Logs */}
          <GlassCard className="p-8">
            <h3 className="font-serif text-lg text-luxury-gold mb-6">Active Intake Registrations</h3>
            {appointments.length === 0 ? (
              <p className="text-xs text-soft-gray/60">No consultations scheduled.</p>
            ) : (
              <div className="space-y-4">
                {appointments.map((app) => (
                  <div key={app._id} className="p-4 bg-slate-charcoal/20 border border-soft-gray/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h4 className="text-xs font-bold text-warm-white uppercase tracking-wider">{app.practiceArea}</h4>
                      <p className="text-[10px] text-soft-gray/60 mt-0.5">Date: {new Date(app.date).toLocaleDateString()} | Time: {app.timeSlot}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] uppercase tracking-widest px-2.5 py-1 bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20">
                        {app.status}
                      </span>
                      {/* Generated PDF Invoice trigger */}
                      <a
                        href={`/api/invoices/pdf?name=${encodeURIComponent(clientName)}&email=${encodeURIComponent(clientEmail)}&amount=${app.amount}&date=${encodeURIComponent(new Date(app.date).toLocaleDateString())}`}
                        className="p-2 border border-soft-gray/10 hover:border-luxury-gold hover:text-luxury-gold transition-colors text-soft-gray cursor-pointer"
                        title="Download retainer invoice"
                      >
                        <Download className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>

        </div>

        {/* Column 3: Secure Messaging */}
        <div className="space-y-8">
          <GlassCard className="p-8 flex flex-col h-[520px] justify-between">
            <div>
              <h3 className="font-serif text-lg text-luxury-gold mb-4 border-b border-soft-gray/10 pb-3">
                Counsel Messaging
              </h3>
              
              {/* Message History */}
              <div className="h-[320px] overflow-y-auto space-y-3.5 pr-2 scrollbar-thin">
                {chatLog.map((chat, idx) => (
                  <div key={idx} className="text-xs">
                    <p className={`font-semibold uppercase tracking-wider text-[9px] ${
                      chat.sender === "You" ? "text-luxury-gold text-right" : "text-soft-gray/60"
                    }`}>
                      {chat.sender}
                    </p>
                    <p className={`mt-0.5 p-2 rounded-none leading-relaxed ${
                      chat.sender === "You" ? "bg-luxury-gold/5 text-right text-soft-gray" : "bg-slate-charcoal/20 text-soft-gray/80"
                    }`}>
                      {chat.msg}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Input message form */}
            <form onSubmit={handleSendMessage} className="flex gap-2 border-t border-soft-gray/10 pt-4">
              <input
                type="text"
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
                placeholder="Type encrypted message..."
                className="flex-1 bg-rich-black border border-soft-gray/10 text-xs px-3 py-2.5 focus:outline-none focus:border-luxury-gold"
              />
              <button
                type="submit"
                className="p-2.5 bg-luxury-gold text-rich-black hover:opacity-90 cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

          </GlassCard>
        </div>

      </div>
    </div>
  );
}
