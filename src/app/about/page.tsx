"use client";

import React from "react";
import Link from "next/link";
import { Shield, Target, Eye, Award, Users, Globe } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";

const VALUES = [
  { icon: Shield, title: "Integrity Above All", desc: "We do not take cases we cannot win, and we do not make promises we cannot keep. Every client receives our unfiltered legal opinion." },
  { icon: Target, title: "Precision Advocacy", desc: "We approach each mandate with surgical precision — mapping every liability vector before filing a single motion." },
  { icon: Globe, title: "Global Reach", desc: "Operating across three continents with partner networks in 24 jurisdictions." },
  { icon: Award, title: "Tier-1 Recognition", desc: "Ranked consecutively in Chambers & Partners, The Legal 500, and Am Law 200." },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-luxury-gold/5 blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Our Story</span>
              <h1 className="font-serif text-5xl md:text-6xl text-warm-white leading-tight">
                Built On Four Decades Of <span className="gold-gradient-text">Legal Precision.</span>
              </h1>
              <p className="text-soft-gray/80 text-base leading-relaxed">
                Founded in 1986 by Alexander Vance Sr. in the financial district of Manhattan, Vanguard & Associates was established with a single mandate: to represent enterprise clients at the highest level of legal advocacy.
              </p>
              <p className="text-soft-gray/70 text-sm leading-relaxed">
                Today, with offices across New York, London, and Dubai, we advise global corporations, sovereign wealth funds, and venture-backed founders on their most consequential legal decisions.
              </p>
              <div className="pt-4">
                <Link href="/book">
                  <Button variant="primary" magnetic>Schedule a Consultation</Button>
                </Link>
              </div>
            </div>

            <GlassCard className="p-10 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "1986", label: "Year Founded" },
                  { value: "45+", label: "Senior Partners" },
                  { value: "3", label: "Global Offices" },
                  { value: "98.4%", label: "Win Rate" },
                ].map((stat, i) => (
                  <div key={i} className="text-center space-y-1">
                    <p className="font-serif text-3xl text-luxury-gold font-bold">{stat.value}</p>
                    <p className="text-[10px] uppercase tracking-widest text-soft-gray/60">{stat.label}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            <GlassCard className="p-10 space-y-4">
              <div className="flex items-center gap-3">
                <Target className="h-6 w-6 text-luxury-gold" />
                <h3 className="font-serif text-2xl text-luxury-gold">Our Mission</h3>
              </div>
              <p className="text-soft-gray/80 text-sm leading-relaxed">
                To deliver uncompromised, strategically superior legal representation to global enterprises, protecting their assets, governance, and legacy across every jurisdiction we operate within.
              </p>
            </GlassCard>

            <GlassCard className="p-10 space-y-4">
              <div className="flex items-center gap-3">
                <Eye className="h-6 w-6 text-luxury-gold" />
                <h3 className="font-serif text-2xl text-luxury-gold">Our Vision</h3>
              </div>
              <p className="text-soft-gray/80 text-sm leading-relaxed">
                To be the definitive global legal institution for complex commercial matters — where world-class counsel meets the highest ethical standards and unwavering client dedication.
              </p>
            </GlassCard>
          </div>

          {/* Core Values */}
          <div className="mb-16">
            <div className="mb-10 space-y-3">
              <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Core Values</span>
              <h2 className="font-serif text-3xl md:text-4xl text-warm-white">The Principles That Define Us</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {VALUES.map((val, i) => {
                const Icon = val.icon;
                return (
                  <GlassCard key={i} className="p-8 flex gap-5">
                    <div className="p-3 bg-luxury-gold/5 border border-luxury-gold/15 text-luxury-gold h-fit">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-serif text-lg text-warm-white">{val.title}</h4>
                      <p className="text-xs text-soft-gray/70 leading-relaxed">{val.desc}</p>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
