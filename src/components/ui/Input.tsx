"use client";

import React, { forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    const hasError = !!error;

    return (
      <div className="relative w-full mb-6 font-sans">
        <div className="relative">
          <input
            ref={ref}
            className={`peer w-full bg-slate-charcoal/20 border-b ${
              hasError ? "border-red-500/60 focus:border-red-500" : "border-soft-gray/20 focus:border-luxury-gold"
            } px-0 py-3 text-warm-white placeholder-transparent focus:outline-none transition-all duration-300`}
            placeholder={label}
            {...props}
          />
          <label
            className="absolute left-0 top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-soft-gray/60 duration-300 
            peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 
            peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-luxury-gold"
          >
            {label}
          </label>
        </div>
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 mt-1 text-xs text-red-400"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Input.displayName = "Input";

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, className = "", ...props }, ref) => {
    const hasError = !!error;

    return (
      <div className="relative w-full mb-6 font-sans">
        <div className="relative">
          <textarea
            ref={ref}
            className={`peer w-full bg-slate-charcoal/20 border-b min-h-[100px] resize-none ${
              hasError ? "border-red-500/60 focus:border-red-500" : "border-soft-gray/20 focus:border-luxury-gold"
            } px-0 py-3 text-warm-white placeholder-transparent focus:outline-none transition-all duration-300`}
            placeholder={label}
            {...props}
          />
          <label
            className="absolute left-0 top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-soft-gray/60 duration-300 
            peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 
            peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-luxury-gold"
          >
            {label}
          </label>
        </div>
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 mt-1 text-xs text-red-400"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

TextArea.displayName = "TextArea";
