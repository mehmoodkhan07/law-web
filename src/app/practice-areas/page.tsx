"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Scale, Award, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";

const PRACTICE_AREAS = [
  {
    title: "Corporate & Venture M&A",
    desc: "Structuring cross-border venture capital, commercial integrations, corporate liquidations, and board compliance protocols.",
    slug: "corporate-law",
    icon: ShieldCheck,
    stat: "$45B+ Settled Transacts",
  },
  {
    title: "High-Stakes Civil Litigation",
    desc: "Aggressive representing under major breach of fiduciary duty, class-actions, corporate governance, and complex appeals.",
    slug: "civil-litigation",
    icon: Scale,
    stat: "98.4% Courtroom Wins",
  },
  {
    title: "Cybersecurity & Data Privacy",
    desc: "Navigating GDPR/CCPA regulatory directives, incident response, ransomware representation, and forensic auditing representation.",
    slug: "cyber-law",
    icon: Award,
    stat: "Zero Regulatory Fines",
  },
  {
    title: "Intellectual Property & Patents",
    desc: "Prosecuting global patents, defending high-value software trade secrets, and managing tech trademark licensing systems.",
    slug: "ip-law",
    icon: ShieldCheck,
    stat: "1,200+ Patent Filings",
  },
];

export default function PracticeAreasPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans relative">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-luxury-gold/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-16 space-y-4 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">
              Practice Groups
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-warm-white">
              Bespoke Legal Representation
            </h1>
            <p className="text-soft-gray/70 text-base leading-relaxed">
              We focus on areas of law that demand absolute precision. Our practices align with the strategic imperatives of modern global boards and venture firms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRACTICE_AREAS.map((pa, idx) => {
              const Icon = pa.icon;
              return (
                <GlassCard key={idx} className="p-8 md:p-10 group flex flex-col justify-between h-[280px]">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="p-3 bg-luxury-gold/5 text-luxury-gold border border-luxury-gold/10">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold font-sans">
                        {pa.stat}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-warm-white group-hover:text-luxury-gold transition-colors duration-300">
                      {pa.title}
                    </h3>
                    <p className="text-sm text-soft-gray/70 leading-relaxed">
                      {pa.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-luxury-gold/10 flex justify-between items-center">
                    <Link
                      href={`/practice-areas/${pa.slug}`}
                      className="text-xs uppercase tracking-widest text-luxury-gold-muted hover:text-luxury-gold font-semibold flex items-center gap-1.5"
                    >
                      Explore Case Studies
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </GlassCard>
              );
            })}
          </div>

          {/* Prompt CTA */}
          <div className="mt-20 text-center space-y-6">
            <h3 className="font-serif text-xl md:text-2xl text-warm-white max-w-md mx-auto">
              Not sure which practice group fits your active matter?
            </h3>
            <Link href="/book">
              <Button variant="primary">
                Consult With Partners
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
