"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight, Scale, FileText, Users, BookOpen } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Link from "next/link";

// Static search index — in production this would query a search API
const SEARCH_INDEX = [
  { type: "practice", title: "Corporate Law & M&A", desc: "Mergers, acquisitions, venture capital, and structured finance.", url: "/practice-areas/corporate-law" },
  { type: "practice", title: "Civil Litigation", desc: "Commercial disputes, contract enforcement, and appellate advocacy.", url: "/practice-areas/civil-litigation" },
  { type: "practice", title: "Cyber Law & Data Privacy", desc: "GDPR, CCPA, data breach response, and cybersecurity compliance.", url: "/practice-areas/cyber-law" },
  { type: "practice", title: "Intellectual Property", desc: "Patent, trademark, copyright, and trade secret protection.", url: "/practice-areas/ip-law" },
  { type: "practice", title: "Criminal Defense", desc: "White collar crime, federal investigation, and regulatory enforcement.", url: "/practice-areas/criminal-defense" },
  { type: "practice", title: "Family Law", desc: "Divorce, asset division, custody, and prenuptial agreements.", url: "/practice-areas/family-law" },
  { type: "practice", title: "Employment Law", desc: "Wrongful termination, discrimination, and executive compensation.", url: "/practice-areas/employment-law" },
  { type: "practice", title: "Immigration Law", desc: "EB-1, EB-5, O-1 visas, corporate immigration, and deportation defense.", url: "/practice-areas/immigration" },
  { type: "attorney", title: "Alexander Vance Jr.", desc: "Managing Partner · Corporate & M&A", url: "/attorneys/vance" },
  { type: "attorney", title: "Dr. Priya Sterling", desc: "Senior Partner · Cybersecurity & IP", url: "/attorneys/sterling" },
  { type: "attorney", title: "Marcus Thorne", desc: "Senior Partner · Litigation & Criminal Defense", url: "/attorneys/thorne" },
  { type: "page", title: "Book a Consultation", desc: "Schedule your confidential legal consultation.", url: "/book" },
  { type: "page", title: "Client Portal", desc: "Access your case files, invoices, and appointments.", url: "/portal/dashboard" },
  { type: "page", title: "About Vanguard & Associates", desc: "Our history, mission, and leadership.", url: "/about" },
  { type: "page", title: "Contact Us", desc: "Reach our global offices in New York, London, and Dubai.", url: "/contact" },
  { type: "page", title: "Careers at Vanguard", desc: "Open positions for legal professionals.", url: "/careers" },
  { type: "page", title: "FAQ", desc: "Common questions about our firm and services.", url: "/faq" },
];

const TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  practice: Scale,
  attorney: Users,
  blog: BookOpen,
  page: FileText,
};

const TYPE_LABELS: Record<string, string> = {
  practice: "Practice Area",
  attorney: "Attorney",
  blog: "Article",
  page: "Page",
};

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const results = query.trim().length < 2
    ? []
    : SEARCH_INDEX.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.desc.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-rich-black pt-32 pb-32 font-sans min-h-screen relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-luxury-gold/4 blur-[180px] pointer-events-none" />

        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-12 space-y-3"
          >
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Site Search</span>
            <h1 className="font-serif text-4xl md:text-5xl text-warm-white">Find What You Need</h1>
            <p className="text-soft-gray/60 text-sm">Search for practice areas, attorneys, pages, and legal resources.</p>
          </motion.div>

          {/* Search Input */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-8"
          >
            <div className={`relative flex items-center border transition-colors duration-300 ${
              focused ? "border-luxury-gold/60" : "border-soft-gray/20"
            } bg-slate-charcoal/30`}>
              <Search className="absolute left-5 h-5 w-5 text-luxury-gold/60 shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="Search practice areas, attorneys, pages..."
                className="w-full bg-transparent py-5 pl-14 pr-12 text-warm-white placeholder-soft-gray/30 focus:outline-none text-base"
                aria-label="Search the site"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-5 text-soft-gray/40 hover:text-luxury-gold transition-colors"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.div>

          {/* Results */}
          <AnimatePresence mode="wait">
            {query.trim().length >= 2 && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2"
              >
                {results.length === 0 ? (
                  <div className="text-center py-16 space-y-3">
                    <p className="text-soft-gray/40 text-sm">No results found for &ldquo;{query}&rdquo;</p>
                    <p className="text-xs text-soft-gray/30">Try a different search term, or browse our <Link href="/practice-areas" className="text-luxury-gold hover:underline">practice areas</Link>.</p>
                  </div>
                ) : (
                  <>
                    <p className="text-xs text-soft-gray/40 mb-4 uppercase tracking-widest font-bold">
                      {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
                    </p>
                    {results.map((item, i) => {
                      const Icon = TYPE_ICONS[item.type] || FileText;
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <Link href={item.url} className="group flex items-center gap-5 p-5 border border-soft-gray/8 hover:border-luxury-gold/25 bg-slate-charcoal/10 hover:bg-slate-charcoal/30 transition-all duration-300">
                            <div className="p-2.5 bg-luxury-gold/5 border border-luxury-gold/10 text-luxury-gold shrink-0">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-0.5">
                                <span className="text-[9px] uppercase tracking-widest text-soft-gray/40 font-bold">
                                  {TYPE_LABELS[item.type] || item.type}
                                </span>
                              </div>
                              <p className="text-sm text-warm-white font-medium group-hover:text-luxury-gold transition-colors">{item.title}</p>
                              <p className="text-xs text-soft-gray/60 truncate">{item.desc}</p>
                            </div>
                            <ArrowRight className="h-4 w-4 text-soft-gray/20 group-hover:text-luxury-gold group-hover:translate-x-1 transition-all duration-300 shrink-0" />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </>
                )}
              </motion.div>
            )}

            {query.trim().length === 0 && (
              <motion.div
                key="suggestions"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 pt-4"
              >
                <p className="text-xs uppercase tracking-widest text-soft-gray/30 font-bold">Popular Searches</p>
                <div className="flex flex-wrap gap-2">
                  {["Corporate Law", "Criminal Defense", "Book Consultation", "Cyber Law", "Immigration", "Our Attorneys"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setQuery(s)}
                      className="text-xs px-4 py-2 border border-soft-gray/10 text-soft-gray/60 hover:border-luxury-gold/30 hover:text-luxury-gold transition-all duration-300"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </>
  );
}
