"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Scale, ArrowLeft, Home } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-rich-black flex items-center justify-center font-sans relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-luxury-gold/5 blur-[200px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center px-6 max-w-2xl relative z-10"
      >
        {/* Icon */}
        <motion.div
          animate={{ rotate: [0, -5, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mb-8 h-20 w-20 border border-luxury-gold/20 bg-luxury-gold/5 flex items-center justify-center text-luxury-gold"
        >
          <Scale className="h-10 w-10" />
        </motion.div>

        <p className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold mb-4">
          Error 404 — Page Not Found
        </p>

        <h1 className="font-serif text-5xl md:text-7xl text-warm-white leading-tight mb-6">
          This Jurisdiction <br />
          <span className="gold-gradient-text">Does Not Exist.</span>
        </h1>

        <p className="text-soft-gray/70 text-base leading-relaxed mb-10 max-w-md mx-auto">
          The page you are seeking has either been relocated, redacted, or falls outside our current jurisdiction. Allow us to direct you to the appropriate counsel.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="primary" magnetic>
              <Home className="h-4 w-4 mr-2" />
              Return to Home
            </Button>
          </Link>
          <Link href="/practice-areas">
            <Button variant="dark" magnetic>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Browse Practice Areas
            </Button>
          </Link>
        </div>

        {/* Bottom links */}
        <div className="mt-16 flex flex-wrap justify-center gap-6 text-[10px] uppercase tracking-widest text-soft-gray/40">
          <Link href="/contact" className="hover:text-luxury-gold transition-colors">Contact Us</Link>
          <Link href="/attorneys" className="hover:text-luxury-gold transition-colors">Our Attorneys</Link>
          <Link href="/book" className="hover:text-luxury-gold transition-colors">Book Consultation</Link>
        </div>
      </motion.div>
    </div>
  );
}
