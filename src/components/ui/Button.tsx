"use client";

import React from "react";
import { motion } from "framer-motion";
import Magnetic from "./Magnetic";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "dark" | "ghost";
  size?: "sm" | "md" | "lg";
  magnetic?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  magnetic = false,
  loading = false,
  children,
  className = "",
  ...props
}: ButtonProps) {
  // Styles based on premium color scheme
  const baseStyle =
    "relative inline-flex items-center justify-center font-sans font-medium tracking-wide uppercase transition-all duration-300 rounded-none focus:outline-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer";
  
  const sizeStyles = {
    sm: "px-5 py-2 text-xs font-semibold",
    md: "px-8 py-3.5 text-sm font-semibold",
    lg: "px-10 py-4.5 text-base font-semibold",
  };

  const variantStyles = {
    primary:
      "gold-gradient-bg text-rich-black hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] shadow-[0_4px_20px_rgba(212,175,55,0.15)]",
    secondary:
      "bg-transparent text-luxury-gold border border-luxury-gold/40 hover:border-luxury-gold hover:bg-luxury-gold/5 active:scale-[0.98]",
    dark:
      "bg-slate-charcoal/40 text-warm-white border border-soft-gray/10 hover:border-luxury-gold/40 hover:bg-slate-charcoal/80 active:scale-[0.98]",
    ghost:
      "bg-transparent text-soft-gray hover:text-luxury-gold hover:bg-white/5 active:scale-[0.98]",
  };

  const buttonContent = (
    <button
      className={`${baseStyle} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg
            className="animate-spin h-4 width-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Processing...
        </span>
      ) : (
        children
      )}
    </button>
  );

  if (magnetic) {
    return <Magnetic>{buttonContent}</Magnetic>;
  }

  return buttonContent;
}
