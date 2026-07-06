"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Shield, ChevronRight } from "lucide-react";
import Button from "../ui/Button";
import Magnetic from "../ui/Magnetic";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Practice Areas", href: "/practice-areas" },
  { label: "Attorneys", href: "/attorneys" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-rich-black/85 backdrop-blur-md border-b border-luxury-gold/10 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo/Branding */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <Shield className="h-6 w-6 text-luxury-gold group-hover:rotate-12 transition-transform duration-500" />
          <div className="flex flex-col">
            <span className="font-serif text-lg tracking-wider text-warm-white group-hover:text-luxury-gold transition-colors duration-300">
              VANGUARD
            </span>
            <span className="text-[9px] uppercase tracking-widest text-soft-gray/50 -mt-1 font-sans">
              &amp; ASSOCIATES
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-sans">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Magnetic key={item.href}>
                <Link
                  href={item.href}
                  className={`text-xs uppercase tracking-widest font-semibold hover:text-luxury-gold transition-colors duration-300 relative py-2 ${
                    isActive ? "text-luxury-gold" : "text-soft-gray/85"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-luxury-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </Magnetic>
            );
          })}
        </nav>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <Link href="/book">
              <Button variant="secondary" size="sm" magnetic>
                Intake Intake
              </Button>
            </Link>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-warm-white hover:text-luxury-gold transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-rich-black/95 border-b border-luxury-gold/10 overflow-hidden font-sans"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-sm uppercase tracking-widest font-semibold flex justify-between items-center py-2 border-b border-soft-gray/5 ${
                      isActive ? "text-luxury-gold" : "text-soft-gray"
                    }`}
                  >
                    {item.label}
                    <ChevronRight className="h-4 w-4 text-luxury-gold/55" />
                  </Link>
                );
              })}
              <Link href="/book" onClick={() => setIsOpen(false)}>
                <Button variant="primary" className="w-full text-center py-3">
                  Schedule Intake
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
