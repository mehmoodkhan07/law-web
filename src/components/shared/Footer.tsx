"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Shield, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import Button from "../ui/Button";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isLeadCapture: true,
          leadData: {
            name: "Newsletter Subscriber",
            email: email,
            phone: "N/A",
            details: "Subscribed to newsletter updates from footer form.",
          },
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setMessage("Thank you. You have been added to our secure newsletter.");
        setEmail("");
      } else {
        throw new Error(data.message || "Subscription failed");
      }
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "An error occurred. Please try again.");
    }
  };

  return (
    <footer className="bg-rich-black border-t border-luxury-gold/10 pt-20 pb-10 font-sans relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Branding & Newsletter */}
        <div className="space-y-6 md:col-span-2">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-luxury-gold" />
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-wider text-warm-white">
                VANGUARD
              </span>
              <span className="text-[9px] uppercase tracking-widest text-soft-gray/50 -mt-1">
                &amp; ASSOCIATES
              </span>
            </div>
          </div>
          <p className="text-sm text-soft-gray/70 leading-relaxed max-w-sm">
            Vanguard &amp; Associates is an international boutique litigation and transaction advisory firm, delivering tier-1 advocacy to global corporations and private entities.
          </p>
          
          {/* Inline Premium Newsletter */}
          <div className="space-y-3">
            <h5 className="text-xs uppercase tracking-widest text-luxury-gold font-bold">
              Receive Briefings
            </h5>
            <form onSubmit={handleSubscribe} className="flex max-w-md border-b border-soft-gray/20 focus-within:border-luxury-gold transition-colors duration-300">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Secure email address"
                disabled={status === "loading" || status === "success"}
                className="bg-transparent text-xs text-warm-white placeholder-soft-gray/40 py-2.5 px-0 flex-1 focus:outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="text-luxury-gold hover:text-warm-white p-2.5 cursor-pointer disabled:opacity-30"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {status === "success" && (
              <p className="text-xs text-emerald-400 flex items-center gap-1.5 mt-1.5 animate-fadeIn">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {message}
              </p>
            )}
            {status === "error" && (
              <p className="text-xs text-red-400 flex items-center gap-1.5 mt-1.5 animate-fadeIn">
                <AlertCircle className="h-3.5 w-3.5" />
                {message}
              </p>
            )}
          </div>
        </div>

        {/* Practice Groups Links */}
        <div className="space-y-4">
          <h5 className="text-xs uppercase tracking-widest text-luxury-gold font-bold">
            Practice Groups
          </h5>
          <ul className="space-y-2.5 text-xs text-soft-gray/70">
            <li>
              <Link href="/practice-areas/corporate-law" className="hover:text-luxury-gold transition-colors">
                Corporate &amp; Venture M&amp;A
              </Link>
            </li>
            <li>
              <Link href="/practice-areas/civil-litigation" className="hover:text-luxury-gold transition-colors">
                High-Stakes Civil Litigation
              </Link>
            </li>
            <li>
              <Link href="/practice-areas/cyber-law" className="hover:text-luxury-gold transition-colors">
                Cybersecurity &amp; Data Defense
              </Link>
            </li>
            <li>
              <Link href="/practice-areas/ip-law" className="hover:text-luxury-gold transition-colors">
                IP Prosecution &amp; Patents
              </Link>
            </li>
          </ul>
        </div>

        {/* Corporate office details */}
        <div className="space-y-4">
          <h5 className="text-xs uppercase tracking-widest text-luxury-gold font-bold">
            Metropolitan Offices
          </h5>
          <div className="space-y-3 text-xs text-soft-gray/70 leading-relaxed">
            <div>
              <p className="font-semibold text-warm-white">New York HQ</p>
              <p>55 Wall Street, Suite 900</p>
              <p>New York, NY 10005</p>
            </div>
            <div>
              <p className="font-semibold text-warm-white">London Office</p>
              <p>12 St James&apos;s Square, SW1Y</p>
              <p>London, United Kingdom</p>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Bottom certifications */}
      <div className="max-w-7xl mx-auto px-6 border-t border-luxury-gold/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-soft-gray/40">
        <p>&copy; {new Date().getFullYear()} Vanguard &amp; Associates LLP. All Rights Reserved.</p>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-luxury-gold transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-luxury-gold transition-colors">
            Terms of Representation
          </Link>
          <Link href="/accessibility" className="hover:text-luxury-gold transition-colors">
            Accessibility Standards
          </Link>
        </div>
      </div>
    </footer>
  );
}
