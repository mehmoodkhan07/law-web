"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, ChevronDown } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import Link from "next/link";

const FAQS = [
  {
    id: 1,
    title: "What is the process for engaging Vanguard & Associates?",
    content: "Engagement begins with an initial consultation to assess your matter and identify any potential conflicts of interest. Following a successful conflict check, we provide a formal Engagement Letter outlining scope, fee structure, and terms of representation.",
  },
  {
    id: 2,
    title: "How are your legal fees structured?",
    content: "We offer hourly billing ($450–$900/hr depending on counsel seniority), fixed-fee engagements for defined-scope matters, and monthly corporate retainers for ongoing advisory relationships. Initial consultations are $250, credited to your retainer upon engagement.",
  },
  {
    id: 3,
    title: "Do you represent international clients?",
    content: "Yes. We regularly represent international corporations, sovereign entities, and private clients across multiple jurisdictions through our New York, London, and Dubai offices, and through strategic partner networks in 24 additional jurisdictions.",
  },
  {
    id: 4,
    title: "How is attorney-client confidentiality protected?",
    content: "All communications are protected by attorney-client privilege. Our digital infrastructure uses AES-256 encryption, role-based access controls, and regular security audits. Client matters are compartmentalized within our practice management system.",
  },
  {
    id: 5,
    title: "How quickly can you respond to urgent legal matters?",
    content: "Our 24/7 emergency line (+1 800 555-0911) connects you immediately with on-call counsel for urgent matters including regulatory investigations, injunction proceedings, and criminal defense emergencies.",
  },
  {
    id: 6,
    title: "Do you offer virtual consultations?",
    content: "Yes. We offer secure video consultations via our encrypted client portal for clients in all time zones. In-person meetings are available at any of our three global offices.",
  },
  {
    id: 7,
    title: "What practice areas does Vanguard & Associates cover?",
    content: "We offer specialized representation across 19 practice areas including Corporate & M&A, Civil Litigation, Cybersecurity & Data Privacy, Intellectual Property, Criminal Defense, Family Law, Immigration, Tax Law, Employment Law, and International Law.",
  },
  {
    id: 8,
    title: "What is your approach to case strategy?",
    content: "We employ a data-driven, research-first methodology. Every matter begins with a comprehensive legal audit, risk assessment, and strategic framework developed in consultation with the client. We do not pursue litigation unless all alternative pathways have been assessed.",
  },
];

export default function FAQPage() {
  const categories = ["All", "Engagement", "Fees", "Services", "Security"];
  const [active, setActive] = useState("All");

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-luxury-gold/4 blur-[160px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-16 space-y-4"
          >
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Client Questions</span>
            <h1 className="font-serif text-5xl md:text-6xl text-warm-white">
              Frequently Asked <br />Questions
            </h1>
            <p className="text-soft-gray/70 text-base max-w-xl mx-auto leading-relaxed">
              Answers to the most common questions about engaging Vanguard & Associates, our fee structures, and how we protect your interests.
            </p>
          </motion.div>

          {/* Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Accordion items={FAQS} />
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-20 text-center space-y-5"
          >
            <h3 className="font-serif text-2xl text-warm-white">Still have questions?</h3>
            <p className="text-soft-gray/70 text-sm">Our intake team is available Monday–Friday, 8AM–7PM EST.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book">
                <Button variant="primary" magnetic>Schedule a Consultation</Button>
              </Link>
              <Link href="/contact">
                <Button variant="dark">Contact Our Team</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
