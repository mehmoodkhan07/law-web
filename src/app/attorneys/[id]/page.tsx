"use client";

import React, { use } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Calendar, GraduationCap, Gavel, Award } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { motion } from "framer-motion";

interface PageProps {
  params: Promise<{ id: string }>;
}

const PROFILE_DATA: Record<string, any> = {
  vance: {
    initials: "A.V.",
    name: "Alexander Vance, Esq.",
    title: "Senior Managing Partner",
    practice: "High-Stakes Civil Litigation",
    school: "Harvard Law School, J.D. (magna cum laude)",
    undergrad: "Princeton University, B.A. in Economics",
    bio: "Alexander Vance coordinates high-stakes corporate representation across trial, appellate, and regulatory forums. His career includes multi-billion dollar commercial settlements, breach of fiduciary duty actions, and defending multinational conglomerates in international jurisdictions.",
    admissions: [
      "New York State Bar Association",
      "U.S. Court of Appeals for the Second Circuit",
      "Supreme Court of the United States",
    ],
    memberships: [
      "American Bar Association",
      "New York Trial Lawyers Council",
      "Sovereign Arbitration Forum",
    ],
    languages: ["English (Native)", "French (Conversational)"],
    credentials: "Federal Appellate Clerkship",
  },
  sterling: {
    initials: "E.S.",
    name: "Evelyn Sterling",
    title: "Partner, Cyber Defense & IP",
    practice: "Cybersecurity & Data Privacy, IP",
    school: "Yale Law School, J.D.",
    undergrad: "Massachusetts Institute of Technology (MIT), B.S. in Computer Science",
    bio: "Evelyn Sterling directs the Cyber Defense and Intellectual Property practice groups at Vanguard. Her client roster includes Fortune 100 software firms, venture funds, and private infrastructure networks facing state-sponsored regulatory or security audits.",
    admissions: [
      "California State Bar Association",
      "U.S. Court of Appeals for the Ninth Circuit",
      "USPTO Patent Registry Counsel",
    ],
    memberships: [
      "IEEE Cybersecurity Law Section",
      "International Association of Privacy Professionals (IAPP)",
    ],
    languages: ["English (Native)", "German (Fluent)"],
    credentials: "Former US DOJ Cyber Prosecutor",
  },
  thorne: {
    initials: "M.T.",
    name: "Marcus Thorne",
    title: "Senior Counsel",
    practice: "Corporate & Venture M&A",
    school: "Stanford Law School, J.D.",
    undergrad: "Columbia University, B.A. in Finance",
    bio: "Marcus Thorne structures venture capital acquisitions, seed series operations, corporate debt transactions, and multinational equity portfolios. He serves as principal outside counsel to corporate boards in the technology and clean energy markets.",
    admissions: [
      "Delaware State Bar Association",
      "New York State Bar Association",
    ],
    memberships: [
      "Delaware Bar Corporate Law Division",
      "Global Venture Capital Association",
    ],
    languages: ["English (Native)", "Mandarin Chinese (Conversational)"],
    credentials: "International M&A Committee Board",
  },
};

export default function AttorneyProfilePage(props: PageProps) {
  const { id } = use(props.params);
  const profile = PROFILE_DATA[id] || PROFILE_DATA["vance"];

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans relative overflow-hidden">
        {/* Background Visual elements */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-luxury-gold/3 blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary-navy/30 blur-[120px] pointer-events-none" />

        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 pointer-events-none z-0 select-none">
          <div className="max-w-7xl mx-auto px-6 h-full w-full relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-white/5" />
            <div className="absolute right-6 top-0 bottom-0 w-px bg-white/5" />
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          
          {/* Back link */}
          <Link
            href="/attorneys"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-luxury-gold-muted hover:text-luxury-gold mb-12 transition-colors duration-300"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to directory
          </Link>

          {/* Profile Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Column 1: Headshot & CTA */}
            <div className="lg:col-span-4 space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full aspect-[4/5] bg-slate-charcoal/20 border border-luxury-gold/15 flex flex-col items-center justify-center relative overflow-hidden"
              >
                {/* Crosshairs */}
                <div className="absolute inset-0 border border-dashed border-white/5 pointer-events-none" />
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/[0.03]" />
                <div className="absolute top-1/2 left-0 right-0 h-px bg-white/[0.03]" />
                
                {/* Large initial letters */}
                <span className="font-serif text-8xl text-luxury-gold/10 select-none">
                  {profile.initials}
                </span>

                <div className="absolute bottom-6 left-6 right-6 border-t border-white/10 pt-3 text-center">
                  <p className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold">
                    {profile.credentials}
                  </p>
                </div>
              </motion.div>

              <Link href={`/book?attorney=${id}`} className="block w-full">
                <Button variant="primary" className="w-full text-center py-4 text-xs font-bold" magnetic>
                  Schedule Intake Consultation
                </Button>
              </Link>
            </div>

            {/* Column 2 & 3: Bio Details */}
            <div className="lg:col-span-8 space-y-8 select-text">
              <div className="space-y-3 pb-6 border-b border-white/5">
                <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">
                  Managing Partner profile
                </span>
                <h1 className="font-serif text-4xl md:text-6xl text-warm-white">
                  {profile.name}
                </h1>
                <div className="flex flex-wrap gap-x-4 gap-y-2 items-center text-xs text-soft-gray/60 font-mono">
                  <span className="text-luxury-gold-muted font-sans font-bold uppercase tracking-wider">{profile.title}</span>
                  <span>&middot;</span>
                  <span>Practice: {profile.practice}</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-soft-gray text-base md:text-lg leading-relaxed font-light">
                  {profile.bio}
                </p>
              </div>

              {/* Grid of structured stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                
                {/* Education */}
                <div className="p-6 border border-white/5 bg-slate-charcoal/10 space-y-3">
                  <h4 className="font-serif text-lg text-luxury-gold flex items-center gap-2">
                    <GraduationCap className="h-5 w-5" />
                    Academic Credentials
                  </h4>
                  <div className="text-xs text-soft-gray space-y-2">
                    <p className="font-semibold text-warm-white">{profile.school}</p>
                    <p className="text-soft-gray/60 font-light">{profile.undergrad}</p>
                  </div>
                </div>

                {/* Admissions */}
                <div className="p-6 border border-white/5 bg-slate-charcoal/10 space-y-3">
                  <h4 className="font-serif text-lg text-luxury-gold flex items-center gap-2">
                    <Gavel className="h-5 w-5" />
                    Jurisdictional Admissions
                  </h4>
                  <ul className="text-xs text-soft-gray/80 space-y-1.5 list-disc pl-4 font-light">
                    {profile.admissions.map((adm: string, idx: number) => (
                      <li key={idx}>{adm}</li>
                    ))}
                  </ul>
                </div>

                {/* Memberships */}
                <div className="p-6 border border-white/5 bg-slate-charcoal/10 space-y-3">
                  <h4 className="font-serif text-lg text-luxury-gold flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Bar Memberships
                  </h4>
                  <ul className="text-xs text-soft-gray/80 space-y-1.5 list-disc pl-4 font-light">
                    {profile.memberships.map((mem: string, idx: number) => (
                      <li key={idx}>{mem}</li>
                    ))}
                  </ul>
                </div>

                {/* Languages */}
                <div className="p-6 border border-white/5 bg-slate-charcoal/10 space-y-3">
                  <h4 className="font-serif text-lg text-luxury-gold flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5" />
                    Languages Fluency
                  </h4>
                  <p className="text-xs text-soft-gray/80 font-light">
                    {profile.languages.join(", ")}
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
