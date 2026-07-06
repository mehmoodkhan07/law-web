"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Mail, Calendar, ChevronRight } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { motion } from "framer-motion";

const ATTORNEYS_DATA = [
  {
    id: "vance",
    initials: "A.V.",
    name: "Alexander Vance, Esq.",
    title: "Senior Managing Partner",
    practice: "High-Stakes Civil Litigation",
    school: "Harvard Law School, J.D. (magna cum laude)",
    bio: "Clerked for the Second Circuit Court of Appeals. Over 22 years of courtroom experience defending Fortune 100 corporate boards in commercial arbitration and fiduciary litigation.",
  },
  {
    id: "sterling",
    initials: "E.S.",
    name: "Evelyn Sterling",
    title: "Partner, Cyber Defense & IP",
    practice: "Cybersecurity & Data Privacy, IP",
    school: "Yale Law School, J.D.",
    bio: "Former counsel for the Department of Justice Cyber Division. Advises multi-national technology corporations on software compliance, data breach defense, and intellectual property portfolios.",
  },
  {
    id: "thorne",
    initials: "M.T.",
    name: "Marcus Thorne",
    title: "Senior Counsel",
    practice: "Corporate & Venture M&A",
    school: "Stanford Law School, J.D.",
    bio: "Focuses on private equity mergers, structural seed-stage fundraising, and coordinating international joint venture entities for global energy and infrastructure companies.",
  },
];

export default function AttorneysDirectoryPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans relative overflow-hidden">
        {/* Background visual graphics */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-luxury-gold/3 blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-navy/40 blur-[120px] pointer-events-none" />

        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 pointer-events-none z-0 select-none">
          <div className="max-w-7xl mx-auto px-6 h-full w-full relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-white/5" />
            <div className="absolute right-6 top-0 bottom-0 w-px bg-white/5" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 space-y-4 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-2 text-xs uppercase tracking-widest text-luxury-gold font-bold"
            >
              <span className="h-[1px] w-5 bg-luxury-gold/50" />
              The Advocates
            </motion.div>
            <h1 className="font-serif text-5xl md:text-7xl text-warm-white leading-tight">
              Our Managing <span className="italic font-serif gold-gradient-text font-bold">Partners.</span>
            </h1>
            <p className="text-soft-gray/70 text-base max-w-xl font-light leading-relaxed">
              Vanguard advocates are recruited exclusively from elite institutions and federal appellate clerkships. We design structural litigation frameworks to secure client assets.
            </p>
          </div>

          {/* Asymmetric Editorial List */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {ATTORNEYS_DATA.map((att, i) => (
              <motion.div
                key={att.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col h-full"
              >
                <GlassCard className="p-8 group flex flex-col justify-between h-[480px] hover:border-luxury-gold/40 transition-all duration-500">
                  <div className="space-y-6">
                    {/* Portrait Placeholder with Initials & Fine Lines (Luxury Editorial Look) */}
                    <div className="h-44 w-full bg-slate-charcoal/20 border border-luxury-gold/15 flex items-center justify-center relative overflow-hidden group-hover:border-luxury-gold/30 transition-colors">
                      {/* Architectural crosshair lines for hand-crafted look */}
                      <div className="absolute inset-0 border border-dashed border-white/5 pointer-events-none" />
                      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/[0.03]" />
                      <div className="absolute top-1/2 left-0 right-0 h-px bg-white/[0.03]" />
                      
                      {/* Big Gold Initials */}
                      <span className="font-serif text-6xl text-luxury-gold/10 group-hover:text-luxury-gold/15 group-hover:scale-105 transition-all duration-700 select-none">
                        {att.initials}
                      </span>
                      
                      {/* Tiny Corner Badges */}
                      <div className="absolute top-2 left-2 text-[8px] font-mono text-soft-gray/30 uppercase tracking-widest">
                        Vanguard // Counsel
                      </div>
                      <div className="absolute bottom-2 right-2 text-[8px] font-mono text-luxury-gold/40 uppercase tracking-widest font-bold">
                        Est. 1986
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl text-warm-white group-hover:text-luxury-gold transition-colors duration-300">
                        {att.name}
                      </h3>
                      <p className="text-[10px] uppercase tracking-widest text-luxury-gold-muted font-bold">
                        {att.title}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs text-soft-gray font-semibold">
                        <ShieldCheck className="h-4 w-4 text-luxury-gold" />
                        {att.practice}
                      </div>
                      <p className="text-xs text-soft-gray/50 italic font-light">
                        {att.school}
                      </p>
                      <p className="text-xs text-soft-gray/70 leading-relaxed font-light line-clamp-3">
                        {att.bio}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex gap-4 pointer-events-auto">
                    <Link href={`/attorneys/${att.id}`} className="flex-1">
                      <Button variant="dark" className="w-full text-center py-2.5 text-xs font-semibold">
                        Examine Credentials
                      </Button>
                    </Link>
                    <Link href={`/book?attorney=${att.id}`}>
                      <button
                        className="p-2.5 border border-luxury-gold/20 hover:border-luxury-gold bg-luxury-gold/5 text-luxury-gold hover:bg-luxury-gold hover:text-rich-black cursor-pointer transition-all duration-300 focus:outline-none"
                        title="Book consultation"
                      >
                        <Calendar className="h-4 w-4" />
                      </button>
                    </Link>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
