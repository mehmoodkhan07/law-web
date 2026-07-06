"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, Calendar, ArrowRight, User } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import GlassCard from "@/components/ui/GlassCard";

const BLOGS_DATA = [
  {
    slug: "sec-governance-standards",
    title: "Navigating SEC Corporate Disclosures Under Recent Statutes",
    category: "Corporate Finance",
    date: "July 2026",
    author: "Alexander Vance, Esq.",
    excerpt: "An in-depth review of compliance updates for corporate boards filing quarterly disclosure schedules.",
  },
  {
    slug: "cyber-incident-compliance",
    title: "Federal Timelines for Incident Reporting During Data Breaches",
    category: "Data Security",
    date: "June 2026",
    author: "Evelyn Sterling",
    excerpt: "Heed the new 72-hour reporting directives. We analyze standard procedures for global tech enterprises.",
  },
  {
    slug: "ai-patentability-precedents",
    title: "Patentability Thresholds for Programmatic Software Systems",
    category: "Intellectual Property",
    date: "May 2026",
    author: "Marcus Thorne",
    excerpt: "Analyzing USPTO patent filings where code generation relies on neural networks and third-party models.",
  },
];

export default function BlogArchivePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [dbBlogs, setDbBlogs] = useState<any[]>([]);

  React.useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("/api/blogs");
        const data = await res.json();
        if (data.success && data.data.length > 0) {
          // Format DB items to match layout keys
          const formatted = data.data.map((item: any) => ({
            slug: item.slug,
            title: item.title,
            category: item.category,
            date: new Date(item.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" }),
            author: item.authorName || "Alexander Vance, Esq.",
            excerpt: item.excerpt,
          }));
          setDbBlogs(formatted);
        }
      } catch (err) {
        console.error("Failed to fetch database blogs:", err);
      }
    };
    fetchBlogs();
  }, []);

  const categories = ["All", "Corporate Finance", "Data Security", "Intellectual Property"];

  const activeBlogs = dbBlogs.length > 0 ? dbBlogs : BLOGS_DATA;

  const filteredBlogs = activeCategory === "All"
    ? activeBlogs
    : activeBlogs.filter((b) => b.category === activeCategory);

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans relative">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-luxury-gold/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-16 space-y-4 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">
              Briefings &amp; Insights
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-warm-white">
              Vanguard Legal Journal
            </h1>
            <p className="text-soft-gray/70 text-base leading-relaxed">
              Timely analysis on regulations, litigation developments, and corporate governance compliance updates from our partners.
            </p>
          </div>

          {/* Categories Pill Filters */}
          <div className="flex flex-wrap gap-2.5 mb-10 pb-6 border-b border-luxury-gold/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-luxury-gold text-rich-black"
                    : "bg-slate-charcoal/10 hover:bg-slate-charcoal/30 text-soft-gray border border-soft-gray/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Blogs list */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredBlogs.map((post, idx) => (
              <GlassCard key={idx} className="p-8 group flex flex-col justify-between h-[340px]">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-soft-gray/50">
                    <span className="text-luxury-gold font-semibold">{post.category}</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl text-warm-white group-hover:text-luxury-gold transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-soft-gray/70 leading-relaxed font-sans line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-luxury-gold/5 flex justify-between items-center text-xs">
                  <span className="text-soft-gray/50 flex items-center gap-1">
                    <User className="h-3.5 w-3.5" />
                    {post.author}
                  </span>
                  
                  {/* Since details are dynamic, we just render an outline anchor link */}
                  <span className="text-luxury-gold-muted hover:text-luxury-gold font-semibold uppercase tracking-wider text-[10px] flex items-center gap-1">
                    Read Briefing
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
