"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, MapPin, Clock, ChevronRight } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import Link from "next/link";

const OPENINGS = [
  {
    id: 1,
    title: "Senior Associate — Corporate & M&A",
    department: "Corporate Practice Group",
    location: "New York, NY",
    type: "Full-Time",
    experience: "5–8 years",
    description:
      "We are seeking a senior associate with deep experience in complex M&A transactions, joint ventures, and private equity to join our New York corporate group. Candidates must be admitted to the New York Bar and hold an LLM or JD from a top-10 law school.",
  },
  {
    id: 2,
    title: "Litigation Counsel — White Collar Defense",
    department: "Litigation Practice Group",
    location: "New York, NY",
    type: "Full-Time",
    experience: "7–12 years",
    description:
      "Our White Collar Defense group is seeking experienced litigation counsel to handle federal criminal investigations, SEC enforcement matters, and grand jury proceedings. Prior experience as a federal prosecutor strongly preferred.",
  },
  {
    id: 3,
    title: "Associate — Intellectual Property",
    department: "IP Practice Group",
    location: "London, UK",
    type: "Full-Time",
    experience: "2–5 years",
    description:
      "Join our London IP team advising on patent litigation, trademark registration, trade secret protection, and technology licensing across EMEA jurisdictions. Solicitor qualification (England & Wales) required.",
  },
  {
    id: 4,
    title: "Legal Operations Analyst",
    department: "Business & Technology",
    location: "Remote",
    type: "Full-Time",
    experience: "1–3 years",
    description:
      "Support our global practice groups through data analytics, matter budgeting, workflow automation, and AI integration. Technical background in legal technology or data analysis preferred.",
  },
];

export default function CareersPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-luxury-gold/3 blur-[180px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mb-20 space-y-5"
          >
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Join Our Firm</span>
            <h1 className="font-serif text-5xl md:text-6xl text-warm-white leading-tight">
              Careers at <span className="gold-gradient-text">Vanguard.</span>
            </h1>
            <p className="text-soft-gray/70 text-base leading-relaxed">
              We are not a revolving-door firm. We invest in exceptional legal talent who share our commitment to intellectual rigor, client excellence, and the highest ethical standards. If that describes you, we want to hear from you.
            </p>
          </motion.div>

          {/* Why Vanguard */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            {[
              { val: "Top 5", label: "In Associate Satisfaction" },
              { val: "100%", label: "Health & Dental Coverage" },
              { val: "$195K+", label: "Base Salary, Senior Associates" },
              { val: "48", label: "Countries We've Practiced In" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <GlassCard className="p-6 text-center space-y-2">
                  <p className="font-serif text-2xl text-luxury-gold font-bold">{s.val}</p>
                  <p className="text-[10px] uppercase tracking-widest text-soft-gray/60">{s.label}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Open Positions */}
          <div className="mb-12">
            <div className="mb-8 space-y-2">
              <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Current Openings</span>
              <h2 className="font-serif text-3xl text-warm-white">Open Positions</h2>
            </div>
            <div className="space-y-4">
              {OPENINGS.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <GlassCard className="p-8 group hover:border-luxury-gold/30 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[9px] uppercase tracking-widest font-bold border border-luxury-gold/20 text-luxury-gold px-2 py-0.5">
                            {job.department}
                          </span>
                          <span className="text-[9px] uppercase tracking-widest text-soft-gray/50 font-bold">
                            {job.experience}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl text-warm-white">{job.title}</h3>
                        <p className="text-xs text-soft-gray/70 leading-relaxed max-w-xl">{job.description}</p>
                        <div className="flex items-center gap-4 text-[10px] text-soft-gray/50 mt-2">
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{job.type}</span>
                          <span className="flex items-center gap-1"><Briefcase className="h-3 w-3" />{job.experience}</span>
                        </div>
                      </div>
                      <Button variant="secondary" size="sm" className="shrink-0">
                        Apply Now <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Spontaneous Application */}
          <GlassCard className="p-10 text-center space-y-4 border-luxury-gold/15">
            <h3 className="font-serif text-2xl text-warm-white">Don't See Your Role?</h3>
            <p className="text-soft-gray/70 text-sm max-w-md mx-auto">
              We accept spontaneous applications from exceptional legal professionals at all levels. Submit your resume and cover letter to our Talent team.
            </p>
            <a href="mailto:careers@vanguard-law.com">
              <Button variant="primary" magnetic>Send Spontaneous Application</Button>
            </a>
          </GlassCard>
        </div>
      </main>
      <Footer />
    </>
  );
}
