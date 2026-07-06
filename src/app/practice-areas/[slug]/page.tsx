"use client";

import React, { use } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, ShieldCheck, ChevronRight } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const DETAIL_DATA: Record<string, any> = {
  "corporate-law": {
    title: "Corporate & Venture M&A",
    desc: "Advising enterprise boards, venture capitalists, and multinational companies on structured commercial transactions.",
    longDesc: "Vanguard & Associates represents corporate boards and startup founders in high-value venture capital series financing, cross-border merger integrations, regulatory antitrust filings, and corporate governance compliance audits.",
    timeline: [
      { step: "Phase 1: Deal Design", details: "Structured feasibility mapping and initial letters of intent (LOI)." },
      { step: "Phase 2: Due Diligence", details: "Audit and assessment of liability, tax obligations, and capitalization." },
      { step: "Phase 3: Integration", details: "Final execution of representations, warranties, and stock purchases." },
    ],
    faqs: [
      { id: 1, title: "Do you advise on early-stage Series A capital rounds?", content: "Yes. We advise startups on initial capitalization, seed retention models, and structured convertible notes." },
      { id: 2, title: "What is your scope under federal antitrust regulations?", content: "We draft filing compliance matrices for the FTC and SEC on mergers exceeding major capital limits." },
    ],
  },
  "civil-litigation": {
    title: "High-Stakes Civil Litigation",
    desc: "Defending complex business torts, commercial breach of contract matters, and structural appeals.",
    longDesc: "When negotiations break down, Vanguard is prepared to litigate. We represent corporate defendants and plaintiffs in state, federal, and international courts on high-stakes commercial disputes.",
    timeline: [
      { step: "Phase 1: Initial Pleadings", details: "Filing complaints or demurrers and mapping case objectives." },
      { step: "Phase 2: Discovery & Depositions", details: "Exchange of structural evidence and deposition of key witnesses." },
      { step: "Phase 3: Trial & Adjudication", details: "Advocacy in courtroom hearings and appellate representations." },
    ],
    faqs: [
      { id: 1, title: "Do you litigate before jury trial benches?", content: "Our partners have tried hundreds of high-value cases before federal and state juries with a tier-1 record." },
      { id: 2, title: "Can you take over cases already in active litigation?", content: "Yes, we are frequently retained as substitute counsel in cases approaching appellate review." },
    ],
  },
  "cyber-law": {
    title: "Cybersecurity & Data Privacy",
    desc: "Defending enterprise networks, managing security breach compliance, and representation under federal audits.",
    longDesc: "We provide comprehensive legal counseling on GDPR/CCPA data privacy compliance, cyber risk assessments, corporate breach notification protocols, and defense against state-level regulatory enforcement audits.",
    timeline: [
      { step: "Phase 1: Compliance Auditing", details: "Gap analysis on data collection matrices and privacy disclosures." },
      { step: "Phase 2: Incident Management", details: "Securing forensic evidence and preparing federal reports during breaches." },
      { step: "Phase 3: Liability Mitigation", details: "Defense under class action privacy litigation or regulatory actions." },
    ],
    faqs: [
      { id: 1, title: "How quickly do you deploy during a security breach?", content: "Our incident response legal staff is available on an emergency line 24/7 to manage notification timelines." },
      { id: 2, title: "Do you structure policies for HIPAA compliance?", content: "Yes. We design data handling procedures and Business Associate Agreements (BAAs) for healthcare entities." },
    ],
  },
  "ip-law": {
    title: "Intellectual Property & Patents",
    desc: "Prosecuting international patent applications, trademark portfolios, and defending software trade secrets.",
    longDesc: "Vanguard protects the technology that defines your enterprise. We specialize in patent prosecution, structural copyright filings, IP licensing frameworks, and litigation involving trade secret theft.",
    timeline: [
      { step: "Phase 1: Search & Analysis", details: "State-of-the-art patentability and freedom-to-operate reviews." },
      { step: "Phase 2: Filing & Prosecution", details: "Submitting prosecution applications to the USPTO and global registries." },
      { step: "Phase 3: Maintenance & Enforcement", details: "Auditing compliance and litigating trademark infringements." },
    ],
    faqs: [
      { id: 1, title: "Do you handle international trademark protection?", content: "Yes, we file and enforce trademarks globally via the Madrid System." },
      { id: 2, title: "What is your expertise under AI copyright guidelines?", content: "We advise tech firms on licensing structures and training corpus data liabilities." },
    ],
  },
};

export default function PracticeAreaDetailPage(props: PageProps) {
  // Extract slug dynamically using React's use hook
  const { slug } = use(props.params);
  
  const data = DETAIL_DATA[slug] || DETAIL_DATA["corporate-law"];

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-luxury-gold/5 blur-[150px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          
          {/* Back button */}
          <Link
            href="/practice-areas"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-luxury-gold-muted hover:text-luxury-gold mb-10 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to practice groups
          </Link>

          {/* Hero Section */}
          <div className="space-y-6 mb-16 max-w-3xl">
            <h1 className="font-serif text-4xl md:text-6xl text-warm-white">
              {data.title}
            </h1>
            <p className="text-luxury-gold text-lg md:text-xl font-serif italic">
              {data.desc}
            </p>
            <p className="text-soft-gray/80 text-base leading-relaxed">
              {data.longDesc}
            </p>
          </div>

          {/* Legal Process Timeline */}
          <div className="mb-20">
            <h3 className="font-serif text-2xl text-warm-white mb-8 flex items-center gap-2">
              <Clock className="h-5 w-5 text-luxury-gold" />
              Legal Advisory Framework
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.timeline.map((item: any, idx: number) => (
                <GlassCard key={idx} className="p-6 relative">
                  <div className="absolute top-4 right-4 text-4xl font-serif font-bold text-luxury-gold/10">
                    0{idx + 1}
                  </div>
                  <h4 className="font-serif text-lg text-luxury-gold mb-2 pr-8">{item.step}</h4>
                  <p className="text-xs text-soft-gray/70 leading-relaxed font-sans">{item.details}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Related FAQs */}
          <div className="mb-20">
            <h3 className="font-serif text-2xl text-warm-white mb-8 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-luxury-gold" />
              Frequently Asked Questions
            </h3>
            <Accordion items={data.faqs} />
          </div>

          {/* Bottom Call to Action */}
          <GlassCard className="p-8 text-center space-y-6 max-w-3xl mx-auto border border-luxury-gold/20">
            <h3 className="font-serif text-2xl text-warm-white">
              Begin representation assessment
            </h3>
            <p className="text-xs text-soft-gray/70 max-w-md mx-auto leading-relaxed">
              Submit your inquiry credentials. All communications are encrypted and privileged under attorney-client directives.
            </p>
            <div className="pt-2">
              <Link href="/book">
                <Button variant="primary">
                  Begin Intake
                </Button>
              </Link>
            </div>
          </GlassCard>

        </div>
      </main>

      <Footer />
    </>
  );
}
