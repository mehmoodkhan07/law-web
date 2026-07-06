"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Calendar, ArrowRight, Gavel } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import GlassCard from "@/components/ui/GlassCard";

const CASES_DATA = [
  {
    slug: "securities-defense",
    title: "Vanguard Tech Corp v. Federal Commission",
    practice: "Cybersecurity & Data Privacy",
    outcome: "Federal Investigation Terminated (No Fines)",
    challenge: "FTC audit alleged compliance vulnerabilities in data-handling protocols for 12 million global consumers.",
    strategy: "Conducted independent forensic analysis proving full compliance, and negotiated dismissal of all civil penalties.",
    metric: "$0 Fines Incurred",
  },
  {
    slug: "nexus-merger",
    title: "Merger of Nexus Energy & GenTech Logistics",
    practice: "Corporate & Venture M&A",
    outcome: "Merger Successfully Approved & Integrated",
    challenge: "Complex cross-border regulatory review involving dual European-US corporate filings and capital structures.",
    strategy: "Formulated structured capitalization tables and resolved antitrust challenges before joint trade boards.",
    metric: "$1.2B Transaction Value",
  },
  {
    slug: "patent-victory",
    title: "Sterling Systems v. Alpha Semiconductors",
    practice: "Intellectual Property & Patents",
    outcome: "Patent Affirmed & Damages Awarded",
    challenge: "Alpha Corp cloned Sterling's proprietary micro-refraction designs, claiming patent invalidity.",
    strategy: "Defended design validity in federal circuit court, securing injunction and retrospective damages.",
    metric: "$180M Settlement Won",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans relative">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-luxury-gold/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-16 space-y-4 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">
              Case Results
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-warm-white">
              Enterprise Precedents &amp; Success Stories
            </h1>
            <p className="text-soft-gray/70 text-base leading-relaxed">
              We focus on high-stakes execution. Explore our track record defending enterprise assets across major commercial courtrooms.
            </p>
          </div>

          <div className="space-y-8">
            {CASES_DATA.map((item, idx) => (
              <GlassCard key={idx} className="p-8 md:p-10 border border-luxury-gold/15">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  {/* Summary Metric */}
                  <div className="lg:col-span-1 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-luxury-gold/10 pb-6 lg:pb-0 lg:pr-8">
                    <span className="text-[10px] uppercase tracking-widest text-soft-gray/50 font-bold">
                      Performance Metric
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl text-luxury-gold font-bold mt-1">
                      {item.metric}
                    </h3>
                    <p className="text-[10px] text-emerald-400 font-semibold mt-1 flex items-center gap-1">
                      <Gavel className="h-3 w-3" />
                      {item.outcome}
                    </p>
                  </div>

                  {/* Details */}
                  <div className="lg:col-span-3 space-y-4 lg:pl-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-luxury-gold-muted font-semibold uppercase tracking-wider">
                        {item.practice}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl md:text-2xl text-warm-white">
                      {item.title}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-soft-gray/70 leading-relaxed">
                      <div>
                        <p className="font-semibold text-warm-white uppercase tracking-wider text-[9px] mb-1">
                          Client Challenge:
                        </p>
                        <p>{item.challenge}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-warm-white uppercase tracking-wider text-[9px] mb-1">
                          Vanguard Strategy:
                        </p>
                        <p>{item.strategy}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
