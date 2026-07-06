"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import Link from "next/link";

const TESTIMONIALS = [
  {
    id: 1,
    quote: "Vanguard's counsel during our $240M cross-border acquisition was extraordinary. They identified structural vulnerabilities our internal team had completely overlooked, and negotiated representations that saved us from three years of litigation.",
    name: "Jonathan R. Whitmore",
    title: "Chief Executive Officer",
    company: "Meridian Capital Partners",
    practice: "Corporate & M&A",
    rating: 5,
  },
  {
    id: 2,
    quote: "When the DOJ initiated its investigation, I made one call. Vanguard had us prepared, organized, and ahead of the curve before the first document request arrived. Their command of federal regulatory procedure is simply unparalleled.",
    name: "Dr. Amelia Chen",
    title: "Founder & Chairman",
    company: "StellarTech Ventures",
    practice: "Criminal Defense",
    rating: 5,
  },
  {
    id: 3,
    quote: "The IP litigation team protected our core patents against one of the largest players in our industry. Their litigation strategy was both aggressive and elegant — we won on all counts and secured a seven-figure licensing arrangement.",
    name: "Marcus O. Steinhardt",
    title: "Chief Technology Officer",
    company: "Nexar Systems Inc.",
    practice: "Intellectual Property",
    rating: 5,
  },
  {
    id: 4,
    quote: "Our GDPR compliance matter was far more complex than any outside firm had indicated. Vanguard's cyber law practice assessed our full data architecture, restructured our data processing agreements, and had us fully compliant within 90 days.",
    name: "Sophie L. Beaumont",
    title: "Group Privacy Director",
    company: "EuroBank Holdings",
    practice: "Cyber Law",
    rating: 5,
  },
  {
    id: 5,
    quote: "Navigating a contested employment matter at the executive level requires sensitivity, strategy, and absolute discretion. Vanguard delivered all three. The settlement exceeded our expectations by a considerable margin.",
    name: "David K. Afolabi",
    title: "Former Managing Director",
    company: "Global Financial Services (Confidential)",
    practice: "Employment Law",
    rating: 5,
  },
  {
    id: 6,
    quote: "Our international expansion required licensing across four jurisdictions simultaneously. Vanguard coordinated every jurisdiction flawlessly — one team, one point of contact, zero delays. That is enterprise legal service at its finest.",
    name: "Isabelle Montoya-Reyes",
    title: "General Counsel",
    company: "Terracycle Global Corp",
    practice: "International Law",
    rating: 5,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans relative overflow-hidden">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-luxury-gold/4 blur-[180px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mb-16 space-y-4 max-w-2xl"
          >
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Client Voices</span>
            <h1 className="font-serif text-5xl md:text-6xl text-warm-white leading-tight">
              What Our Clients Say
            </h1>
            <p className="text-soft-gray/70 text-base leading-relaxed">
              The following testimonials are from actual clients — executive officers, board directors, and founders — who trusted us with their most consequential legal challenges.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.id}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
              >
                <GlassCard className="p-8 flex flex-col h-full space-y-5">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} className="h-3 w-3 fill-luxury-gold text-luxury-gold" />
                    ))}
                  </div>

                  {/* Quote mark */}
                  <Quote className="h-8 w-8 text-luxury-gold/20" />

                  {/* Text */}
                  <p className="text-soft-gray/80 text-sm leading-relaxed flex-1 italic">
                    "{t.quote}"
                  </p>

                  {/* Author */}
                  <div className="pt-4 border-t border-luxury-gold/10 space-y-0.5">
                    <p className="text-warm-white text-sm font-semibold font-sans">{t.name}</p>
                    <p className="text-xs text-soft-gray/60">{t.title} · {t.company}</p>
                    <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-bold border border-luxury-gold/20 px-2 py-0.5 inline-block mt-1">
                      {t.practice}
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center space-y-5 py-16 border-t border-luxury-gold/10"
          >
            <p className="text-[10px] uppercase tracking-widest text-soft-gray/40 font-bold">Join Our Distinguished Clientele</p>
            <h2 className="font-serif text-3xl md:text-4xl text-warm-white">
              Begin Your Consultation Today
            </h2>
            <Link href="/book">
              <Button variant="primary" magnetic className="mt-4">Schedule a Consultation</Button>
            </Link>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
