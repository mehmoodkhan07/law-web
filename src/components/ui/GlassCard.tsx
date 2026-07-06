"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  interactive?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  glowColor = "rgba(212, 175, 55, 0.08)",
  interactive = true,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current || !interactive) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - left,
      y: e.clientY - top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={interactive ? { y: -4 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`glass-panel relative overflow-hidden transition-shadow duration-500 ${
        isHovered ? "shadow-[0_12px_40px_rgba(0,0,0,0.5)]" : ""
      } ${className}`}
    >
      {/* Dynamic Glow Spot */}
      {interactive && isHovered && (
        <div
          className="pointer-events-none absolute -inset-px transition duration-300"
          style={{
            background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${glowColor}, transparent 80%)`,
          }}
        />
      )}
      
      {/* Decorative Golden Corner Accents to look hand-crafted */}
      <div className="absolute top-0 left-0 w-[4px] h-[4px] border-t border-l border-luxury-gold/30" />
      <div className="absolute top-0 right-0 w-[4px] h-[4px] border-t border-r border-luxury-gold/30" />
      <div className="absolute bottom-0 left-0 w-[4px] h-[4px] border-b border-l border-luxury-gold/30" />
      <div className="absolute bottom-0 right-0 w-[4px] h-[4px] border-b border-r border-luxury-gold/30" />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
