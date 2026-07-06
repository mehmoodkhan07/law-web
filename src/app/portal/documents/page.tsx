"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText, Download, Lock, Eye } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";

const DOCS = [
  { id: 1, name: "Engagement Letter — Corporate M&A Matter", date: "2026-06-01", type: "PDF", size: "124 KB", status: "Signed" },
  { id: 2, name: "NDA — Third Party Vendors", date: "2026-06-10", type: "PDF", size: "84 KB", status: "Signed" },
  { id: 3, name: "Case Strategy Memorandum — Confidential", date: "2026-06-25", type: "PDF", size: "312 KB", status: "For Review" },
  { id: 4, name: "Due Diligence Checklist — Acquisition Target", date: "2026-07-01", type: "XLSX", size: "56 KB", status: "Pending Signature" },
];

const STATUS_STYLES: Record<string, string> = {
  Signed: "text-emerald-400 border-emerald-400/20 bg-emerald-400/5",
  "For Review": "text-amber-400 border-amber-400/20 bg-amber-400/5",
  "Pending Signature": "text-luxury-gold border-luxury-gold/20 bg-luxury-gold/5",
};

export default function PortalDocumentsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-warm-white">Legal Documents</h1>
          <p className="text-soft-gray/60 text-sm mt-1 flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-luxury-gold" />
            Encrypted · Attorney-Client Privileged
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {DOCS.map((doc, i) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <GlassCard className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-luxury-gold/5 border border-luxury-gold/15 text-luxury-gold shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-warm-white text-sm font-medium">{doc.name}</p>
                    <div className="flex items-center gap-3 text-[10px] text-soft-gray/50">
                      <span>{new Date(doc.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                      <span>{doc.type} · {doc.size}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-[9px] uppercase tracking-widest font-bold border px-2 py-0.5 ${STATUS_STYLES[doc.status] || "text-soft-gray/50 border-soft-gray/10"}`}>
                    {doc.status}
                  </span>
                  <Button variant="ghost" size="sm" className="!p-2"><Eye className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="sm" className="!p-2"><Download className="h-3.5 w-3.5" /></Button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
