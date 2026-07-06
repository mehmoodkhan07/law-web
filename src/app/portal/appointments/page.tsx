"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, CheckCircle2, XCircle, AlertCircle, Plus } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import Link from "next/link";

// Mock appointments for the portal
const MOCK_APPOINTMENTS = [
  {
    id: "apt-001",
    date: "2026-07-15",
    time: "10:00 AM",
    attorney: "Alexander Vance Jr.",
    practice: "Corporate Law",
    status: "Confirmed",
    type: "In-Person",
    location: "55 Wall Street, Suite 900, New York",
  },
  {
    id: "apt-002",
    date: "2026-07-22",
    time: "02:00 PM",
    attorney: "Dr. Priya Sterling",
    practice: "Cyber Law",
    status: "Pending",
    type: "Virtual",
    location: "Secure Video Conference",
  },
  {
    id: "apt-003",
    date: "2026-06-30",
    time: "11:00 AM",
    attorney: "Marcus Thorne",
    practice: "Civil Litigation",
    status: "Completed",
    type: "In-Person",
    location: "55 Wall Street, Suite 900, New York",
  },
];

const STATUS_STYLES: Record<string, string> = {
  Confirmed: "text-emerald-400 border-emerald-400/20 bg-emerald-400/5",
  Pending: "text-amber-400 border-amber-400/20 bg-amber-400/5",
  Completed: "text-soft-gray/60 border-soft-gray/10 bg-soft-gray/5",
  Cancelled: "text-red-400 border-red-400/20 bg-red-400/5",
};

const STATUS_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Confirmed: CheckCircle2,
  Pending: AlertCircle,
  Completed: CheckCircle2,
  Cancelled: XCircle,
};

export default function PortalAppointmentsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-warm-white">My Appointments</h1>
          <p className="text-soft-gray/60 text-sm mt-1">Manage your scheduled consultations</p>
        </div>
        <Link href="/book">
          <Button variant="primary" size="sm" magnetic>
            <Plus className="h-4 w-4 mr-2" />
            Book New
          </Button>
        </Link>
      </div>

      <div className="space-y-4">
        {MOCK_APPOINTMENTS.map((apt, i) => {
          const StatusIcon = STATUS_ICONS[apt.status] || AlertCircle;
          return (
            <motion.div
              key={apt.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <GlassCard className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-luxury-gold/5 border border-luxury-gold/15 text-luxury-gold shrink-0">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-warm-white font-medium text-sm">{apt.practice}</p>
                        <span className={`text-[9px] uppercase tracking-widest font-bold border px-2 py-0.5 ${STATUS_STYLES[apt.status]}`}>
                          {apt.status}
                        </span>
                      </div>
                      <p className="text-xs text-soft-gray/70">With {apt.attorney}</p>
                      <div className="flex items-center gap-4 text-[10px] text-soft-gray/50 mt-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(apt.date).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {apt.time}
                        </span>
                      </div>
                      <p className="text-[10px] text-soft-gray/40">{apt.type} · {apt.location}</p>
                    </div>
                  </div>
                  {apt.status !== "Completed" && apt.status !== "Cancelled" && (
                    <Button variant="dark" size="sm">Cancel</Button>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
