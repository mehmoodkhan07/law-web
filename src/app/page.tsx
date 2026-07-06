"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ShieldCheck, Scale, Award, ArrowUpRight, CheckCircle2, ChevronRight, Play } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ChatbotFloating from "@/components/shared/ChatbotFloating";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import { motion } from "framer-motion";

// Import 3D scene dynamically to prevent SSR hydration errors
const Hero3D = dynamic(() => import("@/components/home/Hero3D"), { ssr: false });

const STATS = [
  { num: "I", value: "$45B+", label: "Capital Transactions Negotiated" },
  { num: "II", value: "98.4%", label: "Litigation Success Rate" },
  { num: "III", value: "45+", label: "Ivy-League Appointed Partners" },
  { num: "IV", value: "120+", label: "Fortune 500 Enterprise Mandates" },
];

const PRACTICE_AREAS = [
  {
    num: "01",
    title: "Corporate Governance & M&A",
    desc: "Advising enterprise boards, private equity trusts, and family offices through high-scale corporate restructuring and international integrations.",
    slug: "corporate-law",
    icon: ShieldCheck,
  },
  {
    num: "02",
    title: "High-Stakes Corporate Litigation",
    desc: "Aggressive, research-backed representation in appellate courts, antitrust matters, intellectual property disputes, and commercial arbitration.",
    slug: "civil-litigation",
    icon: Scale,
  },
  {
    num: "03",
    title: "Cybersecurity, Privacy & AI Governance",
    desc: "Mitigating compliance threats (GDPR, CCPA), defending under FTC and DOJ investigations, and drafting corporate AI guardrails.",
    slug: "cyber-law",
    icon: Award,
  },
  {
    num: "04",
    title: "Intellectual Property & Patents",
    desc: "Registering and defending international patent portfolios, trade secrets, and industrial copyrights from state-sponsored encroachment.",
    slug: "ip-law",
    icon: ShieldCheck,
  },
];

const FAQ_ITEMS = [
  {
    id: 1,
    title: "What are your retainer structures for international enterprise clients?",
    content: "Corporate retainer contracts start at a minimum monthly model of $5,000, tailored entirely to structural requirements and general counsel demands. All intake matters begin with a flat assessment fee of $250.",
  },
  {
    id: 2,
    title: "Do you represent sovereign funds in cross-border disputes?",
    content: "Yes, Vanguard & Associates coordinates directly with international arbitration tribunals across London, Geneva, and Singapore, with licensed partners practicing in multiple global jurisdictions.",
  },
  {
    id: 3,
    title: "How is security and client privacy managed in your pipeline?",
    content: "Beyond statutory Attorney-Client Privilege, all information submitted through our portal is encrypted using enterprise-grade AES-256 standard and compartmentalized across separate secure server nodes.",
  },
];

// Motion variants for premium staggered reveals
const contentReveal = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } },
};

const borderReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex-1 bg-rich-black overflow-hidden relative font-sans">
        {/* Decorative Grid Lines to make design look handcrafted/architectural */}
        <div className="absolute inset-0 pointer-events-none z-10 select-none">
          <div className="max-w-7xl mx-auto px-6 h-full w-full relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-white/5" />
            <div className="absolute right-6 top-0 bottom-0 w-px bg-white/5" />
            <div className="absolute left-1/4 top-0 bottom-0 w-px bg-white/[0.02] hidden lg:block" />
            <div className="absolute left-2/4 top-0 bottom-0 w-px bg-white/[0.02] hidden lg:block" />
            <div className="absolute left-3/4 top-0 bottom-0 w-px bg-white/[0.02] hidden lg:block" />
          </div>
        </div>

        {/* Section 1: Hero Scene */}
        <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
          {/* Dynamic 3D WebGL Canvas */}
          <Hero3D />

          {/* Vignette overlays for visual depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-transparent to-rich-black/60 pointer-events-none z-0" />
          <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,transparent_30%,#05080E_100%) pointer-events-none z-0" />

          <div className="max-w-7xl mx-auto px-6 w-full relative z-20 pointer-events-none">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Editorial Copy */}
              <div className="lg:col-span-8 flex flex-col justify-center space-y-8 select-text">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-3 text-xs uppercase tracking-widest text-luxury-gold font-bold"
                >
                  <span className="h-[1px] w-6 bg-luxury-gold/50" />
                  Vanguard &amp; Associates LLP · Est. 1986
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-5xl md:text-8xl leading-[1.05] text-warm-white tracking-tight"
                >
                  Advocacy Built On <br />
                  <span className="italic font-serif gold-gradient-text font-bold">Absolute Authority.</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="font-sans text-soft-gray/80 text-base md:text-lg leading-relaxed max-w-2xl font-light"
                >
                  We provide surgical counsel, representation, and defense for sovereign entities, multinational enterprises, and distinguished founders in complex, high-risk jurisdictions.
                </motion.p>
                
                {/* CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap gap-4 pt-4 pointer-events-auto"
                >
                  <Link href="/book">
                    <Button variant="primary" magnetic>
                      Initiate Consultation
                    </Button>
                  </Link>
                  <Link href="/attorneys">
                    <Button variant="dark" magnetic>
                      The Partners
                    </Button>
                  </Link>
                </motion.div>
              </div>

              {/* Right Sidebar Editorial Column (Visual balance & layout elegance) */}
              <div className="lg:col-span-4 hidden lg:flex flex-col justify-end h-full space-y-8 pl-8 border-l border-white/5 select-text">
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-widest text-soft-gray/40 font-bold">Privilege Statement</p>
                  <p className="text-xs text-soft-gray/60 leading-relaxed font-sans">
                    All correspondence is fully protected by statutory attorney-client privilege. Intakes are audited daily against conflicting corporate representation lists.
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-widest text-soft-gray/40 font-bold">Strategic Counsel</p>
                  <p className="text-xs text-soft-gray/60 leading-relaxed font-sans">
                    Our advisors serve as direct legal architects for Fortune 100 conglomerates, coordinating complex M&amp;A activity and white-collar regulatory defense.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Scroll/Trust Ticker */}
          <div className="absolute bottom-8 left-0 right-0 z-10 hidden md:block">
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-[9px] uppercase tracking-widest text-soft-gray/30 font-semibold">
              <p>SECURE ENCRYPTED CLIENT PLATFORM</p>
              <p>MEMBER OF THE AMERICAN BAR ASSOCIATION &middot; REGISTERED LAW PARTNERSHIP</p>
            </div>
          </div>
        </section>

        {/* Section 2: Metrics Counters (Editorial broken grid) */}
        <section className="py-24 border-t border-b border-white/5 relative z-20 bg-[#070B13]/85 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {STATS.map((stat, index) => (
                <div key={index} className="space-y-4 text-left border-l border-luxury-gold/20 pl-6 py-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono text-luxury-gold-muted/50 uppercase tracking-wider">{stat.num}</span>
                    <span className="h-[2px] w-8 bg-luxury-gold/25" />
                  </div>
                  <h3 className="font-serif text-4xl md:text-5xl text-warm-white font-bold tracking-tight">
                    {stat.value}
                  </h3>
                  <p className="text-[10px] uppercase tracking-widest text-soft-gray/50 font-bold font-sans">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Practice Areas (Magazine offset layout) */}
        <section className="py-32 relative z-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-end">
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold font-sans flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-luxury-gold" />
                  Areas of Expertise
                </span>
                <h2 className="font-serif text-4xl md:text-7xl text-warm-white tracking-tight">
                  Navigating Complex <br />
                  <span className="text-soft-gray/40 italic font-serif font-light">Global Jurisdictions.</span>
                </h2>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link href="/practice-areas" className="inline-flex items-center text-xs uppercase tracking-widest text-luxury-gold font-bold hover:text-warm-white transition-colors duration-300 group">
                  View Full Practice Directory 
                  <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Asymmetrical Grid of Practice Areas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PRACTICE_AREAS.map((pa, idx) => {
                const Icon = pa.icon;
                const isEven = idx % 2 === 0;
                return (
                  <GlassCard 
                    key={idx} 
                    className={`p-10 group flex flex-col justify-between h-[320px] hover:border-luxury-gold/40 transition-all duration-500 ${
                      isEven ? "md:translate-y-0" : "md:translate-y-8"
                    }`}
                  >
                    <div className="space-y-6">
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-xs text-luxury-gold-muted/40 font-bold">{pa.num} // SPECIALTY</span>
                        <div className="p-3 bg-luxury-gold/5 text-luxury-gold border border-luxury-gold/15 group-hover:bg-luxury-gold/10 transition-colors">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <h4 className="font-serif text-2xl md:text-3xl text-warm-white group-hover:text-luxury-gold transition-colors duration-300">
                        {pa.title}
                      </h4>
                      <p className="text-sm text-soft-gray/70 leading-relaxed font-sans font-light">
                        {pa.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                      <Link
                        href={`/practice-areas/${pa.slug}`}
                        className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold group-hover:text-warm-white transition-colors flex items-center gap-1.5"
                      >
                        Examine Practice Case Files
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </Link>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: The Vanguard Standard (Broken Split Screen Editorial) */}
        <section className="py-32 bg-slate-charcoal/10 border-t border-b border-white/5 relative z-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Left text column */}
              <div className="lg:col-span-5 space-y-8">
                <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold font-sans flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-luxury-gold" />
                  Our Philosophy
                </span>
                <h3 className="font-serif text-3xl md:text-5xl text-warm-white leading-tight">
                  Flawless Strategy. <br />
                  Uncompromised <span className="gold-gradient-text italic font-serif">Defense.</span>
                </h3>
                <p className="text-sm text-soft-gray/70 leading-relaxed font-sans font-light">
                  Elite clients do not demand apologies; they demand systemic superiority. We coordinate our strategy around proactive compliance, surgical legal defense, and total protection of client equity.
                </p>
                <div className="pt-4">
                  <Link href="/about">
                    <Button variant="secondary" magnetic>
                      Our Institution History
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right content column: premium editorial block points */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
                
                <div className="p-8 border border-white/5 bg-slate-charcoal/20 space-y-4">
                  <div className="h-8 w-8 rounded-none border border-luxury-gold/30 bg-luxury-gold/5 flex items-center justify-center text-luxury-gold">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <h4 className="font-serif text-xl text-warm-white">Ivy-League Advocacy</h4>
                  <p className="text-xs text-soft-gray/60 leading-relaxed font-sans font-light">
                    Every senior partner brings clerkship experience from appellate and federal chambers, backed by Ivy-league legal research.
                  </p>
                </div>

                <div className="p-8 border border-white/5 bg-slate-charcoal/20 space-y-4">
                  <div className="h-8 w-8 rounded-none border border-luxury-gold/30 bg-luxury-gold/5 flex items-center justify-center text-luxury-gold">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <h4 className="font-serif text-xl text-warm-white">Total Privilege Shield</h4>
                  <p className="text-xs text-soft-gray/60 leading-relaxed font-sans font-light">
                    Your correspondence, uploads, and data sheets are insulated within security-audited document repositories.
                  </p>
                </div>

                <div className="p-8 border border-white/5 bg-slate-charcoal/20 space-y-4">
                  <div className="h-8 w-8 rounded-none border border-luxury-gold/30 bg-luxury-gold/5 flex items-center justify-center text-luxury-gold">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <h4 className="font-serif text-xl text-warm-white">Predictable Retainers</h4>
                  <p className="text-xs text-soft-gray/60 leading-relaxed font-sans font-light">
                    We establish transparent fee arrangements, aligning quarterly legal retainers to match client corporate budgets.
                  </p>
                </div>

                <div className="p-8 border border-white/5 bg-slate-charcoal/20 space-y-4">
                  <div className="h-8 w-8 rounded-none border border-luxury-gold/30 bg-luxury-gold/5 flex items-center justify-center text-luxury-gold">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <h4 className="font-serif text-xl text-warm-white">Global Jurisdictions</h4>
                  <p className="text-xs text-soft-gray/60 leading-relaxed font-sans font-light">
                    Operating unified counsel structures across our New York headquarters, London offices, and Dubai partnerships.
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Section 5: FAQs (Elegantly centered accordion layout) */}
        <section className="py-32 relative z-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-20 space-y-4">
              <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">
                Client Admissions
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-warm-white tracking-tight">
                Retainer &amp; Case Intake Protocol
              </h2>
              <p className="text-soft-gray/60 text-sm max-w-xl mx-auto font-sans font-light">
                Review the structural parameters regarding initial case evaluations, engagement letters, and conflict clearance processes.
              </p>
            </div>

            <Accordion items={FAQ_ITEMS} />
          </div>
        </section>
      </main>

      <ChatbotFloating />
      <Footer />
    </>
  );
}
